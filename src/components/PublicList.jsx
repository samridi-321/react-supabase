import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function PublicList() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('scp').select('id, item_number, object_class, image').order('item_number');
      setRows(data ?? []);
    })();
  }, []);

  return (
    <div>
      <h2>SCP Files</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        {rows.map(r => (
          <Link key={r.id} className="card link" to={`/scp/${r.id}`} style={{ display: 'block' }}>
            {r.image && <img src={r.image} alt={r.item_number} style={{ width:'100%', borderRadius:12, marginBottom:10 }} />}
            <div style={{ fontWeight:700 }}>{r.item_number}</div>
            <div className="badge">{r.object_class}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
