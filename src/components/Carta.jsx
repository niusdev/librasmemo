import classNames from "classnames";
import { useJogoDaMemoria } from "../hooks/useJogoDaMemoria";
import { useEffect, useRef } from "react";

export const Carta = ({ id, idDoPar, midia, tipo }) => {
  const { virarCarta, idsDasCartasViradas, idsDosParesEncontrados } =
    useJogoDaMemoria();

  const videoRef = useRef(null);

  const encontrada = idsDosParesEncontrados.includes(idDoPar);
  const virada = encontrada || idsDasCartasViradas.includes(id);
  const bloqueado = virada || idsDasCartasViradas.length > 1;

  const cn = classNames("carta", {
    "carta--virada": virada,
    "carta--encontrada": encontrada,
  });

  const isVideo = tipo === "video";
  const isLetra = tipo === "letra";

  const controlarClique = () => {
    virarCarta({ id, idDoPar });
  };

  useEffect(() => {
    if (isVideo && videoRef.current) {
      if (virada) {
        videoRef.current.play().catch((error) => {
          console.log("Play bloqueado pelo navegador ou erro:", error);
        });
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [virada, isVideo]);

  return (
    <button
      id={id}
      className={cn}
      onClick={controlarClique}
      disabled={bloqueado}
    >
      <div className="carta__conteudo">
        <div className="carta__frente" />
        <div className="carta__costas">
          {isVideo ? (
            <video ref={videoRef} src={midia} muted>
              Seu navegador não suporta a tag de vídeo.
            </video>
          ) : isLetra ? (
            <div className="carta__letra-wrapper">
              <span className="carta__letra">{midia}</span>
            </div>
          ) : (
            <img alt={idDoPar} src={midia} />
          )}
        </div>
      </div>
    </button>
  );
};
