"use client";

import { useState, useEffect } from "react";

interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  instagram?: string;
}

interface TeamMember {
  _id: string;
  name: string;
  role: { en: string; ar: string; fr: string };
  bio: { en: string; ar: string; fr: string };
  image: string;
  socialLinks: SocialLinks;
}

const inputStyle = {
  width: "100%",
  background: "#1a1a18",
  border: "1px solid rgba(255,255,255,0.08)",
  padding: "0.6rem 0.75rem",
  color: "#fff",
  fontSize: "0.85rem",
  outline: "none",
  borderRadius: "3px",
  fontFamily: "Inter, sans-serif",
  boxSizing: "border-box" as const,
};

const labelStyle = {
  display: "block",
  fontSize: "0.65rem",
  letterSpacing: "0.1em",
  textTransform: "uppercase" as const,
  color: "rgba(255,255,255,0.35)",
  marginBottom: "0.4rem",
};

const defaultForm: Omit<TeamMember, "_id"> = {
  name: "",
  role: { en: "", ar: "", fr: "" },
  bio: { en: "", ar: "", fr: "" },
  image: "",
  socialLinks: { linkedin: "", twitter: "", instagram: "" },
};

export default function AdminTeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchTeam = async () => {
    const res = await fetch("/api/team");
    if (res.ok) setTeam(await res.json());
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const url = editingId ? `/api/team/${editingId}` : "/api/team";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMessage(editingId ? "Team member updated!" : "Team member added!");
        setShowForm(false);
        setEditingId(null);
        setForm(defaultForm);
        fetchTeam();
      } else {
        const err = await res.json();
        setMessage(err.error || "Error saving member");
      }
    } catch {
      setMessage("Network error");
    }
    setLoading(false);
  };

  const handleEdit = (member: TeamMember) => {
    setEditingId(member._id);
    setForm({
      name: member.name,
      role: member.role || { en: "", ar: "", fr: "" },
      bio: member.bio || { en: "", ar: "", fr: "" },
      image: member.image || "",
      socialLinks: member.socialLinks || { linkedin: "", twitter: "", instagram: "" },
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this team member?")) return;
    await fetch(`/api/team/${id}`, { method: "DELETE" });
    fetchTeam();
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", fontWeight: 400, color: "#fff" }}>
          Team
        </h1>
        <button
          onClick={() => { setShowForm(!showForm); setEditingId(null); setForm(defaultForm); }}
          style={{
            padding: "0.7rem 1.5rem",
            background: showForm ? "transparent" : "#fff",
            color: showForm ? "rgba(255,255,255,0.5)" : "#000",
            border: "1px solid rgba(255,255,255,0.2)",
            cursor: "pointer",
            fontSize: "0.7rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {showForm ? "Cancel" : "+ Add Member"}
        </button>
      </div>

      {message && (
        <p style={{ padding: "0.75rem", background: "#1a1a18", color: "#c46a45", fontSize: "0.8rem", marginBottom: "1.5rem", border: "1px solid rgba(196,106,69,0.2)" }}>
          {message}
        </p>
      )}

      {/* Form */}
      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "#141412", border: "1px solid rgba(255,255,255,0.07)", padding: "2rem", marginBottom: "2rem", display: "grid", gap: "1.25rem" }}>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: "1.2rem", fontWeight: 400, color: "#fff", marginBottom: "0.5rem" }}>
            {editingId ? "Edit Member" : "New Team Member"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input style={inputStyle} value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required placeholder="Zaha Hadid" />
            </div>
            <div>
              <label style={labelStyle}>Profile Image URL</label>
              <input style={inputStyle} value={form.image} onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Role / Title (EN / AR / FR)</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              <input style={inputStyle} placeholder="Lead Architect" value={form.role.en} onChange={(e) => setForm((f) => ({ ...f, role: { ...f.role, en: e.target.value } }))} required />
              <input style={inputStyle} placeholder="كبير المهندسين" value={form.role.ar} onChange={(e) => setForm((f) => ({ ...f, role: { ...f.role, ar: e.target.value } }))} />
              <input style={inputStyle} placeholder="Architecte Principal" value={form.role.fr} onChange={(e) => setForm((f) => ({ ...f, role: { ...f.role, fr: e.target.value } }))} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Biography (EN / AR / FR)</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }} placeholder="English" value={form.bio.en} onChange={(e) => setForm((f) => ({ ...f, bio: { ...f.bio, en: e.target.value } }))} />
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }} placeholder="العربية" value={form.bio.ar} onChange={(e) => setForm((f) => ({ ...f, bio: { ...f.bio, ar: e.target.value } }))} />
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }} placeholder="Français" value={form.bio.fr} onChange={(e) => setForm((f) => ({ ...f, bio: { ...f.bio, fr: e.target.value } }))} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Social Links</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              <input style={inputStyle} placeholder="LinkedIn URL" value={form.socialLinks.linkedin || ""} onChange={(e) => setForm((f) => ({ ...f, socialLinks: { ...f.socialLinks, linkedin: e.target.value } }))} />
              <input style={inputStyle} placeholder="Twitter URL" value={form.socialLinks.twitter || ""} onChange={(e) => setForm((f) => ({ ...f, socialLinks: { ...f.socialLinks, twitter: e.target.value } }))} />
              <input style={inputStyle} placeholder="Instagram URL" value={form.socialLinks.instagram || ""} onChange={(e) => setForm((f) => ({ ...f, socialLinks: { ...f.socialLinks, instagram: e.target.value } }))} />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ padding: "0.8rem 2rem", background: "#c46a45", color: "#fff", border: "none", cursor: "pointer", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "Inter, sans-serif", width: "fit-content" }}
          >
            {loading ? "Saving..." : editingId ? "Update Member" : "Add Member"}
          </button>
        </form>
      )}

      {/* Team list */}
      <div style={{ background: "#141412", border: "1px solid rgba(255,255,255,0.07)" }}>
        {team.length === 0 ? (
          <p style={{ padding: "3rem", textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: "0.85rem" }}>
            No team members added yet.
          </p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Name", "Role", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "1rem", textAlign: "left", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {team.map((member) => (
                <tr key={member._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.85rem", color: "#fff" }}>{member.name}</td>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)" }}>{member.role?.en}</td>
                  <td style={{ padding: "0.9rem 1rem" }}>
                    <div style={{ display: "flex", gap: "1rem" }}>
                      <button onClick={() => handleEdit(member)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.45)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Edit</button>
                      <button onClick={() => handleDelete(member._id)} style={{ background: "none", border: "none", color: "rgba(196,106,69,0.6)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
