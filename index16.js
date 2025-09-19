exibirAsteriscos(5);

function exibirAsteriscos(linhas) {
  asteriscos = "";
  for (let i = 1; i <= linhas; i++) {
    asteriscos += "*";

    console.log(asteriscos);
  }
}
