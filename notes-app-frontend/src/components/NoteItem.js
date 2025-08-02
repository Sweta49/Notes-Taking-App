import React from 'react';

function NoteItem({ note, onEdit, onDelete }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '10px',
      marginBottom: '10px',
      borderRadius: '4px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      {note.category && <small>Category: {note.category}</small>}
      <br />
      <button onClick={() => onEdit(note)} style={{ marginRight: '10px' }}>Edit</button>
      <button onClick={() => onDelete(note._id)}>Delete</button>
    </div>
  );
}

export default NoteItem;
