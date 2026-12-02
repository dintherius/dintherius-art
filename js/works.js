/* Werken van dintherius.art
   Pas de serie hier aan. De galerij, de werkpagina en de keuzelijst
   op het contactformulier lezen dit bestand.

   Per werk:
   - id: adres van de pagina, werk.html?id=01 (niet wijzigen als de link al gedeeld is)
   - title: titel op de site
   - image: pad naar de afbeelding
   - placeholder: true zolang de afbeelding een tijdelijk kleurvlak is
   - text: optionele zin over dit werk (weglaten of "" = niet tonen)
   - status: optioneel, bijvoorbeeld "Gereserveerd" (weglaten of "" = niet tonen)

   Een werk mag een veld uit EDITION overschrijven (format, edition, editionDetail,
   signed, availability, medium) als dat ene werk afwijkt.

   Foto vervangen: overschrijf images/mondrian-models-01.jpg t/m 07
   en zet placeholder op false. De regel over de tijdelijke afbeelding verdwijnt dan.
*/
window.EDITION = {
  medium: "Archival art print",
  format: "ca. 60 × 60 cm, met witte rand",
  formatShort: "ca. 60 × 60 cm",
  edition: "max. 12 + 1 AP",
  editionDetail: "maximaal 12 exemplaren en 1 artist's proof (AP)",
  signed: "Gesigneerd en genummerd",
  availability: "Van elk werk wordt eerst één afdruk gemaakt. Extra exemplaren alleen op bestelling."
};

window.WORKS = [
  {
    id: "01",
    title: "Mondrian Models 1",
    image: "images/mondrian-models-01.jpg",
    placeholder: true
  },
  {
    id: "02",
    title: "Mondrian Models 2",
    image: "images/mondrian-models-02.jpg",
    placeholder: true
  },
  {
    id: "03",
    title: "Mondrian Models 3",
    image: "images/mondrian-models-03.jpg",
    placeholder: true
  },
  {
    id: "04",
    title: "Mondrian Models 4",
    image: "images/mondrian-models-04.jpg",
    placeholder: true
  },
  {
    id: "05",
    title: "Mondrian Models 5",
    image: "images/mondrian-models-05.jpg",
    placeholder: true
  },
  {
    id: "06",
    title: "Mondrian Models 6",
    image: "images/mondrian-models-06.jpg",
    placeholder: true
  },
  {
    id: "07",
    title: "Mondrian Models 7",
    image: "images/mondrian-models-07.jpg",
    placeholder: true
  }
];
