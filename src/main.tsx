import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import "./i18n";
import i18n from "./i18n";
import App from "./App.tsx";

// Suppress benign third-party iframe script errors (e.g. Streamtape) from cluttering the console
window.addEventListener('error', (event) => {
  if (
    event.filename?.includes('streamtape') ||
    event.filename?.includes('tpead') ||
    (event.message && /removeChild|parentNode/.test(event.message))
  ) {
    event.preventDefault();
  }
});

// Set HTML lang attribute based on i18n language
function updateHtmlLang() {
  document.documentElement.lang = i18n.language;
}
// Initial set
updateHtmlLang();
// Update when language changes
i18n.on('languageChanged', updateHtmlLang);

(function () {
  const stored = localStorage.getItem("theme");
  if (
    stored === "dark" ||
    (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    document.documentElement.classList.add("dark");
  }
})();

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Failed to find root element");
}

createRoot(rootElement).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
