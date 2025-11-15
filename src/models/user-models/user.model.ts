import mongoose from 'mongoose';
import { baseDocument, baseSchema } from '../lookup-models/base.model';
import { Role } from '@constants/development.enum';

export interface User extends baseDocument {
  email: string;
  password: string;
  name: string;
  role: Role;
}

export type userDocument = User & Document;

const userSchema = new mongoose.Schema<userDocument>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false, // Exclude password from query results by default
    // In a real application, ensure passwords are hashed before storage
  },
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100,
  },
  role: {
    type: String,
    enum: Object.values(Role),
    default: Role.User,
    required: true,
  },
});

userSchema.add(baseSchema);

export default mongoose.model<userDocument>('User', userSchema);
