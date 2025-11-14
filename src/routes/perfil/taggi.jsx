import { createFileRoute } from "@tanstack/react-router";
import Button from "../../components/Button";
import ProfileSection from "../../components/Perfil/ProfileSection";
import TagCard from "../../components/TagCard";

export const Route = createFileRoute("/perfil/taggi")({
  component: RouteComponent,
});

function RouteComponent() {
  const mockTags = [
    { id: "t1", qrId: "CLAIMED-QR-123", status: "ACTIVE", petName: "Fido" },
    { id: "t2", qrId: "UNCLAIMED-QR-456", status: "UNCLAIMED", petName: null },
  ];

  const cards = mockTags.map((tag) => <TagCard key={tag.id} tag={tag} />);

  const headerContent = (
    <>
      <h2>Mis Taggi</h2>
      <p>Activa nuevos tags o gestiona los existentes.</p>
    </>
  );
  const footerContent = (
    <>
      <p>
        ¿Perdiste tu tag? Puedes desactivarlo y contactar a soporte para obtener
        uno nuevo.
      </p>
      <Button>Agregar Tag</Button>
    </>
  );

  return (
    <ProfileSection
      headerContent={headerContent}
      cards={cards}
      footerContent={footerContent}
    />
  );
}
