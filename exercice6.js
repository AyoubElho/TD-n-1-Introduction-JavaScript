function fibo1(n) {
    if (n < 0) {
        return "Erreur : n doit être un entier positif ou nul.";
    } else if (n === 0) {
        return 0n;
    } else if (n === 1) {
        return 1n;
    } else {
        let u0 = 0n;
        let u1 = 1n;
        let un = 0n;

        for (let i = 2; i <= n; i++) {
            un = u0 + u1;
            u0 = u1;
            u1 = un;
        }

        return un;
    }
}

const n = 5;
console.log(`La valeur de u_${n} est : ${fibo1(n)}`);
