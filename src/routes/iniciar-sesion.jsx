import { createFileRoute, Link } from "@tanstack/react-router";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../data/auth";
import styles from "../styles/iniciar-sesion.module.css";

export const Route = createFileRoute("/iniciar-sesion")({
  validateSearch: (search) => {
    return {
      redirect: search.redirect ? String(search.redirect) : "/perfil",
      qrId: search.qrId ? String(search.qrId) : undefined,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { login } = useAuth();
  const { redirect, qrId } = Route.useSearch();

  const loginFields = [
    { name: "email", type: "email", placeholder: "usuario@correo.com" },
    { name: "password", type: "password", placeholder: "Contraseña" },
  ];

  const actionProps = {
    mutate: login.mutate,
    isPending: login.isPending,
    isError: login.isError,
    error: login.error,
    text: "Iniciar Sesión",
  };

  const footerContent = (
    <>
      <p>
        <Link to="/restablecer-contraseña">¿Olvidaste tu contraseña?</Link>
      </p>
      <p style={{ marginTop: "0.5rem" }}>
        ¿No tienes cuenta?{" "}
        <Link to="/registro" search={{ qrId, redirect }}>
          Regístrate aquí
        </Link>
      </p>
    </>
  );

  return (
    <main className={styles.authContainer}>
      {qrId && (
        <h1 className={styles.authHeader}>
          Inicia sesión para vincular tu Taggi
        </h1>
      )}
      <AuthForm
        title="Iniciar Sesión"
        fields={loginFields}
        action={actionProps}
        qrId={qrId}
        successRedirect={redirect || "/perfil"}
        footerContent={footerContent}
      />
    </main>
  );
}
