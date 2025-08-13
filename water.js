
let carData;

function setup() {
  createCanvas(windowWidth, windowHeight);
  carData = JSON.parse(localStorage.getItem("carData") || "{}");
  setTimeout(() => showPopup(calculateDragScore()), 2000);
}

function draw() {
  background(200, 240, 255);
  stroke(0, 100, 255, 100);
  noFill();
  for (let y = 0; y < height; y += 20) {
    beginShape();
    for (let x = 0; x < width; x += 20) {
      vertex(x, y + sin(x * 0.01 + millis() / 1000) * 5);
    }
    endShape();
  }
}

function calculateDragScore() {
  let raw = (70 - carData.nose) +
            (Math.abs(carData.wheel - 30) + 1) +
            (carData.sidepod - 29) +
            (70 - carData.halo) +
            (carData.wing - 9);
  return Math.round((233 / raw) * 100);
}

function showPopup(score) {
  let id = prompt("Enter 3-letter ID:");
  if (!id) return;
  let lb = JSON.parse(localStorage.getItem("tideshift_leaderboard") || "[]");
  lb.push({ id, score });
  lb.sort((a, b) => b.score - a.score);
  localStorage.setItem("tideshift_leaderboard", JSON.stringify(lb.slice(0, 5)));
  window.location.href = "index.html";
}
