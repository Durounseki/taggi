import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/db")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <button
      style={{ marginTop: "5rem" }}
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
  );
}
