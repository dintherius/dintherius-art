(function () {
  var edition = window.EDITION || {};
  var works = window.WORKS || [];

  var line = document.getElementById("edition-line");
  if (line && edition.medium) {
    line.textContent = edition.medium + ", " + edition.format + ". " + edition.signed + ". Oplage " + edition.edition + ".";
  }

  var note = document.getElementById("placeholder-note");
  if (note) note.hidden = !works.some(function (work) { return work.placeholder; });

  var list = document.getElementById("gallery");
  if (!list) return;

  if (!works.length) {
    var empty = document.createElement("li");
    empty.textContent = "Er staan nog geen werken op de site.";
    list.appendChild(empty);
    return;
  }

  works.forEach(function (work) {
    var format = work.formatShort || edition.formatShort || "";
    var editionText = work.edition || edition.edition || "";

    var li = document.createElement("li");
    var link = document.createElement("a");
    link.href = "werk.html?id=" + encodeURIComponent(work.id);

    var img = document.createElement("img");
    img.src = work.image;
    img.width = 1600;
    img.height = 1600;
    img.alt = work.placeholder ? "Tijdelijk kleurvlak voor " + work.title : work.title;
    img.decoding = "async";

    var title = document.createElement("h2");
    title.textContent = work.title;

    var meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = format + " · oplage " + editionText;

    link.appendChild(img);
    link.appendChild(title);
    link.appendChild(meta);
    li.appendChild(link);
    list.appendChild(li);
  });
})();
