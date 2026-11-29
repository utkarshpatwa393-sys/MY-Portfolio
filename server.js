import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'utkarshpatwa393@gmail.com';

// Middlewares
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'Utkarsh Patwa Portfolio Transmission Gateway',
    timestamp: new Date().toISOString(),
  });
});

// Main Contact Transmission Endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Strict Validation
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, error: 'Operator name is required.' });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, error: 'Return frequency (email) is required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ success: false, error: 'Invalid email address format.' });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, error: 'Transmission payload message is required.' });
    }

    const cleanName = name.trim().slice(0, 100);
    const cleanEmail = email.trim().slice(0, 120);
    const cleanSubject = (subject && subject.trim()) ? subject.trim().slice(0, 150) : 'New Transmission from Portfolio';
    const cleanMessage = message.trim().slice(0, 3000);

    // Check if SMTP or Gmail credentials are provided in .env
    const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 465;

    if (smtpUser && smtpPass) {
      // Configure Nodemailer Transporter
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465, // true for 465, false for 587
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"${cleanName} via Portfolio" <${smtpUser}>`,
        replyTo: cleanEmail,
        to: RECIPIENT_EMAIL,
        subject: `[PORTFOLIO TRANSMISSION] ${cleanSubject}`,
        text: `New Transmission Received from Portfolio Website\n\n` +
              `From: ${cleanName} (${cleanEmail})\n` +
              `Subject: ${cleanSubject}\n` +
              `Timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST\n\n` +
              `Message Payload:\n${cleanMessage}\n`,
        html: `
          <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #070509; color: #f8fafc; padding: 25px; border-radius: 8px; border: 1px solid #e50914;">
            <h2 style="color: #ff1e27; margin-top: 0; font-size: 20px; border-bottom: 1px solid #450a0a; padding-bottom: 10px;">
              ⚔️ NEW TRANSMISSION RECEIVED // UTKARSH OS
            </h2>
            <p style="margin: 8px 0; font-size: 14px;"><strong>Operator Name:</strong> ${cleanName}</p>
            <p style="margin: 8px 0; font-size: 14px;"><strong>Sender Email:</strong> <a href="mailto:${cleanEmail}" style="color: #60a5fa;">${cleanEmail}</a></p>
            <p style="margin: 8px 0; font-size: 14px;"><strong>Subject:</strong> ${cleanSubject}</p>
            <p style="margin: 8px 0; font-size: 12px; color: #94a3b8;"><strong>Received At:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
            <hr style="border: 0; border-top: 1px solid #331015; margin: 15px 0;" />
            <h4 style="color: #ff4d55; margin-bottom: 8px;">Message Payload:</h4>
            <div style="background: #0f0c13; padding: 15px; border-radius: 6px; border-left: 3px solid #e50914; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #e2e8f0;">${cleanMessage}</div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);

      return res.json({
        success: true,
        message: 'TRANSMISSION RECEIVED',
        dispatchedVia: 'SMTP_NODEMAILER',
      });
    }

    // If Resend API Key is provided
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Utkarsh Portfolio <onboarding@resend.dev>',
          to: [RECIPIENT_EMAIL],
          reply_to: cleanEmail,
          subject: `[PORTFOLIO TRANSMISSION] ${cleanSubject}`,
          html: `<h3>From: ${cleanName} (${cleanEmail})</h3><p>${cleanMessage}</p>`,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Resend delivery failed');
      }

      return res.json({
        success: true,
        message: 'TRANSMISSION RECEIVED',
        dispatchedVia: 'RESEND_API',
      });
    }

    // If credentials are not configured yet, log transmission and inform client honestly
    console.log('\n[INCOMING TRANSMISSION LOGGED (SMTP credentials not yet configured in .env)]', {
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      timestamp: new Date().toISOString(),
    });

    return res.status(503).json({
      success: false,
      error: 'Backend SMTP credentials not configured in .env. Configure SMTP_USER and SMTP_PASS or use automated web gateway.',
      needsSmtpConfig: true,
      loggedLocally: true,
    });

  } catch (error) {
    console.error('Contact transmission error:', error);
    return res.status(500).json({
      success: false,
      error: 'TRANSMISSION FAILED — PLEASE TRY AGAIN',
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`[UTKARSH TRANSMISSION GATEWAY] Backend active on port ${PORT}`);
});
