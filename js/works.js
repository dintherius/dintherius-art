/* Works shown on dintherius.art.
   The homepage, the works index, the work page, and the contact
   list all read this file.

   Add a work by appending an object. It does not need to belong
   to any existing group of works.

   Per work:
   - id: work.html?id=  (keep an id once a link has been shared)
   - title
   - image: path to the picture
   - date: ISO date, used for order. Newest first on the index.
   - featured: true for the work on the homepage.
     If several are featured, the latest date is used.
     If none are featured, the latest date is used.
   - slug: file name of the static page, works/SLUG.html
   - placeholder: true while the image is a temporary sheet
   - inSitu: optional second image path. Omitted means nothing is shown.
   - paper: optional override of the shared brand. Empty or omitted uses EDITION.paper.
   - text: optional sentence. Empty or omitted means it is not shown.
   - status: optional, for example "Reserved". Empty or omitted means it is not shown.

   A work may override any EDITION field (dimensions, edition, signed,
   paper, certificate, availability).

   Replace a photograph by overwriting the jpg and setting placeholder to false.
*/
window.EDITION = {
  dimensions: "approx. 60 × 60 cm, with a white border",
  edition: "Edition of 12 + 1 AP",
  signed: "Signed and numbered",
  paper: "Hahnemühle",
  certificate: "Each print is issued with a certificate of authenticity.",
  availability: "One impression is made first. Further impressions on request."
};

window.WORKS = [
  {
    id: "01",
    slug: "mondrian-models-i",
    title: "Mondrian Models I",
    image: "images/mondrian-models-01.jpg",
    date: "2026-01-01",
    placeholder: true
  },
  {
    id: "02",
    slug: "mondrian-models-ii",
    title: "Mondrian Models II",
    image: "images/mondrian-models-02.jpg",
    date: "2026-02-01",
    placeholder: true
  },
  {
    id: "03",
    slug: "mondrian-models-iii",
    title: "Mondrian Models III",
    image: "images/mondrian-models-03.jpg",
    date: "2026-03-01",
    placeholder: true
  },
  {
    id: "04",
    slug: "mondrian-models-iv",
    title: "Mondrian Models IV",
    image: "images/mondrian-models-04.jpg",
    date: "2026-04-01",
    placeholder: true
  },
  {
    id: "05",
    slug: "mondrian-models-v",
    title: "Mondrian Models V",
    image: "images/mondrian-models-05.jpg",
    date: "2026-05-01",
    placeholder: true
  },
  {
    id: "06",
    slug: "mondrian-models-vi",
    title: "Mondrian Models VI",
    image: "images/mondrian-models-06.jpg",
    date: "2026-06-01",
    placeholder: true
  },
  {
    id: "07",
    slug: "mondrian-models-vii",
    title: "Mondrian Models VII",
    image: "images/mondrian-models-07.jpg",
    date: "2026-07-01",
    featured: true,
    placeholder: true
  }
];

function workDate(work) {
  return (work && work.date) || "";
}

window.workField = function (work, key) {
  if (work && work[key]) return work[key];
  var edition = window.EDITION || {};
  return edition[key] || "";
};

window.workById = function (raw) {
  if (!raw) return null;
  var id = raw.length === 1 ? "0" + raw : raw;
  var works = window.WORKS || [];
  for (var i = 0; i < works.length; i++) {
    if (works[i].id === id || works[i].id === raw) return works[i];
  }
  return null;
};

window.worksNewestFirst = function () {
  return (window.WORKS || []).slice().sort(function (a, b) {
    return workDate(b).localeCompare(workDate(a));
  });
};

window.featuredWork = function () {
  var works = window.WORKS || [];
  var flagged = works.filter(function (work) { return work.featured; });
  var pool = flagged.length ? flagged : works;
  return pool.slice().sort(function (a, b) {
    return workDate(b).localeCompare(workDate(a));
  })[0] || null;
};
