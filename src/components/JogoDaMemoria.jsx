import { useEffect } from "react";
import { LogicaJogoDaMemoriaProvider } from "../contexts/LogicaJogoDaMemoria";
import { useJogoDaMemoria } from "../hooks/useJogoDaMemoria";
import { Carta } from "./Carta";
import { Placar } from "./Placar";
import { Resultado } from "./Resultado";
import Logo from "./Ui/Logo";
import styles from "./Ui/jogo/Jogo.module.css";
export const JogoDaMemoria = ({ onVoltar }) => {
  return (
    <LogicaJogoDaMemoriaProvider>
      <JogoDaMemoriaConteudo onVoltar={onVoltar} />
    </LogicaJogoDaMemoriaProvider>
  );
};

const JogoDaMemoriaConteudo = ({ onVoltar }) => {
  const { cartas, iniciarJogo } = useJogoDaMemoria();

  useEffect(() => {
    iniciarJogo();
  }, []);

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "1rem",
          alignItems: "center",
        }}
      >
        <button
          onClick={onVoltar}
          className="button"
          style={{
            padding: "10px 15px",
            cursor: "pointer",
          }}
        >
          {"< Voltar"}
        </button>
        <Logo />
        <div>{"     "}</div>
      </div>
      <div className={styles["jogo-da-memoria__conteudo"]}>
        <Placar />

        {cartas?.length === 0 ? (
          <p>Carregando cartas...</p>
        ) : (
          <div className={styles["cartas"]}>
            {cartas.map((props) => (
              <Carta key={props.id} {...props} />
            ))}
          </div>
        )}
      </div>
      <Resultado />
    </div>
  );
};
