require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { Resend } = require('resend');
const { pool, saveMessage, markEmailSent, listMessages } = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || '*' }));
app.use(express.json());

// SMTP (nodemailer) connections from Render's free tier time out — outbound
// SMTP ports are blocked. Resend sends over HTTPS instead, which isn't.
const resend = new Resend(process.env.RESEND_API_KEY);

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email, and message are required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  let saved;
  try {
    saved = await saveMessage({
      name,
      email,
      message,
      ipAddress: req.ip,
    });
  } catch (err) {
    console.error('Failed to save message:', err.message);
    return res.status(500).json({ error: 'Failed to save your message. Please try again later.' });
  }

  try {
    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: process.env.CONTACT_RECEIVER,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) throw new Error(error.message);
    await markEmailSent(saved.id);
  } catch (err) {
    console.error('Saved message but email failed:', err.message);
  }

  res.json({ success: true, id: saved.id });
});

function requireAdmin(req, res, next) {
  const token = req.get('x-admin-token');
  if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

app.get('/api/admin/messages', requireAdmin, async (req, res) => {
  const limit = Math.min(parseInt(req.query.limit, 10) || 50, 200);
  const offset = parseInt(req.query.offset, 10) || 0;

  try {
    const messages = await listMessages({ limit, offset });
    res.json({ messages });
  } catch (err) {
    console.error('Failed to list messages:', err.message);
    res.status(500).json({ error: 'Failed to fetch messages.' });
  }
});

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'up' });
  } catch {
    res.status(503).json({ status: 'degraded', db: 'down' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
