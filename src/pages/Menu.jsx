import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ButtonMenu from "../components/Ui/ButtonMenu";
import Logo from "../components/Ui/Logo";
import CarouselComponent from "../components/Ui/carrossel/CarouselComponent";

const Menu = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ y: "100vh" }}
      animate={{ y: "0vh" }}
      exit={{ y: "-100vh" }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="menu-principal-container"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        gap: "1rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "linear-gradient(180deg, #7E3CE1 0%, #6A2BCC 100%)  ",
        zIndex: 10,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
        <Logo />
        <p style={{ marginTop: "-10px", fontSize: "4vw", textAlign: "center" }}>
          Exercite sua memória e fixe os sinais de libras!
        </p>
      </div>
      <div style={{ display: "flex", gap: "1rem" }}>
        <ButtonMenu
          texto="Aprender"
          type="aprender"
          onClick={() => navigate("/aprender")}
        />
        <ButtonMenu
          texto="Praticar"
          type="praticar"
          onClick={() => navigate("/praticar")}
        />
      </div>
      <div style={{ padding: ".3rem 1rem", margin: 0, boxSizing: "border-box", border: "2px solid #b8b8b83d", borderRadius: "10px"}}>
        <CarouselComponent />
      </div>
    </motion.div>
  );
};

export default Menu;
