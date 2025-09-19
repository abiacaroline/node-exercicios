const readline = require('readline');

const prompt = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("Bem vindo ao programa");
console.log("[1] - Data atual");
console.log("[2] - Horário atual");
console.log("[3] - Ver animais");
console.log("[4] - Ver comidas");
console.log("[5] - Ver linguagens");
console.log("[0] - Sair");

prompt.question("> Selecione o que deseja fazer: ", (opcao) => {
  switch (opcao) {
    case "1": {
      const date = new Date();
      const day = date.getDate();
      const month = date.getMonth() + 1;
      const year = date.getFullYear();

      console.log(`Data atual: ${day}/${month}/${year}`);
      break;
    }
    case "2": {
      const date = new Date();
      const hours = date.getHours();
      const minutes = date.getMinutes();

      console.log(`Horário atual: ${hours}:${minutes}`);
      break;
    }
    case "3": {
      console.log("Animais: Cachorro, Gato, Leão, Tigre");
      break;
    }
    case "4": {
      console.log("Comidas: Pizza, Sushi, Churrasco, Salada");
      break;
    }
    case "5": {
      console.log("Linguagens: JavaScript, Python, Java, C#");
      break;
    }
    default:
      console.log("Fim do programa");
  }

  prompt.close();
});
