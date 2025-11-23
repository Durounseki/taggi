import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../data/auth";
import styles from "../styles/iniciar-sesion.module.css";

export const Route = createFileRoute("/registro")({
  validateSearch: (search) => {
    return {
      redirect: search.redirect ? String(search.redirect) : "/perfil",
      qrId: search.qrId ? String(search.qrId) : undefined,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { signup } = useAuth();
  const { qrId, redirect } = Route.useSearch();
  const navigate = useNavigate();

  const signupFields = [
    { name: "name", type: "text", placeholder: "Nombre completo" },
    { name: "email", type: "email", placeholder: "usuario@correo.com" },
    { name: "password", type: "password", placeholder: "Contraseña" },
  ];

  const handleSuccess = () => {
    if (qrId) {
      navigate({ to: "/perfil/mascotas/nueva", search: { qrId } });
    } else {
      navigate({ to: redirect || "/perfil" });
    }
  };

  const actionProps = {
    mutate: (data) => signup.mutateAsync({ ...data, qrId }).then(handleSuccess),
    isPending: signup.isPending,
    isError: signup.isError,
    error: signup.error,
    text: "Crear Cuenta",
  };

  const footerContent = (
    <p>
      ¿Ya tienes cuenta?{" "}
      <Link
        to="/iniciar-sesion"
        search={{
          qrId: qrId,
          redirect: qrId ? `/perfil/mascotas/nueva?qrId=${qrId}` : redirect,
        }}
      >
        Inicia Sesión aquí
      </Link>
    </p>
  );

  return (
    <main className={styles.authContainer}>
      {qrId && (
        <h1 className={styles.authHeader}>
          ¡Crea tu cuenta para activar tu Taggi!
        </h1>
      )}

      <AuthForm
        title="Registrarse"
        fields={signupFields}
        action={actionProps}
        footerContent={footerContent}
      />
    </main>
  );
}
