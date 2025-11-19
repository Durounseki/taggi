import styles from "./styles.module.css";
import ProgressiveImage from "../../../components/ProgressiveImage";

function PetProfileLayout({ pet, children }) {
  const backgroundKey = pet.profileBg || "profile-bg.jpg";
  const profileKey = pet.photoKey;

  const petStateClass = pet.isLost
    ? `${styles.profileImageContainer} ${styles.isLost}`
    : `${styles.profileImageContainer} ${styles.isSafe}`;
  return (
    <div className={styles.container}>
      <div className={styles.backgroundContainer}>
        <ProgressiveImage
          srcKey={backgroundKey}
          alt={`Fondo de perfil de ${pet.name}`}
          className={styles.backgroundImage}
          sizes="100vw"
        />
      </div>
      <div className={styles.profileImageWrapper}>
        <div className={petStateClass}>
          <ProgressiveImage
            srcKey={profileKey}
            alt={`Foto de perfil de ${pet.name}`}
            className={styles.profileImage}
            sizes="200px"
          />
        </div>
      </div>
      <div className={styles.infoContainer}>{children}</div>
    </div>
  );
}

export default PetProfileLayout;
