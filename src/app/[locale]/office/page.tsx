import Image from "next/image";
import connectDB from "@/lib/mongodb";
import Team from "@/models/Team";
import { getTranslations } from "next-intl/server";

interface PageProps {
  params: Promise<{ locale: string }>;
}

async function getTeamMembers() {
  try {
    await connectDB();
    const members = await Team.find().lean();
    return JSON.parse(JSON.stringify(members));
  } catch {
    return [];
  }
}

export default async function OfficePage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("nav");
  const members = await getTeamMembers();

  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "5rem" }}>
      {/* Hero section */}
      <section style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
        <div className="container-main">
          <p className="label-tag" style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
            {t("office")} {"// ALGIERS — LONDON — DUBAI"}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "flex-end" }}>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem, 6vw, 80px)", fontWeight: 400, color: "#fff", lineHeight: 1.05 }}>
              A collective of <br /><span style={{ fontStyle: "italic" }}>visionaries.</span>
            </h1>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, maxWidth: "500px" }}>
              Our practice is built on a foundation of diverse disciplines converging to solve complex spatial challenges. We blend local heritage with global innovations to create timeless architecture.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section style={{ paddingBottom: "8rem" }}>
        <div className="container-main">
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "4rem" }}>
            {members.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Team profiles are currently being updated.</p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "3rem 2rem" }}>
                {members.map((member: { _id: string, name: string, image: string, role: Record<string, string>, bio: Record<string, string> }) => {
                  const role = member.role[locale] ?? member.role.en;
                  const bio = member.bio[locale] ?? member.bio.en;
                  
                  return (
                    <div key={member._id} style={{ display: "flex", flexDirection: "column" }}>
                      <div style={{ position: "relative", width: "100%", aspectRatio: "3/4", marginBottom: "1.5rem", overflow: "hidden" }}>
                        <Image 
                          src={member.image || "https://images.unsplash.com/photo-1544253106-cf4c1341ddcf?w=500&q=80"} 
                          alt={member.name} 
                          fill 
                          sizes="(max-width: 768px) 100vw, 33vw"
                          style={{ objectFit: "cover", filter: "grayscale(100%)", transition: "filter 0.4s" }}
                        />
                      </div>
                      <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "1.1rem", color: "#fff", marginBottom: "0.25rem" }}>
                        {member.name}
                      </h3>
                      <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--theme-accent)", marginBottom: "1rem" }}>
                        {role}
                      </p>
                      <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>
                        {bio}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
