const player = {
  inventario: {
    itens: [
      {
        name: "Espada",
        durabilidade: 160,
        encantamentos: [
          { name: "Indestrutível", nivel: 2 },
          { name: "Força", nivel: 3 },
        ],
      },
      { name: "Escudo", durabilidade: 300 },
    ],

    pocoes: [
      { type: "Regeneração", duracao: 12 },
      { type: "Defesa", duracao: 30 },
    ],
  },
};

//console.log(player.inventario.pocoes[0].type, player.inventario.pocoes[0].duracao)
//for (const pocoes of player.inventario.pocoes){
//console.log(pocoes.type, pocoes.duracao)
//console.log("Nome:",player.inventario.itens[1].name,"\nDuração:", player.inventario.itens[1].durabilidade)
