import { Schema, model, models } from "mongoose";

const InquirySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    message: { type: String, required: true },
    projectType: { type: String },
    budgetRange: { type: String },
    status: { type: String, enum: ["new", "read", "replied"], default: "new" },
    locale: { type: String, default: "en" },
  },
  { timestamps: true }
);

export default models.Inquiry || model("Inquiry", InquirySchema);
