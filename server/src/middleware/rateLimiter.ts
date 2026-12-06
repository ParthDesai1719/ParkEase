import rateLimit from 'express-rate-limit';
import type mongoose from 'mongoose';
import { RoleModel, type Role } from '../models/Role.js';
import { UserModel, type User } from '../models/User.js';
import { AppError } from '../utils/AppError.js';

async function isAdminOtpRequest(reqBody: Record<string, unknown> | undefined): Promise<boolean> {
  try {
    if (!reqBody) return false;
    const email = typeof reqBody.email === 'string' ? reqBody.email.trim().toLowerCase() : null;
    const rawMobile =
      typeof reqBody.mobileNumber === 'string'
        ? reqBody.mobileNumber.trim().replace(/[\s-]/g, '')
        : null;
    const mobile = rawMobile ? (rawMobile.startsWith('+91') ? rawMobile : `+91${rawMobile}`) : null;

    if (!email && !mobile) return false;
    const UserMod = UserModel as unknown as mongoose.Model<User>;
    const user = await UserMod.findOne(email ? { email } : { mobileNumber: mobile })
      .select('roleId')
      .lean()
      .exec();
    if (!user?.roleId) return false;

    const RoleMod = RoleModel as unknown as mongoose.Model<Role>;
    const role = await RoleMod.findById(user.roleId).select('roleCode').lean().exec();
    return role?.roleCode === 'ADMIN';
  } catch {
    return false;
  }
}

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 30, // limit each IP to 30 requests per windowMs for auth routes
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(new AppError('Too many requests. Please try again later.', 429, 'E030'));
  },
});

export const otpRateLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 10, // max 10 OTP requests per 5 minutes per IP (bypassed for ADMIN)
  standardHeaders: true,
  legacyHeaders: false,
  skip: async (req) => isAdminOtpRequest(req.body as Record<string, unknown> | undefined),
  handler: (_req, _res, next) => {
    next(
      new AppError(
        'Too many OTP attempts. Please wait a few minutes before trying again.',
        429,
        'E030',
      ),
    );
  },
});
