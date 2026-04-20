import { useEffect } from 'react'
import { IconClose } from './Icons'
import styles from './UserModal.module.css'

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

function UserModal({ user, onClose }) {
  const { bg, color } = AVATAR_COLORS[user.id % AVATAR_COLORS.length]

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className={styles.overlay}
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      role="dialog"
      aria-modal="true"
      aria-label={`Profile details for ${user.name}`}
    >
      <div className={styles.modal}>

        <div className={styles.header}>
          <div className={styles.avatar} style={{ background: bg, color }}>
            {getInitials(user.name)}
          </div>
          <div className={styles.headerInfo}>
            <div className={styles.modalName}>{user.name}</div>
            <div className={styles.modalSub}>@{user.username} · {user.company.name}</div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <IconClose />
          </button>
        </div>

        <div className={styles.body}>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>Contact</div>
            <div className={styles.row}>
              <span className={styles.key}>Email</span>
              <span className={styles.val}>{user.email}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>Phone</span>
              <span className={styles.val}>{user.phone}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>Website</span>
              <a
                className={styles.link}
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {user.website}
              </a>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>Location</div>
            <div className={styles.row}>
              <span className={styles.key}>Street</span>
              <span className={styles.val}>{user.address.street}, {user.address.suite}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>City</span>
              <span className={styles.val}>{user.address.city}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>Zipcode</span>
              <span className={styles.val}>{user.address.zipcode}</span>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>Company</div>
            <div className={styles.row}>
              <span className={styles.key}>Name</span>
              <span className={styles.val}>{user.company.name}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>Catchphrase</span>
              <span className={styles.val}>{user.company.catchPhrase}</span>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>Industry</span>
              <span className={styles.val}>{user.company.bs}</span>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}

export default UserModal
