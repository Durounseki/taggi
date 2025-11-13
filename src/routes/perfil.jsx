import { createFileRoute, redirect } from "@tanstack/react-router";
import { useAuth, authQueryOptions } from "../data/auth";

export const Route = createFileRoute("/perfil")({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    try {
      await queryClient.ensureQueryData(authQueryOptions);
    } catch (error) {
      console.error("Error authenticating user", error);
      throw redirect({ to: "/login", search: { redirect: location.pathname } });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { user } = useAuth();
  return <div>{user.role}</div>;
}
