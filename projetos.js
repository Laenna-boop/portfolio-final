const projectCards = document.querySelectorAll(".project-card[data-presentation]");
const presentationDialog = document.querySelector(".project-presentation");
const presentationTitle = document.querySelector("#presentation-title");
const presentationImage = document.querySelector(".presentation-image");
const closePresentationButton = document.querySelector(".presentation-close");

function openPresentation(card) {
  presentationTitle.textContent = card.querySelector("h2").textContent;
  presentationImage.src = card.dataset.presentation;
  presentationImage.alt = `Apresentação do projeto ${presentationTitle.textContent}`;
  presentationDialog.showModal();
}

projectCards.forEach((card) => {
  card.addEventListener("click", () => openPresentation(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPresentation(card);
    }
  });
});

closePresentationButton.addEventListener("click", () => presentationDialog.close());
presentationDialog.addEventListener("click", (event) => {
  if (event.target === presentationDialog) {
    presentationDialog.close();
  }
});
