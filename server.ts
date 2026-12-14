import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { DEFAULT_PRODUCTS, type ProductSeed } from './src/data/defaultProducts.ts';

type OrderStatus = 'confirmed' | 'preparing' | 'dispatched' | 'completed' | 'cancelled';

const VALID_STATUSES: readonly OrderStatus[] = [
  'confirmed',
  'preparing',
  'dispatched',
  'completed',
  'cancelled',
];

const VALID_CATEGORIES = ['veg', 'chicken', 'biryani', 'combo', 'mutton', 'seafood'] as const;
const VALID_DIETARY = ['non-veg', 'egg', 'veg'] as const;
const VALID_SPICE = ['Mild', 'Medium', 'Fiery'] as const;

interface OrderItemRecord {
  id: string;
  name: string;
  priceInr: number;
  quantity: number;
  lineTotal: number;
}

interface ReservationRecord {
  confirmationCode: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  deliveryAddress?: string;
  orderMode?: 'delivery';
  items?: OrderItemRecord[];
  totalAmount?: number;
  specialRequests: string;
  status: OrderStatus;
  createdAt: string;
}

interface NewsletterRecord {
  email: string;
  subscribedAt: string;
}

const PORT = Number(process.env.PORT || 3000);
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';
const SESSION_COOKIE = 'pv_admin_session';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000;

const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const RESERVATIONS_FILE = path.join(DATA_DIR, 'reservations.json');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.json');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const SECRET_FILE = path.join(DATA_DIR, '.session-secret');

function ensureStorage(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  if (!fs.existsSync(RESERVATIONS_FILE)) {
    fs.writeFileSync(RESERVATIONS_FILE, '[]', 'utf-8');
  }
  if (!fs.existsSync(NEWSLETTER_FILE)) {
    fs.writeFileSync(NEWSLETTER_FILE, '[]', 'utf-8');
  }
  if (!fs.existsSync(PRODUCTS_FILE)) {
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(DEFAULT_PRODUCTS, null, 2), 'utf-8');
  }
}

function getSessionSecret(): string {
  ensureStorage();
  if (process.env.SESSION_SECRET) {
    return process.env.SESSION_SECRET;
  }
  if (fs.existsSync(SECRET_FILE)) {
    const existing = fs.readFileSync(SECRET_FILE, 'utf-8').trim();
    if (existing.length >= 32) return existing;
  }
  const secret = crypto.randomBytes(32).toString('hex');
  fs.writeFileSync(SECRET_FILE, secret, 'utf-8');
  return secret;
}

const SESSION_SECRET = getSessionSecret();

function readJsonArray<T>(filePath: string, fallback: T[] = []): T[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonArray<T>(filePath: string, records: T[]): void {
  ensureStorage();
  fs.writeFileSync(filePath, JSON.stringify(records, null, 2), 'utf-8');
}

function readReservations(): ReservationRecord[] {
  return readJsonArray<ReservationRecord>(RESERVATIONS_FILE);
}

function writeReservations(records: ReservationRecord[]): void {
  writeJsonArray(RESERVATIONS_FILE, records);
}

function readSubscribers(): NewsletterRecord[] {
  return readJsonArray<NewsletterRecord>(NEWSLETTER_FILE);
}

function writeSubscribers(records: NewsletterRecord[]): void {
  writeJsonArray(NEWSLETTER_FILE, records);
}

function readProducts(): ProductSeed[] {
  const fileExisted = fs.existsSync(PRODUCTS_FILE);
  const items = readJsonArray<ProductSeed>(PRODUCTS_FILE);
  if (items.length === 0 && !fileExisted) {
    writeJsonArray(PRODUCTS_FILE, DEFAULT_PRODUCTS);
    return DEFAULT_PRODUCTS;
  }
  return items;
}

function writeProducts(records: ProductSeed[]): void {
  writeJsonArray(PRODUCTS_FILE, records);
}

function signSessionToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({ user: username, exp: Date.now() + SESSION_TTL_MS }),
    'utf-8'
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): { user: string } | null {
  if (!token) return null;
  const dot = token.indexOf('.');
  if (dot <= 0) return null;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      user?: string;
      exp?: number;
    };
    if (!decoded.user || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    return { user: decoded.user };
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq <= 0) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    out[key] = decodeURIComponent(val);
  }
  return out;
}

