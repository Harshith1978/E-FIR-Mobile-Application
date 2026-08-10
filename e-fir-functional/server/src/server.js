import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import { randomUUID } from 'node:crypto';
import { User, Report } from './models.js';
import { createToken, requireAuth } from './auth.js';

const app = express();
const PORT = Number(process.env.PORT || 4000);
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET must be set in .env');
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '1mb' }));

// Evidence is deliberately not served as a public folder. A production deployment
// should put these files in encrypted object storage and issue short-lived links
// only after an authorised officer/citizen access check.
const storage = multer.diskStorage({ destination: 'uploads/', filename: (_req, file, done) => done(null, `${randomUUID()}${path.extname(file.originalname)}`) });
const upload = multer({ storage, limits: { files: 5, fileSize: 10 * 1024 * 1024 }, fileFilter: (_req, file, done) => done(null, ['image/jpeg', 'image/png', 'application/pdf'].includes(file.mimetype)) });
const safeUser = user => ({ id: user._id, name: user.name, phone: user.phone });
const year = () => new Date().getFullYear();
const reference = () => `EFIR-${year()}-${String(Date.now()).slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.post('/api/auth/register', async (req, res, next) => {
  try {
    const { name, phone, password } = req.body;
    if (!name || !phone || !password || password.length < 8) return res.status(400).json({ message: 'Name, phone and a password of at least 8 characters are required.' });
    if (await User.exists({ phone })) return res.status(409).json({ message: 'An account already exists with this phone number.' });
    const user = await User.create({ name, phone, passwordHash: await bcrypt.hash(password, 12) });
    return res.status(201).json({ token: createToken(user), user: safeUser(user) });
  } catch (error) { next(error); }
});
app.post('/api/auth/login', async (req, res, next) => {
  try {
    const user = await User.findOne({ phone: req.body.phone });
    if (!user || !(await bcrypt.compare(req.body.password || '', user.passwordHash))) return res.status(401).json({ message: 'Phone number or password is incorrect.' });
    return res.json({ token: createToken(user), user: safeUser(user) });
  } catch (error) { next(error); }
});
app.post('/api/reports', requireAuth, upload.array('evidence', 5), async (req, res, next) => {
  try {
    const { category, occurredAt, locationLabel, latitude, longitude, description } = req.body;
    if (![category, occurredAt, locationLabel, description].every(Boolean)) return res.status(400).json({ message: 'Please complete every required report field.' });
    const report = await Report.create({ reference: reference(), citizen: req.user.sub, category, occurredAt, locationLabel, coordinates: { latitude: Number(latitude) || undefined, longitude: Number(longitude) || undefined }, description, evidence: (req.files || []).map(f => ({ filename: f.filename, originalName: f.originalname, mimeType: f.mimetype, size: f.size })) });
    return res.status(201).json({ report });
  } catch (error) { next(error); }
});
app.get('/api/reports/:reference', requireAuth, async (req, res, next) => {
  try {
    const report = await Report.findOne({ reference: req.params.reference.toUpperCase(), citizen: req.user.sub }).select('-citizen');
    if (!report) return res.status(404).json({ message: 'No report was found with that reference number.' });
    return res.json({ report });
  } catch (error) { next(error); }
});
app.use((error, _req, res, _next) => { console.error(error); if (error instanceof multer.MulterError) return res.status(400).json({ message: error.code === 'LIMIT_FILE_SIZE' ? 'Each file must be 10 MB or smaller.' : error.message }); return res.status(500).json({ message: 'Something went wrong. Please try again.' }); });

mongoose.connect(process.env.MONGODB_URI).then(() => app.listen(PORT, () => console.log(`Suraksha API ready at http://localhost:${PORT}`))).catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
