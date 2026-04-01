import { Schema, model, models } from "mongoose";

const LocalizedStringSchema = new Schema(
  { en: String, ar: String, fr: String },
  { _id: false }
);

const ServiceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: LocalizedStringSchema, required: true },
    description: { type: LocalizedStringSchema },
    icon: { type: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default models.Service || model("Service", ServiceSchema);
