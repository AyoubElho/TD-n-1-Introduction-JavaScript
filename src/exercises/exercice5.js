function premier(n) {
  if (n <= 1) {
    console.log(n + " n'est pas un nombre premier");
    return;
  }

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      console.log(
        n + " n'est pas un nombre premier, il est divisible par " + i,
      );
      return;
    }
  }

  console.log(n + " est un nombre premier");
}

premier(8);
premier(25);
