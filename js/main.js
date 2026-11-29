import { makeBlock } from './blocks.js';

const page = document.querySelector('#page');
const list = document.querySelector('#list');
const empty = document.querySelector('#empty');
const input = document.querySelector('#text');

const addTitle = document.querySelector('#add-title');
const addText = document.querySelector('#add-text');
const addBtn = document.querySelector('#add-btn');
const clearBtn = document.querySelector('#clear');

function getText() {
  const value = input.value.trim();
  if (value === '') {
    return 'Пример текста';
  }
  return value;
}

function updateEmpty() {
  if (page.children.length === 0) {
    empty.classList.remove('hidden');
  } else {
    empty.classList.add('hidden');
  }
}

function addListItem(block) {
  const item = document.createElement('li');
  const label = document.createElement('span');
  label.textContent = block.dataset.type + ' (id ' + block.dataset.id + ')';

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = 'удалить';
  remove.addEventListener('click', function () {
    block.remove();
    item.remove();
    updateEmpty();
  });

  item.appendChild(label);
  item.appendChild(remove);
  list.appendChild(item);
}

function addBlock(type) {
  const block = makeBlock(type, getText());
  page.appendChild(block);
  addListItem(block);
  updateEmpty();
}

addTitle.addEventListener('click', function () {
  addBlock('title');
});

addText.addEventListener('click', function () {
  addBlock('text');
});

addBtn.addEventListener('click', function () {
  addBlock('button');
});

clearBtn.addEventListener('click', function () {
  page.textContent = '';
  list.textContent = '';
  updateEmpty();
});

updateEmpty();