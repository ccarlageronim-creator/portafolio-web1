const dialog = document.querySelector(".image-dialog");

if (dialog) {
  const dialogImage = dialog.querySelector("img");
  const dialogCaption = dialog.querySelector(".dialog-caption");
  const closeButton = dialog.querySelector(".dialog-close");

  document.querySelectorAll(".evidence-button").forEach((button) => {
    button.addEventListener("click", () => {
      dialogImage.src = button.dataset.image;
      dialogImage.alt = button.dataset.alt || "";
      dialogCaption.textContent = button.dataset.alt || "";
      dialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
