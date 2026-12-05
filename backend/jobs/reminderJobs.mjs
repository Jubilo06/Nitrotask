import cron from "node-cron";
import Todo from "../models/Todomodel.mjs";
import { sendEmail } from "../utils/emailService.mjs";

const REMINDER_CONFIG = {
  // Trigger window: Look for meetings due within the next 20 minutes
  LOOKAHEAD_MINUTES: 20,
};

// --- Clean Dark-Themed Email Template ---
const createReminderEmailContent = (meeting, minutesUntilMeeting) => {
  const meetingDueDate = new Date(meeting.dueDate);
  const ownerName = meeting.user?.name || "The Organizer";

  // Formatted in West Africa Time (WAT) or clean UTC fallback
  const formattedDate = meetingDueDate.toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Africa/Lagos", // Matches NitroTask timezone
  });

  const timeLabel = minutesUntilMeeting <= 1 ? "about a minute" : `${minutesUntilMeeting} minutes`;

  return `
    <div style="background-color: #05070d; color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 32px 20px; line-height: 1.6;">
      <div style="max-width: 560px; margin: 0 auto; background-color: #0a0f1e; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 28px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
        
        <!-- Header -->
        <div style="display: flex; align-items: center; margin-bottom: 24px;">
          <h2 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700;">
            ⚡ NitroTask <span style="color: #22d3ee;">Meeting Reminder</span>
          </h2>
        </div>

        <p style="color: #cbd5e1; font-size: 15px; margin-top: 0;">Hi there,</p>
        <p style="color: #94a3b8; font-size: 14px;">This is a reminder that you have an upcoming team meeting starting in <strong style="color: #22d3ee;">${timeLabel}</strong>:</p>

        <!-- Meeting Card -->
        <div style="background: rgba(255, 255, 255, 0.04); border-left: 4px solid #6366f1; border-radius: 8px; padding: 16px 20px; margin: 20px 0;">
          <h3 style="color: #ffffff; margin: 0 0 8px 0; font-size: 17px;">${meeting.name}</h3>
          <p style="margin: 4px 0; color: #cbd5e1; font-size: 13px;">
            <strong>Scheduled For:</strong> ${formattedDate} (WAT)
          </p>
          <p style="margin: 4px 0; color: #cbd5e1; font-size: 13px;">
            <strong>Organizer:</strong> ${ownerName}
          </p>
          ${
            meeting.description
              ? `<p style="margin: 8px 0 0 0; color: #94a3b8; font-size: 13px;"><strong>Description:</strong> ${meeting.description}</p>`
              : ""
          }
        </div>

        <p style="color: #94a3b8; font-size: 13px;">Please be punctual and have any required materials ready.</p>

        <p style="color: #64748b; font-size: 12px; margin-top: 24px; border-top: 1px solid rgba(255,255,255,0.08); pt: 16px;">
          Best regards,<br/>
          <strong style="color: #cbd5e1;">The NitroTask Orchestrator</strong>
        </p>
      </div>
    </div>
  `;
};

