import { createFileRoute } from "@tanstack/react-router";
import Button from "../../components/Button";
import ProfileSection from "../../components/Perfil/ProfileSection";
import TagCard from "../../components/TagCard";
import { userTagsQueryOptions, useUserTags } from "../../data/tags";

export const Route = createFileRoute("/perfil/taggi")({
  component: RouteComponent,
  loader: async ({ context }) => {
    const queryClient = context.queryClient;
    await queryClient.ensureQueryData(userTagsQueryOptions);
  },
});

function RouteComponent() {
  const { data: tags = [] } = useUserTags();

  const cards = tags?.map((tag) => <TagCard key={tag.id} tag={tag} />) || [];

  const headerContent = (
    <>
      <h2>Mis Taggi</h2>
      <p>Activa nuevos tags o gestiona los existentes.</p>
    </>
  );
  const footerContent =
    cards.length === 0 ? (
      <div>
        <h3>Aun no tienes tu Taggi</h3>
        <p>No esperes más, manten segura a tu mascota</p>
        <Button>Comprar Taggi</Button>
      </div>
    ) : (
      <>
        <p>
          ¿Perdiste tu tag? Puedes desactivarlo y contactar a soporte para
          obtener uno nuevo.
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
