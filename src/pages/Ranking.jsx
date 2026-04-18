import { Link } from 'react-router-dom';

function Ranking() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <Link to="/">← Volver</Link>
      <h1>🏆 Ranking - Próximamente</h1>
      <p>Aquí irá el ranking de los mejores usuarios de Troya.</p>
    </div>
  );
}

export default Ranking;