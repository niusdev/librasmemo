export const videosLibras = [
  "A.mp4",
  "B.mp4",
  "C.mp4",
  "D.mp4",
  "E.mp4",
  "F.mp4",
  "G.mp4",
  "H.mp4",
  "I.mp4",
  "J.mp4",
  "K.mp4",
  "L.mp4",
  "M.mp4",
  "N.mp4",
  "O.mp4",
  "P.mp4",
  "Q.mp4",
  "R.mp4",
  "S.mp4",
  "T.mp4",
  "U.mp4",
  "V.mp4",
  "W.mp4",
  "X.mp4",
  "Y.mp4",
  "Z.mp4",
];

export const letrasLibras = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Troca
  }
  return shuffled;
};

export const gerarParesDeCartas = (tamanhoDoJogo = 6) => {
  const paresCompletos = [];

  let indices = Array.from({ length: videosLibras.length }, (_, i) => i);

  indices = shuffleArray(indices);

  const indicesSelecionados = indices.slice(0, tamanhoDoJogo);

  indicesSelecionados.forEach((indice, novoIdDoPar) => {
    const video = videosLibras[indice];
    const letra = letrasLibras[indice];

    paresCompletos.push({
      midia: video,
      tipo: "video",
      idDoPar: novoIdDoPar,
    });

    paresCompletos.push({
      midia: letra,
      tipo: "letra",
      idDoPar: novoIdDoPar,
    });
  });

  const cartasEmbaralhadas = shuffleArray(paresCompletos);

  return cartasEmbaralhadas.map((props, id) => ({
    ...props,
    id,
  }));
};
