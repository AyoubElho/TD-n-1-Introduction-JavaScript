function hjms(s) {
  let jours = parseInt(s / 86400);
  let heures = parseInt(s / 3600) - jours * 24;
  let minutes = parseInt(s / 60) - (jours * 1440 + heures * 60);
  let secondes = s - (jours * 86400 + heures * 3600 + minutes * 60);

  let results = "";

  if (jours != 0) {
    results += jours + (jours == 1 ? " jour " : " jours ");
  }
  if (heures != 0) {
    results += heures + (heures == 1 ? " heure " : " heures ");
  }
  if (minutes != 0) {
    results += minutes + (minutes == 1 ? " minute " : " minutes ");
  }
  if (secondes != 0) {
    results += secondes + (secondes == 1 ? " seconde " : " secondes ");
  }

  console.log("Cette durée équivaut à " + results);
}

hjms(3621);
