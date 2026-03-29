import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const { name, phone, email, interest, message } = req.body;

  if (!name || !email) {
    res.status(400).json({ success: false, error: "Name and email are required." });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.mail.yahoo.com",
    port: 465,
    secure: true,
    auth: {
      user: "titanfitnesszone@yahoo.com",
      pass: process.env.YAHOO_APP_PASSWORD,
    },
  });

  const interestLabels: Record<string, string> = {
    general: "General Membership",
    personal: "Personal Training",
    weightloss: "Weight Loss Program",
    online: "Online Coaching",
  };

  const mailOptions = {
    from: `"Titan's Fitness Website" <titanfitnesszone@yahoo.com>`,
    to: "titanfitnesszone@yahoo.com",
    replyTo: `"${name}" <${email}>`,
    subject: `New Enquiry from ${name} — ${interestLabels[interest] ?? interest ?? "Website"}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="background:#E8461B; color:#fff; padding:16px 24px; margin:0; border-radius:4px 4px 0 0;">
          New Enquiry — Titan's Fitness
        </h2>
        <div style="background:#f9f9f9; padding:24px; border:1px solid #eee; border-top:none; border-radius:0 0 4px 4px;">
          <table style="width:100%; border-collapse:collapse;">
            <tr><td style="padding:8px 0; color:#666; width:140px;">Name</td><td style="padding:8px 0; font-weight:bold;">${name}</td></tr>
            <tr><td style="padding:8px 0; color:#666;">Phone</td><td style="padding:8px 0;">${phone || "—"}</td></tr>
            <tr><td style="padding:8px 0; color:#666;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px 0; color:#666;">Interest</td><td style="padding:8px 0;">${interestLabels[interest] ?? interest ?? "—"}</td></tr>
          </table>
          ${message ? `<hr style="margin:16px 0; border:none; border-top:1px solid #ddd;" /><p style="color:#666; margin:0 0 8px;">Message:</p><p style="margin:0; white-space:pre-wrap;">${message}</p>` : ""}
        </div>
        <p style="color:#aaa; font-size:12px; margin-top:12px;">Sent via titanfitness.in contact form</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    req.log.info({ name, email }, "Contact form email sent");
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Failed to send contact form email");
    res.status(500).json({ success: false, error: "Failed to send email. Please try again." });
  }
});

export default router;
