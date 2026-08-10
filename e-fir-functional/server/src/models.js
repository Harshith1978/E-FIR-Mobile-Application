import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  phone: { type: String, required: true, unique: true, trim: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true });

const reportSchema = new mongoose.Schema({
  reference: { type: String, required: true, unique: true, index: true },
  citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true, trim: true },
  occurredAt: { type: String, required: true, trim: true },
  locationLabel: { type: String, required: true, trim: true },
  coordinates: { latitude: Number, longitude: Number },
  description: { type: String, required: true, trim: true, maxlength: 4000 },
  evidence: [{ filename: String, originalName: String, mimeType: String, size: Number }],
  status: { type: String, enum: ['Received & under review', 'Assigned to local station', 'Closed'], default: 'Received & under review' },
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
export const Report = mongoose.model('Report', reportSchema);
