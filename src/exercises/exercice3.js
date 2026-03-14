function troisNombres() {
  let a = prompt("1 ére nombre : ");
  let b = prompt("2 ére nombre : ");
  let c = prompt("3 ére nombre : ");

  let array = [a, b, c].sort();
  console.log(array);
}
troisNombres()