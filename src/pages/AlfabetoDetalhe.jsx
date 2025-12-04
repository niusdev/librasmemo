import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { videosLibras, letrasLibras } from "../constants/cartas";

const AlfabetoDetalhe = () => {
  const navigate = useNavigate();
  const pageVariants = {
    initial: { x: "100vw", opacity: 0 },
    in: { x: "0vw", opacity: 1 },
    out: { x: "100vw", opacity: 0 },
  };

  const alfabetoData = videosLibras.map((video, index) => ({
    video: video,
    letra: letrasLibras[index],
  }));

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="in"
      exit="out"
      transition={{ duration: 0.5, ease: "easeInOut" }}
      style={styles.container}
    >
      <button onClick={() => navigate("/aprender")} style={styles['backButton']}>
        {"< Voltar às Categorias"}
      </button>
      <h2>Alfabeto Manual de LIBRAS</h2>
      <div style={styles.listContainer}>
        {alfabetoData.map((item, index) => (
          <div key={index} style={styles.listItem}>
            <div style={styles.videoWrapper}>
              <video
                controls
                playsInline
                style={styles.video}
                src={`/${item.video}`}
              >
                Seu navegador não suporta a tag de vídeo.
              </video>
            </div>
            <div style={styles.letterWrapper}>{item.letra}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const styles = {
  container: {
    height: "100vh",
    overflowY: "auto",
    padding: "20px",
    backgroundColor: "#8234E9",
    color: "#fff",
  },
  backButton: {
    padding: '10px 20px',
    backgroundColor: '#fff',
    color: '#8234E9',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontFamily: 'Quicksand',
    fontWeight: 'bold'
  },
  listContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", 
    gap: "20px", 
    padding: "20px",
  },
  listItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between", 
    backgroundColor: "#1F2128",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    padding: "15px 10px", 
    transition: "transform 0.2s", 
  },
  videoWrapper: {
    width: "100%",
    aspectRatio: "1 / 1",
    overflow: "hidden",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  letterWrapper: {
    marginTop: "10px",
    fontSize: "2.5em",
    fontWeight: "900",
    color: "#ff9f22ff", 
  },
};

export default AlfabetoDetalhe;
