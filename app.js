// Placeholder calculation: sum of the 5 inputs.
// Replace this function with the real formula.
function calculate(reqSpeed, wantedReqSpeed, sog, timeToGo) {
  return ((reqSpeed - wantedReqSpeed) / (sog - wantedReqSpeed)) * timeToGo;
}

const form = document.getElementById('calc-form');
const resultBox = document.getElementById('result');
const resultValue = document.getElementById('result-value');
const arrivalBox = document.getElementById('arrival-result');
const arrivalValue = document.getElementById('arrival-value');
const timezoneSelect = document.getElementById('timezone');

function populateTimezones() {
  const localOffset = Math.round(-new Date().getTimezoneOffset() / 60);

  for (let offset = -12; offset <= 14; offset++) {
    const option = document.createElement('option');
    option.value = String(offset);
    option.textContent = `GMT${offset >= 0 ? '+' : ''}${offset}`;
    if (offset === localOffset) option.selected = true;
    timezoneSelect.appendChild(option);
  }
}

populateTimezones();

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const values = [1, 2, 3, 4].map((n) => parseFloat(document.getElementById(`input${n}`).value) || 0);

  const result = calculate(...values);

  resultValue.textContent = Number.isInteger(result) ? result : result.toFixed(2);
  resultBox.hidden = false;

  const gmtOffset = parseFloat(timezoneSelect.value);
  const arrivalDate = new Date(Date.now() + (result + gmtOffset) * 60 * 60 * 1000);
  arrivalValue.textContent = arrivalDate.toLocaleString('en-GB', {
    timeZone: 'UTC',
    dateStyle: 'medium',
    timeStyle: 'medium',
  });
  arrivalBox.hidden = false;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
