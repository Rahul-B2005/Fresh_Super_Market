import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// The 3D store lives in public/store.html (plain Three.js).
// It saves the order through /api/orders, and when the shopper walks out of the exit door
// it posts an "fsm-done" message so we can show the thank-you page.
export default function Store3D() {
  const nav = useNavigate();

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || e.data?.type !== 'fsm-done') return;
      if (e.data.order) sessionStorage.setItem('fsm-last-order', JSON.stringify(e.data.order));
      nav('/thank-you', { state: { order: e.data.order } });
    };
    // Logging out inside the store clears fsm-user; send the whole app to the login page.
    const onStorage = (e) => {
      if (e.key === 'fsm-user' && !e.newValue) window.location.replace('/login');
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('message', onMessage);
      window.removeEventListener('storage', onStorage);
    };
  }, [nav]);

  return <iframe className="store" src="/store.html" title="Fresh Super Market 3D store" allow="autoplay" />;
}
