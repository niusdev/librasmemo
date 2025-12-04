import styles from "./ButtonMenu.module.css";

const ButtonMenu = ({ type, texto, onClick }) => {
  const buttonBaseStyle = styles["button-base"];

  let dynamicButtonStyle = "";

  if (type === "aprender") {
    dynamicButtonStyle = styles["button-aprender"];
  } else if (type === "praticar") {
    dynamicButtonStyle = styles["button-praticar"];
  }

  const finalClassName = `${buttonBaseStyle} ${dynamicButtonStyle}`;

  return (
    <button className={finalClassName} onClick={onClick}>
      {texto}
    </button>
  );
};

export default ButtonMenu;
