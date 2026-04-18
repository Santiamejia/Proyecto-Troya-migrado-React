import { Link } from 'react-router-dom';

function SeccionRetos() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <Link to="/">← Volver</Link>
      <h1>⚔️ Sección de Retos - Próximamente</h1>
      <p>Aquí irán los retos para competir con otros usuarios de Troya.</p>
    </div>
  );
}

export default SeccionRetos;