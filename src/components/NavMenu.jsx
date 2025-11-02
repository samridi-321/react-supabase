import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function NavMenu() {
  const [items, setItems] = useState([]);
  const { pathname } = useLocation();

  const load = async () => {
    const { data } = await supabase.from('scp').select('id, item_number').order('item_number');
    setItems(data ?? []);
  };

  useEffect(() => {
    load();
    const channel = supabase.channel('scp-menu')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'scp' }, () => load())
      .subscribe();
    return () => supabase.removeChannel(channel);
  }, []);

  return (
    <div>
      <h3>Files</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map(t => (
          <li key={t.id}>
            <Link className="link" to={`/scp/${t.id}`} aria-current={pathname === `/scp/${t.id}` ? 'page' : undefined}>
              {t.item_number}
            </Link>
          </li>
        ))}
        {items.length === 0 && <li className="label">No SCPs yet.</li>}
      </ul>
    </div>
  );
}
