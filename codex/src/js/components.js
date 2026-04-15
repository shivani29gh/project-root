export function initializeComponents() {
  const artboard = document.querySelector(".artboard");

  if (!artboard) {
    return;
  }

  artboard.dataset.ready = "true";
}
