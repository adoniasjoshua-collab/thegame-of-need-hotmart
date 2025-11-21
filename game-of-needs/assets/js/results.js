document.addEventListener('DOMContentLoaded', () => {
    // Inject user recognition safely
    try {
      const u = JSON.parse(localStorage.getItem("currentUser"));
      if (u && u.name && document.getElementById("userRecognition")) {
        document.getElementById("userRecognition").textContent =
          `Avaliação realizada por: ${u.name}`;
      }
    } catch(e) {
      console.warn("User recognition skipped.");
    }

    const resultsContainer = document.getElementById('results-container');
    if (!resultsContainer) return;

    const SCORE_THRESHOLDS = {
        CRITICAL: 4.0,
        MODERATE: 6.0,
        BALANCED: 8.0,
    };

    async function loadData() {
        try {
            const [questionsRes, areasRes, insightsRes] = await Promise.all([
                fetch('../data/questions.json'),
                fetch('../data/areas.json'),
                fetch('../data/feedbacks.json') // Usando feedbacks.json conforme estrutura
            ]);

            if (!questionsRes.ok || !areasRes.ok || !insightsRes.ok) {
                throw new Error('Falha ao carregar dados essenciais.');
            }

            const questionsData = await questionsRes.json();
            const areasData = await areasRes.json();
            const insightsData = await insightsRes.json();

            const answers = JSON.parse(localStorage.getItem('quizAnswers'));

            if (!answers || Object.keys(answers).length === 0) {
                resultsContainer.innerHTML = '<p style="text-align: center;">Nenhuma resposta encontrada. Por favor, complete a avaliação primeiro.</p>';
                return;
            }

            displayResults(questionsData.questions, areasData.areas, answers, insightsData);

        } catch (error) {
            resultsContainer.innerHTML = `<p style="text-align: center; color: red;">${error.message}</p>`;
            console.error(error);
        }
    }

    function calculateAreaScores(questions, answers) {
        const areaScores = {};

        questions.forEach(question => {
            const answer = answers[question.id];
            if (answer !== undefined) {
                if (!areaScores[question.area]) {
                    areaScores[question.area] = { total: 0, count: 0 };
                }
                areaScores[question.area].total += answer;
                areaScores[question.area].count++;
            }
        });

        return areaScores;
    }

    function getFeedbackLevel(score) {
        if (score < SCORE_THRESHOLDS.CRITICAL) return 'critico';
        if (score < SCORE_THRESHOLDS.MODERATE) return 'instavel';
        if (score < SCORE_THRESHOLDS.BALANCED) return 'moderado';
        return 'estavel'; // O 'excelente' pode ser usado para pontuações perfeitas se desejado
    }

    const levelStyles = {
        critico: {
            backgroundColor: '#ffebee',
            borderColor: '#e57373',
        },
        instavel: {
            backgroundColor: '#fff3e0',
            borderColor: '#ffb74d',
        },
        moderado: {
            backgroundColor: '#e3f2fd',
            borderColor: '#90caf9',
        },
        estavel: {
            backgroundColor: '#e8f5e9',
            borderColor: '#a5d6a7',
        }
    };

    function renderRadarChart(areas, areaScores) {
        const ctx = document.getElementById('radarChart')?.getContext('2d');
        if (!ctx) return;

        const labels = areas.map(area => area.name);
        const dataPoints = areas.map(area => {
            const scoreData = areaScores[area.code];
            if (!scoreData || scoreData.count === 0) return 0;
            return (scoreData.total / scoreData.count).toFixed(1);
        });

        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Pontuação Média por Área',
                    data: dataPoints,
                    backgroundColor: 'rgba(108, 92, 231, 0.2)',
                    borderColor: 'rgba(108, 92, 231, 1)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(108, 92, 231, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(108, 92, 231, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { display: true },
                        suggestedMin: 0,
                        suggestedMax: 10
                    }
                }
            }
        });
    }

    function displayResults(questions, areas, answers, insights) {
        resultsContainer.innerHTML = ''; // Limpa o container
        const areaScores = calculateAreaScores(questions, answers);

        // Mapeia o 'code' da área para a chave em 'feedbacks.json'
        const areaCodeToFeedbackKey = {
            "purpose-identity": "proposito",
            "relationships-family": "familia",
            "work-leadership-finance": "trabalho",
            "spirituality-god-life": "espiritualidade"
        };

        // Renderiza o grafico utilizando o container ja presente na pagina
        renderRadarChart(areas, areaScores);

        areas.forEach(area => {
            const scoreData = areaScores[area.code];
            if (!scoreData || scoreData.count === 0) return;

            const averageScore = scoreData.total / scoreData.count;
            const feedbackKey = areaCodeToFeedbackKey[area.code];
            const level = getFeedbackLevel(averageScore);
            const feedback = insights[feedbackKey]?.[level];
            const style = levelStyles[level];

            if (feedback) {
                const resultBlock = document.createElement('div');
                resultBlock.className = 'result-block';

                if (style) {
                    resultBlock.style.backgroundColor = style.backgroundColor;
                    resultBlock.style.borderColor = style.borderColor;
                    resultBlock.style.borderWidth = '2px';
                    resultBlock.style.borderStyle = 'solid';
                }

                resultBlock.innerHTML = `
                    <h2 style="color: ${area.color};">${area.icon} ${area.name}</h2>
                    <p><strong>Nível:</strong> ${level.charAt(0).toUpperCase() + level.slice(1)} (Média: ${averageScore.toFixed(1)})</p>
                    <p>${feedback.descricao}</p>
                    <h3>Plano de Ação Sugerido:</h3>
                    <ul>${feedback.acao.map(action => `<li>${action}</li>`).join('')}</ul>
                `;
                resultsContainer.appendChild(resultBlock);
            }
        });
    }

    loadData();

    function generateGeneralPDF() {
        const exportContainer = document.getElementById('pdf-export-container');
        const downloadButton = document.getElementById('download-general-pdf-btn');

        if (!exportContainer || !downloadButton) return;

        const originalButtonText = downloadButton.innerHTML;
        downloadButton.innerHTML = 'Gerando PDF...';
        downloadButton.disabled = true;

        html2canvas(exportContainer, { scale: 2, useCORS: true }).then(canvas => {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const pageMargin = 12;
            const printableWidth = pageWidth - (pageMargin * 2);
            const printableHeight = pageHeight - (pageMargin * 2);

            const imgData = canvas.toDataURL('image/png');
            const imgHeight = (canvas.height * printableWidth) / canvas.width;

            let heightLeft = imgHeight;
            let verticalOffset = 0;

            pdf.addImage(imgData, 'PNG', pageMargin, pageMargin, printableWidth, imgHeight);
            heightLeft -= printableHeight;
            verticalOffset -= printableHeight;

            while (heightLeft > 0) {
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', pageMargin, pageMargin + verticalOffset, printableWidth, imgHeight);
                heightLeft -= printableHeight;
                verticalOffset -= printableHeight;
            }

            const user = JSON.parse(localStorage.getItem('currentUser'));
            const fileSlug = user && user.name ? user.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : 'game-of-needs-report';
            pdf.save(`\${fileSlug}.pdf`);
        }).catch(error => {
            console.error('Erro ao gerar PDF:', error);
        }).finally(() => {
            downloadButton.innerHTML = originalButtonText;
            downloadButton.disabled = false;
        });
    }

document.getElementById('download-general-pdf-btn')?.addEventListener('click', generateGeneralPDF);
});
