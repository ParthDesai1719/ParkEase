import { Router } from 'express';
import mongoose from 'mongoose';
import { MailboxMessageModel, type MailboxMessage } from '../models/MailboxMessage.js';

const router = Router();
const MailboxModel = MailboxMessageModel as mongoose.Model<MailboxMessage>;

router.get('/', async (req, res, next) => {
  try {
    const channel = typeof req.query.channel === 'string' ? req.query.channel.trim() : 'ALL';
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const limitRaw = Number(req.query.limit || 60);
    const limit = Number.isFinite(limitRaw) ? Math.min(200, Math.max(1, limitRaw)) : 60;

    const filter: Record<string, unknown> = {};
    if (channel === 'Email' || channel === 'SMS') {
      filter.channel = channel;
    }
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [{ to: regex }, { subject: regex }, { text: regex }, { from: regex }];
    }

    const [messages, total] = await Promise.all([
      MailboxModel.find(filter).sort({ createdAt: -1 }).limit(limit).lean().exec(),
      MailboxModel.countDocuments(filter).exec(),
    ]);

    res.status(200).json({
      success: true,
      data: {
        messages,
        total,
      },
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/', async (_req, res, next) => {
  try {
    await MailboxModel.deleteMany({}).exec();
    res.status(200).json({
      success: true,
      message: 'Mailbox cleared.',
    });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (mongoose.Types.ObjectId.isValid(id)) {
      await MailboxModel.findByIdAndDelete(id).exec();
    }
    res.status(200).json({
      success: true,
      message: 'Message deleted.',
    });
  } catch (err) {
    next(err);
  }
});

export default router;
