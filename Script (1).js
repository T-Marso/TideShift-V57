let sliders = {};
let car = { nose: 35, wheel: 30, sidepod: 45, halo: 35, wing: 35 };
let regulations = {};

function setup() {
  createCanvas(windowWidth, windowHeight * 0.6).parent('ui');
  generateRegulations();
  createSliders();
  createSimulateButton();
  document.getElementById("regulationsBtn").onclick = () => {
    const popup = document.getElementById("regulationsPopup");
    const list = document.getElementById("regList");
    popup.style.display = "block";
    list.innerHTML = '';
    for (let [part, { type, value }] of Object.entries(regulations)) {
      const li = document.createElement("li");
      li.textContent = `${part.toUpperCase()} must be ${type} ${value}mm`;
      list.appendChild(li);
    }
  };
}

function draw() {
  background('#b2ebf2');
  drawCar();
}

function createSimulateButton() {
  let btn = createButton('Simulate');
  btn.mousePressed(simulate);
  btn.parent('ui');
  btn.style('font-size', '24px');
}

function createSliders() {
  let keys = [
    ['nose', 0, 70],
    ['wheel', 20, 40],
    ['sidepod', 30, 60],
    ['halo', 0, 70],
    ['wing', 10, 60]
  ];
  keys.forEach(([key, min, max]) => {
    let label = createDiv(key.toUpperCase() + ': ' + car[key] + 'mm');
    label.parent('ui');
    let s = createSlider(min, max, car[key], 1);
    s.style('width', '80vw');
    s.input(() => {
      car[key] = s.value();
      label.html(key.toUpperCase() + ': ' + car[key] + 'mm');
    });
    s.parent('ui');
    sliders[key] = s;
  });
}

function drawCar() {
  let x = width / 2;
  let y = height / 2;
  let scale = 2;

  // Wheels
  fill(50);
  ellipse(x - 60, y + 40, car.wheel * scale);
  ellipse(x + 60, y + 40, car.wheel * scale);

  // Sidepod
  fill('#00838f');
  rectMode(CENTER);
  rect(x, y, car.sidepod * scale, 40);

  // Nose
  triangle(
    x - car.sidepod * scale / 2, y,
    x - car.sidepod * scale / 2 - car.nose * scale, y - 10,
    x - car.sidepod * scale / 2 - car.nose * scale, y + 10
  );

  // Halo
  fill('#004d40');
  ellipse(x - car.sidepod * scale / 2 + car.halo * scale, y - 25, 20, 20);

  // Wing (fixed left points, moving meeting point)
  fill('#006064');
  let wingLeftX = x + car.sidepod * scale / 2;
  let wingRightX = wingLeftX + car.wing;
  beginShape();
  vertex(wingLeftX, y - 20);
  quadraticVertex((wingLeftX + wingRightX) / 2, y - 40, wingRightX, y - 20);
  quadraticVertex((wingLeftX + wingRightX) / 2, y, wingLeftX, y - 20);
  endShape(CLOSE);
}

function simulate() {
  for (let part in regulations) {
    let { type, value } = regulations[part];
    if ((type === 'min' && car[part] < value) || (type === 'max' && car[part] > value)) {
      alert('Illegal! Check Regulations');
      return;
    }
  }
  localStorage.setItem('carData', JSON.stringify(car));
  window.location.href = 'water.html';
}

function generateRegulations() {
  const ranges = {
    nose: [0, 70],
    wheel: [20, 40],
    sidepod: [30, 60],
    halo: [0, 70],
    wing: [10, 60]
  };
  for (let part in ranges) {
    const [min, max] = ranges[part];
    const type = Math.random() > 0.5 ? 'min' : 'max';
    const value = type === 'min'
      ? Math.floor(Math.random() * (max - min - 10)) + min
      : Math.floor(Math.random() * (max - min - 10)) + min + 10;
    regulations[part] = { type, value };
  }
}

function closePopup() {
  document.getElementById("regulationsPopup").style.display = "none";
}