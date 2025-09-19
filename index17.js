const computer = {
  placaMae: "B360M",
  placaDeVideo: "RX 4090",
  cpu: "Intel i3",
  font: {
    name: "XPG Core Reactor",
    watts: 800,
  },
  gabinete: {
    name: "GT GAMER",
    color: "Preto",
  },
  ram: [
    {
      name: "HyperX",
      size: 16000,
    },
    {
      name: "HyperX",
      size: 8000,
    },
  ],
};
console.log("Informações do computador:");
console.log("Placa mãe: ", computer.placaMae);
console.log("Placa de Vídeo: ", computer.placaDeVideo);
console.log("Processador: ", computer.cpu);
console.log("Fonte:", computer.font.name, computer.font.watts, "Watts");
console.log(
  "Gabinete:",
  computer.gabinete.name,
  "Cor:",
  computer.gabinete.color
);
console.log("Memória RAM:");
for (const ram of computer.ram) {
  console.log(ram.name, ram.size, "MBs");
}
