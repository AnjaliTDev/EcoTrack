
import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, TreePine } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const API_URL = 'http://https://ecotrack-backend-7y1s.onrender.com/api/projects'

function Projects() {
  const { token, user } = useAuth()
  const isAdmin = user?.role === 'admin'

  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [target, setTarget] = useState('')
  const [planted, setPlanted] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Common authentication headers
  const getHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  })

  // Load projects from MongoDB
  const fetchProjects = async () => {
    try {
      setError('')

      const response = await fetch(API_URL, {
        headers: getHeaders()
      })

      if (!response.ok) {
        throw new Error('Could not load projects')
      }

      const data = await response.json()
      setProjects(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchProjects()
    }
  }, [token])

  // Reset form
  const resetForm = () => {
    setName('')
    setLocation('')
    setTarget('')
    setPlanted('')
    setEditingId(null)
  }

  // Add or update project
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isAdmin) {
      alert('Only administrators can manage projects.')
      return
    }

    const targetValue = Number(target)
    const plantedValue = Number(planted)

    if (
      !name.trim() ||
      !location.trim() ||
      !Number.isInteger(targetValue) ||
      !Number.isInteger(plantedValue) ||
      targetValue <= 0 ||
      plantedValue < 0 ||
      plantedValue > targetValue
    ) {
      alert('Please enter valid project details.')
      return
    }

    const projectData = {
      name: name.trim(),
      location: location.trim(),
      target: targetValue,
      planted: plantedValue
    }

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL

      const response = await fetch(url, {
        method: editingId ? 'PUT' : 'POST',
        headers: getHeaders(),
        body: JSON.stringify(projectData)
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to save project')
      }

      await fetchProjects()
      resetForm()

      alert(
        editingId
          ? 'Project updated successfully!'
          : 'Project added successfully!'
      )
    } catch (error) {
      alert(error.message)
    }
  }

  // Edit project
  const handleEdit = (project) => {
    if (!isAdmin) return

    setEditingId(project._id)
    setName(project.name)
    setLocation(project.location)
    setTarget(String(project.target))
    setPlanted(String(project.planted))
  }

  // Delete project
  const handleDelete = async (id) => {
    if (!isAdmin) return

    const confirmed = window.confirm(
      'Are you sure you want to delete this project?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete project')
      }

      await fetchProjects()
      alert('Project deleted successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section className="dashboard-content">

      <div className="welcome-section">
        <h1>Environmental Projects</h1>
        <p>Manage and monitor your sustainability initiatives.</p>
      </div>

      {isAdmin && (
        <div className="stat-card">
          <h2>
            {editingId ? 'Update Project' : 'Add New Project'}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              placeholder="Project Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />

            <input
              placeholder="Location"
              value={location}
              onChange={e => setLocation(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Target Trees"
              min="1"
              step="1"
              value={target}
              onChange={e => setTarget(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Trees Planted"
              min="0"
              step="1"
              value={planted}
              onChange={e => setPlanted(e.target.value)}
              required
            />

            <button type="submit">
              <Plus size={17} />
              {editingId ? 'Update Project' : 'Add Project'}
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
        <h2>All Projects ({projects.length})</h2>
        <p>View and monitor your environmental projects.</p>
      </div>

      {loading && <p>Loading projects...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && projects.length === 0 && (
        <p>No projects found.</p>
      )}

      <div className="stats-grid">
        {projects.map(project => {
          const progress = Math.round(
            (project.planted / project.target) * 100
          )

          return (
            <div className="stat-card" key={project._id}>
              <TreePine size={30} />

              <h2>{project.name}</h2>
              <p>Location: {project.location}</p>
              <p>
                Trees: {project.planted} / {project.target}
              </p>

              <div className="project-progress">
                <div
                  className="project-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p>{progress}% completed</p>
              <small>Status: {project.status}</small>

              {isAdmin && (
                <div>
                  <button
                    type="button"
                    onClick={() => handleEdit(project)}
                  >
                    <Pencil size={15} /> Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(project._id)}
                  >
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

    </section>
  )
}

export default Projects
