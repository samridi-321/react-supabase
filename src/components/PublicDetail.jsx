import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function PublicDetail() {
  const { id } = useParams();
  const [scp, setScp] = useState(null);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('scp').select('*').eq('id', id).single();
      if (data) setScp(data);
    })();
  }, [id]);

  if (!scp) return <p>Loading…</p>;

  return (
    <article>
      {scp.image && (
        <img src={scp.image} alt={scp.item_number} style={{ width: '100%', borderRadius: 14, marginBottom: 12 }} />
      )}

      <h2>{scp.item_number}</h2>
      <p><strong>Class:</strong> {scp.object_class}</p>
      <p><strong>Containment Procedures:</strong> {scp.containment}</p>
      <p>{scp.description}</p>
      <p className="label">Created: {new Date(scp.created_at).toLocaleString()}</p>
    </article>
  );
}
