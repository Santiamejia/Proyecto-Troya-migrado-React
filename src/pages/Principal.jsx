import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Principal.css';

function Principal() {
  const [fecha, setFecha] = useState('');

  useEffect(() => {
    const actualizar = () => {
      const ahora = new Date();
      const opciones = {
        weekday: 'long', year: 'numeric', month: 'long',
        day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit',
      };
      setFecha(ahora.toLocaleDateString('es-ES', opciones));
    };
    actualizar();
    const id = setInterval(actualizar, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <header>
        <h1>Bienvenido al Tutorial de HTML y CSS</h1>
        <h2>Por: Santiago Mejía</h2>
        <h3>Fundamentos en la Implementación de Componentes Front-end</h3>
        <p>Hoy es <span>{fecha}</span></p>
      </header>

      <main>
        <div className="flashcards-container">
          <div className="flashcard" id="html">
            <h2>¿Qué es HTML?</h2>
            <p>HTML es el lenguaje que permite estructurar el contenido de una página web.</p>
          </div>
          <div className="flashcard" id="css">
            <h2>¿Qué es CSS?</h2>
            <p>CSS se utiliza para dar estilo a las páginas web.</p>
          </div>
          <div className="flashcard" id="estructura">
            <h2>Estructura básica</h2>
            <p>Incluye etiquetas como <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> y <code>&lt;body&gt;</code>.</p>
          </div>
        </div>
      </main>

      <footer>
        <button className="boton">
          <Link to="/">Volver al inicio</Link>
        </button>
      </footer>
    </div>
  );
}

export default Principal;