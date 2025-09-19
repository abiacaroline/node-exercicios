const readline = require("readline");

const prompt = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

prompt.question("Digite um número: ", (num) => {
  const number = Number.parseInt(num);
  if (Number.isNaN(number)) {
    console.log("Número inválido");
  } else {
    console.log(`A tabuada do ${number} é:`);
    for (let i = 1; i <= 10; i++) {
      const resultado = number * i;
      console.log(`${number} x ${i} = ${resultado}`);
    }
  }
  prompt.close();
});
