const API_URL = '/api/items';

export async function getItems() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to load items');
  }
  const body = await response.json();
  return Array.isArray(body) ? body : body.data;
}

export async function createItem(item) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  if (!response.ok) {
    throw new Error('Failed to add item');
  }
  return response.json();
}
