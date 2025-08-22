import React, { useEffect, useState } from 'react';
import api from './services/api';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

export default function App() {
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setBusy(true);
      const { data } = await api.get('/items');
      setItems(data);
      setError('');
    } catch (e) {
      setError(e?.response?.data?.message || e.message);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => { load(); }, []);

  const onCreate = async (payload) => {
    await api.post('/items', payload);
    load();
  };

  const onDelete = async (id) => {
    await api.delete(`/items/${id}`);
    load();
  };

  const onAdjust = async (id, delta) => {
    await api.patch(`/items/${id}/adjust`, { delta });
    load();
  };

  const onUpdate = async (id, body) => {
    await api.put(`/items/${id}`, body);
    load();
  };

  return (
    <main style={{ maxWidth: 900, margin: '40px auto', padding: '0 20px', fontFamily: 'Inter, system-ui, Arial' }}>
      <h1>📦 Inventory Tracker</h1>
      <p style={{ color: '#666' }}>Add items, adjust stock, and monitor low inventory.</p>

      {error && <div style={{ color: 'white', background: '#e11', padding: 10, borderRadius: 8 }}>{error}</div>}

      <section style={{ marginTop: 24 }}>
        <ItemForm onCreate={onCreate} />
      </section>

      <section style={{ marginTop: 24 }}>
        <ItemList
          items={items}
          busy={busy}
          onDelete={onDelete}
          onAdjust={onAdjust}
          onUpdate={onUpdate}
        />
      </section>
    </main>
  );
}
