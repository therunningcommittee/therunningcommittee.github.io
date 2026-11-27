if (window.matchMedia && window.matchMedia("(hover: none)").matches) {
  var egg = document.querySelector(".egg");
  if (egg) {
    egg.addEventListener("click", function () {
      egg.classList.toggle("flipped");
    });
  }
}
