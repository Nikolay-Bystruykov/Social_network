import { Schema, Document } from 'mongoose';

export interface User {
  username: string;
  email: string;
  password: string;
  followers?: string[];
  following?: string[];
}

export type UserDocument = User & Document;

export const UserSchema = new Schema({
  username: String,
  email: String,
  password: String,
  followers: {
    type: [String],
    default: [],
  },
  following: {
    type: [String],
    default: [],
  },
});