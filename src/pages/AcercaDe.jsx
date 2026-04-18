import { useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './AcercaDe.css';

function AcercaDe() {
  const fadeRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    fadeRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el);
  };

  return (
    <div>
      <Navbar />

      <div className="titulo-acerca">
        <h1>Acerca de Troya</h1>
        <p>La historia detrás del proyecto</p>
      </div>

      <div className="divisor fade-in" ref={addRef}>
        <i className="fas fa-book-open"></i>
      </div>

      <div className="seccion fade-in" ref={addRef}>
        <p className="seccion-titulo">Historia</p>
        <p className="seccion-subtitulo">¿Cómo nació Troya?</p>
        <div className="historia-wrap">
          <div className="historia-linea"></div>
          <div>
            <p>Troya nació de una idea simple: <strong>un lugar donde los amantes de las historias pudieran encontrarse.</strong></p>
            <p>El nombre <em>Troya</em> evoca épica, narrativa y pasión — exactamente lo que sentimos cada vez que terminamos un libro que nos cambió.</p>
            <p>Hoy, Troya está en versión alfa: <strong>comunidad, retos, rankings y reseñas honestas.</strong></p>
          </div>
        </div>
      </div>

      <div className="divisor fade-in" ref={addRef}>
        <i className="fas fa-fire"></i>
      </div>

      <div className="seccion fade-in" ref={addRef}>
        <p className="seccion-titulo">Misión & Visión</p>
        <p className="seccion-subtitulo">Lo que nos mueve</p>
        <div className="mv-grid">
          <div className="mv-card">
            <span className="icono"><i className="fas fa-bullseye"></i></span>
            <h3>Misión</h3>
            <p>Conectar a personas apasionadas por las historias a través de reseñas auténticas y retos culturales.</p>
          </div>
          <div className="mv-card">
            <span className="icono"><i className="fas fa-eye"></i></span>
            <h3>Visión</h3>
            <p>Ser la plataforma de referencia en habla hispana para descubrir, opinar y debatir sobre cultura audiovisual y literaria.</p>
          </div>
        </div>
      </div>

      <div className="franja fade-in" ref={addRef}>
        <p>"Toda gran historia merece ser compartida."</p>
        <span>— El equipo Troya</span>
      </div>

      <div className="divisor fade-in" ref={addRef}>
        <i className="fas fa-user-pen"></i>
      </div>

      <div className="seccion fade-in" ref={addRef}>
        <p className="seccion-titulo">El equipo</p>
        <div className="equipo-card">
          <div className="equipo-avatar">
            <img src="/img/foto-avatar.png" alt="Santiago Mejía" />
          </div>
          <div className="equipo-info">
            <h3>Santiago Mejía</h3>
            <p className="rol">Fundador & Desarrollador</p>
            <p>Ingeniero en sistemas computacionales y desarrollador apasionado por el diseño web.</p>
            <div className="equipo-social">
              <a href="mailto:contacto.desetech@gmail.com"><i className="fas fa-envelope"></i></a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
              <a href="https://x.com" target="_blank" rel="noreferrer"><i className="fab fa-x-twitter"></i></a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default AcercaDe;