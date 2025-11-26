import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/db")({
  component: RouteComponent,
});

function RouteComponent() {
  const [selectedSku, setSelectedSku] = useState("TAGGI-BEACH-01");
  const [lastCreatedQr, setLastCreatedQr] = useState(null);

  const productOptions = [
    { label: "Ola Playera (Blue)", sku: "TAGGI-BEACH-01" },
    { label: "Cañón Montañoso (Red)", sku: "TAGGI-CANYON-01" },
    { label: "Bosque Profundo (Green)", sku: "TAGGI-FOREST-01" },
    { label: "Sol del Desierto (Yellow)", sku: "TAGGI-DESERT-01" },
  ];

  const handleSeed = async () => {
    if (!confirm("This will WIPE all data. Continue?")) return;

    const response = await fetch("/api/db/seed");
    if (response.ok) {
      alert("✅ DB seeded successfully");
    } else {
      alert("❌ Error seeding DB");
    }
  };

  const handleCreateTag = async () => {
    const newQrId = crypto.randomUUID();

    try {
      const response = await fetch("/api/db/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          qrId: newQrId,
          sku: selectedSku,
        }),
      });
      const data = await response.json();

      if (response.ok) {
        setLastCreatedQr(data.tag);
        console.log(`Created: ${data.tag.uniqueQrId}`);
      } else {
        alert(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      alert("Network error", error);
    }
  };

  return (
    <div style={{ padding: "5rem 2rem", maxWidth: "600px", margin: "0 auto" }}>
      <h1>DB Tools</h1>

      <div
        style={{
          marginBottom: "2rem",
          padding: "1rem",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <h3>1. Reset & Seed</h3>
        <p>Wipes database and creates base products/users.</p>
        <button
          onClick={handleSeed}
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          ☢️ Seed DB
        </button>
      </div>

      <div
        style={{
          padding: "1rem",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <h3>2. Manufacture Tag</h3>
        <p>
          Create a physical tag in the system (UNCLAIMED) for a specific
          product.
        </p>

        <div style={{ display: "flex", gap: "10px", marginBottom: "1rem" }}>
          <select
            value={selectedSku}
            onChange={(e) => setSelectedSku(e.target.value)}
            style={{ padding: "8px", flex: 1 }}
          >
            {productOptions.map((p) => (
              <option key={p.sku} value={p.sku}>
                {p.label}
              </option>
            ))}
          </select>

          <button
            onClick={handleCreateTag}
            style={{
              backgroundColor: "#3b82f6",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Generate Tag
          </button>
        </div>

        {lastCreatedQr && (
          <div
            style={{
              marginTop: "1rem",
              padding: "1rem",
              backgroundColor: "#f0fdf4",
              borderRadius: "4px",
              border: "1px solid #86efac",
            }}
          >
            <p style={{ margin: 0, fontWeight: "bold", color: "#166534" }}>
              ✅ Tag Created!
            </p>
            <p style={{ margin: "5px 0" }}>
              Product:{" "}
              <strong>{lastCreatedQr.product?.sku || selectedSku}</strong>
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "10px",
              }}
            >
              <input
                readOnly
                value={lastCreatedQr.uniqueQrId}
                style={{
                  width: "100%",
                  padding: "5px",
                  fontFamily: "monospace",
                }}
              />
              <button
                onClick={() =>
                  navigator.clipboard.writeText(lastCreatedQr.uniqueQrId)
                }
                style={{ cursor: "pointer" }}
              >
                Copy
              </button>
            </div>
            <p style={{ fontSize: "0.8rem", marginTop: "10px" }}>
              Test URL:{" "}
              <a href={`/tags/${lastCreatedQr.uniqueQrId}`}>
                /tags/{lastCreatedQr.uniqueQrId}
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
