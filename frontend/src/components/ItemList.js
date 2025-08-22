import React, { useState } from 'react';

export default function ItemList({ items, busy, onDelete, onAdjust, onUpdate }) {
  if (busy) return <p>Loading…</p>;
  if (!items.length) return <p>No items yet. Add your first one above.</p>;

  return (
    <div style={{ border: '1px solid #eee', borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 220px', padding: 12, background: '#f9fafb', fontWeight: 600 }}>
        <div>Name</div><div>SKU</div><div>Qty</div><div>Min</div><div>Location</div><div>Actions</div>
      </div>
      {items.map(item => (
        <Row
          key={item._id}
          item={item}
          onDelete={onDelete}
          onAdjust={onAdjust}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

function Row({ item, onDelete, onAdjust, onUpdate }) {
  const low = item.quantity <= item.minQuantity;
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: item.name,
    sku: item.sku,
    quantity: item.quantity,
    minQuantity: item.minQuantity,
    location: item.location
  });

  const cell = { padding: 12, borderTop: '1px solid #eee', alignItems: 'center', display: 'flex' };
  const input = { padding: 6, border: '1px solid #ddd', borderRadius: 6, width: '100%' };

  const save = async () => {
    await onUpdate(item._id, { ...form, quantity: Number(form.quantity), minQuantity: Number(form.minQuantity) });
    setEditing(false);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 220px' }}>
      <div style={cell}>
        {editing ? <input style={input} value={form.name} onChange={e=>setForm({ ...form, name: e.target.value })}/> : item.name}
      </div>
      <div style={cell}>
        {editing ? <input style={input} value={form.sku} onChange={e=>setForm({ ...form, sku: e.target.value })}/> : item.sku}
      </div>
      <div style={cell}>
        {editing ? <input type="number" min="0" style={input} value={form.quantity} onChange={e=>setForm({ ...form, quantity: e.target.value })}/> : item.quantity}
        {low && !editing && <span style={{ marginLeft: 8, fontSize: 12, color: '#b91c1c', background: '#fee2e2', padding: '2px 6px', borderRadius: 999 }}>Low</span>}
      </div>
      <div style={cell}>
        {editing ? <input type="number" min="0" style={input} value={form.minQuantity} onChange={e=>setForm({ ...form, minQuantity: e.target.value })}/> : item.minQuantity}
      </div>
      <div style={cell}>
        {editing ? <input style={input} value={form.location} onChange={e=>setForm({ ...form, location: e.target.value })}/> : item.location}
      </div>
      <div style={{ ...cell, gap: 8 }}>
        {!editing && (
          <>
            <button onClick={() => onAdjust(item._id, -1)} disabled={item.quantity <= 0} style={btn('#e5e7eb','#111')}>−1</button>
            <button onClick={() => onAdjust(item._id, +1)} style={btn('#e5e7eb','#111')}>+1</button>
            <button onClick={() => setEditing(true)} style={btn('#2563eb','#fff')}>Edit</button>
            <button onClick={() => onDelete(item._id)} style={btn('#ef4444','#fff')}>Delete</button>
          </>
        )}
        {editing && (
          <>
            <button onClick={save} style={btn('#16a34a','#fff')}>Save</button>
            <button onClick={() => setEditing(false)} style={btn('#e5e7eb','#111')}>Cancel</button>
          </>
        )}
      </div>
    </div>
  );
}

function btn(bg, color) {
  return {
    background: bg,
    color,
    border: 'none',
    padding: '8px 10px',
    borderRadius: 6,
    cursor: 'pointer'
  };
}
