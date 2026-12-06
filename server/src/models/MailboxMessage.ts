import mongoose, { type InferSchemaType } from 'mongoose';

const mailboxMessageSchema = new mongoose.Schema(
  {
    emailRef: {
      type: String,
      required: true,
      index: true,
    },
    channel: {
      type: String,
      enum: ['Email', 'SMS'],
      required: true,
      default: 'Email',
      index: true,
    },
    from: {
      type: String,
      required: true,
    },
    to: {
      type: [String],
      required: true,
      index: true,
    },
    subject: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      default: '',
    },
    html: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    collection: 'mailbox_messages',
  },
);

// Auto-expire captured sandbox messages after 7 days
mailboxMessageSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 7 });

export type MailboxMessage = InferSchemaType<typeof mailboxMessageSchema>;

export const MailboxMessageModel =
  mongoose.models.MailboxMessage ??
  mongoose.model<MailboxMessage>('MailboxMessage', mailboxMessageSchema);
