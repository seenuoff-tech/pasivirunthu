import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';

interface ReservationRecord {
  confirmationCode: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  specialRequests: string;
  status: 'confirmed';
  createdAt: string;
}

interface NewsletterRecord {
  email: string;
  subscribedAt: string;
}

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const RESERVATIONS_FILE = path.join(DATA_DIR, 'reservations.json');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.json');

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(RESERVATIONS_FILE)) {
    fs.writeFileSync(RESERVATIONS_FILE, '[]', 'utf-8');
  }
  if (!fs.existsSync(NEWSLETTER_FILE)) {
    fs.writeFileSync(NEWSLETTER_FILE, '[]', 'utf-8');
  }
}

function readReservations(): ReservationRecord[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(RESERVATIONS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeReservations(records: ReservationRecord[]): void {
  ensureStorage();
  fs.writeFileSync(RESERVATIONS_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

function readSubscribers(): NewsletterRecord[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(NEWSLETTER_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSubscribers(records: NewsletterRecord[]): void {
  ensureStorage();
  fs.writeFileSync(NEWSLETTER_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return /^\d{10,15}$/.test(digits);
}

function isValidDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return false;
  }
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return parsed.getTime() >= todayUtc;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/reservations', (req: Request, res: Response) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const guestsNum = Number(body.guests);
    const date = typeof body.date === 'string' ? body.date.trim() : '';
    const time = typeof body.time === 'string' ? body.time.trim() : '';
    const specialRequests =
      typeof body.specialRequests === 'string' ? body.specialRequests.trim().slice(0, 500) : '';

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2) {
      fieldErrors.name = 'Please enter the guest name (at least 2 characters).';
    }
    if (!isValidPhone(phone)) {
      fieldErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 20) {
      fieldErrors.guests = 'Party size must be between 1 and 20 guests.';
    }
    if (!isValidDateString(date)) {
      fieldErrors.date = 'Please select today or a future date.';
    }
    if (!time) {
      fieldErrors.time = 'Please choose a dining time slot.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted reservation details.',
        fieldErrors,
      });
      return;
    }

    const codeSuffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const year = date.slice(0, 4);
    const confirmationCode = `PV-${year}-${codeSuffix}`;

    const record: ReservationRecord = {
      confirmationCode,
      name,
      phone,
      email,
      guests: guestsNum,
      date,
      time,
      specialRequests,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    const existing = readReservations();
    existing.push(record);
    writeReservations(existing);

    res.status(201).json({ reservation: record });
  });

  app.get('/api/reservations/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').trim().toUpperCase();
    if (!code) {
      res.status(400).json({ error: 'Confirmation code is required.' });
      return;
    }
    const existing = readReservations();
    const found = existing.find((item) => item.confirmationCode.toUpperCase() === code);
    if (!found) {
      res.status(404).json({ error: 'No table reservation found with that reference code.' });
      return;
    }
    res.json({ reservation: found });
  });

  app.post('/api/newsletter', (req: Request, res: Response) => {
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!isValidEmail(rawEmail)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const subscribers = readSubscribers();
    const existing = subscribers.find((item) => item.email === rawEmail);
    if (existing) {
      res.status(200).json({
        alreadySubscribed: true,
        email: existing.email,
        message: 'You are already subscribed to seasonal menu updates from Pasi Virundhu.',
      });
      return;
    }

    const record: NewsletterRecord = {
      email: rawEmail,
      subscribedAt: new Date().toISOString(),
    };
    subscribers.push(record);
    writeSubscribers(subscribers);

    res.status(201).json({
      alreadySubscribed: false,
      email: record.email,
      message: 'Thank you — seasonal menu announcements will be sent to your inbox.',
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Pasi Virundhu server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
