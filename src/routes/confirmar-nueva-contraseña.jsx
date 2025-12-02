import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../data/auth";
import styles from "../styles/iniciar-sesion.module.css";
import { useEffect } from "react";

export const Route = createFileRoute("/confirmar-nueva-contraseña")({
  component: RouteComponent,
  validateSearch: (search) => {
    return {
      token: search.token ? String(search.token) : "",
    };
  },
});

function RouteComponent() {
  const { token } = Route.useSearch();
  const { resetPasswordConfirm } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token || token === "") {
      navigate({ to: "/iniciar-sesion" });
    }
  }, [token, navigate]);

  const handleMutate = (data) => {
    resetPasswordConfirm.mutate({
      token,
      newPassword: data.newPassword,
    });
  };

  const fields = [
    {
      name: "newPassword",
      type: "password",
      placeholder: "Nueva contraseña",
      label: "Nueva Contraseña",
    },
  ];

  const actionProps = {
    mutate: handleMutate,
    isPending: resetPasswordConfirm.isPending,
    isError: resetPasswordConfirm.isError,
    error: resetPasswordConfirm.error,
    text: "Cambiar Contraseña",
  };

  if (!token) return null;

  return (
    <main className={styles.authContainer}>
      <div style={{ maxWidth: "400px", width: "100%" }}>
        <h1 className={styles.authHeader}>Restablecer Contraseña</h1>

        {resetPasswordConfirm.isSuccess ? (
          <div
            style={{
              textAlign: "center",
              padding: "2rem",
              backgroundColor: "var(--color-surface)",
              borderRadius: "12px",
              border: "1px solid var(--color-success)",
            }}
          >
            <h3 style={{ color: "var(--color-success)" }}>
              ¡Contraseña Actualizada!
            </h3>
            <p style={{ margin: "1rem 0" }}>
              Tu contraseña ha sido cambiada exitosamente.
            </p>
            <Link to="/iniciar-sesion">
              <button
                style={{
                  marginTop: "1rem",
                  padding: "10px 20px",
                  backgroundColor: "var(--color-primary)",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Iniciar Sesión
              </button>
            </Link>
          </div>
        ) : (
          <AuthForm
            title=""
            fields={fields}
            action={actionProps}
            footerContent={null}
          />
        )}
      </div>
    </main>
  );
}
