import { Link } from "@tanstack/react-router";
import styles from "./styles.module.css";

function Button({
  children,
  variant = "primary",
  to,
  className,
  disabled,
  type = "button",
  ...rest
}) {
  const classNames = [styles.btn, styles[variant], className || ""].join(" ");

  if (to) {
    return (
      <Link to={to} className={classNames} disabled={disabled} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classNames} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}

export default Button;
