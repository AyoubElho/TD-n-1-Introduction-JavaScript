function hjms(s) {
  let jours = parseInt(s / 86400);
  let heures = parseInt(s / 3600) - jours * 24;
  let minutes = parseInt(s / 60) - (jours * 1440 + heures * 60);
  let secondes = s - (jours * 86400 + heures * 3600 + minutes * 60);

  console.log(
    "Cette durée équivaut à " +
      jours +
      " jours " +
      heures +
      " heures " +
      minutes +
      " minutes " +
      secondes +
      " secondes",
  );
}

hjms(235789);
hjms(567231);