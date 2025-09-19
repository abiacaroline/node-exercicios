function fahrenheit(celsius) {
  let resultado = (celsius * 9) / 5 + 32;
  return resultado;
}

const celsius = 5;
console.log(
  `A temperatura ${celsius} °C em Fahrenheit é: `,
  fahrenheit(celsius)
);
