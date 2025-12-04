import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { JogoDaMemoria } from "../components/JogoDaMemoria";

const Praticar = () => {
  const navigate = useNavigate();

  const handleVoltar = () => {
    navigate("/");
  };

  const pageVariants = {
    initial: { y: "100vh", opacity: 0 },
    in: { y: "0vh", opacity: 1 },
    out: { y: "100vh", opacity: 0 },
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="in"
      exit="out"
      transition={{ duration: 0.5, ease: "easeInOut" }}
      style={{
        margin: 0,
        padding: 0,
      }}
    >
      <JogoDaMemoria onVoltar={handleVoltar} />
    </motion.div>
  );
};

export default Praticar;
