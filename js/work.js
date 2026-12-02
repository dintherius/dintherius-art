(function () {
  var root = document.getElementById("work");
  if (!root || !window.WORKS) return;

  var edition = window.EDITION || {};
  var params = new URLSearchParams(window.location.search);
  var raw = params.get("id") || "";
  var id = raw.length === 1 ? "0" + raw : raw;
  var work = window.WORKS.find(function (item) {
    return item.id === id || item.id === raw;
  });

  if (!work) {
    document.title = "Werk niet gevonden — dintherius";
    var missing = document.createElement("p");
    missing.className = "lede";
    missing.textContent = "Dit werk staat niet op de site.";
    root.appendChild(missing);
    return;
  }

  document.title = work.title + " — dintherius";

  var layout = document.createElement("div");
  layout.className = "work-layout";

  var figure = document.createElement("figure");
  var img = document.createElement("img");
  img.src = work.image;
  img.width = 1600;
  img.height = 1600;
  img.alt = work.placeholder ? "Tijdelijk kleurvlak voor " + work.title : work.title;
  img.decoding = "async";
  figure.appendChild(img);

  if (work.placeholder) {
    var caption = document.createElement("figcaption");
    caption.textContent = "Tijdelijke afbeelding. De foto van de prent volgt.";
    figure.appendChild(caption);
  }

  var copy = document.createElement("div");
  copy.className = "work-copy";

  var heading = document.createElement("h1");
  heading.textContent = work.title;
  copy.appendChild(heading);

  if (work.status) {
    var status = document.createElement("p");
    status.className = "work-status";
    status.textContent = work.status;
    copy.appendChild(status);
  }

  var specs = document.createElement("dl");
  specs.className = "specs";

  [
    ["Medium", work.medium || edition.medium],
    ["Formaat", work.format || edition.format],
    ["Oplage", work.edition || edition.edition],
    ["Signatuur", work.signed || edition.signed]
  ].forEach(function (row) {
    var term = document.createElement("dt");
    term.textContent = row[0];
    var detail = document.createElement("dd");
    detail.textContent = row[1] || "";
    specs.appendChild(term);
    specs.appendChild(detail);
  });
  copy.appendChild(specs);

  if (work.text) {
    var text = document.createElement("p");
    text.className = "work-text";
    text.textContent = work.text;
    copy.appendChild(text);
  }

  var availability = document.createElement("p");
  availability.className = "availability";
  availability.textContent = work.availability || edition.availability || "";
  copy.appendChild(availability);

  var inquire = document.createElement("a");
  inquire.className = "inquire";
  inquire.href = "contact.html?werk=" + encodeURIComponent(work.id) + "#formulier";
  inquire.textContent = "Informeer of reserveer";
  copy.appendChild(inquire);

  layout.appendChild(figure);
  layout.appendChild(copy);
  root.appendChild(layout);
})();
