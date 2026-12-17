
import { useState } from 'react'
import {
  Save,
  RotateCcw,
  Settings as SettingsIcon,
  Building2,
  User,
  Bell
} from 'lucide-react'

function Settings() {
  const initialOrganization = {
    name: 'Akshaya Vana Climate Ventures',
    email: 'admin@akshayavana.com',
    location: 'Bengaluru, Karnataka'
  }

  const initialAdmin = {
    name: 'Admin User',
    email: 'admin@akshayavana.com'
  }

  const initialNotifications = {
    projectUpdates: true,
    activityUpdates: true,
    emailNotifications: false
  }

  const [organization, setOrganization] = useState(() => {
  const saved = localStorage.getItem('ecoOrganization')
  return saved ? JSON.parse(saved) : initialOrganization
})

const [admin, setAdmin] = useState(() => {
  const saved = localStorage.getItem('ecoAdmin')
  return saved ? JSON.parse(saved) : initialAdmin
})

const [notifications, setNotifications] = useState(() => {
const saved = localStorage.getItem('ecoNotifications')
return saved ? JSON.parse(saved) : initialNotifications
})

  const handleSave = (e) => {
    e.preventDefault()

    localStorage.setItem('ecoOrganization', JSON.stringify(organization))
    localStorage.setItem('ecoAdmin', JSON.stringify(admin))
    localStorage.setItem('ecoNotifications', JSON.stringify(notifications))

    alert('Settings saved successfully!')
  }

  const handleReset = () => {
    setOrganization(initialOrganization)
    setAdmin(initialAdmin)
    setNotifications(initialNotifications)

    localStorage.removeItem('ecoOrganization')
    localStorage.removeItem('ecoAdmin')
    localStorage.removeItem('ecoNotifications')
  }

  return (
    <section className="dashboard-content settings-page">

      <div className="welcome-section">
        <h1>Settings</h1>
        <p>Manage your organization and application preferences.</p>
      </div>

      <form onSubmit={handleSave}>

        <div className="stat-card settings-card">
          <div className="settings-heading">
            <Building2 size={25} />
            <div>
              <h2>Organization Profile</h2>
              <p>Manage your organization information.</p>
            </div>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>Organization Name</label>
              <input
                value={organization.name}
                onChange={e => setOrganization({
                  ...organization,
                  name: e.target.value
                })}
                required
              />
            </div>

            <div className="settings-field">
              <label>Organization Email</label>
              <input
                type="email"
                value={organization.email}
                onChange={e => setOrganization({
                  ...organization,
                  email: e.target.value
                })}
                required
              />
            </div>

            <div className="settings-field">
              <label>Location</label>
              <input
                value={organization.location}
                onChange={e => setOrganization({
                  ...organization,
                  location: e.target.value
                })}
                required
              />
            </div>
          </div>
        </div>

        <div className="stat-card settings-card">
          <div className="settings-heading">
            <User size={25} />
            <div>
              <h2>Administrator Details</h2>
              <p>Manage administrator information.</p>
            </div>
          </div>

          <div className="settings-grid">
            <div className="settings-field">
              <label>Admin Name</label>
              <input
                value={admin.name}
                onChange={e => setAdmin({
                  ...admin,
                  name: e.target.value
                })}
                required
              />
            </div>

            <div className="settings-field">
              <label>Admin Email</label>
              <input
                type="email"
                value={admin.email}
                onChange={e => setAdmin({
                  ...admin,
                  email: e.target.value
                })}
                required
              />
            </div>
          </div>
        </div>

        <div className="stat-card settings-card">
          <div className="settings-heading">
            <Bell size={25} />
            <div>
              <h2>Notification Preferences</h2>
              <p>Choose which updates you want to receive.</p>
            </div>
          </div>

          <div className="notification-list">
            <label>
              <input
                type="checkbox"
                checked={notifications.projectUpdates}
                onChange={e => setNotifications({
                  ...notifications,
                  projectUpdates: e.target.checked
                })}
              />
              Project Updates
            </label>

            <label>
              <input
                type="checkbox"
                checked={notifications.activityUpdates}
                onChange={e => setNotifications({
                  ...notifications,
                  activityUpdates: e.target.checked
                })}
              />
              Activity Updates
            </label>

            <label>
              <input
                type="checkbox"
                checked={notifications.emailNotifications}
                onChange={e => setNotifications({
                  ...notifications,
                  emailNotifications: e.target.checked
                })}
              />
              Email Notifications
            </label>
          </div>
        </div>

        <div className="settings-actions">
          <button type="submit" className="save-button">
            <Save size={18} /> Save Settings
          </button>

          <button type="button" onClick={handleReset} className="reset-button">
            <RotateCcw size={18} /> Reset
          </button>
        </div>

      </form>
    </section>
  )
}

export default Settings
