import { hexToRgb, rgbToHex } from './color.js';

const preview = document.querySelector('#preview');
const picker = document.querySelector('#picker');
const hexInput = document.querySelector('#hex');
const rInput = document.querySelector('#r');
const gInput = document.querySelector('#g');
const bInput = document.querySelector('#b');
const errorText = document.querySelector('#error');

let lock = false;

function showError(text) {
  errorText.textContent = text;
}

function setColor(rgb, hex) {
  lock = true;
  preview.style.backgroundColor = hex;
  picker.value = hex;
  hexInput.value = hex;
  rInput.value = rgb.r;
  gInput.value = rgb.g;
  bInput.value = rgb.b;
  showError('');
  lock = false;
}

function fromHex() {
  if (lock) {
    return;
  }
  const rgb = hexToRgb(hexInput.value);
  if (!rgb) {
    showError('HEX должен быть вида #RRGGBB');
    return;
  }
  setColor(rgb, rgbToHex(rgb.r, rgb.g, rgb.b));
}

function fromRgb() {
  if (lock) {
    return;
  }
  const hex = rgbToHex(rInput.value, gInput.value, bInput.value);
  if (!hex) {
    showError('Числа RGB от 0 до 255');
    return;
  }
  const rgb = hexToRgb(hex);
  setColor(rgb, hex);
}

function fromPicker() {
  if (lock) {
    return;
  }
  const rgb = hexToRgb(picker.value);
  if (rgb) {
    setColor(rgb, picker.value);
  }
}

hexInput.addEventListener('input', fromHex);
rInput.addEventListener('input', fromRgb);
gInput.addEventListener('input', fromRgb);
bInput.addEventListener('input', fromRgb);
picker.addEventListener('input', fromPicker);

const start = hexToRgb('#3366cc');
setColor(start, '#3366cc');