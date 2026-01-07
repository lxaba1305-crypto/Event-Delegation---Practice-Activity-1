const mainTitle = document.querySelector('.main-title');

const inputField = document.getElementById('item-input');

const addItemButton = document.getElementById('add-item');

const listContainer = document.getElementById('item-list');

const textContent = document.getElementById('item-details');

mainTitle.style.color = 'blue';

addItemButton.addEventListener('click', () => {
  const newItemText = inputField.value.trim();
  if (newItemText) {
    const listItem = document.createElement('li');
    listItem.textContent = newItemText;
    listContainer.appendChild(listItem);
    inputField.value = '';
  }
});

listContainer.addEventListener('click', (event) => {
  if (event.target && event.target.nodeName === 'LI') {
    textContent.textContent = `You selected: ${event.target.textContent}`;
  }
});

inputField.addEventListener('input', () => {
  textContent.textContent = `Typing: ${inputField.value}`;
});

addItemButton.addEventListener('mouseover', () => {
  addItemButton.style.backgroundColor = 'lightgray';
});

addItemButton.addEventListener('mouseout', () => {
  addItemButton.style.backgroundColor = '';
});

textContent.addEventListener('dblclick', () => {
  textContent.textContent = 'Item details cleared.';
});