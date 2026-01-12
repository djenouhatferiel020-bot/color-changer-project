document.addEventListener("DOMContentLoaded", function () {
  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");

  function getRandomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
  }

  button.addEventListener("click", function () {
    colorBox.style.backgroundColor = getRandomColor();
  });
});
