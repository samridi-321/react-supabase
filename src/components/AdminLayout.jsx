import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  return (
    <div>
      <h2 style={{marginTop:0}}>Admin Control</h2>
      <nav className="nav" style={{marginBottom:12}}>
        <Link className="btn" to="/admin">All SCPs</Link>
        <Link className="btn" to="/admin/new">Add New</Link>
      </nav>
      <Outlet />
    </div>
  );
}
