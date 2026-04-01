"use client";

import { useState, useEffect } from "react";

interface Service {
  _id: string;
  slug: string;
  title: { en: string; ar: string; fr: string };
  description: { en: string; ar: string; fr: string };
  icon: string;
  order: number;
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

const defaultForm: Omit<Service, "_id"> = {
  slug: "",
  title: { en: "", ar: "", fr: "" },
  description: { en: "", ar: "", fr: "" },
  icon: "",
  order: 0,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchServices = async () => {
    const res = await fetch("/api/services");
    if (res.ok) setServices(await res.json());
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const url = editingSlug ? `/api/services/${editingSlug}` : "/api/services";
      const method = editingSlug ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMessage(editingSlug ? "Service updated!" : "Service created!");
        setShowForm(false);
        setEditingSlug(null);
        setForm(defaultForm);
        fetchServices();
      } else {
        const err = await res.json();
        setMessage(err.error || "Error saving service");
      }
    } catch {
      setMessage("Network error");
    }
    setLoading(false);
  };

  const handleEdit = (service: Service) => {
    setEditingSlug(service.slug);
    setForm({
      slug: service.slug,
      title: service.title || { en: "", ar: "", fr: "" },
      description: service.description || { en: "", ar: "", fr: "" },
      icon: service.icon || "",
      order: service.order || 0,
    });
    setShowForm(true);
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Delete this service?")) return;
    await fetch(`/api/services/${slug}`, { method: "DELETE" });
    fetchServices();
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", fontWeight: 400, color: "#fff" }}>
          Services
        </h1>
        <button
          onClick={() => { setShowForm(!showForm); setEditingSlug(null); setForm(defaultForm); }}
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
          {showForm ? "Cancel" : "+ Add Service"}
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
            {editingSlug ? "Edit Service" : "New Service"}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label style={labelStyle}>Slug</label>
              <input style={inputStyle} value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))} required placeholder="arch-design" />
            </div>
            <div>
              <label style={labelStyle}>Order / Sorting</label>
              <input style={inputStyle} type="number" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: +e.target.value }))} required />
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
            <label style={labelStyle}>Description (EN / AR / FR)</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.75rem" }}>
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }} placeholder="English" value={form.description.en} onChange={(e) => setForm((f) => ({ ...f, description: { ...f.description, en: e.target.value } }))} />
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }} placeholder="العربية" value={form.description.ar} onChange={(e) => setForm((f) => ({ ...f, description: { ...f.description, ar: e.target.value } }))} />
              <textarea style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }} placeholder="Français" value={form.description.fr} onChange={(e) => setForm((f) => ({ ...f, description: { ...f.description, fr: e.target.value } }))} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Icon URL or Identifier</label>
            <input style={inputStyle} placeholder="fa-solid fa-building or URL" value={form.icon} onChange={(e) => setForm((f) => ({ ...f, icon: e.target.value }))} />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ padding: "0.8rem 2rem", background: "#c46a45", color: "#fff", border: "none", cursor: "pointer", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "Inter, sans-serif", width: "fit-content" }}
          >
            {loading ? "Saving..." : editingSlug ? "Update Service" : "Create Service"}
          </button>
        </form>
      )}

      {/* Services list */}
      <div style={{ background: "#141412", border: "1px solid rgba(255,255,255,0.07)" }}>
        {services.length === 0 ? (
          <p style={{ padding: "3rem", textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: "0.85rem" }}>
            No services configured.
          </p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Order", "Title", "Slug", "Actions"].map((h) => (
                  <th key={h} style={{ padding: "1rem", textAlign: "left", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service._id} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.85rem", color: "rgba(255,255,255,0.5)" }}>{service.order}</td>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.85rem", color: "#fff" }}>{service.title?.en}</td>
                  <td style={{ padding: "0.9rem 1rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)" }}>{service.slug}</td>
                  <td style={{ padding: "0.9rem 1rem" }}>
                    <div style={{ display: "flex", gap: "1rem" }}>
                      <button onClick={() => handleEdit(service)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.45)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Edit</button>
                      <button onClick={() => handleDelete(service.slug)} style={{ background: "none", border: "none", color: "rgba(196,106,69,0.6)", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>Delete</button>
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
