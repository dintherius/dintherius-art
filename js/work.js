(function () {
  var root = document.getElementById("work");
  if (!root || !window.workById) return;

  var params = new URLSearchParams(window.location.search);
  var work = window.workById(params.get("id") || "");

  if (!work) {
    document.title = "Work not found — Dintherius";
    var missing = document.createElement("p");
    missing.className = "lede";
    missing.textContent = "This work is not on the site.";
    root.appendChild(missing);
    return;
  }

  document.title = work.title + " — Dintherius";

  var sheet = document.createElement("div");
  sheet.className = "sheet";

  var figure = document.createElement("figure");
  var img = document.createElement("img");
  img.src = work.image;
  img.width = 1600;
  img.height = 1600;
  img.alt = work.placeholder ? "Temporary colour field for " + work.title : work.title;
  img.decoding = "async";
  figure.appendChild(img);

  if (work.placeholder) {
    var caption = document.createElement("figcaption");
    caption.textContent = "Temporary image. A photograph of the print will follow.";
    figure.appendChild(caption);
  }

  var heading = document.createElement("h1");
  heading.textContent = work.title;

  var facts = document.createElement("div");
  facts.className = "facts";

  function line(className, text) {
    if (!text) return;
    var paragraph = document.createElement("p");
    paragraph.className = className;
    paragraph.textContent = text;
    facts.appendChild(paragraph);
  }

  if (work.status) line("status", work.status);
  line("fact", window.workField(work, "dimensions"));
  line("fact", window.workField(work, "paper"));
  line("fact", window.workField(work, "edition"));
  line("fact", window.workField(work, "signed"));
  if (work.text) line("fact text", work.text);
  line("quiet", window.workField(work, "certificate"));
  line("quieter", window.workField(work, "availability"));

  var enquire = document.createElement("a");
  enquire.className = "enquire";
  enquire.href = "contact.html?work=" + encodeURIComponent(work.id) + "#enquiry";
  enquire.textContent = "Enquire, purchase or commission";

  sheet.appendChild(figure);
  sheet.appendChild(heading);
  sheet.appendChild(facts);
  sheet.appendChild(enquire);
  root.appendChild(sheet);
})();
