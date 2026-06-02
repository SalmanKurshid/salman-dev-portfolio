import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';

/**
 * Optional contact-form backend.
 * - Validates submissions.
 * - Persists them to MongoDB when MONGODB_URI is set; otherwise logs only.
 * - Rate-limits to deter spam.
 *
 * Run: `npm install && npm start` inside /server (see README).
 */

const app = express();
const PORT = process.env.PORT || 4000;
const ORIGIN = process.env.CORS_ORIGIN || '*';

app.use(cors({ origin: ORIGIN }));
app.use(express.json({ limit: '10kb' }));

/* ----------------------------- Database ----------------------------- */
let dbReady = false;

const submissionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    meta: {
      ip: String,
      userAgent: String,
    },
  },
  { timestamps: true },
);

const Submission = mongoose.model('Submission', submissionSchema);

async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('⚠️  MONGODB_URI not set — submissions will be logged, not stored.');
    return;
  }
  try {
    await mongoose.connect(uri);
    dbReady = true;
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
  }
}

/* ----------------------------- Routes ------------------------------- */
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, subject, message }) {
  const errors = [];
  if (!name || name.trim().length < 2) errors.push('name');
  if (!email || !EMAIL_RE.test(email)) errors.push('email');
  if (!subject || subject.trim().length < 3) errors.push('subject');
  if (!message || message.trim().length < 10) errors.push('message');
  return errors;
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', db: dbReady ? 'connected' : 'disabled' });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name, email, subject, message } = req.body ?? {};
  const errors = validate({ name, email, subject, message });

  if (errors.length) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  const payload = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    meta: { ip: req.ip, userAgent: req.get('user-agent') },
  };

  try {
    if (dbReady) {
      await Submission.create(payload);
    } else {
      console.log('📨 Contact submission (not persisted):', {
        ...payload,
        meta: undefined,
      });
    }
    return res.status(201).json({
      success: true,
      message: "Thanks for reaching out! I'll get back to you shortly.",
    });
  } catch (err) {
    console.error('Submission error:', err.message);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

/* ------------------------------ Boot -------------------------------- */
connectDb().finally(() => {
  app.listen(PORT, () => console.log(`🚀 Contact API listening on :${PORT}`));
});
