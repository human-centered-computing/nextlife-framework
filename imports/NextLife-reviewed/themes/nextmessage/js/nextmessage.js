const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const sidebar = document.getElementById("sidebar");
const toast = document.getElementById("toast");
const statusRefreshInterval = 15000;

function setDotState(dot, state) {
  dot.classList.toggle("warning", state === "checking");
  dot.classList.toggle("error", state === "error");
}

function formatCheckTime(value) {
  return new Intl.DateTimeFormat("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(value));
}

function updateProvider(name, service) {
  const dot = document.getElementById(`${name}Dot`);
  const status = document.getElementById(`${name}ProviderStatus`);
  setDotState(dot, service.healthy ? "active" : "error");
  status.textContent = service.healthy ? "Aktif" : "Bağlantı yok";
}

async function refreshRuntimeStatus() {
  const banner = document.getElementById("runtimeBanner");
  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const active = data.status === "active";

    banner.classList.remove("checking");
    banner.classList.toggle("error", !active);
    setDotState(document.getElementById("runtimeStatusDot"), active ? "active" : "error");
    setDotState(document.getElementById("systemStatusDot"), active ? "active" : "error");

    document.getElementById("runtimeStatusTitle").textContent = active
      ? "NextMessage sistemi aktif"
      : "NextMessage sistemi kısmen çalışıyor";
    document.getElementById("runtimeStatusCopy").textContent =
      `${data.healthyServices}/${data.totalServices} Docker servisi canlı olarak doğrulandı.`;
    document.getElementById("runtimeCheckedAt").textContent =
      `Son kontrol ${formatCheckTime(data.checkedAt)}`;
    document.getElementById("systemStatusText").textContent = active
      ? "Sistem çalışıyor"
      : "Servis sorunu var";
    document.getElementById("systemStatusDetail").textContent =
      `${data.healthyServices} / ${data.totalServices} provider aktif`;

    document.getElementById("activeServiceCount").textContent =
      `${data.healthyServices} / ${data.totalServices}`;
    document.getElementById("mailpitMessageCount").textContent =
      data.services.mailpit.messages;
    document.getElementById("mailpitMessageDetail").textContent =
      `${data.services.mailpit.smtpAccepted} SMTP kabul edildi`;
    document.getElementById("rabbitMessageCount").textContent =
      data.services.rabbitmq.messages;
    document.getElementById("rabbitMessageDetail").textContent =
      `${data.services.rabbitmq.queues} kuyruk, ${data.services.rabbitmq.consumers} consumer`;
    document.getElementById("databaseStatus").textContent =
      data.services.postgres.healthy ? "Bağlı" : "Kapalı";

    updateProvider("database", data.services.postgres);
    updateProvider("mailpit", data.services.mailpit);
    updateProvider("rabbit", data.services.rabbitmq);
  } catch (error) {
    banner.classList.remove("checking");
    banner.classList.add("error");
    setDotState(document.getElementById("runtimeStatusDot"), "error");
    setDotState(document.getElementById("systemStatusDot"), "error");
    document.getElementById("runtimeStatusTitle").textContent =
      "NextMessage runtime API bağlantısı kurulamadı";
    document.getElementById("runtimeStatusCopy").textContent =
      "Docker servisleri çalışsa bile canlı durum okunamıyor.";
    document.getElementById("runtimeCheckedAt").textContent = "Kontrol başarısız";
    document.getElementById("systemStatusText").textContent = "Bağlantı yok";
    document.getElementById("systemStatusDetail").textContent = "Runtime API erişilemiyor";
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const viewId = item.dataset.view;
    navItems.forEach((navItem) => navItem.classList.toggle("active", navItem === item));
    views.forEach((view) => view.classList.toggle("active", view.id === viewId));
    sidebar.classList.remove("open");
    window.location.hash = viewId;
  });
});

document.getElementById("menuButton").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.getElementById("markAllRead").addEventListener("click", () => {
  document.querySelectorAll(".notification.unread").forEach((item) => item.classList.remove("unread"));
  const badge = document.querySelector('[data-view="notifications"] .badge');
  if (badge) badge.textContent = "0";
  showToast("Tüm bildirimler okundu olarak işaretlendi.");
});

document.getElementById("notificationFilter").addEventListener("change", (event) => {
  document.querySelectorAll(".notification").forEach((item) => {
    item.hidden = event.target.value !== "all" && item.dataset.source !== event.target.value;
  });
});

document.getElementById("globalSearch").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLocaleLowerCase("tr");
  document.querySelectorAll(".notification").forEach((item) => {
    item.hidden = Boolean(query) && !item.textContent.toLocaleLowerCase("tr").includes(query);
  });
});

document.querySelector(".composer").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  if (!input.value.trim()) return;
  const message = document.createElement("p");
  message.className = "message outgoing";
  message.textContent = input.value.trim();
  document.querySelector(".messages").appendChild(message);
  input.value = "";
  showToast("Mesaj gönderildi.");
});

document.querySelectorAll(".primary-button, .secondary-button").forEach((button) => {
  if (button.id === "markAllRead" || button.closest(".composer")) return;
  button.addEventListener("click", () => showToast("Prototip işlemi başarıyla tamamlandı."));
});

const initialView = window.location.hash.slice(1);
if (initialView) {
  const initialNav = document.querySelector(`[data-view="${initialView}"]`);
  if (initialNav) initialNav.click();
}

refreshRuntimeStatus();
window.setInterval(refreshRuntimeStatus, statusRefreshInterval);
