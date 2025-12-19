import { useState } from 'react';
import styles from '../styles/NoteItem.module.css';

const NoteItem = ({ note, onDelete, onEdit, onPin, onToggleFavorite, onToggleArchive }) => {
  const [showContent, setShowContent] = useState(false);
  const [password, setPassword] = useState('');

  const handleUnlock = () => {
    if (password === note.password) {
      setShowContent(true);
      setPassword('');
    } else {
      alert('Wrong password!');
      setPassword('');
    }
  };

  return (
    <div className={`${styles.noteCard} ${note.isPrivate ? styles.private : ''}`} style={{ background: note.color || 'white' }}>
      <div className={styles.badges}>
        {note.pinned && <span>📌</span>}
        {note.favorite && <span>⭐</span>}
        {note.isPrivate && <span>🔒</span>}
      </div>
      <h3 className={styles.noteTitle}>{note.title}</h3>
      {showContent || !note.isPrivate ? (
        <p className={styles.noteContent}>{note.content}</p>
      ) : (
        <div className={styles.lockMessage}>
          <p>🔒 This note is password protected</p>
          <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleUnlock()} className={styles.unlockInput} />
          <button onClick={handleUnlock} className={styles.unlockBtn}>Unlock</button>
        </div>
      )}
      {note.tags && note.tags.length > 0 && (
        <div className={styles.tags}>
          {note.tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
        </div>
      )}
      <small className={styles.timestamp}>{new Date(note.createdAt).toLocaleString()}</small>
      <div className={styles.actions}>
        <button onClick={() => onPin(note._id, !note.pinned)} className={`${styles.actionBtn} ${styles.pinBtn} ${note.pinned ? styles.pinned : ''}`}>
          {note.pinned ? '📌 Unpin' : '📌 Pin'}
        </button>
        <button onClick={() => onToggleFavorite(note._id, !note.favorite)} className={`${styles.actionBtn} ${styles.favBtn} ${note.favorite ? styles.favorite : ''}`}>
          {note.favorite ? '⭐ Unfav' : '⭐ Fav'}
        </button>
        <button onClick={() => onToggleArchive(note._id, !note.archived)} className={`${styles.actionBtn} ${styles.archiveBtn}`}>
          {note.archived ? '📂 Unarchive' : '📦 Archive'}
        </button>
        <button onClick={() => onEdit(note)} className={`${styles.actionBtn} ${styles.editBtn}`}>✏️ Edit</button>
        <button onClick={() => onDelete(note._id)} className={`${styles.actionBtn} ${styles.deleteBtn}`}>🗑️ Delete</button>
      </div>
    </div>
  );
};

export default NoteItem;
