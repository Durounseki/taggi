import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth, authQueryOptions } from "../data/auth";
import AsideNavigation from "../components/Perfil/AsideNavigation";
import MobileCardNavigation from "../components/Perfil/MobileNAvigation";
import styles from "../styles/perfil.module.css";

export const Route = createFileRoute("/perfil")({
  beforeLoad: async ({ context, location }) => {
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

const sections = [
  { id: "index", name: "Perfil", icon: "👤", path: "/perfil" },
  { id: "mascotas", name: "Mascotas", icon: "🐾", path: "/perfil/mascotas" },
  { id: "tags", name: "Taggi", icon: "🏷️", path: "/perfil/taggi" },
  { id: "ajustes", name: "Ajustes", icon: "⚙️", path: "/perfil/ajustes" },
];

function RouteComponent() {
  const { user, isLoading } = useAuth();
  if (isLoading || !user) {
    return <main className={styles.loadingMessage}>Cargando perfil...</main>;
  }

  const userName = user.name || user.email;

  return (
    <main className={styles.perfilContainer}>
      <header className={styles.profileHeader}>
        <div className={styles.profilePicturePlaceholder}>
          {userName[0].toUpperCase()}
        </div>
        <div className={styles.userInfo}>
          <h1 className={styles.userName}>{userName}</h1>
          <p className={styles.userRole}>
            Rol: {user.role === "OWNER" ? "Dueño de Mascota" : "Veterinario"}
          </p>
        </div>
      </header>
      <div className={styles.mainContentArea}>
        <MobileCardNavigation
          sections={sections}
          className={styles.asideMobile}
        />
        <AsideNavigation sections={sections} className={styles.asideDesktop} />
        <div className={styles.outletContent}>
          <Outlet />
        </div>
      </div>
    </main>
  );
}
