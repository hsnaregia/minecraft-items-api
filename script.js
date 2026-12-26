const API_URL = 'https://minecraft-api.vercel.app/api/items';
const REFRESH_INTERVAL = 7000;
const container = document.getElementById('bottom-container');
let items = [];
let refreshTimer = null;

function renderMessage(message, isError = false) {
  container.replaceChildren();
  const status = document.createElement('p');
  status.className = isError ? 'error-message' : 'loading-message';
  status.setAttribute('role', isError ? 'alert' : 'status');
  status.textContent = message;
  container.appendChild(status);
}

function renderItem(item) {
  container.replaceChildren();
  const box = document.createElement('article');
  box.className = 'box';

  const name = document.createElement('h2');
  name.className = 'name';
  name.textContent = item.name || 'Name not available';

  const picture = document.createElement('div');
  picture.className = 'picture';
  const image = document.createElement('img');
  image.src = item.image || '';
  image.alt = item.name || 'Minecraft item';
  image.loading = 'lazy';
  image.addEventListener('error', () => {
    image.hidden = true;
  }, { once: true });
  picture.appendChild(image);

  const description = document.createElement('p');
  description.className = 'about';
  description.textContent = item.description || 'No description available';

  box.append(name, picture, description);
  container.appendChild(box);
}

function showRandomItem() {
  if (!items.length) return;
  const index = Math.floor(Math.random() * items.length);
  renderItem(items[index]);
}

async function loadItems() {
  renderMessage('Loading Minecraft items…');
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`API request failed (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('The API returned no items.');
    }

    items = data;
    showRandomItem();
    if (refreshTimer !== null) clearInterval(refreshTimer);
    refreshTimer = setInterval(showRandomItem, REFRESH_INTERVAL);
  } catch (error) {
    console.error('Unable to load Minecraft items:', error);
    renderMessage('Could not load Minecraft items. Check your connection and try again.', true);
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Retry';
    retry.addEventListener('click', loadItems);
    container.appendChild(retry);
  }
}

loadItems();
