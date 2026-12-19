const dialog = document.querySelector("dialog");
const enlarged = dialog.querySelector(".enlarged");
const papers = [...document.querySelectorAll(".paper")];
const filters = document.querySelector(".filters");
const choices = [...filters.querySelectorAll("button")];

function showPapers(filter) {
  for (const choice of choices) {
    choice.setAttribute("aria-pressed", String(choice.dataset.filter === filter));
  }
  for (const paper of papers) {
    paper.hidden = filter !== "all" && filter !== paper.dataset.kind;
  }
}

for (const choice of choices) {
  choice.addEventListener("click", () => showPapers(choice.dataset.filter));
}
filters.hidden = false;

// Make direct links to a paper work even after a visitor filters the list.
function revealPaper(hash) {
  const paper = papers.find(item => "#" + item.id === hash);
  if (paper?.hidden) {
    showPapers("all");
    paper.scrollIntoView();
  }
}
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener("click", () => revealPaper(link.hash));
}
window.addEventListener("hashchange", () => revealPaper(location.hash));

if (typeof dialog.showModal === "function") {
  for (const link of document.querySelectorAll("[data-viewer]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = new Image();
      image.alt = link.querySelector("img").alt;
      image.src = link.href;
      enlarged.replaceChildren(image);
      dialog.showModal();
    });
  }
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => enlarged.replaceChildren());
}
