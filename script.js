// Replace with the URL you get after deploying the Google Apps Script Web App
// (see README.md for setup steps). Until it's a real URL, submissions are
// only saved to localStorage so nothing is lost during development.
const GAS_URL =
  "https://script.google.com/macros/s/AKfycbxewtG2MrztNjQPiHGl3Ugr8hDeK3fJeHEFA-hIDvUmv0w-BGrlXBEr7LYsQyZYpvNFHg/exec";

const WEDDING_DATE = new Date("2026-10-17T19:00:00-03:00");
const WEDDING_END_DATE = new Date(WEDDING_DATE.getTime() + 6 * 60 * 60 * 1000);
const WEDDING_LOCATION = "Sharewood Pilar, Darregueira 2010, Villa Rosa, Pilar, Buenos Aires";

function toGCalDate(date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Catalina & Tasio - Casamiento",
    dates: `${toGCalDate(WEDDING_DATE)}/${toGCalDate(WEDDING_END_DATE)}`,
    details: "¡Nos casamos! Te esperamos para celebrar con nosotros.",
    location: WEDDING_LOCATION,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

document.getElementById("add-calendar").href = buildGoogleCalendarUrl();

function getTimeRemaining(target) {
  const now = new Date();
  let months = (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth());

  const cursor = new Date(now);
  cursor.setMonth(cursor.getMonth() + months);
  if (cursor > target) {
    months -= 1;
    cursor.setMonth(cursor.getMonth() - 1);
  }

  let totalSeconds = Math.max(0, Math.floor((target - cursor) / 1000));
  const days = Math.floor(totalSeconds / 86400);
  totalSeconds -= days * 86400;
  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds -= hours * 3600;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds - minutes * 60;

  return { months: Math.max(0, months), days, hours, minutes, seconds };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function updateCountdown() {
  const t = getTimeRemaining(WEDDING_DATE);
  document.getElementById("cd-months").textContent = pad(t.months);
  document.getElementById("cd-days").textContent = pad(t.days);
  document.getElementById("cd-hours").textContent = pad(t.hours);
  document.getElementById("cd-minutes").textContent = pad(t.minutes);
  document.getElementById("cd-seconds").textContent = pad(t.seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Missing-photo placeholders: any .photo-slot whose <img> fails to load
// falls back to a labeled dashed-border placeholder (see style.css).
document.querySelectorAll(".photo-slot .photo").forEach((img) => {
  img.addEventListener("error", () => {
    img.closest(".photo-slot").classList.add("missing");
  });
});

// Gift alias "Copiar" buttons
document.querySelectorAll(".copy-btn").forEach((btn) => {
  const target = document.getElementById(btn.dataset.copyTarget);
  const originalLabel = btn.textContent;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(target.textContent.trim());
    } catch (err) {
      console.error("No se pudo copiar el alias:", err);
      return;
    }
    btn.textContent = "¡Copiado!";
    setTimeout(() => {
      btn.textContent = originalLabel;
    }, 1500);
  });
});

// Details overlay open/close
const detailsOverlay = document.getElementById("details");
const openDetailsBtn = document.getElementById("open-details");
const goBackBtn = document.getElementById("go-back");

openDetailsBtn.addEventListener("click", () => {
  detailsOverlay.hidden = false;
  document.body.style.overflow = "hidden";
});

function closeDetails() {
  detailsOverlay.hidden = true;
  document.body.style.overflow = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

goBackBtn.addEventListener("click", closeDetails);

// Details form submission -> Google Sheet via Apps Script Web App
const detailsForm = document.getElementById("details-form");
const formStatus = document.getElementById("form-status");
const submitBtn = detailsForm.querySelector('button[type="submit"]');
const requiredInputs = [detailsForm.elements["nombre"], detailsForm.elements["telefono"]];

requiredInputs.forEach((input) => {
  input.addEventListener("input", () => {
    input.classList.remove("invalid");
    if (formStatus.classList.contains("error")) {
      formStatus.textContent = "";
      formStatus.classList.remove("error");
    }
  });
});

detailsForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  let hasError = false;
  requiredInputs.forEach((input) => {
    const isEmpty = input.value.trim() === "";
    input.classList.toggle("invalid", isEmpty);
    if (isEmpty) hasError = true;
  });

  if (hasError) {
    formStatus.textContent = "Completá nombre y teléfono para continuar.";
    formStatus.classList.remove("success");
    formStatus.classList.add("error");
    return;
  }

  if (submitBtn.disabled) return;
  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  const formData = new FormData(detailsForm);
  const submission = Object.fromEntries(formData.entries());
  submission.timestamp = new Date().toISOString();

  const backup = JSON.parse(localStorage.getItem("rsvp-submissions") || "[]");
  backup.push(submission);
  localStorage.setItem("rsvp-submissions", JSON.stringify(backup));

  const gasConfigured = !GAS_URL.startsWith("REPLACE_WITH_");

  if (gasConfigured) {
    try {
      // Apps Script Web Apps don't return readable CORS responses from a
      // plain fetch, so this is a fire-and-forget request (no-cors).
      await fetch(GAS_URL, { method: "POST", mode: "no-cors", body: formData });
    } catch (err) {
      console.error("No se pudo enviar a Google Sheets:", err);
    }
  } else {
    console.warn(
      "GAS_URL no está configurada todavía: la respuesta se guardó solo en localStorage. Ver README.md."
    );
  }

  formStatus.classList.remove("error");
  formStatus.textContent = "¡Respuesta guardada!";
  formStatus.classList.add("success");
  submitBtn.textContent = "Enviado";
  detailsForm.reset();

  // Send guests back to the main page so the form isn't left open/clickable.
  setTimeout(closeDetails, 1200);
});
