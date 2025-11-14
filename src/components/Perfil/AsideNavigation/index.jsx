import { Link, useMatches } from "@tanstack/react-router";
import styles from "./styles.module.css";

function AsideNavigation({ sections, className }) {
  const matches = useMatches();
  console.log(matches);
  const activePath = matches.slice(-1)[0]?.pathname || "/perfil";

  return (
    <aside className={className}>
      <nav className={styles.navLinks}>
        {sections.map((section) => {
          const isExact = section.path === "/perfil";
          const isActive = isExact
            ? activePath === section.path
            : activePath.startsWith(section.path) && activePath !== "/perfil";

          return (
            <Link
              key={section.id}
              to={section.path}
              className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
            >
              <span className={styles.linkIcon}>{section.icon}</span>
              <span className={styles.linkText}>{section.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default AsideNavigation;
