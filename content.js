(function () {
  'use strict';
  function criarPopup({ titulo = "Aviso", mensagem = "Novo conteúdo disponível.", timeout = 5000 } = {}) {
    const wrap = document.createElement("div");
    wrap.className = "gcpop";
    wrap.setAttribute("role", "status");
    wrap.setAttribute("aria-live", "polite");
    wrap.innerHTML = `
      <div class="gcpop__header">
        <span class="gcpop__title">${titulo}</span>
        <button class="gcpop__close" aria-label="Fechar">×</button>
      </div>
      <div class="gcpop__body">${mensagem}</div>
    `;
    document.body.appendChild(wrap);
    const fechar = () => {
      wrap.classList.add("gcpop--hide");
      setTimeout(() => wrap.remove(), 180);
    };
    wrap.querySelector(".gcpop__close").addEventListener("click", fechar);
    if (timeout && timeout > 0) setTimeout(fechar, timeout);
  }

  function injectFab() {
    if (document.querySelector(".gcpop__fab")) return;
    const btn = document.createElement("button");
    btn.className = "gcpop__fab";
    btn.title = "Exibir popup de teste (Protótipo)";
    btn.textContent = "Popup";
    btn.addEventListener("click", () => {
      criarPopup({ titulo: "Novo aviso", mensagem: "Atividade de Matemática disponível até 23:59." });
    });
    document.body.appendChild(btn);
  }

  function keybindings() {
    document.addEventListener("keydown", (e) => {
      if (e.altKey && e.shiftKey && e.code === "KeyP") {
        criarPopup({ titulo: "Protótipo ativo", mensagem: "Atalho Alt+Shift+P disparado." });
      }
    });
  }

  function observarFeed() {
    const obs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes || []) {
          if (node.nodeType !== 1) continue;
          const texto = node.textContent || "";
          if (/\b(Atividade|Tarefa|Aviso)\b/i.test(texto)) {
            const last = window.__gcpop_last || 0;
            if (Date.now() - last > 15000) {
              window.__gcpop_last = Date.now();
              criarPopup({ titulo: "Atualização de sala", mensagem: "Novo conteúdo detectado no feed." });
            }
            return;
          }
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  function init() {
    injectFab();
    keybindings();
    observarFeed();
    criarPopup({ titulo: "Protótipo de Popups", mensagem: "Clique no botão 'Popup' ou use Alt+Shift+P para testar." });
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    init();
  } else {
    window.addEventListener("DOMContentLoaded", init);
  }
})();
