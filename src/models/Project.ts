import { Schema, model, models } from "mongoose";

const LocalizedStringSchema = new Schema(
  { en: String, ar: String, fr: String },
  { _id: false }
);

const ProjectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: LocalizedStringSchema, required: true },
    location: { type: LocalizedStringSchema, required: true },
    description: { type: LocalizedStringSchema },
    category: { type: String, default: "Architecture" },
    typology: { type: String, default: "Commercial" },
    size: { type: String, default: "Large" }, // Replaced scale
    sustainability: { type: String, default: "Standard" },
    images: [{ type: String }], // Array instead of imageUrl
    tags: [{ type: String }],
    status: { type: String, default: "Completed" },
    year: { type: Number },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default models.Project || model("Project", ProjectSchema);
