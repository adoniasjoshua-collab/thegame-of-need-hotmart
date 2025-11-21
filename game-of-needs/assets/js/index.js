document.addEventListener("DOMContentLoaded", () => {
  const areasContainer = document.getElementById("areas-container");
  const startQuizBtn = document.getElementById("start-quiz-btn");

  fetch("./assets/data/areas.json")
    .then((response) => response.json())
    .then((data) => {
      const areas = data.areas;
      areasContainer.innerHTML = ""; // Clear existing
      areas.forEach((area) => {
        const areaCard = document.createElement("div");
        areaCard.className = "area-card";
        areaCard.style.borderColor = area.color;
        areaCard.innerHTML = `
            <h3>${area.icon} ${area.name}</h3>
            <p>${area.description}</p> 
            <em>"${area.phrase}"</em>
        `;
        areasContainer.appendChild(areaCard);
      });
    })
    .catch((error) => console.error("Error loading areas data:", error));

  startQuizBtn.addEventListener("click", () => {
    window.location.href = "./pages/quiz.html";
  });
});