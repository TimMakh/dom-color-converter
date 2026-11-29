let blockCounter = 0;

const defaultText = {
  h2: 'Новый заголовок',
  p: 'Новый абзац текста.',
  button: 'Нажми',
};

export function makeBlock(type) {
  blockCounter += 1;

  const wrap = document.createElement('div');
  wrap.className = 'block';
  wrap.dataset.type = type;
  wrap.dataset.id = String(blockCounter);

  let inner;
  if (type === 'h2') {
    inner = document.createElement('h2');
    inner.textContent = defaultText.h2;
  } else if (type === 'p') {
    inner = document.createElement('p');
    inner.textContent = defaultText.p;
  } else {
    inner = document.createElement('button');
    inner.type = 'button';
    inner.className = 'block-btn';
    inner.textContent = defaultText.button;
  }

  wrap.appendChild(inner);
  return wrap;
}

export function getBlockText(block) {
  const child = block.firstElementChild;
  if (!child) {
    return '';
  }
  return child.textContent;
}

export function setBlockText(block, text) {
  const child = block.firstElementChild;
  if (!child) {
    return;
  }
  child.textContent = text;
}

export function blockTypeLabel(type) {
  if (type === 'h2') {
    return 'заголовок';
  }
  if (type === 'p') {
    return 'текст';
  }
  return 'кнопка';
}