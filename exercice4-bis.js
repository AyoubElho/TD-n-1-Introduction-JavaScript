function motifsFor() {
  let taille = prompt("Entrez la taille du motif :");
  for (let i = 0; i < taille; i++) {
    console.log(" ".repeat(taille - i - 1) + "*".repeat(2 * i + 1));
  }
}

motifsFor(7);