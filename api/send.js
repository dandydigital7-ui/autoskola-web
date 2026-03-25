import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const recipient = "autoskola@autoskola-d.cz";
const fromEmail =
  process.env.RESEND_FROM_EMAIL || "AutoSkola Web <onboarding@resend.dev>";

const resend = resendApiKey ? new Resend(resendApiKey) : null;

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!resend) {
    return res.status(500).json({
      error:
        "Server configuration error: missing RESEND_API_KEY environment variable.",
    });
  }

  const { name, email, phone, interest, message } = req.body || {};

  if (!name || !email || !phone || !interest || !message) {
    return res.status(400).json({ error: "Missing required fields." });
  }

  if (!validateEmail(email)) {
    return res.status(400).json({ error: "Invalid email address." });
  }

  const subject = `Nová přihláška web Autoškola - d (${interest})`;
  const text = [
    "Nová zpráva z webového formuláře",
    "",
    `Jméno: ${name}`,
    `Email: ${email}`,
    `Telefon: ${phone}`,
    `Zájem o: ${interest}`,
    "",
    "Zpráva:",
    message,
  ].join("\n");

  try {
    await resend.emails.send({
      from: fromEmail,
      to: recipient,
      reply_to: email,
      subject,
      text,
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to send email." });
  }
}
