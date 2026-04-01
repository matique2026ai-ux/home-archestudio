import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0a0a08", color: "#fff", fontFamily: "Inter, sans-serif" }}>
        <div style={{ display: "flex", minHeight: "100vh" }}>
          {/* Sidebar */}
          <aside
            style={{
              width: "240px",
              background: "#111110",
              borderRight: "1px solid rgba(255,255,255,0.06)",
              padding: "2rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              flexShrink: 0,
            }}
          >
            <div style={{ marginBottom: "2rem" }}>
              <p style={{ fontSize: "1rem", letterSpacing: "0.2em", fontFamily: "var(--font-serif, serif)", color: "#fff" }}>
                S—ARCH
              </p>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginTop: "0.25rem" }}>
                Admin Panel
              </p>
            </div>

            {[
              { href: "/admin", label: "Dashboard" },
              { href: "/admin/projects", label: "Projects" },
              { href: "/admin/services", label: "Services" },
              { href: "/admin/team", label: "Team" },
              { href: "/admin/inquiries", label: "Inquiries" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                style={{
                  display: "block",
                  padding: "0.6rem 0.75rem",
                  fontSize: "0.78rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                  borderRadius: "4px",
                  transition: "background 0.2s, color 0.2s",
                }}
              >
                {label}
              </a>
            ))}

            <div style={{ marginTop: "auto" }}>
              <a
                href="/api/auth/signout"
                style={{
                  display: "block",
                  padding: "0.6rem 0.75rem",
                  fontSize: "0.78rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  textDecoration: "none",
                }}
              >
                Sign Out
              </a>
            </div>
          </aside>

          {/* Main content */}
          <main style={{ flex: 1, padding: "2.5rem", overflow: "auto" }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
