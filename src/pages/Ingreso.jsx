import { Link, useNavigate } from 'react-router-dom';
import './Ingreso.css';

function Ingreso() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const correo = e.target['correo'].value;
    const contrasena = e.target['contrasena'].value;

    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, contrasena }),
      });
      const result = await response.json();
      if (response.ok) {
        alert('¡Bienvenido!');
        navigate('/');
      } else {
        alert('Error: ' + result.mensaje);
      }
    } catch {
      alert('No se pudo conectar con el servidor');
    }
  };

  return (
    <div className="ingreso">
      <Link className="volver" to="/">Volver</Link>

      <img className="logo-ingreso" src="/img/Troya.png" alt="Logo Troya" />
      <h1 className="titulo-inicio-sesion">Inicia sesión en Troya</h1>

      <div className="cuadro-inicio-sesion">
        <form className="formulario-ingreso" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="correo">Correo electrónico</label>
            <input type="email" id="correo" name="correo" required />
          </div>
          <div>
            <label htmlFor="contrasena">Contraseña</label>
            <input type="password" id="contrasena" name="contrasena" required />
          </div>
          <button type="submit">Iniciar sesión</button>
          <Link className="restaurar-contrasena" to="/restaurar-contrasena">
            ¿Olvidaste tu contraseña?
          </Link>
          <button type="button">Inicia sesión con Google</button>
          <Link className="crear-cuenta" to="/registro">
            Crear cuenta nueva
          </Link>
        </form>
      </div>
    </div>
  );
}

export default Ingreso;