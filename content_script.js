// content_script.js

// Remove any previous translation spans
function clearPreviousTranslations() {
  document.querySelectorAll(".inline-translation").forEach(el => el.remove());
}

function insertBelowSelection(translated, targetLang) {
  const sel = window.getSelection();
  if (!sel.rangeCount) return;

  const range = sel.getRangeAt(0);
  const span = document.createElement("span");
  span.className = "inline-translation";
  span.style.display = "block";
  span.style.marginTop = "4px";
  span.style.padding = "4px 6px";
  span.style.borderLeft =
    targetLang === "de" ? "3px solid #0078ff" : "3px solid #28a745";
  span.style.background = "#f9f9f9";
  span.style.color = "#333";
  span.style.fontSize = "90%";
  span.style.fontStyle = "italic";
  span.textContent = (targetLang === "de" ? "🇩🇪 " : "🇬🇧 ") + translated;

  // Collapse the selection and insert
  range.collapse(false);
  range.insertNode(span);
}

document.addEventListener("mouseup", () => {
  const selText = (window.getSelection() + "").trim();
  if (!selText) return;

  chrome.runtime.sendMessage(
    { type: "translate-inline", text: selText },
    (resp) => {
      if (resp?.translated) {
        clearPreviousTranslations(); // 🧹 remove old
        insertBelowSelection(resp.translated, resp.lang);
      } else {
        alert("Translation failed.");
      }
    }
  );
});
