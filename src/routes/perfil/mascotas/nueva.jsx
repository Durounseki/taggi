import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "../../../data/auth";
import PetForm from "../../../components/PetProfile/PetForm";

export const Route = createFileRoute("/perfil/mascotas/nueva")({
  validateSearch: (search) => {
    return {
      qrId: search.qrId ? String(search.qrId) : undefined,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { qrId } = Route.useSearch();
  const { user } = useAuth();

  return (
    <div>
      <h2>Nueva Mascota</h2>
      <PetForm user={user} qrId={qrId} />
    </div>
  );
}
