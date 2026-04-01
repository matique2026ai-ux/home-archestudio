import { Schema, model, models } from "mongoose";

const LocalizedStringSchema = new Schema(
  { en: String, ar: String, fr: String },
  { _id: false }
);

const SocialLinksSchema = new Schema(
  {
    linkedin: String,
    twitter: String,
    instagram: String,
  },
  { _id: false }
);

const TeamSchema = new Schema(
  {
    name: { type: String, required: true },
    role: { type: LocalizedStringSchema, required: true },
    bio: { type: LocalizedStringSchema },
    image: { type: String },
    socialLinks: { type: SocialLinksSchema },
  },
  { timestamps: true }
);

export default models.Team || model("Team", TeamSchema);
