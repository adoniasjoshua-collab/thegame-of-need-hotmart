document.addEventListener("DOMContentLoaded", () => {
  const questionContainer = document.getElementById("question-container");
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");

  if (!questionContainer || !progressBar || !progressText) {
    return;
  }

  let questions = [];
  let currentQuestionIndex = 0;
  let answers = loadStoredAnswers();

  function loadStoredAnswers() {
    const raw = localStorage.getItem("quizAnswers");
    if (!raw) {
      return {};
    }
    try {
      return JSON.parse(raw);
    } catch {
      localStorage.removeItem("quizAnswers");
      return {};
    }
  }

  function persistAnswers() {
    localStorage.setItem("quizAnswers", JSON.stringify(answers));
  }

  function determineStartingIndex() {
    for (let i = 0; i < questions.length; i += 1) {
      if (answers[questions[i].id] === undefined) {
        return i;
      }
    }
    return questions.length ? questions.length - 1 : 0;
  }

  function updateProgressDisplay() {
    if (!questions.length) {
      progressBar.style.width = "0%";
      progressText.textContent = "Sem perguntas carregadas.";
      return;
    }

    const percentage = Math.round(
      ((currentQuestionIndex + 1) / questions.length) * 100
    );
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `Pergunta ${currentQuestionIndex + 1} de ${questions.length}`;
  }

  function createSlider(question, storedValue) {
    const sliderWrapper = document.createElement("div");
    sliderWrapper.className = "slider-container";

    const minLabel = document.createElement("span");
    minLabel.textContent = "0";

    const slider = document.createElement("input");
    slider.type = "range";
    slider.min = "0";
    slider.max = "10";
    slider.step = "1";
    slider.value = storedValue !== undefined ? storedValue : "5";
    slider.id = "answer-slider";

    const sliderValue = document.createElement("span");
    sliderValue.id = "slider-value";
    sliderValue.textContent = slider.value;

    const maxLabel = document.createElement("span");
    maxLabel.textContent = "10";

    slider.addEventListener("input", () => {
      sliderValue.textContent = slider.value;
    });

    sliderWrapper.append(minLabel, slider, sliderValue, maxLabel);
    return { wrapper: sliderWrapper, slider };
  }

  function buildQuestionCard(question) {
    questionContainer.innerHTML = "";

    const card = document.createElement("div");
    card.className = "question-card";

    const text = document.createElement("p");
    text.textContent = question.text;

    const storedValue = answers[question.id];
    const { wrapper, slider } = createSlider(question, storedValue);

    const navWrapper = document.createElement("div");
    navWrapper.className = "nav-buttons";

    const backButton = document.createElement("button");
    backButton.textContent = "Anterior";
    backButton.className = "nav-button";
    backButton.disabled = currentQuestionIndex === 0;
    backButton.addEventListener("click", () => {
      currentQuestionIndex = Math.max(0, currentQuestionIndex - 1);
      persistAnswers();
      renderQuestion();
    });

    const nextButton = document.createElement("button");
    nextButton.textContent =
      currentQuestionIndex === questions.length - 1 ? "Ver resultados" : "Próxima";
    nextButton.className = "nav-button";
    nextButton.addEventListener("click", () => {
      answers[question.id] = Number(slider.value);
      persistAnswers();
      if (currentQuestionIndex >= questions.length - 1) {
        window.location.href = "results.html";
        return;
      }
      currentQuestionIndex += 1;
      renderQuestion();
    });

    navWrapper.append(backButton, nextButton);

    card.append(text, wrapper, navWrapper);
    questionContainer.appendChild(card);
  }

  function renderQuestion() {
    if (!questions.length) {
      questionContainer.textContent = "Nenhuma pergunta disponível.";
      return;
    }
    updateProgressDisplay();
    buildQuestionCard(questions[currentQuestionIndex]);
  }

  async function loadQuestions() {
    try {
      const response = await fetch("../data/questions.json");
      if (!response.ok) {
        throw new Error("Erro ao carregar perguntas.");
      }
      const payload = await response.json();
      if (!Array.isArray(payload.questions)) {
        throw new Error("Formato inválido de perguntas.");
      }
      questions = payload.questions;
      currentQuestionIndex = determineStartingIndex();
      if (!questions.length) {
        questionContainer.textContent = "Ainda não existem perguntas disponíveis.";
        return;
      }
      renderQuestion();
    } catch (error) {
      questionContainer.textContent =
        "Não foi possível carregar as perguntas. Tente novamente mais tarde.";
      console.error(error);
    }
  }

  loadQuestions();
});