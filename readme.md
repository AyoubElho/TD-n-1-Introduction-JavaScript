# TD1 - Exercices JavaScript

Ce dossier est organise avec une structure simple et propre, proche des bonnes pratiques.

## Structure du projet

```text
Td1/
  README.md
  .gitignore
  src/
    index.html
    exercises/
      exercice1.js
      exercice2.js
      exercice2-plus.js
      exercice3.js
      exercice4.js
      exercice4-bis.js
      exercice5.js
      exercice6.js
  docs/
    execution-images/
    execution-output/
```

## Pourquoi cette organisation

- `src/` contient uniquement le code source.
- `src/exercises/` regroupe tous les exercices avec des noms coherents.
- `docs/` contient les resultats d'execution (images + sorties texte).
- `README.md` explique clairement le projet et facilite la navigation.

## Environnement

- Node.js : `v24.14.0`

## Notes pour les exercices interactifs

- `src/exercises/exercice1.js` : `prompt()` simule avec `32`
- `src/exercises/exercice3.js` : `prompt()` simule avec `9`, `2`, `5`
- `src/exercises/exercice4-bis.js` : `prompt()` simule avec `7`

## Exercice 1 (`src/exercises/exercice1.js`)

Convertit une temperature de Fahrenheit vers Celsius et affiche le resultat avec 2 decimales.

![Execution Exercice 1](docs/execution-images/exercice1.svg)

## Exercice 2 (`src/exercises/exercice2.js`)

Convertit une duree en secondes vers jours, heures, minutes et secondes.

![Execution Exercice 2](docs/execution-images/exercice2.svg)

## Exercice 2+ (`src/exercises/exercice2-plus.js`)

Meme principe que l'exercice 2, mais affiche seulement les unites non nulles avec la bonne forme singulier/pluriel.

![Execution Exercice 2+](docs/execution-images/exercice2-plus.svg)

## Exercice 3 (`src/exercises/exercice3.js`)

Lit trois valeurs, les trie, puis affiche le tableau trie.

![Execution Exercice 3](docs/execution-images/exercice3.svg)

## Exercice 4 (`src/exercises/exercice4.js`)

Affiche un motif triangulaire aligne a gauche avec des caracteres `*`.

![Execution Exercice 4](docs/execution-images/exercice4.svg)

## Exercice 4 Bis (`src/exercises/exercice4-bis.js`)

Affiche une pyramide centree selon la taille saisie.

![Execution Exercice 4 Bis](docs/execution-images/exercice4-bis.svg)

## Exercice 5 (`src/exercises/exercice5.js`)

Verifie si un nombre est premier et explique la divisibilite quand il ne l'est pas.

![Execution Exercice 5](docs/execution-images/exercice5.svg)

## Exercice 6 (`src/exercises/exercice6.js`)

Calcule la valeur de Fibonacci `u_n` de maniere iterative avec `BigInt`.

![Execution Exercice 6](docs/execution-images/exercice6.svg)
