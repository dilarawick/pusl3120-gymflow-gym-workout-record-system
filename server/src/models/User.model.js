//User accounts for Admins, Trainers and Members.
import mongoose from 'mongoose';

export const ROLES = ['Admin', 'Trainer', 'Member'];
export const STATUSES = ['Active', 'Inactive'];

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    phone: { type: String, default: '', trim: true, maxlength: 30 },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, required: true },
    status: { type: String, enum: STATUSES, default: 'Active' },
    
    tokenVersion: { type: Number, default: 0, select: false }
  },
  { timestamps: true }
);

// The only fields that are ever sent to the browser
userSchema.methods.toPublic = function toPublic() {
  const { id, name, email, phone, role, status, createdAt } = this;
  return { id, name, email, phone, role, status, createdAt };
};

export default mongoose.model('User', userSchema);
