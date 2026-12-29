// Enquiry handling shared by the Vercel function (api/inquiries.js) and the
// local Express server (server.js).
import nodemailer from 'nodemailer';
import { createClient } from '@supabase/supabase-js';

const SUCCESS_MESSAGE = "Thank you — we'll reach out within 24 hours.";
const FAILURE_MESSAGE =
  'We could not send your enquiry right now. Please call or WhatsApp us instead.';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recentByIp = new Map();

const singleLine = (value) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';

export function validateInquiry(body) {
  const input = body && typeof body === 'object' ? body : {};
  const inquiry = {
    name: singleLine(input.name),
    phone: singleLine(input.phone),
    email: singleLine(input.email),
    event_type: singleLine(input.event_type),
    event_date: singleLine(input.event_date),
    message: typeof input.message === 'string' ? input.message.trim() : '',
  };
  const digits = inquiry.phone.replace(/\D/g, '');

  if (inquiry.name.length < 2 || inquiry.name.length > 100) {
    return { error: 'Please enter your name.' };
  }
  if (!/^\+?[\d\s()-]+$/.test(inquiry.phone) || digits.length < 7 || digits.length > 15) {
    return { error: 'Please enter a valid phone number.' };
  }
  if (inquiry.email && (inquiry.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email))) {
    return { error: 'Please enter a valid email address.' };
  }
  if (inquiry.event_type.length < 2 || inquiry.event_type.length > 80) {
    return { error: 'Please choose an event type.' };
  }
  if (inquiry.event_date && !/^\d{4}-\d{2}-\d{2}$/.test(inquiry.event_date)) {
    return { error: 'Please choose a valid event date.' };
  }
  if (inquiry.message.length > 2000) {
    return { error: 'Please keep your message under 2000 characters.' };
  }
  return { inquiry };
}

// Best effort only: each serverless instance keeps its own counts.
export function isRateLimited(ip, now = Date.now()) {
  for (const [key, times] of recentByIp) {
    if (now - times.at(-1) >= WINDOW_MS) recentByIp.delete(key);
  }
  const times = (recentByIp.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recentByIp.set(ip, [...times, now]);
  return false;
}

async function saveInquiry(inquiry) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key || key === 'your_supabase_anon_key_here') {
    console.warn('Supabase credentials missing. Skipping DB store.');
    return false;
  }
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from('inquiries').insert([
    {
      ...inquiry,
      event_date: inquiry.event_date || null,
      created_at: new Date().toISOString(),
    },
  ]);
  if (error) throw new Error(error.message);
  return true;
}

async function emailInquiry(inquiry) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, NOTIFICATION_EMAIL } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !NOTIFICATION_EMAIL) {
    console.error('Email configuration is missing in environment variables');
    return false;
  }
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST || 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  await transporter.sendMail({
    from: SMTP_USER,
    to: NOTIFICATION_EMAIL,
    replyTo: inquiry.email || undefined,
    subject: `New Inquiry from ${inquiry.name} - ${inquiry.event_type}`,
    text: [
      'You have a new inquiry from your website (gerafilms.shop):',
      '',
      `Name: ${inquiry.name}`,
      `Phone: ${inquiry.phone}`,
      `Email: ${inquiry.email || 'N/A'}`,
      `Event Type: ${inquiry.event_type}`,
      `Event Date: ${inquiry.event_date || 'N/A'}`,
      '',
      'Message:',
      inquiry.message || 'No message provided.',
      '',
      `Sent at: ${new Date().toISOString()}`,
    ].join('\n'),
  });
  return true;
}

// Returns { status, body }. Succeeds when the enquiry reached the owner by at
// least one route, so a visitor is never told to retry one that was stored.
export async function handleInquiry(body, ip, { save = saveInquiry, email = emailInquiry } = {}) {
  // Hidden field that only bots fill in.
  if (body?.website) return { status: 200, body: { message: SUCCESS_MESSAGE } };

  const { inquiry, error } = validateInquiry(body);
  if (error) return { status: 400, body: { detail: error } };

  if (isRateLimited(ip)) {
    return {
      status: 429,
      body: { detail: 'Too many enquiries. Please call or WhatsApp us instead.' },
    };
  }

  const results = await Promise.allSettled([save(inquiry), email(inquiry)]);
  results.forEach((result, i) => {
    if (result.status === 'rejected') {
      console.error(`Inquiry ${i === 0 ? 'database' : 'email'} error:`, result.reason?.message);
    }
  });

  const delivered = results.some((r) => r.status === 'fulfilled' && r.value);
  return delivered
    ? { status: 200, body: { message: SUCCESS_MESSAGE } }
    : { status: 500, body: { detail: FAILURE_MESSAGE } };
}
