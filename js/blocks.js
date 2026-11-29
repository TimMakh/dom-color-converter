let id = 0;

export function nextId() {
  id += 1;
  return String(id);
}

export function makeBlock(type, text) {
  const box = document.createElement('div');
  box.className = 'block';
  box.dataset.type = type;
  box.dataset.id = nextId();

  if (type === 'title') {
    const title = document.createElement('h3');
    title.textContent = text;
    box.appendChild(title);
  }

  if (type === 'text') {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    box.appendChild(paragraph);
  }

  if (type === 'button') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'block-btn';
    button.textContent = text;
    box.appendChild(button);
  }

  return box;
}