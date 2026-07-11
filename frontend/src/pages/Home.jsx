import React, { useState, useEffect, useContext } from 'react';
import axios from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      fetchNotes();
    }
  }, [isAuthenticated, navigate]);

  const fetchNotes = async () => {
    try {
      const res = await axios.get('/notes');
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/notes', { title, content });
      setNotes([res.data, ...notes]);
      setTitle('');
      setContent('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/notes/${id}`);
      setNotes(notes.filter(note => note._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="home-container">
      <div className="note-creator">
        <h2>Create a Note</h2>
        <form onSubmit={handleAddNote}>
          <input 
            type="text" 
            placeholder="Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            required 
          />
          <textarea 
            placeholder="What's on your mind?" 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            required 
            rows="4"
          />
          <button type="submit">Add Note</button>
        </form>
      </div>
      
      <div className="notes-list">
        {notes.length === 0 ? (
          <p className="no-notes">No notes yet. Create one above!</p>
        ) : (
          notes.map(note => (
            <div key={note._id} className="note-card">
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <button className="delete-btn" onClick={() => handleDelete(note._id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
