import { useEffect, useState } from 'react';
import { createItem, getItems } from './api.js';
import AddItemForm from './components/AddItemForm.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import ItemList from './components/ItemList.jsx';
import Loading from './components/Loading.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  async function loadItems() {
    setLoading(true);
    setError(false);
    try {
      setItems(await getItems());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    setItems((current) => [...current, created]);
  }

  let content;
  if (loading) {
    content = <Loading />;
  } else if (error) {
    content = <ErrorMessage onRetry={loadItems} />;
  } else if (selectedItem) {
    content = <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
  } else {
    content = (
      <>
        <ItemList items={items} onSelect={setSelectedItem} />
        <AddItemForm onAdd={handleAdd} />
      </>
    );
  }

  return (
    <main className="app">
      <h1>Items</h1>
      {content}
    </main>
  );
}
