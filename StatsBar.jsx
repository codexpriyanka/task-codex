import { IconUsers, IconCity, IconBuild } from './Icons'
import styles from './StatsBar.module.css'

function StatCard({ icon, iconClass, value, label }) {
  return (
    <div className={styles.card}>
      <div className={`${styles.icon} ${styles[iconClass]}`}>{icon}</div>
      <div className={styles.value}>{value}</div>
      <div className={styles.label}>{label}</div>
    </div>
  )
}

function StatsBar({ total, showing, cities, companies }) {
  return (
    <div className={styles.row}>
      <StatCard icon={<IconUsers />} iconClass="blue" value={total}     label="Total users"  />
      <StatCard icon={<IconUsers />} iconClass="green" value={showing}   label="Showing"      />
      <StatCard icon={<IconCity />}  iconClass="purple" value={cities}   label="Cities"       />
      <StatCard icon={<IconBuild />} iconClass="amber" value={companies} label="Companies"    />
    </div>
  )
}

export default StatsBar
