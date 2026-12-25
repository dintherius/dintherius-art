(function () {
  var root = document.getElementById("featured");
  if (!root || !window.worksNewestFirst) return;

  var ordered = window.worksNewestFirst();
  if (!ordered.length) {
    var empty = document.createElement("p");
    empty.className = "lede";
    empty.textContent = "No work to show yet.";
    root.appendChild(empty);
    return;
  }

  var requested = window.workById(new URLSearchParams(window.location.search).get("id") || "");
  var index = 0;
  if (requested) {
    for (var i = 0; i < ordered.length; i++) {
      if (ordered[i].id === requested.id) index = i;
    }
  }
  var work = ordered[index];
  var newer = index > 0 ? ordered[index - 1] : null;
  var older = index < ordered.length - 1 ? ordered[index + 1] : null;

  function landingHref(item) {
    return "index.html?id=" + encodeURIComponent(item.id);
  }

  function workHref(item) {
    return "works/" + item.slug + ".html";
  }

  var feature = document.createElement("div");
  feature.className = "feature";

  var link = document.createElement("a");
  link.className = "feature-link" + (work.placeholder ? "" : " is-photo");
  link.href = workHref(work);

  var img = document.createElement("img");
  img.src = work.image;
  img.width = 1600;
  img.height = 1600;
  img.alt = work.placeholder ? work.title + " — photograph forthcoming" : work.title;
  img.decoding = "async";
  link.appendChild(img);

  var meta = document.createElement("div");
  meta.className = "feature-meta";

  var heading = document.createElement("h1");
  var titleLink = document.createElement("a");
  titleLink.href = workHref(work);
  titleLink.textContent = work.title;
  heading.appendChild(titleLink);

  var nav = document.createElement("div");
  nav.className = "feature-nav";

  if (newer) {
    var previous = document.createElement("a");
    previous.className = "more";
    previous.href = landingHref(newer);
    previous.textContent = "Previous work";
    previous.setAttribute("data-step", "prev");
    nav.appendChild(previous);
  }

  var more = document.createElement("a");
  more.className = "more";
  more.href = "works.html";
  more.textContent = "All works";
  nav.appendChild(more);

  if (older) {
    var next = document.createElement("a");
    next.className = "more";
    next.href = landingHref(older);
    next.textContent = "Next work";
    next.setAttribute("data-step", "next");
    nav.appendChild(next);
  }

  meta.appendChild(heading);
  meta.appendChild(nav);
  feature.appendChild(link);
  feature.appendChild(meta);

  if (work.placeholder) {
    var note = document.createElement("p");
    note.className = "note";
    note.textContent = "Photograph forthcoming.";
    feature.appendChild(note);
  }

  root.appendChild(feature);
})();
