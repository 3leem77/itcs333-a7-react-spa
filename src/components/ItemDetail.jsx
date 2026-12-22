export default function ItemDetail({ item, onBack }) {
  const hasPrice = item.price !== undefined && item.price !== null;

  return (
    <section>
      <h2>{item.name}</h2>
      <p>{hasPrice ? `Price: $${Number(item.price).toFixed(2)}` : 'Price: not set'}</p>
      <button type="button" onClick={onBack}>Back to list</button>
    </section>
  );
}