// Function to check for and send reminders
const checkAndSendReminders = async () => {
  const now = new Date();
  const windowStart = now;
  const windowEnd = new Date(now.getTime() + REMINDER_CONFIG.LOOKAHEAD_MINUTES * 60 * 1000);

  console.log(`[ReminderJob] Checking for meetings between ${windowStart.toISOString()} and ${windowEnd.toISOString()}`);

  try {
    // Resilient query:
    // 1. isMeeting === true
    // 2. done === false
    // 3. dueDate between now and windowEnd
    // 4. lastReminderSentAt is either null, does not exist, or was sent more than 2 hours ago
    const allMeetings = await Todo.find({ isMeeting: true })
      .select("name dueDate isMeeting done lastReminderSentAt")
      .lean();
    console.log(
      `[DEBUG] Total meetings found in database: ${allMeetings.length}`,
    );
    allMeetings.forEach((m) => {
      console.log(
        `[DEBUG] Meeting "${m.name}" | Due: ${new Date(m.dueDate).toISOString()} | Done: ${m.done}`,
      );
    });
    const query = {
      isMeeting: true,
      done: false,
      dueDate: {
        $gte: windowStart,
        $lte: windowEnd,
      },
      $or: [
        { lastReminderSentAt: { $eq: null } },
        { lastReminderSentAt: { $exists: false } },
        { lastReminderSentAt: { $lt: new Date(now.getTime() - 2 * 60 * 60 * 1000) } },
      ],
    };

    const upcomingMeetings = await Todo.find(query)
      .populate("user", "email name")
      .lean();

    if (!upcomingMeetings.length) {
      console.log(`[ReminderJob] No upcoming meetings requiring reminders at this time.`);
      return;
    }

    console.log(`[ReminderJob] Found ${upcomingMeetings.length} meeting(s) to process.`);

    for (const meeting of upcomingMeetings) {
      const meetingDueDate = new Date(meeting.dueDate);
      const minutesUntilMeeting = Math.max(
        1,
        Math.round((meetingDueDate.getTime() - now.getTime()) / (1000 * 60)),
      );

      const subject = `Reminder: Meeting "${meeting.name}" begins in ${minutesUntilMeeting} min(s)`;
      const htmlContent = createReminderEmailContent(
        meeting,
        minutesUntilMeeting,
      );

      // Define the organizer info
      const organizer = {
        name: meeting.user?.name || "Meeting Organizer",
        email: meeting.user?.email || null,
      };

      let emailsSentCount = 0;

      // 1. Send to Team Members
      if (
        Array.isArray(meeting.meetingMembers) &&
        meeting.meetingMembers.length > 0
      ) {
        for (const member of meeting.meetingMembers) {
          // FIX: Do not require member.notificationMethod === "email" strictly if it's undefined
          const isEmailMethod =
            !member.notificationMethod || member.notificationMethod === "email";

          if (member.email && isEmailMethod) {
            try {
              console.log(
                `[ReminderJob] Sending reminder to member: ${member.email}`,
              );
              const success = await sendEmail(
                member.email,
                subject,
                htmlContent,
                organizer
              );
              if (success) emailsSentCount++;
            } catch (err) {
              console.error(
                `[ReminderJob] Failed to send email to member ${member.email}:`,
                err.message,
              );
            }
          }
        }
      }

      // 2. Send to Meeting Owner / Creator
      if (meeting.user?.email) {
        try {
          console.log(
            `[ReminderJob] Sending reminder to owner: ${meeting.user.email}`,
          );
          const success = await sendEmail(
            meeting.user.email,
            subject,
            htmlContent,
            organizer
          );
          if (success) emailsSentCount++;
        } catch (err) {
          console.error(
            `[ReminderJob] Failed to send email to owner ${meeting.user.email}:`,
            err.message,
          );
        }
      }

      // 3. Mark lastReminderSentAt so we never double-send
      if (emailsSentCount > 0) {
        await Todo.findByIdAndUpdate(meeting._id, {
          $set: { lastReminderSentAt: now },
        });
        console.log(
          `[ReminderJob] Successfully sent ${emailsSentCount} reminder(s) for "${meeting.name}". Timestamp updated.`,
        );
      } else {
        console.warn(
          `[ReminderJob] No emails could be delivered for meeting "${meeting.name}".`,
        );
      }
    }
  } catch (error) {
    console.error(`[ReminderJob] Error in checkAndSendReminders:`, error);
  }
};

// Schedule the job to run EVERY 2 MINUTES (instead of 15) to eliminate boundary misses
export const startReminderJob = () => {
  cron.schedule("*/2 * * * *", checkAndSendReminders, {
    scheduled: true,
  });
  console.log("[ReminderJob] Initialized: Running every 2 minutes.");
};

export default startReminderJob;