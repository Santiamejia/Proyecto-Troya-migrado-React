import { Link, useNavigate } from 'react-router-dom';
import './Registro.css';

function Registro() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      nombres: document.getElementById('nombres').value,
      apellidos: document.getElementById('apellidos').value,
      fecha_nacimiento: document.getElementById('fecha_nacimiento').value,
      correo: document.getElementById('correo').value,
      contrasena: document.getElementById('contrasena').value,
    };

    console.log('formulario enviado', formData);

    try {
      const response = await fetch('http://localhost:3000/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (response.ok) {
        alert('¡Cuenta creada exitosamente!');
        navigate('/');
      } else {
        alert('Error: ' + result.mensaje);
      }
    } catch (error) {
      console.log('Error:', error);
      alert('No se pudo conectar con el servidor');
    }
  };

  return (
    <div className="body-registro">
      <Link className="volver" to="/">Volver</Link>

      <div className="contenedor-registro">
        <img className="logo-registro" src="/img/Troya.png" alt="Logo Troya" />
        <h1 className="titulo-registro">Crear cuenta en Troya</h1>

        <div className="cuadro-registro">
          <form className="registro-formulario" id="registroForm">
            <div className="fila-doble">
              <div>
                <label htmlFor="nombres">Nombres</label>
                <input type="text" id="nombres" name="nombres" required />
              </div>
              <div>
                <label htmlFor="apellidos">Apellidos</label>
                <input type="text" id="apellidos" name="apellidos" required />
              </div>
            </div>
            <div>
              <label htmlFor="fecha_nacimiento">Fecha de nacimiento</label>
              <input type="date" id="fecha_nacimiento" name="fecha_nacimiento" required />
            </div>
            <div>
              <label htmlFor="correo">Correo electrónico</label>
              <input type="email" id="correo" name="correo" required />
            </div>
            <div>
              <label htmlFor="contrasena">Contraseña</label>
              <input type="password" id="contrasena" name="contrasena" required />
            </div>
            <button type="button" onClick={handleSubmit}>Crear cuenta</button>
            <Link className="inicio-sesion" to="/ingreso">
              ¿Ya tienes cuenta? Inicia sesión
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Registro;