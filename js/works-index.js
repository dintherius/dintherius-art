(function () {
  var list = document.getElementById("gallery");
  if (!list || !window.worksNewestFirst) return;

  var works = window.worksNewestFirst();
  var note = document.getElementById("placeholder-note");
  if (note) note.hidden = !works.some(function (work) { return work.placeholder; });

  if (!works.length) {
    var empty = document.createElement("li");
    empty.textContent = "No works to show yet.";
    list.appendChild(empty);
    return;
  }

  works.forEach(function (work) {
    var item = document.createElement("li");
    var link = document.createElement("a");
    link.href = "work.html?id=" + encodeURIComponent(work.id);

    var img = document.createElement("img");
    img.src = work.image;
    img.width = 1600;
    img.height = 1600;
    img.alt = work.placeholder ? "Temporary colour field for " + work.title : work.title;
    img.decoding = "async";

    var title = document.createElement("h2");
    title.textContent = work.title;

    link.appendChild(img);
    link.appendChild(title);
    item.appendChild(link);
    list.appendChild(item);
  });
})();
