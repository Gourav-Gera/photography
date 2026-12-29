import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { handleInquiry } from './lib/inquiry.js';

dotenv.config();

const app = express();
const port = 8000;

app.use(cors({ origin: process.env.CORS_ORIGINS?.split(',') || '*' }));
app.use(express.json({ limit: '20kb' }));

app.post('/api/inquiries', async (req, res) => {
  const { status, body } = await handleInquiry(req.body, req.ip);
  res.status(status).json(body);
});

app.get('/api', (req, res) => {
  res.send('Gera Films API (Node) is running');
});

// Malformed or oversized request bodies. Express needs all four arguments.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ detail: 'Invalid request.' });
});

app.listen(port, () => {
  console.log(`Node.js Server is running on http://localhost:${port}`);
});
