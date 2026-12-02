(function () {
  var select = document.getElementById("werk");
  var works = window.WORKS || [];

  if (select) {
    works.forEach(function (work) {
      var option = document.createElement("option");
      option.value = work.title;
      option.textContent = work.title;
      option.setAttribute("data-id", work.id);
      select.appendChild(option);
    });

    var wanted = new URLSearchParams(window.location.search).get("werk") || "";
    if (wanted) {
      var id = wanted.length === 1 ? "0" + wanted : wanted;
      var match = works.find(function (work) {
        return work.id === id || work.id === wanted;
      });
      if (match) select.value = match.title;
    }
  }

  var form = document.getElementById("formulier");
  var status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    if (form.action.indexOf("REPLACE_ME") !== -1) {
      event.preventDefault();
      if (status) {
        status.textContent = "Dit formulier is nog niet actief. Tot die tijd kunt u schrijven via josvandinther.nl.";
      }
    }
  });
})();
