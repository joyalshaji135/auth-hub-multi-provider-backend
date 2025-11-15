import mongoose, { Schema } from 'mongoose';
import { baseSchema, baseDocument } from '@models/lookup-models/base.model';
import { PortalEnvironment, Status } from '@constants/development.enum';

export interface Portal extends baseDocument {
  portalName: string;
  portalEnvironment: PortalEnvironment;
  portalNumber: number;
  portalPassword: string;
  portalStatus: Status;
  xApiKey: string;
  xAppVersion: string;
  xAppDeviceType: string;
  jwtToken: string;
}

export type portalDocument = Portal & Document;

const portalSchema: Schema<portalDocument> = new Schema({
  portalName: {
    type: String,
    required: true,
    unique: true,
  },
  portalEnvironment: {
    type: String,
    required: true,
    enum: Object.values(PortalEnvironment),
    unique: true,
  },
  portalNumber: {
    type: Number,
    required: true,
    unique: true,
  },
  portalPassword: {
    type: String,
    required: true,
  },
  portalStatus: {
    type: String,
    required: true,
    enum: Object.values(Status),
    default: Status.Active,
  },
  xApiKey: {
    type: String,
    required: true,
    unique: true,
  },
  xAppVersion: {
    type: String,
    required: true,
  },
  xAppDeviceType: {
    type: String,
    required: true,
  },
  jwtToken: {
    type: String,
    required: true,
  },
});

portalSchema.add(baseSchema);

export default mongoose.model<portalDocument>('Portal', portalSchema);
