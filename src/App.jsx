import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import NavMenu from './components/NavMenu.jsx';

export default function App() {
  return (
    <div className="container">
      <header className="header">
        <div className="brand">☣️ SCP Foundation Archive</div>
        <nav className="nav">
          <Link className="link" to="/">Public</Link>
          <Link className="link" to="/admin">Admin</Link>
        </nav>
      </header>

      <div className="grid grid-cols-2">
        <div className="card"><NavMenu /></div>
        <div className="card"><Outlet /></div>
      </div>
    </div>
  );
}
