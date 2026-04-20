import { IconMail, IconPhone, IconWorld, IconArrow } from './Icons'
import styles from './UserCard.module.css'

const AVATAR_COLORS = [
  { bg: '#EEEDFE', color: '#3C3489' },
  { bg: '#E1F5EE', color: '#085041' },
  { bg: '#FAECE7', color: '#712B13' },
  { bg: '#E6F1FB', color: '#0C447C' },
  { bg: '#EAF3DE', color: '#27500A' },
  { bg: '#FBEAF0', color: '#72243E' },
  { bg: '#FAEEDA', color: '#633806' },
  { bg: '#FCEBEB', color: '#791F1F' },
  { bg: '#F1EFE8', color: '#444441' },
  { bg: '#E1F5EE', color: '#0F6E56' },
]

const getInitials = name =>
  name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()

function UserCard({ user, onClick }) {
  const { bg, color } = AVATAR_COLORS[user.id % AVATAR_COLORS.length]

  return (
    <div
      className={styles.card}
      onClick={() => onClick(user)}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onClick(user) }}
      aria-label={`View profile of ${user.name}`}
    >
      <div className={styles.top}>
        <div className={styles.avatar} style={{ background: bg, color }}>
          {getInitials(user.name)}
        </div>
        <div className={styles.meta}>
          <div className={styles.name}>{user.name}</div>
          <div className={styles.company}>{user.company.name}</div>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.row}>
          <IconMail />
          <span>{user.email}</span>
        </div>
        <div className={styles.row}>
          <IconPhone />
          <span>{user.phone}</span>
        </div>
        <div className={styles.row}>
          <IconWorld />
          <a
            href={`https://${user.website}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
          >
            {user.website}
          </a>
        </div>
      </div>

      <div className={styles.foot}>
        <span className={styles.cityPill}>{user.address.city}</span>
        <span className={styles.viewBtn}>
          View profile <IconArrow />
        </span>
      </div>
    </div>
  )
}

export default UserCard
