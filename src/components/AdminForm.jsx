import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate, useParams } from 'react-router-dom';

export default function AdminForm() {
  const { id } = useParams();
  const nav = useNavigate();

  const [item_number, setItemNumber] = useState('');
  const [object_class, setObjectClass] = useState('');
  const [description, setDescription] = useState('');
  const [containment, setContainment] = useState('');
  const [imageUrl, setImageUrl] = useState(''); // stored URL
  const [file, setFile] = useState(null);       // selected file
  const [saving, setSaving] = useState(false);

  // Load SCP record if editing
  useEffect(() => {
    if (!id) return;
    (async () => {
      const { data } = await supabase.from('scp').select('*').eq('id', id).single();
      if (data) {
        setItemNumber(data.item_number ?? '');
        setObjectClass(data.object_class ?? '');
        setDescription(data.description ?? '');
        setContainment(data.containment ?? '');
        setImageUrl(data.image ?? '');
      }
    })();
  }, [id]);

  // Upload image to Supabase Storage and return public URL
  const uploadImage = async (file) => {
    const ext = file.name.split('.').pop();
    const path = `scp-${crypto.randomUUID()}.${ext}`;
    const { error: upErr } = await supabase.storage.from('scp-images').upload(path, file);
    if (upErr) throw upErr;

    const { data } = supabase.storage.from('scp-images').getPublicUrl(path);
    return data.publicUrl;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      let finalUrl = imageUrl;

      if (file) {
        finalUrl = await uploadImage(file);
      }

      const payload = { item_number, object_class, description, containment, image: finalUrl };

      if (id) {
        await supabase.from('scp').update(payload).eq('id', id);
      } else {
        await supabase.from('scp').insert(payload);
      }

      nav('/admin');
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid" style={{ maxWidth: 720 }}>
      <div>
        <label className="label">Item # *</label>
        <input className="input" value={item_number} onChange={e => setItemNumber(e.target.value)} required />
      </div>

      <div>
        <label className="label">Object Class *</label>
        <input className="input" value={object_class} onChange={e => setObjectClass(e.target.value)} required />
      </div>

      <div>
        <label className="label">Description</label>
        <textarea className="textarea" value={description} onChange={e => setDescription(e.target.value)} />
      </div>

      <div>
        <label className="label">Containment Procedures</label>
        <textarea className="textarea" value={containment} onChange={e => setContainment(e.target.value)} />
      </div>

      <div>
        <label className="label">Image (optional)</label>
        <input className="file" type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] ?? null)} />

        {/* Preview uploaded file immediately */}
        {file && (
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            style={{ maxWidth: 240, borderRadius: 10, marginTop: 10 }}
          />
        )}

        {/* Show current image if editing */}
        {!file && imageUrl && (
          <img
            src={imageUrl}
            alt="current"
            style={{ maxWidth: 240, borderRadius: 10, marginTop: 10 }}
          />
        )}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
        <button className="btn" disabled={saving} type="submit">{id ? 'Update' : 'Create'}</button>
        <button className="btn" type="button" onClick={() => history.back()}>Cancel</button>
      </div>
    </form>
  );
}
