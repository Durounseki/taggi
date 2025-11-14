import { createFileRoute } from "@tanstack/react-router";
import AuthForm from "../../components/AuthForm";
import { useAuth } from "../../data/auth";
import styles from "../../styles/perfil.module.css";
import Button from "../../components/Button";
import ProfileCard from "../../components/Perfil/ProfileCard";

export const Route = createFileRoute("/perfil/ajustes")({
  component: RouteComponent,
});

function RouteComponent() {
  const { changePassword } = useAuth();

  const passwordFields = [
    { name: "oldPassword", type: "password", placeholder: "Contraseña Actual" },
    { name: "newPassword", type: "password", placeholder: "Nueva Contraseña" },
  ];

  const passwordAction = {
    mutate: changePassword.mutate,
    isPending: changePassword.isPending,
    isError: changePassword.isError,
    error: changePassword.error,
    text: "Actualizar Contraseña",
  };

  return (
    <div className={styles.sectionContainer}>
      <h2>Seguridad de la Cuenta</h2>

      <ProfileCard
        title="Cambiar Contraseña"
        description="Te recomendamos usar un gestor de contraseñas."
      >
        <AuthForm
          title=" "
          fields={passwordFields}
          action={passwordAction}
          successRedirect="/dashboard"
        />
      </ProfileCard>

      <ProfileCard title="Eliminar Cuenta">
        <Button variant="destructive" style={{ width: "100%" }}>
          Eliminar Mi Cuenta (Permanente)
        </Button>
      </ProfileCard>
    </div>
  );
}
