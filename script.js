const API_URL = 'https://minecraft-api.vercel.app/api/items';
const REFRESH_INTERVAL = 7000;
const container = document.getElementById('bottom-container');
let items = [];
let lastItemIndex = -1;
let refreshTimer = null;
let loading = false;

function stopAutoRefresh() {
  if (refreshTimer !== null) {
    window.clearInterval(refreshTimer);
    refreshTimer = null;
  }
}

function startAutoRefresh() {
  stopAutoRefresh();
  if (document.visibilityState === 'visible' && items.length) {
    refreshTimer = window.setInterval(showRandomItem, REFRESH_INTERVAL);
  }
}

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
  image.alt = item.name || 'Minecraft item';
  image.loading = 'lazy';
  if (typeof item.image === 'string' && item.image.trim()) {
    image.src = item.image;
    image.addEventListener('error', () => {
      image.hidden = true;
    }, { once: true });
  } else {
    picture.hidden = true;
  }
  picture.appendChild(image);

  const description = document.createElement('p');
  description.className = 'about';
  description.textContent = item.description || 'No description available';

  box.append(name, picture, description);
  container.appendChild(box);
}

function showRandomItem() {
  if (!items.length) return;
  let index = Math.floor(Math.random() * items.length);
  if (items.length > 1 && index === lastItemIndex) {
    index = (index + 1) % items.length;
  }
  lastItemIndex = index;
  renderItem(items[index]);
}

async function loadItems() {
  if (loading) return;
  loading = true;
  stopAutoRefresh();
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
    startAutoRefresh();
  } catch (error) {
    console.error('Unable to load Minecraft items:', error);
    renderMessage('Could not load Minecraft items. Check your connection and try again.', true);
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.textContent = 'Retry';
    retry.addEventListener('click', loadItems);
    container.appendChild(retry);
  } finally {
    loading = false;
  }
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    if (items.length) showRandomItem();
    startAutoRefresh();
  } else {
    stopAutoRefresh();
  }
});

loadItems();
