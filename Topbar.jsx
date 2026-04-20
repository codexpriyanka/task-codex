import { IconBuild, IconCity } from './Icons'
import styles from './Topbar.module.css'

function Topbar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <div className={styles.brandDot}>
          <IconBuild />
        </div>
        <span className={styles.brandName}>PeopleHub</span>
        <span className={styles.brandTag}>Dashboard</span>
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn} title="Notifications" aria-label="Notifications">
          <IconCity />
        </button>
        <div className={styles.userPill}>
          <div className={styles.pillAv}>AD</div>
          <span className={styles.pillName}>Admin</span>
        </div>
      </div>
    </header>
  )
}

export default Topbar
