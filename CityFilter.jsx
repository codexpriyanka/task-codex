import styles from './CityFilter.module.css'

function CityFilter({ cities, value, onChange }) {
  return (
    <select
      className={styles.select}
      value={value}
      onChange={e => onChange(e.target.value)}
      aria-label="Filter by city"
    >
      <option value="">All cities</option>
      {cities.map(city => (
        <option key={city} value={city}>{city}</option>
      ))}
    </select>
  )
}

export default CityFilter
