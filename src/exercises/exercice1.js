function fahrenheitToCelsius() {
  let f = prompt("farehight");
  let tempC = (5 / 9) * (f - 32);
  console.log(
    `cette température équivaut a ${tempC.toFixed(2)}  degrés Celsius`,
  );
}
fahrenheitToCelsius()

