(function () {
  var raw = new URLSearchParams(window.location.search).get("id") || "";
  var work = window.workById ? window.workById(raw) : null;
  if (!work || !work.slug) return;
  window.location.replace("works/" + work.slug + ".html");
})();
