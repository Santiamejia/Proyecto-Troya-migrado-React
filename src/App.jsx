import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import AcercaDe from './pages/AcercaDe';
import Ingreso from './pages/Ingreso';
import Registro from './pages/Registro';
import Principal from './pages/Principal';
import Ranking from './pages/Ranking';
import SeccionRetos from './pages/SeccionRetos';
import RestaurarContrasena from './pages/RestaurarContrasena';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/home" element={<Home />} />
        <Route path="/acerca-de" element={<AcercaDe />} />
        <Route path="/ingreso" element={<Ingreso />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/principal" element={<Principal />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/retos" element={<SeccionRetos />} />
        <Route path="/restaurar-contrasena" element={<RestaurarContrasena />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;