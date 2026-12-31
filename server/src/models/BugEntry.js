import mongoose from 'mongoose';

const bugEntrySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    stack: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    errorSignature: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    reproSteps: {
      type: String,
      default: '',
      maxlength: 4000,
    },
    reproSnippet: {
      type: String,
      default: '',
      maxlength: 8000,
    },
    rootCause: {
      type: String,
      required: true,
      maxlength: 3000,
    },
    fixSummary: {
      type: String,
      required: true,
      maxlength: 4000,
    },
    failedAttempts: {
      type: String,
      default: '',
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: ['Suspected', 'Verified Fix', 'Regression Risk'],
      default: 'Suspected',
    },
    severity: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium',
    },
    tags: {
      type: [String],
      default: [],
      set: (arr) =>
        [...new Set(arr.map((t) => String(t).trim().toLowerCase()).filter(Boolean))].slice(0, 10),
    },
    hitCount: {
      type: Number,
      default: 1,
      min: 1,
    },
    lastHitAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

bugEntrySchema.index({ title: 'text', errorSignature: 'text', rootCause: 'text', fixSummary: 'text' });
bugEntrySchema.index({ tags: 1, status: 1, updatedAt: -1 });

export const BugEntry = mongoose.model('BugEntry', bugEntrySchema);