import { createFileRoute, useNavigate, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "../../data/auth";
import { tagQueryOptions, useTag } from "../../data/tags";

export const Route = createFileRoute("/tags/$qrId")({
  component: RouteComponent,
  loader: async ({ params, context }) => {
    const { qrId } = params;
    const queryClient = context.queryClient;
    await queryClient.ensureQueryData(tagQueryOptions(qrId));
    return {};
  },
});

function RouteComponent() {
  const { qrId } = Route.useParams();
  const navigate = useNavigate();
  const { user, isLoading: isAuthLoading } = useAuth();

  const { data: tagData, isLoading: isTagLoading, error } = useTag(qrId);

  useEffect(() => {
    if (isTagLoading || isAuthLoading) return;

    if (error || tagData?.status === "NOT_FOUND") {
      throw notFound();
    }

    if (tagData.status === "ACTIVE" && tagData.petId) {
      console.log("tagDAta:", tagData);
      navigate({ to: "/mascotas/$petId", params: { petId: tagData.petId } });
      return;
    }

    if (tagData.status === "UNCLAIMED") {
      if (user) {
        navigate({
          to: "/perfil/mascotas/nueva",
          search: { qrId: qrId },
        });
      } else {
        navigate({
          to: "/registrar",
          search: { qrId: qrId },
        });
      }
    }
  }, [tagData, isTagLoading, isAuthLoading, user, navigate, qrId, error]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <p className="text-lg font-semibold">Escaneando Taggi...</p>
      </div>
    </div>
  );
}
