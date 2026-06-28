const header = document.querySelector(".site-header");
const cvDialog = document.querySelector(".cv-dialog");
const openButtons = document.querySelectorAll("[data-open-cv]");
const closeButton = document.querySelector("[data-close-cv]");

const setHeaderState = () => {
  header.dataset.elevated = String(window.scrollY > 12);
};

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (typeof cvDialog.showModal === "function") {
      cvDialog.showModal();
      return;
    }
    cvDialog.setAttribute("open", "");
  });
});

closeButton.addEventListener("click", () => cvDialog.close());

cvDialog.addEventListener("click", (event) => {
  const rect = cvDialog.getBoundingClientRect();
  const isOutside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (isOutside) {
    cvDialog.close();
  }
});
