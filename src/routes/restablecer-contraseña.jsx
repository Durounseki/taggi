import { createFileRoute, Link } from "@tanstack/react-router";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../data/auth";
import styles from "../styles/iniciar-sesion.module.css";
import { useState } from "react";
import Button from "../components/Button";

export const Route = createFileRoute("/restablecer-contraseña")({
  component: RouteComponent,
});

function RouteComponent() {
  const { resetPassword } = useAuth();
  const [isSuccess, setIsSuccess] = useState(false);

  const handleMutate = (data) => {
    resetPassword.mutate(data, {
      onSuccess: () => setIsSuccess(true),
    });
  };

  const fields = [
    {
      name: "email",
      type: "email",
      placeholder: "Ingresa el correo de tu cuenta",
      label: "Correo Electrónico",
    },
  ];

  const actionProps = {
    mutate: handleMutate,
    isPending: resetPassword.isPending,
    isError: resetPassword.isError,
    error: resetPassword.error,
    text: "Enviar instrucciones",
  };

  const footerContent = (
    <p>
      <Link to="/iniciar-sesion">Regresar a Iniciar Sesión</Link>
    </p>
  );

  return (
    <main className={styles.authContainer}>
      <div style={{ maxWidth: "400px", width: "100%" }}>
        <h1
          className={styles.authHeader}
          style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}
        >
          Recuperar Contraseña
        </h1>

        {!isSuccess ? (
          <>
            <p
              style={{
                textAlign: "center",
                marginBottom: "1.5rem",
                color: "var(--color-text-secondary)",
              }}
            >
              Ingresa tu correo y te enviaremos un enlace para restablecerla.
            </p>

            <AuthForm
              title=""
              fields={fields}
              action={actionProps}
              footerContent={footerContent}
            />
          </>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "2rem",
              backgroundColor: "var(--color-surface)",
              borderRadius: "12px",
              border: "1px solid var(--color-border)",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✉️</div>
            <h3 style={{ color: "var(--color-text-base)" }}>Correo Enviado</h3>
            <p
              style={{
                color: "var(--color-text-secondary)",
                marginBottom: "2rem",
              }}
            >
              Si existe una cuenta asociada a ese correo, recibirás las
              instrucciones en breve.
            </p>
            <Link to="/iniciar-sesion">
              <Button variant="primary">Volver al inicio</Button>
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
