// import styles from "./Button.module.css";
import styles from "./Button.module.css";

interface Props {
  type:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "info"
    | "light"
    | "link"
    | "danger"
    | "dark";
  label?: string;
  children?: React.ReactNode;
  onClick: (type: string) => void;
}

const Button = ({ type, label, children, onClick }: Props) => {
  const className = "btn btn-" + type;
  return (
    <button
      type="button"
      className={[
        styles.button,
        styles["button-" + type.charAt(0).toUpperCase() + type.slice(1)],
      ].join(" ")}
      onClick={() => onClick(type)}
    >
      {children ?? label}
    </button>
  );
};

export default Button;
