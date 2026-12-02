(function () {
  var line = document.getElementById("edition-line");
  var edition = window.EDITION;
  if (!line || !edition) return;

  var medium = edition.medium.charAt(0).toLowerCase() + edition.medium.slice(1);
  line.textContent =
    "Elk werk is een " + medium + ", " + edition.format + ". " +
    edition.signed + ". De oplage is " + edition.editionDetail + ". " +
    edition.availability;
})();
