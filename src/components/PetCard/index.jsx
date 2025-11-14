import styles from "./styles.module.css";
import { Link } from "@tanstack/react-router";
import Button from "../../components/Button";

function PetCard({ pet }) {
  return (
    <div className={styles.petCard}>
      <Link to={`/pet/${pet.id}`} className={styles.petLink}>
        <div className={styles.petInfo}>
          <h3 className={styles.petName}>{pet.name}</h3>
          <p className={styles.petBreed}>{pet.breed}</p>
        </div>
        <span className={styles.petStatus}>
          {pet.isLost ? "🔴 PERDIDO" : "🟢 Activo"}
        </span>
      </Link>

      <div className={styles.petActions}>
        <Button variant="secondary" to={`/pet/${pet.id}`}>
          Ver Perfil
        </Button>
      </div>
    </div>
  );
}

export default PetCard;
