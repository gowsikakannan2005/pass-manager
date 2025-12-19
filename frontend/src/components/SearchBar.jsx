import styles from '../styles/SearchBar.module.css';

const SearchBar = ({ searchTerm, setSearchTerm, filterTag, setFilterTag, allTags }) => {
  return (
    <div className={styles.searchContainer}>
      <input type="text" placeholder="🔍 Search notes..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className={styles.searchInput} />
      <select value={filterTag} onChange={(e) => setFilterTag(e.target.value)} className={styles.filterSelect}>
        <option value="">All Tags</option>
        {allTags.map(tag => (
          <option key={tag} value={tag}>{tag}</option>
        ))}
      </select>
    </div>
  );
};

export default SearchBar;
