import { useJogoDaMemoria } from "../hooks/useJogoDaMemoria";
import styles from './Placar.module.css';

export const Placar = () => {
  const { quantidadeDeCartasViradas, quantidadeDePontos } = useJogoDaMemoria();

  return (
    <div className={styles["placar"]}>
      <Pontos titulo="Pontos" valor={quantidadeDePontos} />
      <Pontos titulo="Cartas viradas" valor={quantidadeDeCartasViradas} />
    </div>
  );
};

const Pontos = ({ titulo, valor }) => {
  return (
    <div style={{padding: "0.5rem 0"}}>
      <strong >{titulo}: </strong>
      <span>{valor}</span>
    </div>
  );
};
