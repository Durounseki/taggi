import styles from "./styles.module.css";

function ProfileSection({ cards, headerContent, footerContent }) {
  return (
    <div className={styles.sectionContainer}>
      <div className={styles.sectionHeader}>{headerContent}</div>

      <div className={styles.sectionContent}>
        <div className={styles.sectionGrid}>{cards}</div>
        <div className={styles.sectionFooter}>{footerContent}</div>
      </div>
    </div>
  );
}

export default ProfileSection;
