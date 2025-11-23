import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/db")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div style={{ marginTop: "5rem" }}>
      <button
        onClick={async () => {
          const response = await fetch("/api/db/seed");
          if (response.ok) {
            alert("DB seeded");
          } else {
            alert("Error seeding DB");
          }
        }}
      >
        Seed DB
      </button>
      <button
        onClick={async () => {
          const response = await fetch("/api/db/tags", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              qrId: crypto.randomUUID(),
              sku: "TAGGI-BEACH-01",
            }),
          });
          const data = await response.json();
          if (response.ok) {
            alert(`✅ Tag Creado: ${data.tag.uniqueQrId}`);
          } else {
            alert(`❌ Error: ${data.error}`);
          }
        }}
      >
        New Tag
      </button>
    </div>
  );
}
