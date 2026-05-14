const app = document.getElementById("app");
const flashlight = document.getElementById("flashlight");

let isOn = false;

flashlight.addEventListener("click", () => {
  isOn = !isOn;
  app.classList.toggle("on", isOn);
});