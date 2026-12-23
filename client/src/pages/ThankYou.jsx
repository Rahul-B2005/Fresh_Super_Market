import { Link, useLocation } from 'react-router-dom';
import { getUser } from '../api.js';

const money = (n) => Number(n || 0).toFixed(2);
const COLORS = ['#55a64b', '#c8f169', '#f4a020', '#e3432b', '#3a86c8'];

export default function ThankYou() {
  const { state } = useLocation();
  const user = getUser();
  let order = state?.order;
  if (!order) {
    try { order = JSON.parse(sessionStorage.getItem('fsm-last-order') || 'null'); } catch { order = null; }
  }

  return (
    <main className="ty-page">
      <div className="ty-confetti" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * 0.22}s`, background: COLORS[i % COLORS.length] }} />
        ))}
      </div>

      <section className="ty-card">
        <svg className="ty-check" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" />
          <path d="M14 27l8 8 16-17" />
        </svg>
        <span className="ty-eyebrow">PURCHASE COMPLETE</span>
        <h1>Thank you{user ? `, ${user.name}` : ''}!</h1>
        <p className="ty-sub">Your shopping is done. We hope you enjoyed Fresh Super Market.</p>

        {order && (
          <div className="ty-bill">
            <div className="ty-bill-head">
              <b>Bill {order.id}</b>
              <span>{order.time}</span>
            </div>
            <table>
              <thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead>
              <tbody>
                {(order.lines || []).map((l) => (
                  <tr key={l.name}><td>{l.name}</td><td>{l.qty}</td><td>₹{money(l.price * l.qty)}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="ty-total"><span>Total paid</span><b>₹{money(order.total)}</b></div>
            <div className="ty-meta">
              Paid by {order.method}
              {order.method === 'Cash' && order.change > 0 && ` · Change ₹${money(order.change)}`}
            </div>
          </div>
        )}

        <div className="ty-actions">
          <Link className="ty-primary" to="/store">Continue shopping</Link>
          <Link className="ty-secondary" to="/">Back to home</Link>
        </div>
        <p className="ty-note">Payments in this demo are simulated. No money was taken.</p>
      </section>
    </main>
  );
}
