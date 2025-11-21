document.addEventListener("DOMContentLoaded", () => {
  try {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user && user.name) {
      const userRecognitionEl = document.getElementById("user-recognition");
      if (userRecognitionEl) {
        userRecognitionEl.textContent = `Avaliacao realizada por: ${user.name}`;
      }
    }
  } catch (e) {
    console.warn("Nao foi possivel exibir o nome do usuario.");
  }

  const params = new URLSearchParams(location.search);
  const area = params.get("area");
  const certainty = Number(params.get("certainty") || 0);
  const variety = Number(params.get("variety") || 0);
  const significance = Number(params.get("significance") || 0);
  const connection = Number(params.get("connection") || 0);
  const growth = Number(params.get("growth") || 0);
  const contribution = Number(params.get("contribution") || 0);

  const areaDisplayNames = {
    purpose: "Proposito & Identidade Pessoal",
    relationships: "Relacionamentos & Familia",
    work: "Trabalho, Lideranca & Financas",
    spirituality: "Espiritualidade & Vida com Deus",
    health: "Saude & Energia",
    emotions: "Equilibrio Emocional",
  };

  const areaEvaluatedEl = document.getElementById("area-evaluated");
  if (areaEvaluatedEl && areaDisplayNames[area]) {
    areaEvaluatedEl.textContent = `Area avaliada: ${areaDisplayNames[area]}`;
  }

  const certaintyScoreEl = document.getElementById("certainty-score");
  if (certaintyScoreEl) certaintyScoreEl.textContent = certainty.toFixed(1);

  const varietyScoreEl = document.getElementById("variety-score");
  if (varietyScoreEl) varietyScoreEl.textContent = variety.toFixed(1);

  const significanceScoreEl = document.getElementById("significance-score");
  if (significanceScoreEl) significanceScoreEl.textContent = significance.toFixed(1);

  const connectionScoreEl = document.getElementById("connection-score");
  if (connectionScoreEl) connectionScoreEl.textContent = connection.toFixed(1);

  const growthScoreEl = document.getElementById("growth-score");
  if (growthScoreEl) growthScoreEl.textContent = growth.toFixed(1);

  const contributionScoreEl = document.getElementById("contribution-score");
  if (contributionScoreEl) contributionScoreEl.textContent = contribution.toFixed(1);

  window.needsResultsData = {
    certainty,
    variety,
    significance,
    connection,
    growth,
    contribution,
  };

  function generateFeedback(score, needName) {
        const feedbacks = {
      "Seguranca / Certainty": {
        low: {
          diagnostico: "Voce vive em alerta, com medo de faltar e de ser pego de surpresa.",
          vidaReal: "Boletos e imprevistos tiram seu sono; passa o dia ruminando problemas.",
          risco: "Fica refem dos boletos e deixa sonhos congelados.",
          acoes: [
            "Domingo: 20min para listar e pagar 3 contas criticas primeiro.",
            "Todo dia: 10min de silencio (respirar/orar) e decidir so o que depende de voce.",
            "Combine com alguem confiavel um plano simples de emergencia (contato + valor minimo para guardar).",
          ],
        },
        medium: {
          diagnostico: "Voce se vira, mas oscila: um mes encaixa, no outro impulsos baguncam.",
          vidaReal: "Alguns acertos, outros furos; ansiedade volta quando o roteiro quebra.",
          risco: "Vira refem do clima externo e perde protagonismo.",
          acoes: [
            "Automatize 2 contas basicas para tirar emocao da decisao.",
            "Domingo: 30min para planejar agenda e combinados financeiros com a casa.",
            "Antes de reagir: 5min de caminhada ou respiracao para responder sem pressa.",
          ],
        },
        high: {
          diagnostico: "Voce tem base solida e resolve problemas com calma.",
          vidaReal: "Cumpre prazos, mantem rotinas; quem convive sente previsibilidade.",
          risco: "Excesso vira rigidez ou medo de delegar.",
          acoes: [
            "Delegue uma tarefa semanal e treine alguem para assumir.",
            "Ensine dois proximos a organizar contas e rotina basica.",
            "Separe um valor ou tempo fixo para apoiar um projeto de impacto.",
          ],
        },
      },
      "Estimulo / Variety": {
        low: {
          diagnostico: "Rotina no piloto automatico; celular e sua fuga.",
          vidaReal: "Mesmos caminhos e conversas; falta curiosidade e energia.",
          risco: "Busca prazer rapido em comida, compras ou drama.",
          acoes: [
            "Quarta da novidade: 30min em um lugar novo ou caminho diferente.",
            "Fins de semana: um passeio barato (praca, feira, parque) fora da rotina.",
            "Troque 20min de tela por um hobby ativo/manual, todo dia.",
          ],
        },
        medium: {
          diagnostico: "Voce gosta de novidade, mas depende do convite ou acaso.",
          vidaReal: "Compra curso e nao termina; sonha viagem e nao fecha.",
          risco: "Volta pro sofa e perde oportunidades.",
          acoes: [
            "Planeje 2 convites novos por mes (passeio, pessoa, evento simples).",
            "Escolha um mini-projeto de 2 semanas e conclua antes de abrir outro.",
            "Um dia/semana sem rede social ate o almoco para forcar nova experiencia.",
          ],
        },
        high: {
          diagnostico: "Voce vibra com desafio e se adapta rapido.",
          vidaReal: "Voce puxa gente para fora da mesmice; ideias nao faltam.",
          risco: "Dispersao e falta de profundidade.",
          acoes: [
            "Sempre concluir um projeto antes de abrir outro.",
            "Mantenha 2 rituais ancora/dia (sono, exercicio rapido, devocional/breve).",
            "Use sua criatividade para destravar alguem e acompanhe ate a primeira entrega.",
          ],
        },
      },
      "Importancia / Significance": {
        low: {
          diagnostico: "Voce sente que sua voz nao pesa e se encolhe para nao criar confronto.",
          vidaReal: "Aceita combinados injustos; usa piada para esconder que se sente pequeno.",
          risco: "Aceita migalha emocional e um futuro que nao te representa.",
          acoes: [
            "Todo dia: anote 1 vitoria ou elogio para lembrar seu valor.",
            "Troque piada de auto-sabotagem por uma frase de respeito proprio, na hora.",
            "Assuma uma tarefa visivel e entregue com capricho esta semana.",
          ],
        },
        medium: {
          diagnostico: "Voce sabe que tem valor, mas ainda oscila com critica ou silencio.",
          vidaReal: "Se aplaudem voce entrega; se criticam voce se encolhe.",
          risco: "Outros definem seu teto e voce vira coadjuvante.",
          acoes: [
            "Escreva por que seus objetivos importam para voce (nao para agradar).",
            "Diga 'eu discordo' com calma 1 vez/semana em conversa segura.",
            "Postura: cabeca erguida, olho no olho, fala pausada nas reunioes.",
          ],
        },
        high: {
          diagnostico: "Voce reconhece seu peso e organiza ambientes.",
          vidaReal: "Sua palavra direciona equipes e familia; chamam voce para decidir.",
          risco: "Controle excessivo e distancia emocional.",
          acoes: [
            "Treine alguem para substituir voce em uma tarefa-chave.",
            "Marque feedback honesto com alguem que te mantenha humilde.",
            "Use sua reputacao para defender quem nao tem voz.",
          ],
        },
      },
      "Amor & Relacionamento / Connection": {
        low: {
          diagnostico: "Voce se sente sozinho e se fecha para nao se machucar.",
          vidaReal: "Mensagens sem resposta, carinho vira peso, discussoes surgem do nada.",
          risco: "Coracao endurece e o isolamento vira zona de conforto.",
          acoes: [
            "Fale uma verdade sua para uma pessoa confiavel esta semana.",
            "Gesto diario de cuidado com quem vive/trabalha com voce (cafe, recado, toque).",
            "Resolva um conflito recente pedindo ou oferecendo perdao de fato.",
          ],
        },
        medium: {
          diagnostico: "Voce ama, mas oscila: cuida demais ou some quando nao se sente valorizado.",
          vidaReal: "Proximidade e silencio se alternam; ciume e cobranca cansam todos.",
          risco: "Relacao vira montanha-russa dependente de humor.",
          acoes: [
            "Encontro semanal de 30min com quem e prioridade, sem celular.",
            "Ouvir sem interromper e repetir o que entendeu antes de responder.",
            "Definir horarios sem tela para conversas e combinados importantes.",
          ],
        },
        high: {
          diagnostico: "Voce cuida bem e cria ambiente seguro.",
          vidaReal: "Familia e amigos contam com voce; voce acolhe sem julgar.",
          risco: "Carrega dores que nao sao suas e se esgota.",
          acoes: [
            "Separe 1h por semana so para voce, sem culpa.",
            "Ensine outros a resolver conflitos simples sem depender de voce.",
            "Inclua alguem isolado na sua roda uma vez por semana.",
          ],
        },
      },
      "Crescimento / Growth": {
        low: {
          diagnostico: "Voce sente que esta parado, sempre adiando o proprio desenvolvimento.",
          vidaReal: "Promete estudar ou treinar, mas urgencias tomam conta e nada muda.",
          risco: "Sem progresso, vem culpa e sensacao de jogo perdido.",
          acoes: [
            "Todo dia: 10min de leitura ou video util para carreira/fe.",
            "Troque 20min de rede social por 1 aula e aplique 1 coisa no mesmo dia.",
            "Pergunte a alguem de confianca qual habilidade priorizar agora.",
          ],
        },
        medium: {
          diagnostico: "Voce cresce no fogo, mas pouco puxa evolucao por conta propria.",
          vidaReal: "Compra curso e nao termina; muitas ideias, pouca entrega.",
          risco: "Vira bom em apagar incendio e fraco em construir futuro.",
          acoes: [
            "Meta de aprendizado de 30 dias com etapas semanais escritas.",
            "Regra: consumiu hoje, aplica algo ate o fim do dia.",
            "Parceria de prestacao de contas toda segunda.",
          ],
        },
        high: {
          diagnostico: "Voce respira desenvolvimento e puxa outros pelo exemplo.",
          vidaReal: "Mentorias, ideias testadas, disciplina alta; voce inspira o entorno.",
          risco: "Ansiedade por performance ou distancia de quem nao acompanha.",
          acoes: [
            "Reserve 1 semana por trimestre para consolidar o que ja aprendeu.",
            "Mentore alguem que nao teria acesso ao que voce sabe.",
            "Cheque se crescer tambem aumenta paciencia e empatia.",
          ],
        },
      },
      "Contribuicao / Contribution": {
        low: {
          diagnostico: "Voce vive no modo sobrevivencia e esqueceu a alegria de servir.",
          vidaReal: "Recusa pedidos achando que falta tempo ou dinheiro; foco so no proprio mundo.",
          risco: "Vazio aumenta e nada do que compra preenche.",
          acoes: [
            "Separe R$20 ou um item util e doe anonimamente esta semana.",
            "Ouvir alguem por 20min sem falar de si, uma vez por semana.",
            "Faca um favor simples a um vizinho/parente (consertar, levar, orientar).",
          ],
        },
        medium: {
          diagnostico: "Voce ajuda quando sobra, mas ainda nao virou habito firme.",
          vidaReal: "Doa na emocao, some depois; impacto intermitente.",
          risco: "Sem constancia, nao cria legado nem sente alegria de servir.",
          acoes: [
            "Escolha uma causa por 6 meses com tempo e valor fixos, mesmo pequeno.",
            "Agende 1h mensal de servico e trate como compromisso de trabalho.",
            "Use sua profissao para 1 atendimento/mes pro bono.",
          ],
        },
        high: {
          diagnostico: "Voce gera valor e compartilha com naturalidade.",
          vidaReal: "Sempre ha um projeto de impacto com voce; outros se inspiram.",
          risco: "Tenta carregar o mundo e esquece de si e da familia.",
          acoes: [
            "Defina horario fixo de descanso e diga nao ao que estourar o limite.",
            "Treine outras pessoas para multiplicar o impacto sem depender de voce.",
            "Reveja motivacao: escreva por que serve e mantenha humildade.",
          ],
        },
      },
    };

    let scoreLevel;
    if (score <= 3.9) scoreLevel = "low";
    else if (score <= 6.9) scoreLevel = "medium";
    else scoreLevel = "high";

    const feedbackData = feedbacks[needName]?.[scoreLevel];
    if (!feedbackData) {
      return "Feedback para esta area e pontuacao nao encontrado.";
    }

    return `
            <h4>Diagnostico Emocional</h4>
            <p>${feedbackData.diagnostico}</p>
            <h4>Vida Real do Brasileiro</h4>
            <p>${feedbackData.vidaReal}</p>
            <h4>Risco se Nada Mudar</h4>
            <p>${feedbackData.risco}</p>
            <h4>3 Acoes Praticas</h4>
            <ul>${feedbackData.acoes.map((action) => `<li>${action}</li>`).join("")}</ul>
        `;
  }

  function injectFeedback() {
    const needs = [
      { name: "Seguranca / Certainty", score: certainty, id: "certainty" },
      { name: "Estimulo / Variety", score: variety, id: "variety" },
      { name: "Importancia / Significance", score: significance, id: "significance" },
      { name: "Amor & Relacionamento / Connection", score: connection, id: "connection" },
      { name: "Crescimento / Growth", score: growth, id: "growth" },
      { name: "Contribuicao / Contribution", score: contribution, id: "contribution" },
    ];

    needs.forEach((need) => {
      const card = document.querySelector(`#${need.id}-score`)?.closest(".need-card");
      if (card) {
        const placeholder = card.querySelector(".summary-placeholder");
        if (placeholder) {
          placeholder.innerHTML = generateFeedback(need.score, need.name);
        }
      }
    });
  }

  injectFeedback();

  function renderNeedsRadarChart() {
    const canvas = document.getElementById("needsRadar");
    if (!canvas) return;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    const ctx = canvas.getContext("2d");
    const data = window.needsResultsData;

    if (!ctx || !data) {
      console.error("Elemento do grafico ou dados nao encontrados.");
      return;
    }

    const getPointColor = (score) => {
      if (score <= 3.9) return "#e57373";
      if (score <= 6.9) return "#ffb74d";
      if (score <= 10) return "#a5d6a7";
      return "#ccc";
    };

    const labels = [
      "Seguranca",
      "Estimulo",
      "Importancia",
      "Amor & Relacionamento",
      "Crescimento",
      "Contribuicao",
    ];

    const dataPoints = [data.certainty, data.variety, data.significance, data.connection, data.growth, data.contribution];
    const pointColors = dataPoints.map((score) => getPointColor(score));

    new Chart(ctx, {
      type: "radar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Pontuacao Media por Necessidade",
            data: dataPoints,
            backgroundColor: "rgba(108, 92, 231, 0.2)",
            borderColor: "rgba(108, 92, 231, 1)",
            borderWidth: 2,
            pointBackgroundColor: pointColors,
            pointRadius: 5,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { r: { angleLines: { display: true }, suggestedMin: 0, suggestedMax: 10 } },
      },
    });
  }

  renderNeedsRadarChart();

  document.getElementById("download-pdf-btn")?.addEventListener("click", () => window.generateSixNeedsPDF());
});

document.addEventListener("DOMContentLoaded", () => {
  const premiumBtn = document.getElementById("generate-report-premium");
  if (premiumBtn && typeof window.generatePremiumReport === "function") {
    premiumBtn.addEventListener("click", generatePremiumReport);
  }
});

