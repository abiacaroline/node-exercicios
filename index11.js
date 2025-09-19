const filme = {
  titulo: "Vingadores",
  ano: 2012,
  diretor: "Joss Whedon",
  personagem: "Thor",
};
exibirPropriedades(filme);
function exibirPropriedades(obj) {
  for (prop in obj) {
    if (typeof obj[prop] === "number") {
      console.log(prop, obj[prop]);
    }
  }
}
