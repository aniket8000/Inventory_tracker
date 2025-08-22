import React, { useState } from 'react';

export default function ItemForm({ onCreate }) {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [minQuantity, setMinQuantity] = useState(0);
  const [location, setLocation] = useState('Main');

  const submit = async (e) => {
    e.preventDefault();
    if (!name || !sku) return;
    await onCreate({ name, sku, quantity: Number(quantity), minQuantity: Number(minQuantity), location });
    setName(''); setSku(''); setQuantity(0); setMinQuantity(0); setLocation('Main');
  };

  const field = { padding: 8, borderRadius: 6, border: '1px solid #ddd' };

  return (
    <form onSubmit={submit} style={{ display: 'grid', gap: 12, gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr auto', alignItems: 'center' }}>
      <input style={field} placeholder="Name *" value={name} onChange={e => setName(e.target.value)} />
      <input style={field} placeholder="SKU *" value={sku} onChange={e => setSku(e.target.value)} />
      <input style={field} type="number" min="0" placeholder="Qty" value={quantity} onChange={e => setQuantity(e.target.value)} />
      <input style={field} type="number" min="0" placeholder="Min Qty" value={minQuantity} onChange={e => setMinQuantity(e.target.value)} />
      <input style={field} placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
      <button style={{ padding: '10px 14px', borderRadius: 6, border: 'none', background: '#2563eb', color: 'white', cursor: 'pointer' }}>
        Add
      </button>
    </form>
  );
}
