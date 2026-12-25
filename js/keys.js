(function () {
  document.addEventListener("keydown", function (event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    var tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.target.isContentEditable) return;
    var step = event.key === "ArrowLeft" ? "prev" : "next";
    var link = document.querySelector('[data-step="' + step + '"]');
    if (!link) return;
    event.preventDefault();
    window.location.href = link.href;
  });
})();
