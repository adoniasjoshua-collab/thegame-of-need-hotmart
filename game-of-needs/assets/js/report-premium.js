(() => {
  const STORAGE_KEY = "premium_report_data";

  const safeText = (el) => (el ? el.textContent.trim() : "");

  function collectFromResultsPage() {
    let storedUser = {};
    try {
      storedUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    } catch (e) {
      storedUser = {};
    }

    const nameText =
      safeText(document.getElementById("user-name")) ||
      (safeText(document.getElementById("user-recognition")).match(/por:\s*(.+)$/i)?.[1] || "") ||
      storedUser.name ||
      "";
    const cityText = safeText(document.getElementById("user-city")) || storedUser.city || "";
    const emailText = storedUser.email || storedUser.mail || "";
    const areaText =
      safeText(document.getElementById("selected-area")) ||
      safeText(document.getElementById("area-evaluated")) ||
      localStorage.getItem("game-of-needs-selected-area") ||
      "";

    const cards = Array.from(document.querySelectorAll(".need-card")).map((card) => {
      const title = safeText(card.querySelector("h3"));
      const score = safeText(card.querySelector(".score"));
      const content = safeText(card.querySelector(".summary-placeholder"));
      return { title, score, content };
    });

    const numericScores = cards
      .map((c) => parseFloat((c.score || "").replace(",", ".")))
      .filter((n) => !Number.isNaN(n));
    const avg = numericScores.length
      ? (numericScores.reduce((a, b) => a + b, 0) / numericScores.length).toFixed(1)
      : "N/A";
    const sorted = cards
      .map((c) => ({ title: c.title, score: parseFloat((c.score || "").replace(",", ".")) }))
      .filter((c) => !Number.isNaN(c.score))
      .sort((a, b) => b.score - a.score);
    const forte = sorted[0]?.title;
    const desafio = sorted[sorted.length - 1]?.title;

    const summaryParts = [`Média geral: ${avg}`];
    if (forte) summaryParts.push(`Ponto forte: ${forte}`);
    if (desafio) summaryParts.push(`Maior desafio: ${desafio}`);
    if (emailText) summaryParts.push(`Contato: ${emailText}`);
    const summaryText = summaryParts.join(" • ");

    const conclusionParts = [
      "Você já avançou: mantenha o ritmo.",
      forte ? `Use ${forte} como motor diário.` : "Use seus pontos fortes como alavanca.",
      desafio
        ? `Cuide de ${desafio} com uma ação simples por dia.`
        : "Escolha um desafio e avance com um passo diário.",
      "Construa microvitórias; agir traz clareza.",
      "O futuro premia quem age agora. Siga firme.",
    ];
    const conclusionText = conclusionParts.join(" ");

    return {
      name: nameText || "Nao informado",
      city: cityText || "Nao informado",
      email: emailText || "Nao informado",
      area: areaText || "Nao informado",
      cards,
      summary: summaryText,
      conclusion: conclusionText,
      createdAt: new Date().toISOString(),
    };
  }

  function hydratePremiumReport() {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    let data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return;
    }

    const dateStr = (data.createdAt && new Date(data.createdAt)) || new Date();
    const dateFormatted = dateStr.toLocaleDateString("pt-BR");
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText("pr-name", data.name || "Nao informado");
    setText("pr-city", data.city || "Nao informado");
    setText("pr-area", data.area || "Nao informado");
    setText("pr-date", dateFormatted);
    setText(
      "pr-summary",
      data.summary || "Resumo gerado automaticamente com base na avaliacao avancada."
    );
    const defaultConclusion =
      data.conclusion ||
      "Você já provou que dá o próximo passo. Foque nos pontos fortes, corrija um desafio por vez e avance com constância. O futuro premia quem age agora.";
    const emailSlot = document.getElementById("pr-email");
    if (emailSlot && data.email) {
      emailSlot.textContent = data.email;
    }
    const conclusionSlot = document.getElementById("pr-conclusion");
    if (conclusionSlot) {
      conclusionSlot.textContent = defaultConclusion;
    }

    const tbody = document.querySelector("#pr-scores-table tbody");
    if (tbody && data.cards) {
      tbody.innerHTML = "";
      data.cards.forEach((c) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${c.title || ""}</td><td>${c.score || ""}</td>`;
        tbody.appendChild(tr);
      });
    }

    if (data.cards) {
      data.cards.forEach((c, idx) => {
        const slot = document.getElementById(`pr-need-${idx + 1}`);
        if (slot) {
          slot.classList.remove("placeholder");
          slot.innerHTML = `
            <h3>${c.title || "[Necessidade]"}</h3>
            <p><strong>Nota:</strong> ${c.score || ""}</p>
            <p>${c.content || ""}</p>
          `;
        }
      });
    }
  }

  window.generatePremiumReport = function generatePremiumReport() {
    const data = collectFromResultsPage();
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.location.href = "report-premium.html";
  };

  if (document.getElementById("premium-report")) {
    hydratePremiumReport();
    const btn = document.getElementById("pr-download-pdf") || document.getElementById("download-pdf");
    if (btn) {
      btn.addEventListener("click", () => {
        const section = document.getElementById("premium-report");
        if (!section) return;
        const opts = {
          margin: [8, 8, 10, 8],
          filename: "relatorio-premium.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 1.6, useCORS: true, letterRendering: true, scrollY: 0 },
          jsPDF: { unit: "pt", format: "a4", orientation: "p" },
          pagebreak: { mode: ["avoid-all", "css", "legacy"] },
        };
        html2pdf().set(opts).from(section).save();
      });
    }
  }
})();
