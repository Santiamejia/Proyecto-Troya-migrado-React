import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <>
      <div className="logo">
        <Link to="/">
          <img src="../img/Troya.png" alt="Logotipo de Troya" />
          <div className="slogans">
            <p className="slogan">Reseñas</p>
            <p className="slogan2">Libros, películas y series</p>
          </div>
        </Link>
      </div>

      <nav className="nav-bar">
        <div className="nav-container">
          <Link to="/ingreso" className="nav-link">Ingresar</Link>
          <Link to="/registro" className="nav-link">Registrarse</Link>
          <Link to="/acerca-de" className="nav-link">Acerca de</Link>
        </div>
        <div className="nav-social">
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://x.com" target="_blank" rel="noreferrer">
            <i className="fab fa-x-twitter"></i>
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
            <i className="fab fa-facebook"></i>
          </a>
        </div>
      </nav>
    </>
  );
}

export default Navbar;