function bgChange() {
  document.body.style.background = "#ffeaa7";
}

function textColor() {
  document.getElementById("text").style.color = "red";
}

function fontSize() {
  document.getElementById("text").style.fontSize = "26px";
}

function toggleImage() {
  let img = document.getElementById("image");
  img.style.display = (img.style.display === "none") ? "block" : "none";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}

function resetAll() {
  document.body.style.background = "linear-gradient(135deg, #f5f7fa, #c3cfe2)";
  document.getElementById("text").style.color = "black";
  document.getElementById("text").style.fontSize = "18px";
  document.getElementById("image").style.display = "block";
  document.body.classList.remove("dark");
}