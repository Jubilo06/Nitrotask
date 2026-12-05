// import nodemailer from "nodemailer";
// import dotenv from "dotenv";

// dotenv.config(); // Load environment variables

// // Configure your email transporter
// // Example: Using Gmail SMTP
// const transporter = nodemailer.createTransport({
//   service: "gmail", // Use 'smtp.mailgun.org', 'smtp.sendgrid.net' etc. for other services
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// // Function to send a single email
// export const sendEmail = async (to, subject, htmlContent) => {
//   const mailOptions = {
//     from: process.env.EMAIL_USER, // Your sender email
//     to: to,
//     subject: subject,
//     html: htmlContent, // Use HTML for rich formatting
//   };

//   try {
//     const info = await transporter.sendMail(mailOptions);
//     console.log("Email sent: %s", info.messageId);
//     return true;
//   } catch (error) {
//     console.error("Error sending email to %s: %s", to, error);
//     // In a production app, you might want to log this error to a monitoring system
//     return false;
//   }
// };


// utils/emailService.mjs
// import FormData from "form-data";
// import Mailgun from "mailgun.js";
// import dotenv from "dotenv";

// dotenv.config();

// const mailgun = new Mailgun(FormData);

// // Initialize Mailgun client
// const mg = mailgun.client({
//   username: "api",
//   key: process.env.MAILGUN_API_KEY,
//   // If your Mailgun account is EU-based, uncomment:
//   // url: process.env.MAILGUN_HOST || "https://api.mailgun.net",
// });

// /**
//  * Sends an email using Mailgun API with dynamic organizer identity and reply-to
//  * @param {string} to - Recipient email
//  * @param {string} subject - Email subject line
//  * @param {string} htmlContent - HTML formatted body
//  * @param {object} sender - { name: "Organizer Name", email: "organizer@gmail.com" }
//  */
// export const sendEmail = async (to, subject, htmlContent, sender = null) => {
//   const domain = process.env.MAILGUN_DOMAIN;

//   // Format sender name dynamically: "Organizer Name via NitroTask <notifications@your-domain.com>"
//   const fromDisplay = sender?.name
//     ? `"${sender.name} via NitroTask" <notifications@${domain}>`
//     : `"NitroTask Orchestrator" <notifications@${domain}>`;

//   // Dynamic Reply-To header: Directs all replies straight to the organizer
//   const replyTo = sender?.email || `notifications@${domain}`;

//   const messageData = {
//     from: fromDisplay,
//     to: [to],
//     subject: subject,
//     html: htmlContent,
//     "h:Reply-To": replyTo, // Mailgun header for Reply-To
//   };

//   try {
//     const response = await mg.messages.create(domain, messageData);
//     console.log(`[Mailgun] Email dispatched to ${to} (Reply-To: ${replyTo}) | ID: ${response.id}`);
//     return true;
//   } catch (error) {
//     console.error(`[Mailgun] Failed to send email to ${to}:`, error.message);
//     if (error.details) console.error(`[Mailgun Details]:`, error.details);
//     return false;
//   }
// };

// export default sendEmail;

// utils/emailService.mjs
// import FormData from "form-data";
// import Mailgun from "mailgun.js";
// import dotenv from "dotenv";

// dotenv.config();

// let mgClient = null;

// // Initialize Mailgun safely on demand
// const getMailgunClient = () => {
//   if (mgClient) return mgClient;

//   const apiKey = process.env.MAILGUN_API_KEY;
//   if (!apiKey) {
//     console.error("[Mailgun ERROR] MAILGUN_API_KEY is missing from your .env file!");
//     return null;
//   }

//   const mailgun = new Mailgun(FormData);
//   mgClient = mailgun.client({
//     username: "api",
//     key: apiKey,
//     // If your Mailgun domain is in the EU, uncomment this:
//     // url: process.env.MAILGUN_HOST || "https://api.eu.mailgun.net",
//   });

//   return mgClient;
// };

// /**
//  * Sends an email using Mailgun API with dynamic organizer identity and reply-to
//  * @param {string} to - Recipient email
//  * @param {string} subject - Email subject line
//  * @param {string} htmlContent - HTML formatted body
//  * @param {object} sender - { name: "Organizer Name", email: "organizer@gmail.com" }
//  */
// export const sendEmail = async (to, subject, htmlContent, sender = null) => {
//   const client = getMailgunClient();
//   const domain = process.env.MAILGUN_DOMAIN;

//   if (!client || !domain) {
//     console.error("[Mailgun ERROR] Cannot send email. Check MAILGUN_API_KEY and MAILGUN_DOMAIN in .env");
//     return false;
//   }

//   // Format sender name dynamically: "Organizer Name via NitroTask <notifications@your-domain.com>"
//   const fromDisplay = sender?.name
//     ? `"${sender.name} via NitroTask" <notifications@${domain}>`
//     : `"NitroTask Orchestrator" <notifications@${domain}>`;

//   // Dynamic Reply-To header: Directs all replies straight to the organizer
//   const replyTo = sender?.email || `notifications@${domain}`;

//   const messageData = {
//     from: fromDisplay,
//     to: [to],
//     subject: subject,
//     html: htmlContent,
//     "h:Reply-To": replyTo,
//   };

//   try {
//     const response = await client.messages.create(domain, messageData);
//     console.log(`[Mailgun] Email dispatched to ${to} (Reply-To: ${replyTo}) | ID: ${response.id}`);
//     return true;
//   } catch (error) {
//     console.error(`[Mailgun] Failed to send email to ${to}:`, error.message);
//     if (error.details) console.error(`[Mailgun Details]:`, error.details);
//     return false;
//   }
// };

// export default sendEmail;


// utils/emailService.mjs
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