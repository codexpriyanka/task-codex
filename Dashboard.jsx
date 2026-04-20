import { useState, useEffect } from 'react'
import Topbar from '../components/Topbar'
import StatsBar from '../components/StatsBar'
import SearchBar from '../components/SearchBar'
import CityFilter from '../components/CityFilter'
import UserCard from '../components/UserCard'
import UserModal from '../components/UserModal'
import { IconRefresh, IconSearch } from '../components/Icons'
import styles from './Dashboard.module.css'

function Dashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [selected, setSelected] = useState(null)

  const loadUsers = () => {
    setLoading(true)
    setError(null)
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`)
        return res.json()
      })
      .then(data => { setUsers(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }

  useEffect(() => { loadUsers() }, [])

  const cities = [...new Set(users.map(u => u.address.city))].sort()
  const companies = new Set(users.map(u => u.company.name)).size

  const filtered = users.filter(u => {
    const matchName = u.name.toLowerCase().includes(search.toLowerCase())
    const matchCity = cityFilter ? u.address.city === cityFilter : true
    return matchName && matchCity
  })

  return (
    <div className={`${styles.app} dashboard`}>
      
      <div className="dashboard__wrapper">
        <h1 className="dashboard__sr-only">PeopleHub — User management dashboard</h1>

        <div className="dashboard__topbar">
          <Topbar />
        </div>

        <main className={`${styles.page} dashboard__main`}>

          {/* Page header */}
          <div className={`${styles.pageHeader} dashboard__header`}>
            <div className="dashboard__header-left">
              <h2 className={`${styles.pageTitle} dashboard__title`}>
                User Directory
              </h2>
              <p className={`${styles.pageSub} dashboard__subtitle`}>
                Manage and explore all registered users
              </p>
            </div>

            <div className="dashboard__header-right">
              <button 
                className={`${styles.refreshBtn} dashboard__refresh-btn`} 
                onClick={loadUsers}
              >
                <IconRefresh /> Refresh
              </button>
            </div>
          </div>

          {/* Stats */}
          {!loading && !error && (
            <div className="dashboard__stats">
              <StatsBar
                total={users.length}
                showing={filtered.length}
                cities={cities.length}
                companies={companies}
              />
            </div>
          )}

          {/* Toolbar */}
          {!loading && !error && (
            <div className={`${styles.toolbar} dashboard__toolbar`}>
              
              <div className="dashboard__search">
                <SearchBar value={search} onChange={setSearch} />
              </div>

              <div className="dashboard__filter">
                <CityFilter 
                  cities={cities} 
                  value={cityFilter} 
                  onChange={setCityFilter} 
                />
              </div>

              {(search || cityFilter) && (
                <div className="dashboard__results">
                  <span className={styles.resultCount}>
                    {filtered.length} result{filtered.length !== 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className={`${styles.spinnerWrap} dashboard__loading`}>
              <div className="dashboard__spinner-wrapper">
                <div 
                  className={`${styles.spinner} dashboard__spinner`} 
                  aria-label="Loading users" 
                />
                <p className={`${styles.loadingText} dashboard__loading-text`}>
                  Loading users…
                </p>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className={`${styles.errorBox} dashboard__error`} role="alert">
              <div className="dashboard__error-content">
                <strong className="dashboard__error-title">
                  Failed to load users:
                </strong>
                <span className="dashboard__error-message">{error}</span>
              </div>

              <div className="dashboard__error-action">
                <button 
                  className={`${styles.retryBtn} dashboard__retry-btn`} 
                  onClick={loadUsers}
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && filtered.length === 0 && (
            <div className={`${styles.emptyState} dashboard__empty`}>
              
              <div className={`${styles.emptyIcon} dashboard__empty-icon`}>
                <IconSearch />
              </div>

              <div className="dashboard__empty-content">
                <p className={`${styles.emptyTitle} dashboard__empty-title`}>
                  No users found
                </p>
                <p className={`${styles.emptySub} dashboard__empty-sub`}>
                  Try adjusting your search or filter
                </p>
              </div>
            </div>
          )}

          {/* Card grid */}
          {!loading && !error && filtered.length > 0 && (
            <div className={`${styles.grid} dashboard__grid`}>
              {filtered.map(user => (
                <div className="dashboard__card-wrapper" key={user.id}>
                  <UserCard user={user} onClick={setSelected} />
                </div>
              ))}
            </div>
          )}

        </main>

        {/* Modal */}
        {selected && (
          <div className="dashboard__modal">
            <UserModal 
              user={selected} 
              onClose={() => setSelected(null)} 
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard