import { useState, useEffect } from 'react';
import styles from '../styles/NoteForm.module.css';

const NoteForm = ({ onSave, editingNote, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('#ffffff');
  const [tags, setTags] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [password, setPassword] = useState('');

  const colors = ['#ffffff', '#ffcdd2', '#f8bbd0', '#e1bee7', '#c5cae9', '#bbdefb', '#b2dfdb', '#dcedc8', '#fff9c4'];

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setColor(editingNote.color || '#ffffff');
      setTags(editingNote.tags?.join(', ') || '');
      setIsPrivate(editingNote.isPrivate || false);
      setPassword('');
    } else {
      setTitle('');
      setContent('');
      setColor('#ffffff');
      setTags('');
      setIsPrivate(false);
      setPassword('');
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPrivate && !password && !editingNote) {
      alert('Please enter a password for private note');
      return;
    }
    const tagArray = tags.split(',').map(t => t.trim()).filter(t => t);
    onSave({ title, content, color, tags: tagArray, isPrivate, password: isPrivate ? password : undefined });
    setTitle('');
    setContent('');
    setColor('#ffffff');
    setTags('');
    setIsPrivate(false);
    setPassword('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer} style={{ background: color, borderColor: color !== '#ffffff' ? color : 'transparent' }}>
      <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required className={styles.input} />
      <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} required rows="5" className={styles.textarea} />
      <input type="text" placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} className={styles.input} />
      <div className={styles.colorPicker}>
        <label>Color:</label>
        {colors.map(c => (
          <button key={c} type="button" onClick={() => setColor(c)} className={styles.colorBtn} style={{ background: c, border: color === c ? '3px solid #000' : '1px solid #ddd' }} />
        ))}
      </div>
      <label className={styles.privateCheckbox}>
        <input type="checkbox" checked={isPrivate} onChange={(e) => setIsPrivate(e.target.checked)} />
        <span>🔒 Private Note (password protected)</span>
      </label>
      {isPrivate && !editingNote && (
        <input type="password" placeholder="Set password for this note" value={password} onChange={(e) => setPassword(e.target.value)} className={styles.input} required />
      )}
      <div className={styles.buttonGroup}>
        <button type="submit" className={styles.submitBtn}>{editingNote ? 'Update' : 'Add'} Note</button>
        {editingNote && <button type="button" onClick={onCancel} className={styles.cancelBtn}>Cancel</button>}
      </div>
    </form>
  );
};

export default NoteForm;
