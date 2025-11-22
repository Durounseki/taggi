import { createFileRoute, Link } from "@tanstack/react-router";
import Button from "../../../components/Button";
import ProfileSection from "../../../components/Perfil/ProfileSection";
import PetCard from "../../../components/PetCard";
import { petsQueryOptions, usePets } from "../../../data/pets";

export const Route = createFileRoute("/perfil/mascotas/")({
  component: RouteComponent,
  loader: async ({ context }) => {
    const queryClient = context.queryClient;
    await queryClient.ensureQueryData(petsQueryOptions);
  },
});

function RouteComponent() {
  const { data: pets = [] } = usePets();

  const cards = pets.map((pet) => <PetCard key={pet.id} pet={pet} />);

  const headerContent = (
    <>
      <h2>Mis Mascotas</h2>
      <p>Gestión de perfiles, estado de tags y reportes de pérdida.</p>
    </>
  );

  const footerContent = <Button>Agregar mascota</Button>;

  return (
    <ProfileSection
      headerContent={headerContent}
      cards={cards}
      footerContent={footerContent}
    />
  );
}
