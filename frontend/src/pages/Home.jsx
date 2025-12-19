import { useState, useEffect, useContext, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import NoteForm from '../components/NoteForm';
import NoteItem from '../components/NoteItem';
import SearchBar from '../components/SearchBar';
import styles from '../styles/Home.module.css';
import '../styles/dark.css';

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [view, setView] = useState('all');
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : '';
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchNotes();
  }, [user, navigate]);

  const fetchNotes = async () => {
    try {
      const { data } = await axios.get('http://localhost:5001/api/notes');
      setNotes(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5001/api/notes/${id}`);
      setNotes(notes.filter(note => note._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
  };

  const handleSave = async (noteData) => {
    try {
      if (editingNote) {
        const { data } = await axios.put(`http://localhost:5001/api/notes/${editingNote._id}`, noteData);
        setNotes(notes.map(note => note._id === editingNote._id ? data : note));
        setEditingNote(null);
      } else {
        const { data } = await axios.post('http://localhost:5001/api/notes', noteData);
        setNotes([data, ...notes]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePin = async (id, pinned) => {
    try {
      const note = notes.find(n => n._id === id);
      const { data } = await axios.put(`http://localhost:5001/api/notes/${id}`, { ...note, pinned });
      setNotes(notes.map(n => n._id === id ? data : n).sort((a, b) => b.pinned - a.pinned));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleFavorite = async (id, favorite) => {
    try {
      const note = notes.find(n => n._id === id);
      const { data } = await axios.put(`http://localhost:5001/api/notes/${id}`, { ...note, favorite });
      setNotes(notes.map(n => n._id === id ? data : n));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleArchive = async (id, archived) => {
    try {
      const note = notes.find(n => n._id === id);
      const { data } = await axios.put(`http://localhost:5001/api/notes/${id}`, { ...note, archived });
      setNotes(notes.map(n => n._id === id ? data : n));
    } catch (err) {
      console.error(err);
    }
  };

  const allTags = useMemo(() => {
    const tags = new Set();
    notes.forEach(note => note.tags?.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, [notes]);

  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           note.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTag = !filterTag || note.tags?.includes(filterTag);
      const matchesView = view === 'all' ? !note.archived && !note.isPrivate : 
                         view === 'favorites' ? note.favorite && !note.archived && !note.isPrivate :
                         view === 'private' ? note.isPrivate && !note.archived :
                         view === 'archived' ? note.archived : true;
      return matchesSearch && matchesTag && matchesView;
    });
  }, [notes, searchTerm, filterTag, view]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>My Notes</h1>
        <div className={styles.userSection}>
          <button onClick={() => setDarkMode(!darkMode)} style={{ padding: '10px 20px', background: darkMode ? '#ffc107' : '#333', color: darkMode ? '#000' : '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', marginRight: '15px' }}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
          <span className={styles.userName}>Welcome, {user?.name}</span>
          <button onClick={logout} className={styles.logoutBtn}>Logout</button>
        </div>
      </div>
      <div className={styles.viewFilters}>
        <button onClick={() => setView('all')} className={`${styles.filterBtn} ${view === 'all' ? styles.active : ''}`}>
          📝 All Notes
        </button>
        <button onClick={() => setView('favorites')} className={`${styles.filterBtn} ${view === 'favorites' ? styles.active : ''}`}>
          ⭐ Favorites
        </button>
        <button onClick={() => setView('private')} className={`${styles.filterBtn} ${view === 'private' ? styles.active : ''}`}>
          🔒 Private
        </button>
        <button onClick={() => setView('archived')} className={`${styles.filterBtn} ${view === 'archived' ? styles.active : ''}`}>
          📦 Archived
        </button>
      </div>
      <NoteForm onSave={handleSave} editingNote={editingNote} onCancel={() => setEditingNote(null)} />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} filterTag={filterTag} setFilterTag={setFilterTag} allTags={allTags} />
      <div className={styles.notesGrid}>
        {filteredNotes.length === 0 ? (
          <div className={styles.emptyState}><p>No notes found</p></div>
        ) : (
          filteredNotes.map(note => (
            <NoteItem key={note._id} note={note} onDelete={handleDelete} onEdit={handleEdit} onPin={handlePin} onToggleFavorite={handleToggleFavorite} onToggleArchive={handleToggleArchive} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
