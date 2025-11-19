import { createFileRoute } from "@tanstack/react-router";
import PetProfileLayout from "../../components/PetProfile/PetProfileLayout";
import PetDetails from "../../components/PetProfile/PetDetails";
import { usePet, petQueryOptions } from "../../data/pets";
import { useAuth } from "../../data/auth";
import Button from "../../components/Button";

export const Route = createFileRoute("/mascotas/$petId")({
  component: RouteComponent,
  loader: async ({ params, context }) => {
    const { petId } = params;
    const queryClient = context.queryClient;
    console.log(petQueryOptions(petId));
    await queryClient.ensureQueryData(petQueryOptions(petId));
    return {};
  },
});

function RouteComponent() {
  const { petId } = Route.useParams();
  const { user } = useAuth();

  const { data: pet, isLoading, isError } = usePet(petId);

  if (isLoading)
    return <div style={{ padding: "2rem" }}>Cargando perfil de mascota...</div>;
  if (isError || !pet)
    return (
      <div style={{ padding: "2rem", color: "var(--color-error)" }}>
        Perfil no encontrado o acceso denegado.
      </div>
    );

  const currentUserId = user?.id;
  const isOwner = pet.ownerId === currentUserId;

  return (
    <PetProfileLayout pet={pet}>
      <PetDetails pet={pet} isOwner={isOwner} />
      {!isOwner && (
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Button
            variant="destructive"
            onClick={() => alert("Implementar función de reporte perdido")}
          >
            🚨 Reportar Mascota Perdida
          </Button>
        </div>
      )}
    </PetProfileLayout>
  );
}
