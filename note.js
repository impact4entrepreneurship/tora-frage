const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const id = q.get("id") || "";
let code = ""; try { code = localStorage.getItem("toraCode") || ""; } catch {}
const evernote = q.get("en") || "";
if (/^evernote:\/\/\/view\//.test(evernote)) { $("direct").href = evernote; $("direct").hidden = false; }

(async () => {
  if (!id || !code) { $("status").textContent = "Bitte öffne die Notiz über die Fragenseite (dort mit deinem Zugangscode)."; return; }
  $("status").textContent = "Notiz wird geladen …";
  try {
    const r = await fetch(`${window.TORA_API}/note`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, id }) });
    const j = await r.json();
    if (!r.ok) { $("status").textContent = j.message || "Diese Notiz kann nicht angezeigt werden."; return; }
    $("status").textContent = "";
    $("title").textContent = j.title; document.title = j.title;
    $("info").textContent = "Die markierte Stelle ist die Fundstelle aus deiner Frage.";
    let target = null;
    $("note").replaceChildren(...j.chunks.map((c) => {
      const p = document.createElement("p"); p.dir = "auto"; p.className = "chunk"; p.textContent = c.text;
      if (c.id === id) { p.classList.add("hit"); target = p; }
      return p;
    }));
    if (target) target.scrollIntoView({ block: "center" });
  } catch { $("status").textContent = "Keine Verbindung. Bitte prüfe dein Internet und versuche es noch einmal."; }
})();
