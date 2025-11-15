import mongoose, { Schema, Document } from 'mongoose';
import { userDocument } from '@models/user-models/user.model';

export interface baseDocument extends Document {
  status: string;
  isDeleted: boolean;
  userUpdatedDate: Date;
  userUpdatedBy: mongoose.Types.ObjectId | userDocument;
  createdBy: mongoose.Types.ObjectId | userDocument;
  updatedBy: mongoose.Types.ObjectId | userDocument;
  deletedBy: mongoose.Types.ObjectId | userDocument;
  deletedAt: Date;
  isDefault: boolean;
}

export const baseSchema = new Schema<baseDocument>(
  {
    status: { type: String },
    isDeleted: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    userUpdatedDate: { type: Date },
    userUpdatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    deletedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    deletedAt: { type: Date },
    isDefault: { type: Boolean, default: true },
  },
  { timestamps: true },
);
