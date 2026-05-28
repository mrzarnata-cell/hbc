const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mr.zarnata@gmail.com',
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

app.post('/book', (req, res) => {
  const { Name, Email, Phone, Services, Staff, Date: ApptDate, Time, Notes } = req.body;

  const dateFormatted = ApptDate ? new Date(ApptDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : '-';

  const mailOptions = {
    from: 'mr.zarnata@gmail.com',
    to: 'mr.zarnata@gmail.com',
    subject: `New booking from ${Name}`,
    html: `
      <div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;background:#fdfbf7;border:1px solid #e8d5a8;">
        <div style="background:#c9a96e;padding:20px;text-align:center;">
          <h1 style="color:#fff;margin:0;font-size:1.4rem;letter-spacing:2px;font-weight:400;">HAOUA BEAUTY CENTER</h1>
        </div>
        <div style="padding:32px;">
          <h2 style="color:#2d2a24;font-size:1.2rem;margin:0 0 20px;">New Booking Request</h2>
          <table cellpadding="8" style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:0.9rem;color:#4a4540;">
            <tr><td style="border-bottom:1px solid #f5efe8;color:#8a8580;width:100px;">Name</td><td style="border-bottom:1px solid #f5efe8;font-weight:600;">${Name}</td></tr>
            <tr><td style="border-bottom:1px solid #f5efe8;color:#8a8580;">Email</td><td style="border-bottom:1px solid #f5efe8;">${Email}</td></tr>
            <tr><td style="border-bottom:1px solid #f5efe8;color:#8a8580;">Phone</td><td style="border-bottom:1px solid #f5efe8;">${Phone}</td></tr>
            <tr><td style="border-bottom:1px solid #f5efe8;color:#8a8580;">Services</td><td style="border-bottom:1px solid #f5efe8;">${Services || '-'}</td></tr>
            <tr><td style="border-bottom:1px solid #f5efe8;color:#8a8580;">Staff</td><td style="border-bottom:1px solid #f5efe8;">${Staff || 'Any Available'}</td></tr>
            <tr><td style="border-bottom:1px solid #f5efe8;color:#8a8580;">Date</td><td style="border-bottom:1px solid #f5efe8;">${dateFormatted}</td></tr>
            <tr><td style="border-bottom:1px solid #f5efe8;color:#8a8580;">Time</td><td style="border-bottom:1px solid #f5efe8;">${Time || '-'}</td></tr>
            <tr><td style="color:#8a8580;vertical-align:top;">Notes</td><td>${Notes || '-'}</td></tr>
          </table>
        </div>
      </div>
    `
  };

  transporter.sendMail(mailOptions, (err) => {
    if (err) {
      console.error(err);
      return res.json({ ok: false, error: 'Email failed' });
    }
    res.json({ ok: true });
  });
});

app.listen(PORT, () => {
  console.log('Server running at http://localhost:' + PORT);
});
