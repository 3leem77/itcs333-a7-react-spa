const items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 }
];

function jsonResponse(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export function startMockApi() {
  const realFetch = window.fetch;

  window.fetch = async (url, options = {}) => {
    if (url !== '/api/items') {
      return realFetch(url, options);
    }

    if (options.method === 'POST') {
      const item = { id: items.length + 1, ...JSON.parse(options.body) };
      items.push(item);
      return jsonResponse(item, 201);
    }

    return jsonResponse(items, 200);
  };
}
