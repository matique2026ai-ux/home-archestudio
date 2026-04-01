import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

interface IProject {
  _id: string;
  slug: string;
  title: Record<string, string>;
  location: Record<string, string>;
  description: Record<string, string>;
  images: string[];
  category: string;
  typology: string;
  size: string;
  sustainability: string;
  tags: string[];
  status: string;
  year: number;
}

async function getProject(slug: string): Promise<IProject | null> {
  try {
    await connectDB();
    const project = await Project.findOne({ slug, published: true }).lean();
    if (!project) return null;
    return JSON.parse(JSON.stringify(project));
  } catch {
    return null;
  }
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const title = project.title[locale] ?? project.title.en;
  const location = project.location[locale] ?? project.location.en;
  const description = project.description?.[locale] ?? project.description?.en ?? "";

  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "5rem" }}>
      {/* Hero image */}
      <div style={{ position: "relative", height: "70vh", width: "100%", overflow: "hidden" }}>
        <Image
          src={project.images?.[0] || ""}
          alt={title}
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", filter: "grayscale(100%)" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(15,15,13,0.8) 100%)" }} />
        <div className="container-main" style={{ position: "absolute", bottom: "3rem", left: 0, right: 0 }}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "0.75rem" }}>
            {location}
          </p>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 5vw, 60px)", fontWeight: 400, color: "#fff", lineHeight: 1.1 }}>
            {title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="container-main" style={{ paddingTop: "4rem", paddingBottom: "6rem" }}>
        <div className="layout-project-detail">
          <div>
            {description && (
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.8 }}>
                {description}
              </p>
            )}
            {/* Gallery if multiple images exist */}
            {project.images?.length > 1 && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "4rem" }}>
                {project.images.slice(1).map((img, i) => (
                  <div key={i} style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
                    <Image src={img} alt={`${title} gallery ${i+1}`} fill sizes="50vw" style={{ objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[
              { label: "Category", value: project.category },
              { label: "Typology", value: project.typology },
              { label: "Size", value: project.size },
              { label: "Status", value: project.status },
              { label: "Tags", value: project.tags?.join(", ") },
              { label: "Sustainability", value: project.sustainability },
              { label: "Year", value: project.year?.toString() },
            ].map(({ label, value }) =>
              value ? (
                <div key={label}>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "0.25rem" }}>
                    {label}
                  </p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.9rem", color: "rgba(255,255,255,0.7)" }}>{value}</p>
                </div>
              ) : null
            )}
          </div>
        </div>

        <div style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <Link href={`/${locale}/projects`} style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", textDecoration: "none" }}>
            ← Back to Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
