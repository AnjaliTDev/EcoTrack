
import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const API_URL = 'http://https://ecotrack-backend-7y1s.onrender.com/api/team'

function Team() {
  const { token, user } = useAuth()
  const isAdmin = user?.role === 'admin'

  const [members, setMembers] = useState([])
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [email, setEmail] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Authentication headers
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  })

  // Load team members
  const fetchMembers = async () => {
    try {
      setLoading(true)

      const response = await fetch(API_URL, {
        headers: getHeaders()
      })

      if (!response.ok) {
        throw new Error('Failed to load team members')
      }

      const data = await response.json()
      setMembers(data)
      setError('')
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchMembers()
    }
  }, [token])

  // Reset form
  const resetForm = () => {
    setName('')
    setRole('')
    setEmail('')
    setEditingId(null)
  }

  // Add or update team member
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isAdmin) {
      alert('Only administrators can manage team members.')
      return
    }

    if (!name.trim() || !role.trim() || !email.trim()) {
      alert('Please fill all fields')
      return
    }

    const memberData = {
      name: name.trim(),
      role: role.trim(),
      email: email.trim()
    }

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: getHeaders(),
        body: JSON.stringify(memberData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to save team member')
      }

      resetForm()
      await fetchMembers()

      alert(
        editingId
          ? 'Team member updated successfully!'
          : 'Team member added successfully!'
      )
    } catch (error) {
      alert(error.message)
    }
  }

  // Edit team member
  const handleEdit = (member) => {
    if (!isAdmin) return

    setEditingId(member._id)
    setName(member.name)
    setRole(member.role)
    setEmail(member.email)
  }

  // Delete team member
  const handleDelete = async (id) => {
    if (!isAdmin) return

    if (window.confirm('Delete this team member?')) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
          headers: getHeaders()
        })

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Failed to delete team member')
        }

        await fetchMembers()
        alert('Team member deleted successfully!')
      } catch (error) {
        alert(error.message)
      }
    }
  }

  return (
    <section className="dashboard-content">

      <div className="welcome-section">
        <h1>Team Management</h1>
        <p>Manage your environmental project team members.</p>
      </div>

      {isAdmin && (
        <div className="stat-card">
          <h2>
            {editingId ? 'Update Team Member' : 'Add New Team Member'}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />

            <input
              placeholder="Role"
              value={role}
              onChange={e => setRole(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <button type="submit">
              <Plus size={17} />
              {editingId ? 'Update Member' : 'Add Member'}
            </button>

            {editingId !== null && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}

          </form>
        </div>
      )}

      <div className="section-heading">
        <h2>All Team Members ({members.length})</h2>
        <p>View and manage your team.</p>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {loading ? (
        <p>Loading team members...</p>
      ) : members.length === 0 ? (
        <p>No team members found.</p>
      ) : (
        <div className="stats-grid">

          {members.map(member => (
            <div className="stat-card" key={member._id}>

              <Users size={30} />

              <h2>{member.name}</h2>
              <p>Role: {member.role}</p>
              <p>Email: {member.email}</p>

              {isAdmin && (
                <div>
                  <button
                    type="button"
                    onClick={() => handleEdit(member)}
                  >
                    <Pencil size={15} /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(member._id)}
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

export default Team