function safeEqualString(a: string, b: string): boolean {
  const aBuf = Buffer.from(a, 'utf-8');
  const bBuf = Buffer.from(b, 'utf-8');
  if (aBuf.length !== bBuf.length) {
    crypto.timingSafeEqual(aBuf, aBuf);
    return false;
  }
  return crypto.timingSafeEqual(aBuf, bBuf);
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const cookies = parseCookies(req.headers.cookie);
  const session = verifySessionToken(cookies[SESSION_COOKIE]);
  if (!session) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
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

function slugifyId(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  const suffix = crypto.randomBytes(2).toString('hex');
  return `${base || 'dish'}-${suffix}`;
}

function validateProductPayload(body: Record<string, unknown>): {
  product?: Omit<ProductSeed, 'id'>;
  fieldErrors?: Record<string, string>;
} {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const tamilName = typeof body.tamilName === 'string' ? body.tamilName.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const dietary = typeof body.dietary === 'string' ? body.dietary.trim() : '';
  const priceNum = Number(body.priceInr);
  const spiceLevel = typeof body.spiceLevel === 'string' ? body.spiceLevel.trim() : 'Medium';
  const regionNote = typeof body.regionNote === 'string' ? body.regionNote.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const image = typeof body.image === 'string' ? body.image.trim() : '';
  const imageAlt =
    typeof body.imageAlt === 'string' && body.imageAlt.trim()
      ? body.imageAlt.trim()
      : `${name} — Pasi Virundhu`;
  const pairing = typeof body.pairing === 'string' ? body.pairing.trim() : '';

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = 'Product name must be at least 2 characters.';
  }
  if (!VALID_CATEGORIES.includes(category as (typeof VALID_CATEGORIES)[number])) {
    fieldErrors.category = 'Please select a valid category.';
  }
  if (!VALID_DIETARY.includes(dietary as (typeof VALID_DIETARY)[number])) {
    fieldErrors.dietary = 'Please select Veg, Non-Veg, or Egg.';
  }
  if (!Number.isFinite(priceNum) || priceNum <= 0 || priceNum > 50000) {
    fieldErrors.priceInr = 'Price must be a positive number (₹1 – ₹50,000).';
  }
  if (!VALID_SPICE.includes(spiceLevel as (typeof VALID_SPICE)[number])) {
    fieldErrors.spiceLevel = 'Spice level must be Mild, Medium, or Fiery.';
  }
  if (description.length < 5) {
    fieldErrors.description = 'Please enter a short description (at least 5 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  return {
    product: {
      name,
      tamilName,
      category: category as ProductSeed['category'],
      dietary: dietary as ProductSeed['dietary'],
      priceInr: Math.round(priceNum),
      spiceLevel: spiceLevel as ProductSeed['spiceLevel'],
      regionNote:
        regionNote || `${dietary === 'veg' ? 'Veg' : 'Non-Veg'} · Cloud Kitchen Special`,
      description,
      image,
      imageAlt,
      pairing: pairing || 'Packed fresh with banana leaf',
    },
  };
}

