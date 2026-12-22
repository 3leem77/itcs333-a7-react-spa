import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    if (trimmedName === '') {
      setMessage('Please enter a name.');
      return;
    }
    if (price !== '' && Number(price) < 0) {
      setMessage('Price cannot be negative.');
      return;
    }

    const newItem = { name: trimmedName };
    if (price !== '') {
      newItem.price = Number(price);
    }

    setMessage('');
    setSaving(true);
    try {
      await onAdd(newItem);
      setName('');
      setPrice('');
    } catch {
      setMessage('The item could not be saved. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>
      <label htmlFor="item-name">Name</label>
      <input id="item-name" value={name} onChange={(e) => setName(e.target.value)} />

      <label htmlFor="item-price">Price (optional)</label>
      <input
        id="item-price"
        type="number"
        min="0"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      {message && <p className="error" role="alert">{message}</p>}
      <button type="submit" disabled={saving}>Add item</button>
    </form>
  );
}
