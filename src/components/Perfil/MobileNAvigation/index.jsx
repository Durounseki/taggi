import { Link } from "@tanstack/react-router";
import styles from "./styles.module.css";

function MobileCardNavigation({ sections, className }) {
  return (
    <aside className={className}>
      <div className={styles.cardGrid}>
        {sections.map((section) => (
          <Link key={section.id} to={section.path} className={styles.cardLink}>
            <div className={styles.cardIcon}>{section.icon}</div>
            <h3 className={styles.cardTitle}>{section.name}</h3>
          </Link>
        ))}
      </div>
    </aside>
  );
}

export default MobileCardNavigation;
