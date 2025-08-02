import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';

const API_URL = 'http://localhost:5000/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [filterCategory, setFilterCategory] = useState('');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await axios.get(API_URL);
      setNotes(res.data);
    } catch (error) {
      alert('Failed to fetch notes');
    }
  };

  const addNote = async (noteData) => {
    try {
      const res = await axios.post(API_URL, noteData);
      setNotes([res.data, ...notes]);
    } catch (error) {
      alert('Failed to add note');
    }
  };

  const updateNote = async (noteData) => {
    try {
      const res = await axios.put(`${API_URL}/${editingNote._id}`, noteData);
      setNotes(notes.map(note => (note._id === res.data._id ? res.data : note)));
      setEditingNote(null);
    } catch (error) {
      alert('Failed to update note');
    }
  };

  const deleteNote = async (id) => {
    if (!window.confirm('Are you sure to delete this note?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      setNotes(notes.filter(note => note._id !== id));
    } catch (error) {
      alert('Failed to delete note');
    }
  };

  const handleSave = (noteData) => {
    if (editingNote) {
      updateNote(noteData);
    } else {
      addNote(noteData);
    }
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Notes Taking App</h1>
      <NoteForm onSave={handleSave} editingNote={editingNote} onCancel={handleCancelEdit} />
      <NoteList
        notes={notes}
        onEdit={setEditingNote}
        onDelete={deleteNote}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
      />
    </div>
  );
}

export default App;
