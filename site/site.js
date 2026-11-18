"use strict";
const form = document.getElementById("inputs");
const chart = document.getElementById("chart");
const context = chart.getContext("2d");
let current;

function draw() {
  if (!current || !context) return;
  const {path, reference} = current;
  const {width, height} = chart.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  chart.width = Math.round(width * dpr);
  chart.height = Math.round(height * dpr);
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  const left = 34, top = 8, bottom = height - 23, right = width - 5;
  const spread = [...path, ...reference];
  const min = Math.floor(Math.min(...spread) - .35);
  const max = Math.ceil(Math.max(...spread) + .35);
  const y = value => bottom - (value - min) / (max - min) * (bottom - top);
  context.font = "10px system-ui";
  for (let i = 0; i <= 3; i++) {
    const value = min + (max - min) * i / 3;
    const line = y(value);
    context.strokeStyle = "#2a4148";
    context.beginPath();
    context.moveTo(left, line);
    context.lineTo(right, line);
    context.stroke();
    context.fillStyle = "#adc2c1";
    context.fillText(value.toFixed(1), 0, line + 3);
  }
  for (const [values, color, dashed] of [[reference, "#b5a9f1", true], [path, "#89f4d4", false]]) {
    context.strokeStyle = color;
    context.lineWidth = 2;
    context.setLineDash(dashed ? [4, 4] : []);
    context.beginPath();
    values.forEach((value, i) => {
      const x = left + i / (values.length - 1) * (right - left);
      if (i === 0) context.moveTo(x, y(value)); else context.lineTo(x, y(value));
    });
    context.stroke();
  }
  context.fillStyle = "#adc2c1";
  context.fillText("Start", left, height - 5);
  context.textAlign = "right";
  context.fillText("Step 84", right, height - 5);
}
function update() {
  const options = {};
  for (const [key, unit] of Object.entries({latency:" ms", cost:" bp", slippage:" bp", missing:"%", size:"%"})) {
    options[key] = Number(document.getElementById(key).value);
    form.querySelector(`output[for="${key}"]`).textContent = `${options[key]}${unit}`;
  }
  options.mode = document.getElementById("mode").value;
  current = keutruSimulation.simulate(options);
  document.getElementById("ending").textContent = current.path.at(-1).toFixed(2);
  document.getElementById("drawdown").textContent = (100 * current.maxDrawdown).toFixed(2) + "%";
  document.getElementById("skipped").textContent = `${current.skipped} / 84`;
  draw();
}
form.addEventListener("input", update);
form.addEventListener("reset", () => requestAnimationFrame(update));
new ResizeObserver(draw).observe(chart);
update();
