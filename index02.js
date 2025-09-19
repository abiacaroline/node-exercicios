ladoA = 2;
ladoB = 3;
ladoC = 1;

if (ladoA === ladoB && ladoB === ladoC) {
  console.log("Equilátero");
} else if (ladoA === ladoB || ladoA === ladoC || ladoB === ladoC) {
  console.log("Isósceles");
} else {
  console.log("Escaleno");
}
