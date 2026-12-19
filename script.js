const slides = [...document.querySelectorAll(".slide")];
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const count = document.getElementById("slide-count");
const progress = document.getElementById("progress");
const overview = document.getElementById("overview");
const overviewList = document.getElementById("overview-list");
const notesPanel = document.getElementById("notes-panel");
const notesText = document.getElementById("notes-text");
let current = 0;

const presenterNotes = [
  "Introduce the project and team. State clearly that this is an educational LPG-vapour detection model, not a certified safety device.",
  "Explain why an early warning is useful. Avoid exaggerated claims about preventing every gas accident.",
  "Walk through Sense → Decide → Act. Identify the sensor as input, Arduino as controller, and buzzer/LED/fan as outputs.",
  "Explain each component's role. Mention that the LCD is optional if it is part of the team's actual build.",
  "Confirm every pin against the final wiring. The project brief specifies a relay input on D7 and a separate 5V supply for the fan.",
  "Explain averaging and hysteresis. Two thresholds help prevent rapid switching when readings fluctuate near one threshold.",
  "Replace example threshold values with your own measured baseline and calibrated values. Describe the safe test method only.",
  "Explain the heated metal-oxide sensing principle at a high level. Do not claim that raw ADC values are ppm.",
  "Fill this slide with actual test data before presenting. Do not invent results or claim tests that were not performed.",
  "Discuss feasible upgrades: ESP32 phone alerts, data logging, better calibration, and improved enclosure/power design.",
  "Be honest about limitations. This is a school model and alert aid, not a certified safety product.",
  "Introduce all team members and invite questions."
];

function showSlide(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
  const label = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  count.textContent = label;
  progress.style.width = `${((current + 1) / slides.length) * 100}%`;
  prev.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  notesText.textContent = presenterNotes[current] || "Explain this slide clearly.";
  history.replaceState(null, "", `#slide-${current + 1}`);
  [...overviewList.children].forEach((item, i) => item.classList.toggle("active", i === current));
}
function buildOverview() {
  slides.forEach((slide, i) => {
    const button = document.createElement("button");
    button.className = "overview-item";
    button.innerHTML = `<small>${String(i + 1).padStart(2, "0")} · ${slide.dataset.section || "PRESENTATION"}</small><strong>${slide.dataset.title || `Slide ${i + 1}`}</strong>`;
    button.addEventListener("click", () => { showSlide(i); closeOverview(); });
    overviewList.appendChild(button);
  });
}
function openOverview() { overview.classList.add("open"); overview.setAttribute("aria-hidden", "false"); }
function closeOverview() { overview.classList.remove("open"); overview.setAttribute("aria-hidden", "true"); }

prev.addEventListener("click", () => showSlide(current - 1));
next.addEventListener("click", () => showSlide(current + 1));
document.getElementById("overview-btn").addEventListener("click", openOverview);
document.getElementById("close-overview").addEventListener("click", closeOverview);
document.getElementById("notes-btn").addEventListener("click", () => notesPanel.classList.toggle("show"));
document.getElementById("fullscreen-btn").addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch { alert("Fullscreen is not available in this browser."); }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === " ") { event.preventDefault(); showSlide(current + 1); }
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); showSlide(current - 1); }
  if (event.key === "Home") showSlide(0);
  if (event.key === "End") showSlide(slides.length - 1);
  if (event.key.toLowerCase() === "o") openOverview();
  if (event.key.toLowerCase() === "n") notesPanel.classList.toggle("show");
  if (event.key === "Escape") { closeOverview(); notesPanel.classList.remove("show"); }
});
let touchStartX = 0;
document.querySelector(".slides").addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
document.querySelector(".slides").addEventListener("touchend", e => {
  const delta = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 65) showSlide(current + (delta < 0 ? 1 : -1));
}, {passive:true});

buildOverview();
const match = location.hash.match(/slide-(\d+)/);
showSlide(match ? Number(match[1]) - 1 : 0);
