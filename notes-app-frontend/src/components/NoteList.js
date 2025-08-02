import React from 'react';
import NoteItem from './NoteItem';

function NoteList({ notes, onEdit, onDelete, filterCategory, setFilterCategory }) {
  // Filter notes by category
  const filteredNotes = filterCategory
    ? notes.filter(note => note.category && note.category.toLowerCase().includes(filterCategory.toLowerCase()))
    : notes;

  return (
    <div>
      <input
        type="text"
        placeholder="Filter by category"
        value={filterCategory}
        onChange={e => setFilterCategory(e.target.value)}
        style={{ marginBottom: '15px', padding: '6px', width: '300px' }}
      />
      {filteredNotes.length === 0 && <p>No notes found.</p>}
      {filteredNotes.map(note => (
        <NoteItem key={note._id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default NoteList;
