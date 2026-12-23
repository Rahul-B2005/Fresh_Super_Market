import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Store3D from './pages/Store3D.jsx';
import Login from './pages/Login.jsx';
import Admin from './pages/Admin.jsx';
import ThankYou from './pages/ThankYou.jsx';
import { getUser, logout } from './api.js';

export default function App() {
  const user = getUser();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const bare = pathname === '/login' || pathname === '/store'; // full screen pages, no top bar
  const gate = (page) => (user ? page : <Navigate to="/login" replace />);

  return (
    <>
      {!bare && (
        <header className="bar">
          <Link to="/" className="brand"><img className="logo" src="/logo.svg" alt="" /> Fresh Super Market</Link>
          <nav>
            <Link to="/store">3D Store</Link>
            {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
            {user ? (
              <button onClick={() => { logout(); nav('/login'); window.location.reload(); }}>Logout ({user.name})</button>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </nav>
        </header>
      )}
      <Routes>
        <Route path="/" element={gate(<Home />)} />
        <Route path="/store" element={gate(<Store3D />)} />
        <Route path="/login" element={user ? <Navigate to="/store" replace /> : <Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
