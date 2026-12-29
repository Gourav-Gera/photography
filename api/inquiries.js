import { handleInquiry } from '../lib/inquiry.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ detail: 'Method not allowed' });
  }

  let input;
  try {
    input = req.body; // Vercel parses on access and throws on malformed JSON
  } catch {
    return res.status(400).json({ detail: 'Invalid request.' });
  }

  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const { status, body } = await handleInquiry(input, ip);
  return res.status(status).json(body);
}
