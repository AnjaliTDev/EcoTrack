
import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, TreePine, Waves, Recycle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const API_URL = 'http://https://ecotrack-backend-7y1s.onrender.com/api/activities'

function Activities() {
  const { token, user } = useAuth()
  const isAdmin = user?.role === 'admin'

  const [activities, setActivities] = useState([])
  const [name, setName] = useState('')
  const [type, setType] = useState('Tree Plantation')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const [quantity, setQuantity] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Authentication headers
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  })

  // Load activities from MongoDB
  const fetchActivities = async () => {
    try {
      setLoading(true)

      const response = await fetch(API_URL, {
        headers: getHeaders()
      })

      if (!response.ok) {
        throw new Error('Failed to load activities')
      }

      const data = await response.json()
      setActivities(data)
      setError('')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchActivities()
    }
  }, [token])

  // Reset form
  const resetForm = () => {
    setName('')
    setType('Tree Plantation')
    setLocation('')
    setDate('')
    setQuantity('')
    setEditingId(null)
  }

  // Add or update activity
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isAdmin) {
      alert('Only administrators can manage activities.')
      return
    }

    const quantityValue = Number(quantity)

    if (
      !name.trim() ||
      !location.trim() ||
      !date ||
      !Number.isInteger(quantityValue) ||
      quantityValue <= 0
    ) {
      alert('Please enter valid activity details.')
      return
    }

    const activityData = {
      name: name.trim(),
      type,
      location: location.trim(),
      date,
      quantity: quantityValue
    }

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: getHeaders(),
        body: JSON.stringify(activityData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to save activity')
      }

      resetForm()
      await fetchActivities()

      alert(
        editingId
          ? 'Activity updated successfully!'
          : 'Activity added successfully!'
      )
    } catch (error) {
      alert(error.message)
    }
  }

  // Edit activity
  const handleEdit = (activity) => {
    if (!isAdmin) return

    setEditingId(activity._id)
    setName(activity.name)
    setType(activity.type)
    setLocation(activity.location)
    setDate(activity.date.slice(0, 10))
    setQuantity(String(activity.quantity))
  }

  // Delete activity
  const handleDelete = async (id) => {
    if (!isAdmin) return

    if (window.confirm('Are you sure you want to delete this activity?')) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
          headers: getHeaders()
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Failed to delete activity')
        }

        await fetchActivities()
        alert('Activity deleted successfully!')
      } catch (error) {
        alert(error.message)
      }
    }
  }

  // Activity icons
  const getIcon = (type) => {
    if (type === 'Lake Cleaning') return <Waves size={30} />
    if (type === 'Waste Management') return <Recycle size={30} />
    return <TreePine size={30} />
  }

  return (
    <section className="dashboard-content">

      <div className="welcome-section">
        <h1>Environmental Activities</h1>
        <p>Record and monitor your organization's environmental activities.</p>
      </div>

      {isAdmin && (
        <div className="stat-card">
          <h2>{editingId ? 'Update Activity' : 'Add New Activity'}</h2>

          <form onSubmit={handleSubmit}>

            <input
              placeholder="Activity Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />

            <select
              value={type}
              onChange={e => setType(e.target.value)}
            >
              <option>Tree Plantation</option>
              <option>Lake Cleaning</option>
              <option>Waste Management</option>
            </select>

            <input
              placeholder="Location"
              value={location}
              onChange={e => setLocation(e.target.value)}
              required
            />

            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Quantity Completed"
              min="1"
              step="1"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              required
            />

            <button type="submit">
              <Plus size={17} />
              {editingId ? 'Update Activity' : 'Add Activity'}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}

          </form>
        </div>
      )}

      <div className="section-heading">
        <h2>All Activities ({activities.length})</h2>
        <p>View and monitor environmental activities.</p>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {loading ? (
        <p>Loading activities...</p>
      ) : activities.length === 0 ? (
        <p>No activities found.</p>
      ) : (
        <div className="stats-grid">

          {activities.map(activity => (
            <div className="stat-card" key={activity._id}>

              {getIcon(activity.type)}

              <h2>{activity.name}</h2>

              <p>Type: {activity.type}</p>
              <p>Location: {activity.location}</p>
              <p>Date: {activity.date.slice(0, 10)}</p>
              <p>Quantity: {activity.quantity}</p>

              {isAdmin && (
                <div>
                  <button
                    type="button"
                    onClick={() => handleEdit(activity)}
                  >
                    <Pencil size={15} /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(activity._id)}
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              )}

            </div>
          ))}

        </div>
      )}

    </section>
  )
}

export default Activities
