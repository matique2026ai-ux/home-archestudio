import connectDB from "@/lib/mongodb";
import Project from "@/models/Project";
import Inquiry from "@/models/Inquiry";

async function getStats() {
  try {
    await connectDB();
    const [projectCount, inquiryCount, newInquiries] = await Promise.all([
      Project.countDocuments({ published: true }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "new" }),
    ]);
    return { projectCount, inquiryCount, newInquiries };
  } catch {
    return { projectCount: 0, inquiryCount: 0, newInquiries: 0 };
  }
}

const statCardStyle = {
  background: "#181816",
  border: "1px solid rgba(255,255,255,0.07)",
  padding: "1.75rem",
  borderRadius: "4px",
};

export default async function AdminDashboard() {
  const { projectCount, inquiryCount, newInquiries } = await getStats();

  const stats = [
    { label: "Published Projects", value: projectCount },
    { label: "Total Inquiries", value: inquiryCount },
    { label: "New Inquiries", value: newInquiries, highlight: newInquiries > 0 },
  ];

  return (
    <div>
      <h1 style={{ fontFamily: "var(--font-serif, serif)", fontSize: "2rem", fontWeight: 400, marginBottom: "2rem", color: "#fff" }}>
        Dashboard
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginBottom: "3rem" }}>
        {stats.map(({ label, value, highlight }) => (
          <div key={label} style={statCardStyle}>
            <p style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "0.75rem" }}>
              {label}
            </p>
            <p style={{ fontSize: "2.5rem", fontWeight: 300, color: highlight ? "#c46a45" : "#fff" }}>
              {value}
            </p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <a
          href="/admin/projects"
          style={{
            ...statCardStyle,
            display: "block",
            textDecoration: "none",
            cursor: "pointer",
            transition: "border-color 0.2s",
          }}
        >
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "0.5rem" }}>
            Quick Action
          </p>
          <p style={{ fontSize: "0.9rem", color: "#fff" }}>Manage Projects →</p>
        </a>
        <a
          href="/admin/inquiries"
          style={{
            ...statCardStyle,
            display: "block",
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          <p style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "0.5rem" }}>
            Quick Action
          </p>
          <p style={{ fontSize: "0.9rem", color: "#fff" }}>View Inquiries →</p>
        </a>
      </div>
    </div>
  );
}
