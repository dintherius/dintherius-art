(function () {
  var root = document.getElementById("featured");
  if (!root || !window.featuredWork) return;

  var work = window.featuredWork();
  if (!work) {
    var empty = document.createElement("p");
    empty.className = "lede";
    empty.textContent = "No work to show yet.";
    root.appendChild(empty);
    return;
  }

  var feature = document.createElement("div");
  feature.className = "feature";

  var link = document.createElement("a");
  link.className = "feature-link";
  link.href = "work.html?id=" + encodeURIComponent(work.id);

  var img = document.createElement("img");
  img.src = work.image;
  img.width = 1600;
  img.height = 1600;
  img.alt = work.placeholder ? "Temporary colour field for " + work.title : work.title;
  img.decoding = "async";
  link.appendChild(img);

  var meta = document.createElement("div");
  meta.className = "feature-meta";

  var heading = document.createElement("h1");
  var titleLink = document.createElement("a");
  titleLink.href = link.href;
  titleLink.textContent = work.title;
  heading.appendChild(titleLink);

  var more = document.createElement("a");
  more.className = "more";
  more.href = "works.html";
  more.textContent = "All works";

  meta.appendChild(heading);
  meta.appendChild(more);
  feature.appendChild(link);
  feature.appendChild(meta);

  if (work.placeholder) {
    var note = document.createElement("p");
    note.className = "note";
    note.textContent = "Temporary image. A photograph of the print will follow.";
    feature.appendChild(note);
  }

  root.appendChild(feature);
})();
