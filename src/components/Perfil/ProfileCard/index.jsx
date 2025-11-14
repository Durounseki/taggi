import styles from "./styles.module.css";

function ProfileCard({ title, description, children }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      {children}
    </div>
  );
}
export default ProfileCard;
