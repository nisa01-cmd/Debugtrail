import mongoose from 'mongoose';

const checklistTemplateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    tag: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    steps: {
      type: [String],
      default: [],
      validate: [(arr) => arr.length > 0 && arr.length <= 20, 'Provide 1 to 20 checklist steps'],
    },
  },
  { timestamps: true }
);

export const ChecklistTemplate = mongoose.model('ChecklistTemplate', checklistTemplateSchema);