async function startServer(): Promise<void> {
  ensureStorage();
  const app = express();
  app.use(express.json({ limit: '4mb' }));
  app.use('/uploads', express.static(UPLOADS_DIR));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  // Public products menu endpoint
  app.get('/api/products', (_req: Request, res: Response) => {
    res.json({ products: readProducts() });
  });

  // Public pre-order creation
  app.post('/api/reservations', (req: Request, res: Response) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const date = typeof body.date === 'string' ? body.date.trim() : '';
    const time = typeof body.time === 'string' ? body.time.trim() : '';
    const deliveryAddress =
      typeof body.deliveryAddress === 'string' ? body.deliveryAddress.trim().slice(0, 300) : '';
    const specialRequests =
      typeof body.specialRequests === 'string' ? body.specialRequests.trim().slice(0, 500) : '';

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const catalog = readProducts();
    const catalogById = new Map(catalog.map((p) => [p.id, p]));
    const resolvedItems: OrderItemRecord[] = [];
    for (const raw of rawItems) {
      if (!raw || typeof raw !== 'object') continue;
      const itemId = typeof raw.id === 'string' ? raw.id.trim() : '';
      const qty = Number(raw.quantity);
      const product = catalogById.get(itemId);
      if (product && Number.isInteger(qty) && qty >= 1 && qty <= 50) {
        resolvedItems.push({
          id: product.id,
          name: product.name,
          priceInr: product.priceInr,
          quantity: qty,
          lineTotal: product.priceInr * qty,
        });
      }
    }

    const totalQty = resolvedItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = resolvedItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const guestsNum =
      resolvedItems.length > 0 ? totalQty : Number(body.guests || 1);

    const fieldErrors: Record<string, string> = {};

    if (name.length < 2) {
      fieldErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!isValidPhone(phone)) {
      fieldErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (resolvedItems.length === 0 && (!Number.isInteger(guestsNum) || guestsNum < 1 || guestsNum > 100)) {
      fieldErrors.guests = 'Portions must be between 1 and 100 servings.';
    }
    if (!isValidDateString(date)) {
      fieldErrors.date = 'Please select today or a future date.';
    }
    if (!time) {
      fieldErrors.time = 'Please choose a delivery time slot.';
    }
    if (resolvedItems.length > 0 && deliveryAddress.length < 6) {
      fieldErrors.deliveryAddress = 'Please enter your delivery address (door no, street, area).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted pre-order details.',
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
      deliveryAddress,
      orderMode: 'delivery',
      items: resolvedItems,
      totalAmount,
      specialRequests,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    const existing = readReservations();
    existing.push(record);
    writeReservations(existing);

    res.status(201).json({ reservation: record });
  });

  // Public pre-order lookup by reference code
  app.get('/api/reservations/:code', (req: Request, res: Response) => {
    const code = String(req.params.code || '').trim().toUpperCase();
    if (!code) {
      res.status(400).json({ error: 'Confirmation code is required.' });
      return;
    }
    const existing = readReservations();
    const found = existing.find((item) => item.confirmationCode.toUpperCase() === code);
    if (!found) {
      res.status(404).json({ error: 'No pre-order found with that reference code.' });
      return;
    }
    res.json({ reservation: found });
  });

  // Public newsletter subscribe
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

  // ---------------- Admin Authentication ----------------
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!safeEqualString(username, ADMIN_USER) || !safeEqualString(password, ADMIN_PASS)) {
      res.status(401).json({ error: 'Invalid admin username or password.' });
      return;
    }

    const token = signSessionToken(username);
    res.setHeader(
      'Set-Cookie',
      `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Path=/; Max-Age=${Math.floor(
        SESSION_TTL_MS / 1000
      )}; SameSite=Lax`
    );
    res.json({ authenticated: true, username });
  });

  app.post('/api/admin/logout', (_req: Request, res: Response) => {
    res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`);
    res.json({ authenticated: false });
  });

  app.get('/api/admin/me', (req: Request, res: Response) => {
    const cookies = parseCookies(req.headers.cookie);
    const session = verifySessionToken(cookies[SESSION_COOKIE]);
    if (!session) {
      res.status(401).json({ authenticated: false });
      return;
    }
    res.json({ authenticated: true, username: session.user });
  });

  // ---------------- Admin Pre-Orders Management ----------------
  app.get('/api/admin/reservations', requireAdmin, (_req: Request, res: Response) => {
    const list = readReservations().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    res.json({ reservations: list });
  });

  app.patch('/api/admin/reservations/:code', requireAdmin, (req: Request, res: Response) => {
    const code = String(req.params.code || '').trim().toUpperCase();
    const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';
    if (!VALID_STATUSES.includes(status as OrderStatus)) {
      res.status(400).json({ error: 'Invalid pre-order status.' });
      return;
    }

    const list = readReservations();
    const index = list.findIndex((item) => item.confirmationCode.toUpperCase() === code);
    if (index === -1) {
      res.status(404).json({ error: 'Pre-order not found.' });
      return;
    }

    list[index] = { ...list[index], status: status as OrderStatus };
    writeReservations(list);
    res.json({ reservation: list[index] });
  });

  app.delete('/api/admin/reservations/:code', requireAdmin, (req: Request, res: Response) => {
    const code = String(req.params.code || '').trim().toUpperCase();
    const list = readReservations();
    const next = list.filter((item) => item.confirmationCode.toUpperCase() !== code);
    if (next.length === list.length) {
      res.status(404).json({ error: 'Pre-order not found.' });
      return;
    }
    writeReservations(next);
    res.json({ deleted: true, confirmationCode: code });
  });

  // ---------------- Admin Product CRUD & Upload ----------------
  app.post('/api/admin/products', requireAdmin, (req: Request, res: Response) => {
    const { product, fieldErrors } = validateProductPayload((req.body ?? {}) as Record<string, unknown>);
    if (!product || fieldErrors) {
      res.status(400).json({ error: 'Please fix the highlighted product fields.', fieldErrors });
      return;
    }

    const products = readProducts();
    const created: ProductSeed = {
      id: slugifyId(product.name),
      ...product,
    };
    products.push(created);
    writeProducts(products);
    res.status(201).json({ product: created, products });
  });

  app.put('/api/admin/products/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '').trim();
    const products = readProducts();
    const index = products.findIndex((item) => item.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }

    const { product, fieldErrors } = validateProductPayload((req.body ?? {}) as Record<string, unknown>);
    if (!product || fieldErrors) {
      res.status(400).json({ error: 'Please fix the highlighted product fields.', fieldErrors });
      return;
    }

    const updated: ProductSeed = { id, ...product };
    products[index] = updated;
    writeProducts(products);
    res.json({ product: updated, products });
  });

  app.delete('/api/admin/products/:id', requireAdmin, (req: Request, res: Response) => {
    const id = String(req.params.id || '').trim();
    const products = readProducts();
    const next = products.filter((item) => item.id !== id);
    if (next.length === products.length) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    writeProducts(next);
    res.json({ deleted: true, id, products });
  });

  app.post('/api/admin/upload', requireAdmin, (req: Request, res: Response) => {
    const dataUrl = typeof req.body?.imageData === 'string' ? req.body.imageData : '';
    const match = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) {
      res.status(400).json({ error: 'Please upload a valid PNG, JPG, or WEBP image.' });
      return;
    }

    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const buffer = Buffer.from(match[2], 'base64');
    if (buffer.byteLength > 2.5 * 1024 * 1024) {
      res.status(400).json({ error: 'Image file size must be under 2.5 MB.' });
      return;
    }

    const filename = `dish_${Date.now()}_${crypto.randomBytes(3).toString('hex')}.${ext}`;
    const targetPath = path.join(UPLOADS_DIR, filename);
    fs.writeFileSync(targetPath, buffer);
    res.status(201).json({ url: `/uploads/${filename}` });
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
