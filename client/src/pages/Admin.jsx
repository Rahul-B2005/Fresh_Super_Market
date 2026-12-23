import { useEffect, useState } from 'react';
import { api, getUser } from '../api.js';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState('');

  const load = () => {
    api.get('/products').then((r) => setProducts(r.data)).catch((e) => setMsg(e.response?.data?.message || e.message));
    api.get('/orders').then((r) => setOrders(r.data)).catch((e) => setMsg(e.response?.data?.message || e.message));
  };
  useEffect(load, []);

  if (getUser()?.role !== 'admin') return <main className="card"><p>Admins only. Login with the admin email from your .env file.</p></main>;

  async function save(p, price, stock) {
    try { await api.patch('/products/' + p._id, { price: Number(price), stock: Number(stock) }); setMsg(`Saved ${p.name}`); load(); }
    catch (e) { setMsg(e.response?.data?.message || e.message); }
  }

  return (
    <main className="wide">
      <h2>Products</h2>
      {msg && <p className="note">{msg}</p>}
      <table>
        <thead><tr><th>Name</th><th>Category</th><th>Price ₹</th><th>Stock</th><th /></tr></thead>
        <tbody>
          {products.map((p) => <Row key={p._id} p={p} save={save} />)}
        </tbody>
      </table>
      <h2>Recent orders</h2>
      <table>
        <thead><tr><th>Bill</th><th>Items</th><th>Total ₹</th><th>Paid by</th><th>Time</th></tr></thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}><td>{o.billNo}</td><td>{o.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</td><td>{o.total}</td><td>{o.method}</td><td>{new Date(o.createdAt).toLocaleString()}</td></tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

function Row({ p, save }) {
  const [price, setPrice] = useState(p.price);
  const [stock, setStock] = useState(p.stock);
  return (
    <tr>
      <td>{p.name}</td><td>{p.category}</td>
      <td><input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} /></td>
      <td><input type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} /></td>
      <td><button onClick={() => save(p, price, stock)}>Save</button></td>
    </tr>
  );
}
