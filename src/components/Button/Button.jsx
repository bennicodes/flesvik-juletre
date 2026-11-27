import styles from "./Button.module.css";

// variant: "primary" (red), "secondary" (red outline), "light" (for red backgrounds), "ghost" (unstyled)
const Button = ({
  children,
  classname = "",
  variant = "primary",
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant] ?? ""} ${classname}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
