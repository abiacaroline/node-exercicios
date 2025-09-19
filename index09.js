function ehQuadradoPerfeito(numero) {
  if (numero < 0) return false;

  const raiz = Math.sqrt(numero);
  return Number.isInteger(raiz);
}

console.log(ehQuadradoPerfeito(16));
