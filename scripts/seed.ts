import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env.local") });

// Minimal Schema Definitions for seeding
const ProjectSchema = new mongoose.Schema({
  slug: String,
  title: Object,
  location: Object,
  description: Object,
  category: String,
  typology: String,
  size: String,
  sustainability: String,
  images: [String],
  tags: [String],
  status: String,
  year: Number,
  featured: Boolean,
  published: Boolean,
});

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  hashedPassword: String,
  role: String,
});

const ServiceSchema = new mongoose.Schema({
  slug: String,
  title: Object,
  description: Object,
  icon: String,
  order: Number,
});

const TeamSchema = new mongoose.Schema({
  name: String,
  role: Object,
  bio: Object,
  image: String,
  socialLinks: Object,
});

const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Service = mongoose.models.Service || mongoose.model("Service", ServiceSchema);
const Team = mongoose.models.Team || mongoose.model("Team", TeamSchema);

async function seed() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI not found in .env.local");
    process.exit(1);
  }

  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);

    // Seed Admin User
    const existingAdmin = await User.findOne({ email: process.env.ADMIN_EMAIL || "admin@s-arch.com" });
    if (!existingAdmin) {
      const email = process.env.ADMIN_EMAIL || "admin@s-arch.com";
      const hashedPassword = process.env.ADMIN_PASSWORD_HASH || await bcrypt.hash("admin123", 12);
      await User.create({
        name: "Super Admin",
        email,
        hashedPassword,
        role: "super-admin",
      });
      console.log(`✅ Created default admin (${email})`);
    } else {
      console.log("⏭️ Admin already exists, skipping...");
    }

    // Seed Projects (6 requested)
    await Project.deleteMany({});
    const projects = [
      {
        slug: "setif-cultural-center",
        title: { en: "Sétif Cultural Center", ar: "مركز سطيف الثقافي", fr: "Centre Culturel de Sétif" },
        location: { en: "Sétif, Algeria", ar: "سطيف، الجزائر", fr: "Sétif, Algérie" },
        description: { en: "A bold brutalist cultural hub celebrating regional heritage.", ar: "مركز ثقافي جريء يحتفي بالتراث الإقليمي.", fr: "Un centre culturel audacieux célébrant le patrimoine régional." },
        images: ["https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=800&q=80"],
        tags: ["Cultural", "Heritage", "Public"],
        category: "Cultural",
        typology: "Civic",
        size: "Large",
        sustainability: "Net-Zero",
        status: "Completed",
        year: 2024,
        featured: true,
        published: true,
      },
      {
        slug: "algiers-business-tower",
        title: { en: "Algiers Business Tower", ar: "برج أعمال الجزائر", fr: "Tour d'Affaires d'Alger" },
        location: { en: "Algiers, Algeria", ar: "الجزائر العاصمة، الجزائر", fr: "Alger, Algérie" },
        description: { en: "A modern commercial skyscraper in the heart of the business district.", ar: "ناطحة سحاب تجارية حديثة في قلب الحي التجاري.", fr: "Un gratte-ciel commercial moderne au cœur du quartier des affaires." },
        images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"],
        tags: ["Commercial", "High-Rise", "Glass"],
        category: "Commercial",
        typology: "Office",
        size: "Mega",
        sustainability: "LEED Platinum",
        status: "Completed",
        year: 2023,
        featured: true,
        published: true,
      },
      {
        slug: "desert-heritage-museum",
        title: { en: "Desert Heritage Museum", ar: "متحف التراث الصحراوي", fr: "Musée du Patrimoine Oasien" },
        location: { en: "Ghardaia, Algeria", ar: "غرداية، الجزائر", fr: "Ghardaïa, Algérie" },
        description: { en: "Earth architecture adapting vernacular techniques to modern standards.", ar: "عمارة ترابية تكيف التقنيات التقليدية مع المعايير الحديثة.", fr: "Architecture de terre adaptant les techniques vernaculaires aux normes modernes." },
        images: ["https://images.unsplash.com/photo-1574360640381-8b0124874b21?w=800&q=80"],
        tags: ["Museum", "Desert", "Vernacular"],
        category: "Cultural",
        typology: "Museum",
        size: "Medium",
        sustainability: "Passive",
        status: "In Progress",
        year: 2025,
        featured: true,
        published: true,
      },
      {
        slug: "oran-luxury-residences",
        title: { en: "Oran Luxury Residences", ar: "مساكن وهران الفاخرة", fr: "Résidences de Luxe d'Oran" },
        location: { en: "Oran, Algeria", ar: "وهران، الجزائر", fr: "Oran, Algérie" },
        description: { en: "Exclusive waterfront apartments with panoramic Mediterranean views.", ar: "شقق حصرية على الواجهة البحرية مع إطلالات بانورامية على البحر الأبيض المتوسط.", fr: "Appartements exclusifs en bord de mer avec vue panoramique sur la Méditerranée." },
        images: ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"],
        tags: ["Residential", "Luxury", "Waterfront"],
        category: "Residential",
        typology: "Housing",
        size: "Large",
        sustainability: "Standard",
        status: "Completed",
        year: 2022,
        featured: false,
        published: true,
      },
      {
        slug: "constantine-civic-hub",
        title: { en: "Constantine Civic Hub", ar: "المركز المدني لقسنطينة", fr: "Pôle Civique de Constantine" },
        location: { en: "Constantine, Algeria", ar: "قسنطينة، الجزائر", fr: "Constantine, Algérie" },
        description: { en: "A suspended municipal complex honoring the city's dramatic topography.", ar: "مجمع بلدي معلق يكرم التضاريس الدرامية للمدينة.", fr: "Un complexe municipal suspendu honorant la topographie dramatique de la ville." },
        images: ["https://images.unsplash.com/photo-1541888086-218074d436a5?w=800&q=80"],
        tags: ["Civic", "Topography", "Bridge"],
        category: "Civic",
        typology: "Government",
        size: "Mega",
        sustainability: "Net-Zero",
        status: "Concept",
        year: 2026,
        featured: true,
        published: true,
      },
      {
        slug: "mediterranean-hotel",
        title: { en: "Mediterranean Hotel", ar: "فندق المتوسط", fr: "Hôtel Méditerranéen" },
        location: { en: "Annaba, Algeria", ar: "عنابة، الجزائر", fr: "Annaba, Algérie" },
        description: { en: "A premier hospitality destination blending modern comfort with local aesthetics.", ar: "وجهة ضيافة متميزة تمزج بين الراحة الحديثة والجماليات المحلية.", fr: "Une destination hôtelière de premier plan alliant confort moderne et esthétique locale." },
        images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"],
        tags: ["Hospitality", "Resort", "Coastal"],
        category: "Hospitality",
        typology: "Hotel",
        size: "Large",
        sustainability: "WELL Certified",
        status: "In Progress",
        year: 2025,
        featured: true,
        published: true,
      }
    ];

    await Project.insertMany(projects);
    console.log(`✅ Seeded ${projects.length} new projects.`);

    // Seed Services (8 requested)
    await Service.deleteMany({});
    const services = [
      { slug: "architectural-design", title: { en: "Architectural Design", ar: "التصميم المعماري", fr: "Conception Architecturale" } },
      { slug: "ai-parametric-design", title: { en: "AI & Parametric Design", ar: "تصميم الذكاء الاصطناعي والبارامتري", fr: "Conception IA & Paramétrique" } },
      { slug: "bim-digital-twin", title: { en: "BIM & Digital Twin", ar: "نمذجة معلومات البناء والتوأم الرقمي", fr: "BIM & Jumeau Numérique" } },
      { slug: "structural-engineering", title: { en: "Structural Engineering", ar: "الهندسة الإنشائية", fr: "Ingénierie Structurelle" } },
      { slug: "interior-design", title: { en: "Interior Design", ar: "التصميم الداخلي", fr: "Design d'Intérieur" } },
      { slug: "construction-supervision", title: { en: "Construction Supervision", ar: "الإشراف على البناء", fr: "Supervision de la Construction" } },
      { slug: "urban-planning", title: { en: "Urban Planning", ar: "التخطيط الحضري", fr: "Urbanisme" } },
      { slug: "vr-ar-visualization", title: { en: "VR/AR Visualization", ar: "الواقع الافتراضي/المعزز للرؤية", fr: "Visualisation VR/AR" } },
    ].map((s, i) => ({
      ...s,
      order: i + 1,
      description: { en: "Professional service tier.", ar: "مستوى الخدمة الاحترافية.", fr: "Niveau de service professionnel." },
      icon: "cube"
    }));

    await Service.insertMany(services);
    console.log(`✅ Seeded ${services.length} services.`);

    // Seed Team (3 requested)
    await Team.deleteMany({});
    const team = [
      {
        name: "Studio Director",
        role: { en: "Studio Director", ar: "مدير الاستوديو", fr: "Directeur de Studio" },
        bio: { en: "Lead operations and architectural vision.", ar: "قيادة العمليات والرؤية المعمارية.", fr: "Dirige les opérations et la vision architecturale." },
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
        socialLinks: { linkedin: "#" }
      },
      {
        name: "Lead Designer",
        role: { en: "Lead Designer", ar: "المصمم الرئيسي", fr: "Designer Principal" },
        bio: { en: "Pioneering generative and parametric design pipelines.", ar: "ريادة مسارات التصميم التوليدي والبارامتري.", fr: "Pionnier des pipelines de conception générative et paramétrique." },
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80",
        socialLinks: { linkedin: "#" }
      },
      {
        name: "BIM Specialist",
        role: { en: "BIM Specialist", ar: "أخصائي نمذجة معلومات البناء", fr: "Spécialiste BIM" },
        bio: { en: "Managing digital twin architectures and conflict resolution.", ar: "إدارة هياكل التوأم الرقمي وحل النزاعات.", fr: "Gestion des architectures de jumeaux numériques et résolution des conflits." },
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80",
        socialLinks: { linkedin: "#" }
      }
    ];

    await Team.insertMany(team);
    console.log(`✅ Seeded ${team.length} team members.`);

    console.log("Database seed complete! 🎉");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seed();
