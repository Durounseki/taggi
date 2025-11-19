import styles from "./styles.module.css";
import { Link } from "@tanstack/react-router";
import Button from "../../components/Button";
import ProgressiveImage from "../ProgressiveImage";

function PetCard({ pet }) {
  console.log("key:", pet.photoKey);
  return (
    <div className={styles.petCard}>
      <ProgressiveImage
        srcKey={pet.photoKey}
        alt={pet.name}
        className={styles.petThumbnail}
      />
      <Link to={`/mascotas/${pet.id}`} className={styles.petLink}>
        <div className={styles.petInfo}>
          <h3 className={styles.petName}>{pet.name}</h3>
          <p className={styles.petBreed}>{pet.breed}</p>
        </div>
        <span className={styles.petStatus}>
          {pet.isLost ? "🔴 PERDIDO" : "🟢 Activo"}
        </span>
      </Link>
      <div className={styles.petActions}>
        <Button variant="secondary" to={`/mascotas/${pet.id}`}>
          Ver Perfil
        </Button>
      </div>
    </div>
  );
}

export default PetCard;
