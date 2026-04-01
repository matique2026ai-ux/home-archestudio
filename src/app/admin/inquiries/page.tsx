"use client";

import { useState, useEffect } from "react";

interface Inquiry {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  projectType?: string;
  budgetRange?: string;
  status: "new" | "read" | "replied";
  createdAt: string;
}

const statusColors = {
  new: "#c46a45",
  read: "#b89f82",
  replied: "rgba(255,255,255,0.35)",
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selected, setSelected] = useState<Inquiry | null>(null);

  useEffect(() => {
    fetch("/api/inquiries")
      .then((r) => r.json())
      .then((json) => setInquiries(json.data || []))
      .catch(console.error);
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setInquiries((prev) =>
      prev.map((inq) => (inq._id === id ? { ...inq, status: status as Inquiry["status"] } : inq))
    );
  };

  return (
    <div>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", fontWeight: 400, color: "#fff", marginBottom: "2rem" }}>
        Inquiries
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "1fr", gap: "1.5rem" }}>
        {/* List */}
        <div style={{ background: "#141412", border: "1px solid rgba(255,255,255,0.07)" }}>
          {inquiries.length === 0 ? (
            <p style={{ padding: "3rem", textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: "0.85rem" }}>
              No inquiries yet.
            </p>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq._id}
                onClick={() => { setSelected(inq); updateStatus(inq._id, inq.status === "new" ? "read" : inq.status); }}
                style={{
                  padding: "1.25rem 1.5rem",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  cursor: "pointer",
                  background: selected?._id === inq._id ? "#1c1c1a" : "transparent",
                  transition: "background 0.2s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                  <p style={{ fontSize: "0.9rem", color: "#fff", fontWeight: inq.status === "new" ? 500 : 400 }}>
                    {inq.name}
                  </p>
                  <span style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: statusColors[inq.status] }}>
                    {inq.status}
                  </span>
                </div>
                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}>{inq.email}</p>
                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.25)", marginTop: "0.25rem" }}>
                  {new Date(inq.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Detail */}
        {selected && (
          <div style={{ background: "#141412", border: "1px solid rgba(255,255,255,0.07)", padding: "1.75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
              <div>
                <p style={{ fontSize: "1.1rem", color: "#fff", marginBottom: "0.25rem" }}>{selected.name}</p>
                <p style={{ fontSize: "0.8rem", color: "#b89f82" }}>{selected.email} {selected.phone && `• ${selected.phone}`}</p>
                <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "0.5rem" }}>
                  {selected.projectType} {selected.budgetRange && `• ${selected.budgetRange}`}
                </p>
              </div>
              <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.3)", cursor: "pointer", fontSize: "1.2rem" }}>
                ×
              </button>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1.25rem", marginBottom: "1.5rem" }}>
              <p style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "0.75rem" }}>
                Message
              </p>
              <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.7 }}>
                {selected.message}
              </p>
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              {(["new", "read", "replied"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => { updateStatus(selected._id, s); setSelected((prev) => prev ? { ...prev, status: s } : null); }}
                  style={{
                    padding: "0.5rem 1rem",
                    background: selected.status === s ? "#c46a45" : "transparent",
                    border: `1px solid ${selected.status === s ? "#c46a45" : "rgba(255,255,255,0.12)"}`,
                    color: selected.status === s ? "#fff" : "rgba(255,255,255,0.4)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
