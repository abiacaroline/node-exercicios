const texto = "Oi, mundo!";
const letra = "o";
let contador = 0;
for (const char of texto.toLowerCase()) {
  if (char === letra) contador++;
}

console.log(`A letra ${letra} se repete ${contador} vezes no ${texto}`);
