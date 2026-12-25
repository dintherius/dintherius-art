(function () {
  var select = document.getElementById("work");
  var works = window.worksNewestFirst ? window.worksNewestFirst() : (window.WORKS || []);

  if (select) {
    works.forEach(function (work) {
      var option = document.createElement("option");
      option.value = work.title;
      option.textContent = work.title;
      select.appendChild(option);
    });

    var wanted = new URLSearchParams(window.location.search).get("work") || "";
    var match = window.workById ? window.workById(wanted) : null;
    if (match) select.value = match.title;
  }

  var form = document.getElementById("enquiry");
  var status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    if (form.action.indexOf("REPLACE_ME") !== -1) {
      event.preventDefault();
      if (status) status.textContent = "This form is not yet active.";
    }
  });
})();
