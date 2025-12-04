import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

import imagemPaginaAprender from "/aprender.png";
import imagemPaginaPraticar from "/praticar.png";

const CarouselComponent = () => {
  return (
    <div className="carousel-container">
      <Carousel
        showArrows={true} // Mostrar setas de navegação
        showStatus={false} // Esconder status (ex: "1 of 2")
        showIndicators={true} // Mostrar indicadores de slide (pontinhos)
        infiniteLoop={true} // Loop infinito dos slides
        autoPlay={true} // Reprodução automática
        interval={2500} // Intervalo de 5 segundos
        transitionTime={800} // Tempo de transição entre slides
        stopOnHover={true} // Pausar autoplay ao passar o mouse
        showThumbs={false} // Esconder miniaturas
        // Estilos para fazer o carrossel responsivo (largura baseada no container)
        // A biblioteca já é bem responsiva, mas estas são configurações gerais.
        // As imagens dentro devem ter max-width: 100% no CSS
      >
        <div>
          <img
            src={imagemPaginaAprender}
            alt="Página Aprender"
            className="carousel-image"
          />
          <p className="legend">Página de Aprendizado</p>
        </div>
        <div>
          <img
            src={imagemPaginaPraticar}
            alt="Página Praticar"
            className="carousel-image"
          />
          <p className="legend">Página de Prática</p>
        </div>
      </Carousel>
    </div>
  );
};

export default CarouselComponent;
