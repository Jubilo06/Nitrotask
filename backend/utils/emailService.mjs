import dotenv from "dotenv";

dotenv.config();

/**
 * Sends transactional email via Brevo REST API using native fetch
 * @param {string} to - Recipient email
 * @param {string} subject - Email subject line
 * @param {string} htmlContent - HTML formatted message body
 * @param {object} sender - Optional meeting organizer details { name, email }
 */
export const sendEmail = async (to, subject, htmlContent, sender = null) => {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.SENDER_EMAIL;

  if (!apiKey || !senderEmail) {
    console.error("[Brevo ERROR] BREVO_API_KEY or SENDER_EMAIL is missing from your .env file!");
    return false;
  }

  // Format sender name dynamically: "Organizer Name via NitroTask"
  const senderName = sender?.name 
    ? `${sender.name} via NitroTask` 
    : (process.env.SENDER_NAME || "NitroTask Orchestrator");

  const payload = {
    sender: {
      name: senderName,
      email: senderEmail, // Must be the email you registered your Brevo account with
    },
    to: [
      {
        email: to,
      },
    ],
    subject: subject,
    htmlContent: htmlContent,
  };

  // If an organizer email is provided, route replies directly to them
  if (sender?.email) {
    payload.replyTo = {
      email: sender.email,
      name: sender.name || "Organizer",
    };
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(`[Brevo API Error] (${response.status}):`, data.message || data);
      return false;
    }

    console.log(`[Brevo] Email delivered to ${to} | MessageID:`, data.messageId);
    return true;
  } catch (error) {
    console.error(`[Brevo Network Error] Failed to send email to ${to}:`, error.message);
    return false;
  }
};

export default sendEmail;