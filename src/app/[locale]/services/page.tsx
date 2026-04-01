import connectDB from "@/lib/mongodb";
import Service from "@/models/Service";
import { getTranslations } from "next-intl/server";

interface PageProps {
  params: Promise<{ locale: string }>;
}

async function getServices() {
  try {
    await connectDB();
    const services = await Service.find().sort({ order: 1 }).lean();
    return JSON.parse(JSON.stringify(services));
  } catch {
    return [];
  }
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations("nav");
  const services = await getServices();

  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh", paddingTop: "5rem" }}>
      <section style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
        <div className="container-main">
          <p className="label-tag" style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
            {t("services")} {"// INTEGRATED EXCELLENCE"}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "flex-end", marginBottom: "4rem" }}>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem, 6vw, 80px)", fontWeight: 400, color: "#fff", lineHeight: 1.05 }}>
              Capabilities & <br /><span style={{ fontStyle: "italic" }}>Services.</span>
            </h1>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.8, maxWidth: "500px" }}>
              From initial generative design concepts to high-tech BIM implementation, our capabilities span the entire architectural lifecycle.
            </p>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "4rem" }}>
            {services.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Services list is currently being populated.</p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
                {services.map((service: { _id: string, icon: string, title: Record<string, string>, description: Record<string, string> }) => {
                  const title = service.title[locale] ?? service.title.en;
                  const description = service.description[locale] ?? service.description.en;
                  
                  return (
                    <div key={service._id} style={{ border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", padding: "2.5rem" }}>
                      {service.icon && (
                        <div style={{ fontSize: "1.5rem", color: "var(--theme-accent)", marginBottom: "2rem" }}>
                           <i className={`fa-solid fa-${service.icon}`}></i>
                        </div>
                      )}
                      <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", color: "#fff", marginBottom: "1rem", fontWeight: 400 }}>
                        {title}
                      </h3>
                      <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
                        {description}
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
