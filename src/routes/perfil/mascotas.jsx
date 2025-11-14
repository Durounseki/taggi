import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "../../data/auth";
import Button from "../../components/Button";
import ProfileSection from "../../components/Perfil/ProfileSection";
import PetCard from "../../components/PetCard";

export const Route = createFileRoute("/perfil/mascotas")({
  component: RouteComponent,
});

function RouteComponent() {
  const { user } = useAuth();
  const mockPets = [
    { id: "1", name: "Fido", breed: "Labrador", isLost: false },
    { id: "2", name: "Luna", breed: "Gato Siamés", isLost: true },
  ];

  const cards = mockPets.map((pet) => <PetCard key={pet.id} pet={pet} />);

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
