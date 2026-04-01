"use client";

import { useState, useEffect } from "react";

interface Project {
  _id: string;
  slug: string;
  title: { en: string; ar: string; fr: string };
  location: { en: string; ar: string; fr: string };
  description: { en: string; ar: string; fr: string };
  images: string[];
  category: string;
  typology: string;
  size: string;
  sustainability: string;
  tags: string[];
  status: string;
  year: number;
  featured: boolean;
  published: boolean;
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

const defaultForm: Omit<Project, "_id"> = {
  slug: "",
  title: { en: "", ar: "", fr: "" },
  location: { en: "", ar: "", fr: "" },
  description: { en: "", ar: "", fr: "" },
  images: [""],
  category: "Architecture",
  typology: "Commercial",
  size: "Large",
  sustainability: "Standard",
  tags: [""],
  status: "Completed",
  year: new Date().getFullYear(),
  featured: false,
  published: true,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchProjects(page);
  }, [page]);

  const fetchProjects = async (p: number) => {
    const res = await fetch(`/api/projects?page=${p}&limit=12`);
    if (res.ok) {
      const json = await res.json();
      setProjects(json.data || []);
      setTotalPages(json.totalPages || 1);
    }
  };

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value.split(",").map(t => t.trim());
    setForm(f => ({ ...f, tags }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const cleanedForm = {
      ...form,
      images: form.images.filter(img => img.trim() !== ""),
      tags: form.tags.filter(tag => tag.trim() !== ""),
    };

    try {
      const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanedForm),
      });
      if (res.ok) {
        setMessage(editingId ? "Project updated!" : "Project created!");
        setShowForm(false);
        setEditingId(null);
        setForm(defaultForm);
        fetchProjects(page);
      } else {
        const err = await res.json();
        setMessage(err.error || "Error saving project");
      }
    } catch {
      setMessage("Network error");
    }
    setLoading(false);
  };

  const handleEdit = (project: Project) => {
    setEditingId(project._id);
    setForm({
      slug: project.slug,
      title: project.title || { en: "", ar: "", fr: "" },
      location: project.location || { en: "", ar: "", fr: "" },
      description: project.description || { en: "", ar: "", fr: "" },
      images: project.images?.length > 0 ? project.images : [""],
      category: project.category || "Architecture",
      typology: project.typology || "Commercial",
      size: project.size || "Large",
      sustainability: project.sustainability || "Standard",
      tags: project.tags?.length > 0 ? project.tags : [""],
      status: project.status || "Completed",
      year: project.year || new Date().getFullYear(),
      featured: project.featured,
      published: project.published,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    fetchProjects(page);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", fontWeight: 400, color: "#fff" }}>
          Projects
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
          {showForm ? "Cancel" : "+ Add Project"}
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
            {editingId ? "Edit Project" : "New Project"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label style={labelStyle}>Slug</label>
              <input style={inputStyle} value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} required placeholder="zenith-tower-oran" />
            </div>
            <div>
              <label style={labelStyle}>Year</label>
              <input style={inputStyle} type="number" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: +e.target.value }))} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Title (EN / AR / FR)</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              <input style={inputStyle} placeholder="English" value={form.title.en} onChange={(e) => setForm((f) => ({ ...f, title: { ...f.title, en: e.target.value } }))} required />
              <input style={inputStyle} placeholder="العربية" value={form.title.ar} onChange={(e) => setForm((f) => ({ ...f, title: { ...f.title, ar: e.target.value } }))} />
              <input style={inputStyle} placeholder="Français" value={form.title.fr} onChange={(e) => setForm((f) => ({ ...f, title: { ...f.title, fr: e.target.value } }))} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Location (EN / AR / FR)</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              <input style={inputStyle} placeholder="Oran, DZ" value={form.location.en} onChange={(e) => setForm((f) => ({ ...f, location: { ...f.location, en: e.target.value } }))} required />
              <input style={inputStyle} placeholder="وهران، الجزائر" value={form.location.ar} onChange={(e) => setForm((f) => ({ ...f, location: { ...f.location, ar: e.target.value } }))} />
              <input style={inputStyle} placeholder="Oran, Algérie" value={form.location.fr} onChange={(e) => setForm((f) => ({ ...f, location: { ...f.location, fr: e.target.value } }))} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Image URLs (Comma separated)</label>
            <input 
              style={inputStyle} 
              placeholder="https://image1.jpg, https://image2.jpg" 
              value={form.images.join(", ")} 
              onChange={(e) => setForm((f) => ({ ...f, images: e.target.value.split(",").map(i => i.trim()) }))} 
              required 
            />
          </div>

          <div>
            <label style={labelStyle}>Tags (Comma separated)</label>
            <input 
              style={inputStyle} 
              placeholder="skyscraper, net-zero, mixed-use" 
              value={form.tags.join(", ")} 
              onChange={handleTagsChange} 
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "1rem" }}>
            {[
              { label: "Category", key: "category", options: ["Architecture", "Engineering", "Mixed-Use"] },
              { label: "Typology", key: "typology", options: ["Residential", "Commercial", "Healthcare", "Cultural", "Hospitality"] },
              { label: "Size", key: "size", options: ["Small", "Medium", "Large", "Mega"] },
              { label: "Sustainability", key: "sustainability", options: ["Standard", "LEED", "Net-Zero", "BREEAM"] },
              { label: "Status", key: "status", options: ["Concept", "In Progress", "Completed"] },
            ].map(({ label, key, options }) => (
              <div key={key}>
                <label style={labelStyle}>{label}</label>
                <select
                  style={{ ...inputStyle, cursor: "pointer" }}
                  value={form[key as keyof typeof form] as string}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                >
                  {options.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "2rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} />
              Featured
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}>
              <input type="checkbox" checked={form.published} onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))} />
              Published
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ padding: "0.8rem 2rem", background: "#c46a45", color: "#fff", border: "none", cursor: "pointer", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "Inter, sans-serif", width: "fit-content" }}
          >
            {loading ? "Saving..." : editingId ? "Update Project" : "Create Project"}
          </button>
        </form>
      )}

      {/* Projects table */}
      <div style={{ background: "#141412", border: "1px solid rgba(255,255,255,0.07)" }}>
        {projects.length === 0 ? (
          <p style={{ padding: "3rem", textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: "0.85rem" }}>
            No projects yet. Add your first project above.
          </p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Title", "Location", "Category", "Status", "Featured", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "1rem", textAlign: "left", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.85rem", color: "#fff" }}>{project.title?.en}</td>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.8rem", color: "rgba(255,255,255,0.5)" }}>{project.location?.en}</td>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>{project.category}</td>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>{project.status || "Completed"}</td>
                  <td style={{ padding: "0.9rem 1rem" }}>
                    <span style={{ fontSize: "0.7rem", color: project.featured ? "#c46a45" : "rgba(255,255,255,0.25)" }}>
                      {project.featured ? "★ Yes" : "—"}
                    </span>
                  </td>
                  <td style={{ padding: "0.9rem 1rem" }}>
                    <div style={{ display: "flex", gap: "1rem" }}>
                      <button onClick={() => handleEdit(project)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.45)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Edit</button>
                      <button onClick={() => handleDelete(project.slug)} style={{ background: "none", border: "none", color: "rgba(196,106,69,0.6)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Delete</button>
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
