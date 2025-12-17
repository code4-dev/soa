import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, required: true, trim: true },
    role: {
      type: String,
      enum: ['admin', 'user'],
      default: 'user',
    },
    password: { type: String, required: true, select: false },
  },
  { timestamps: true }
);

userSchema.methods.toSafeObject = function toSafeObject() {
  const { password, __v, ...rest } = this.toObject();
  return rest;
};

export default mongoose.model('User', userSchema);
