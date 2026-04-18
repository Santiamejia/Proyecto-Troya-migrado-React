import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <Link to="/">Volver</Link>
      <h1>Home - Próximamente</h1>
      <p>Aquí irá el dashboard del usuario: reseñas, actividad, retos y más.</p>
    </div>
  );
}

export default Home;