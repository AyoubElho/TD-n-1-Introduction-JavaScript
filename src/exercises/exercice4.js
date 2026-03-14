// with while
function motifsWhile(taille) {
  let i = 0;
  while (i != taille) {
    console.log("*".repeat(i + 1));
    i++;
  }
}

// with for
function motifsFor(taille) {
  for (let i = 0; i < taille; i++) {
    console.log("*".repeat(i + 1));
  }
}
motifsFor(7);
