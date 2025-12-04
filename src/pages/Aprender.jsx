import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Aprender = () => {
  const navigate = useNavigate();
  const pageVariants = {
    initial: { y: '100vh', opacity: 0 },
    in: { y: '0vh', opacity: 1 },
    out: { y: '100vh', opacity: 0 }
  };

  const handleCategoryClick = (category) => {
    navigate(`/aprender/${category}`);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="in"
      exit="out"
      transition={{ duration: 0.5, ease: "easeInOut" }}
      style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        paddingTop: '50px',
        backgroundColor: '#1F2128',
        color: '#fff'
      }}
    >

      <h2>Dicionário de LIBRAS</h2>
      <p style={{ marginTop:"-10px" , marginBottom: '30px' }}>Selecione uma categoria para aprender:</p>
      
      <div 
        onClick={() => handleCategoryClick('alfabeto')}
        style={styles.categoryCard}
      >
        Alfabeto Manual (Datilologia)
      </div>

      <button 
        className="button" 
        onClick={() => navigate('/')} 
        style={styles.backButton}
      >
        Voltar ao Menu
      </button>
    </motion.div>
  );
};

const styles = {
  categoryCard: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    width: '80%',
    maxWidth: '400px',
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '1.2em',
    fontWeight: 'bold',
    color: '#361362',
    transition: 'transform 0.2s',
  },
  backButton: {
    marginTop: '40px', 
    padding: '10px 20px',
    backgroundColor: '#8234E9',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  }
};

export default Aprender;