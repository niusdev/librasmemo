import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useLocation 
} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Menu from './pages/Menu';
import Aprender from './pages/Aprender';
import Praticar from './pages/Praticar';
import AlfabetoDetalhe from './pages/AlfabetoDetalhe';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait"> 
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Menu />} />
        <Route path="/aprender" element={<Aprender />} />
        <Route path="/aprender/:categoria" element={<AlfabetoDetalhe />} />
        <Route path="/praticar" element={<Praticar />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <Router>
    <AnimatedRoutes />
  </Router>
);

export default App;