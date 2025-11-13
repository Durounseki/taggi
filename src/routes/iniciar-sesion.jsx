// src/routes/login.jsx

import { createFileRoute, Link } from "@tanstack/react-router";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../data/auth";

export const Route = createFileRoute("/iniciar-sesion")({
  validateSearch: (search) => {
    return {
      redirect: search.redirect ? String(search.redirect) : "/admin",
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { login } = useAuth();
  const { redirect } = Route.useSearch();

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
        <Link to="/password-reset">¿Olvidaste tu contraseña?</Link>
      </p>
      <p style={{ marginTop: "0.5rem" }}>
        ¿No tienes cuenta? <Link to="/signup">Regístrate aquí</Link>
      </p>
    </>
  );

  return (
    <AuthForm
      title="Iniciar Sesión"
      fields={loginFields}
      action={actionProps}
      successRedirect={redirect || "/perfil"}
      footerContent={footerContent}
    />
  );
}
