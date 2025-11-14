import { createFileRoute } from "@tanstack/react-router";
import ProfileSettings from "../../components/Perfil/ProfileSettings";
import { useAuth } from "../../data/auth";
import ProfileCard from "../../components/Perfil/ProfileCard";
import styles from "../../styles/perfil.module.css";

export const Route = createFileRoute("/perfil/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { user } = useAuth();
  return (
    <div className={styles.sectionContainer}>
      <h2>Perfil</h2>
      <ProfileCard
        title="Información personal"
        description="Edita tu nombre de usuario y contacto."
      >
        <ProfileSettings user={user} />;
      </ProfileCard>
    </div>
  );
}
