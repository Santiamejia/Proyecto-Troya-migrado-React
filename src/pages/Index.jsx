//Importar components Link para el funcionamiento de la pagina.
import { Link } from 'react-router-dom';

//Importar componentes reutilizables del proyecto Nav y Footer.
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

//Importar componentes del carrusel de img.
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

//Importar estilos CSS de esta página.
import './Index.css';

function Index() {
  return (
    <div>
      {/*Componente de la NavBar de arriba*/}
      <Navbar />

      {/*Contenedor para el carrusel de img.*/}
      <div className="swiper-wrapper-custom">

        {/*//Componente Swiper para el carrusel.*/}
        <Swiper
          //Activa la navegación, paginación y autoplay para ek funcionamiento del currusel.
          modules={[Navigation, Pagination, Autoplay]} 
          //Carrusel sea infinito.
          loop={true}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          navigation={true}
        >
        
          {/*Img usadas para el carrusel*/}
          <SwiperSlide><img src="/principal.jpg" alt="slide 1" /></SwiperSlide>
          <SwiperSlide><img src="/principal2.avif" alt="slide 2" /></SwiperSlide>
          <SwiperSlide><img src="/principal3.jpg" alt="slide 3" /></SwiperSlide>
          <SwiperSlide><img src="/principal4.jpg" alt="slide 4" /></SwiperSlide>
        </Swiper>
      </div>

      {/*Contenedor de la sección de contenido*/}
      <div className="seccion-contenido">
        <div className="seccion-bienvenida">
          <h1 className="titulo-bienvenida">¡Bienvenido a Troya!</h1>
          <h2 className="subtitulo-bienvenida">Acá puedes vivir la mejor experiencia literaria.</h2>
          <p className="texto-bienvenida">
            Descubre reseñas, comparte opiniones y conecta con amantes del cine, las series y los libros.
          </p>
          <Link className="unete" to="/registro">Únete Ahora</Link>
        </div>

        <br />
      
        {/*Contenedor de la sección de tarjetas*/}
        <div className="contenedor-seccion">
          <div className="section-bar">
            <Link to="/recomendados"> {/*Redirección al link*/}
              <img src="/img/recomendado.png" alt="Recomendados" width="130" />
              <p className="texto-iconos">Recomendados</p>
            </Link>
            <p>Descubre los mejores puntuados de la semana.</p>
          </div>

          <div className="section-bar">
            <Link to="/retos"> {/*Redirección al link*/}
              <img src="/img/reto.png" alt="Retos" width="130" />
              <p className="texto-iconos">Sección Retos</p>
            </Link>
            <p>Mídete con miles de usuarios que ya forman parte de la experiencia Troya.</p>
          </div>

          <div className="section-bar">
            <Link to="/ranking"> {/*Redirección al link*/}
              <img src="/img/ranking.png" alt="Ranking" width="130" />
              <p className="texto-iconos">Ranking</p>
            </Link>
            <p>Espacio para los mejores.</p>
          </div>
        </div>

        {/*Contenedor de la sección última hora
        Aca van todos los contenidos que son publicados en un lapso de
        3 horas*/}
        <div className="ultima-hora">
          <h1>Última hora</h1>
          <p className="nuevo">Conoce lo más nuevo</p>
        </div>
      </div>

      {/*Componente de Footer o pie de pagina*/}
      <Footer />
    </div>
  );
}

//Exporta el componente index para ser usado donde se requiera.
export default Index;