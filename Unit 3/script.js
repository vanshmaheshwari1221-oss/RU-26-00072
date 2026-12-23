const button = document.getElementById("toggle");
const details = document.getElementById("details");
button.addEventListener("click", function () {
  details.hidden = !details.hidden;
  button.setAttribute("aria-expanded", String(!details.hidden));
  button.textContent = details.hidden ? "Show subject details" : "Hide subject details";
});
