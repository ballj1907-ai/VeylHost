const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const planSelect = document.querySelector("#selected-plan");
document.querySelectorAll(".plan-choose").forEach((button) => {
  button.addEventListener("click", () => {
    const plan = button.dataset.select;
    const option = [...planSelect.options].find((item) => item.value.startsWith(plan));
    if (option) planSelect.value = option.value;
  });
});

document.querySelectorAll(".billing-option").forEach((button) => {
  button.addEventListener("click", () => {
    const period = button.dataset.period;
    document.querySelectorAll(".billing-option").forEach((option) => {
      const active = option === button;
      option.classList.toggle("active", active);
      option.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".plan-price strong").forEach((price) => {
      price.textContent = `$${price.dataset[period]}`;
    });
  });
});

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

document.querySelector("#create-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const serverName = document.querySelector("#server-name").value.trim();
  if (!serverName) return;
  document.querySelector("#form-message").textContent =
    `${serverName} is ready for checkout — connect a payment and hosting backend to go live.`;
});

document.querySelector("#copy-address").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("play.veylhost.net");
    showToast("Server address copied");
  } catch {
    showToast("Server address: play.veylhost.net");
  }
});

const serverStatus = document.querySelector("#server-status");
const consoleLines = document.querySelector("#console-lines");
document.querySelector("#power-toggle").addEventListener("click", () => {
  serverStatus.textContent = "Restarting";
  consoleLines.lastElementChild.innerHTML = '<i>[19:45:02]</i> Restart requested...';
  window.setTimeout(() => {
    serverStatus.textContent = "Online";
    consoleLines.lastElementChild.innerHTML = '<i>[19:45:05]</i> Server is back online';
  }, 1100);
});

document.querySelector("#stop-server").addEventListener("click", (event) => {
  const stopped = serverStatus.textContent === "Offline";
  serverStatus.textContent = stopped ? "Online" : "Offline";
  document.querySelector(".online-badge").style.color = stopped ? "#72dfb0" : "#e39797";
  document.querySelector(".online-badge i").style.background = stopped ? "#64e2ad" : "#e39797";
  event.currentTarget.textContent = stopped ? "Stop" : "Start";
  consoleLines.lastElementChild.innerHTML = stopped
    ? '<i>[19:46:11]</i> Server started'
    : '<i>[19:46:11]</i> Server stopped';
});
