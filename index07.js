function max(lista) {
  if (lista.length === 0) {
    return null;
  }

  return Math.max(...lista);
}

console.log(max([5, 12, 8, 21, 3])); // 21
