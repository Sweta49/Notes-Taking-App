import React, { useState, useEffect } from 'react';

function NoteForm({ onSave, editingNote, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content || '');
      setCategory(editingNote.category || '');
    } else {
      setTitle('');
      setContent('');
      setCategory('');
    }
  }, [editingNote]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Title is required');
      return;
    }
    onSave({ title, content, category });
    setTitle('');
    setContent('');
    setCategory('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
        style={{ width: '300px', padding: '8px', marginBottom: '8px' }}
      />
      <br />
      <textarea
        placeholder="Content"
        value={content}
        onChange={e => setContent(e.target.value)}
        rows="5"
        style={{ width: '300px', padding: '8px', marginBottom: '8px' }}
      />
      <br />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={e => setCategory(e.target.value)}
        style={{ width: '300px', padding: '8px', marginBottom: '8px' }}
      />
      <br />
      <button type="submit">{editingNote ? 'Update Note' : 'Add Note'}</button>
      {editingNote && <button type="button" onClick={onCancel} style={{ marginLeft: '10px' }}>Cancel</button>}
    </form>
  );
}

export default NoteForm;
