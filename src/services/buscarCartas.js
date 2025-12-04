import { gerarParesDeCartas } from "../constants/cartas";

export const buscarCartas = async () => {
  return gerarParesDeCartas(6);
};
