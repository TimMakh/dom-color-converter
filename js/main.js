import { makeBlock, getBlockText, setBlockText, blockTypeLabel } from './blocks.js';

const canvas = document.querySelector('#canvas');
const selectedInfo = document.querySelector('#selectedInfo');
const editText = document.querySelector('#editText');
const applyText = document.querySelector('#applyText');
const deleteBlock = document.querySelector('#deleteBlock');
const clearAll = document.querySelector('#clearAll');
const addButtons = document.querySelectorAll('[data-add]');

let selected = null;

function setPanelEnabled(on) {
  editText.disabled = !on;
  applyText.disabled = !on;
  deleteBlock.disabled = !on;
}

function clearSelection() {
  if (selected) {
    selected.classList.remove('block--selected');
    selected = null;
  }
  selectedInfo.textContent = 'Ничего не выбрано';
  editText.value = '';
  setPanelEnabled(false);
}

function selectBlock(block) {
  clearSelection();
  selected = block;
  selected.classList.add('block--selected');
  const type = block.dataset.type;
  selectedInfo.textContent = 'Выбран: ' + blockTypeLabel(type);
  editText.value = getBlockText(block);
  setPanelEnabled(true);
}

function addBlock(type) {
  const block = makeBlock(type);
  canvas.appendChild(block);
  selectBlock(block);
}

canvas.addEventListener('click', (event) => {
  const block = event.target.closest('.block');
  if (!block || !canvas.contains(block)) {
    return;
  }
  selectBlock(block);
});

document.querySelector('.panel').addEventListener('click', (event) => {
  const btn = event.target.closest('[data-add]');
  if (!btn) {
    return;
  }
  addBlock(btn.dataset.add);
});

applyText.addEventListener('click', () => {
  if (!selected) {
    return;
  }
  const text = editText.value.trim();
  if (text === '') {
    return;
  }
  setBlockText(selected, text);
});

deleteBlock.addEventListener('click', () => {
  if (!selected) {
    return;
  }
  selected.remove();
  clearSelection();
});

clearAll.addEventListener('click', () => {
  canvas.replaceChildren();
  clearSelection();
});

addBlock('h2');
addBlock('p');