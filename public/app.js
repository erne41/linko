const form = document.querySelector("#link-form");
const urlInput = document.querySelector("#video-url");
const result = document.querySelector("#result-card");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");
const resultIcon = document.querySelector("#result-icon");

function identifyPlatform(raw) {
  let parsed;
  try { parsed = new URL(raw); } catch { return null; }
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  if (host === "youtu.be" || host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) return "YouTube";
  if (host === "tiktok.com" || host.endsWith(".tiktok.com")) return "TikTok";
  if (host === "instagram.com" || host.endsWith(".instagram.com")) return "Instagram";
  if (host === "x.com" || host === "twitter.com" || host.endsWith(".x.com")) return "X";
  if (host === "facebook.com" || host.endsWith(".facebook.com") || host === "fb.watch") return "Facebook";
  return "Bilinmeyen platform";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = urlInput.value.trim();
  let parsed;
  try { parsed = new URL(value); } catch { parsed = null; }
  if (!parsed || !["http:", "https:"].includes(parsed.protocol)) {
    result.hidden = false;
    resultTitle.textContent = "Geçerli bir bağlantı değil";
    resultMessage.textContent = "Lütfen https:// ile başlayan tam bir video bağlantısı yapıştır.";
    resultIcon.textContent = "!";
    result.style.background = "#302022";
    return;
  }
  const platform = identifyPlatform(value);
  result.hidden = false;
  result.style.background = "";
  resultIcon.textContent = platform === "Bilinmeyen platform" ? "?" : "✓";
  resultTitle.textContent = platform === "Bilinmeyen platform" ? "Bu platform henüz tanınmıyor" : `${platform} bağlantısı algılandı`;
  resultMessage.textContent = platform === "Bilinmeyen platform"
    ? "Şimdilik YouTube, TikTok, Instagram ve X bağlantılarını tanıyoruz."
    : "Bağlantı formatı tanındı. Bu ilk sürüm henüz dosya indirme işlemi yapmıyor.";
});

document.querySelector("#paste-btn").addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (text) { urlInput.value = text; urlInput.focus(); }
    else { urlInput.focus(); }
  } catch {
    urlInput.focus();
    urlInput.placeholder = "Ctrl + V ile bağlantını yapıştır";
  }
});

document.querySelector("#clear-btn").addEventListener("click", () => {
  result.hidden = true;
  urlInput.value = "";
  urlInput.focus();
});
document.querySelector("#year").textContent = new Date().getFullYear();
