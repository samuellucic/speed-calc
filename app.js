// Placeholder calculation: sum of the 5 inputs.
// Replace this function with the real formula.
function calculate(reqSpeed, wantedReqSpeed, sog, timeToGo) {
  return ((reqSpeed - wantedReqSpeed) / (sog - wantedReqSpeed)) * timeToGo;
}

const form = document.getElementById('calc-form');
const resultBox = document.getElementById('result');
const resultValue = document.getElementById('result-value');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const values = [1, 2, 3, 4].map((n) => parseFloat(document.getElementById(`input${n}`).value) || 0);

  const result = calculate(...values);

  resultValue.textContent = Number.isInteger(result) ? result : result.toFixed(2);
  resultBox.hidden = false;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
