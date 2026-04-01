import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ typology?: string; size?: string; sustainability?: string }>;
}

async function getProjects(filters: { typology?: string; size?: string; sustainability?: string }) {
  try {
    await connectDB();
    const query: Record<string, unknown> = { published: true };
    if (filters.typology) query.typology = filters.typology;
    if (filters.size) query.size = filters.size;
    if (filters.sustainability) query.sustainability = filters.sustainability;
    const projects = await Project.find(query).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(projects));
  } catch {
    return [];
  }
}

export default async function ProjectsPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const filters = await searchParams;
  const t = await getTranslations("sections");
  const projects = await getProjects(filters);

  return (
    <div className="section-light" style={{ minHeight: "100vh", paddingTop: "8rem", paddingBottom: "6rem" }}>
      <div className="container-main">
        <p className="label-tag" style={{ color: "var(--text-on-secondary)", opacity: 0.5, marginBottom: "1rem" }}>
          {t("portfolioTag")}
        </p>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontSize: "clamp(2.5rem, 6vw, 80px)",
            fontWeight: 400,
            color: "var(--text-dark)",
            marginBottom: "3rem",
          }}
        >
          {t("selectedWorks")}
        </h1>

        {/* Filter pills */}
        {(filters.typology || filters.size || filters.sustainability) && (
          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
            {Object.entries(filters).map(([key, val]) =>
              val ? (
                <span key={key} style={{ padding: "0.35rem 0.9rem", background: "var(--bg-muted)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-dark)" }}>
                  {val}
                </span>
              ) : null
            )}
            <Link href={`/${locale}/projects`} style={{ padding: "0.35rem 0.9rem", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-code)", textDecoration: "none", borderBottom: "1px solid var(--text-code)" }}>
              Clear filters
            </Link>
          </div>
        )}

        {projects.length === 0 ? (
          <p style={{ color: "var(--text-code)", fontSize: "0.9rem" }}>No projects match your criteria.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
            {projects.map((project: { _id: string; slug: string; title: Record<string, string>; location: Record<string, string>; images: string[] }) => {
              const title = project.title[locale] ?? project.title.en;
              const location = project.location[locale] ?? project.location.en;
              return (
                <Link key={project._id} href={`/${locale}/projects/${project.slug}`} style={{ textDecoration: "none" }}>
                  <div className="project-card" style={{ height: "420px" }}>
                    <Image src={project.images?.[0] || ""} alt={title} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                    <div className="project-card-overlay">
                      <p className="project-card-location">{location}</p>
                      <p className="project-card-title">{title}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
