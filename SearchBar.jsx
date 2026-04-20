import { IconSearch } from './Icons'
import styles from './SearchBar.module.css'

function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon}><IconSearch /></span>
      <input
        type="text"
        className={styles.input}
        placeholder="Search by name…"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Search users"
      />
    </div>
  )
}

export default SearchBar
