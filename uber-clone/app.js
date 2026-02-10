const modeButtons = document.querySelectorAll(".mode-button");
const statusText = document.querySelector(".status-text");
const primaryAction = document.querySelector(".primary");

const modeCopy = {
  rider: {
    status: "We will match you with a nearby driver.",
    action: "Request ride",
  },
  driver: {
    status: "Go online to start accepting ride requests.",
    action: "Go online",
  },
};

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");

    const mode = button.dataset.mode;
    statusText.textContent = modeCopy[mode].status;
    primaryAction.textContent = modeCopy[mode].action;
  });
});
