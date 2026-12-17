
import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

import {
  FolderKanban,
  TreePine,
  Activity,
  Leaf
} from 'lucide-react'

const PROJECTS_API = 'http://https://ecotrack-backend-7y1s.onrender.com/api/projects'
const ACTIVITIES_API = 'http://https://ecotrack-backend-7y1s.onrender.com/api/activities'

function Reports() {
  const { token } = useAuth()

  const [projectData, setProjectData] = useState([])
  const [activityData, setActivityData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const COLORS = ['#287A50', '#65A77D', '#A5D6B5', '#D1E8D9']

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        setLoading(true)

        const headers = {
          Authorization: `Bearer ${token}`
        }

        const [projectResponse, activityResponse] = await Promise.all([
          fetch(PROJECTS_API, { headers }),
          fetch(ACTIVITIES_API, { headers })
        ])

        if (!projectResponse.ok || !activityResponse.ok) {
          throw new Error('Failed to load report data')
        }

        const projects = await projectResponse.json()
        const activities = await activityResponse.json()

        setProjectData(projects)

        const activitySummary = activities.reduce((summary, activity) => {
          const category = activity.type

          if (!summary[category]) {
            summary[category] = 0
          }

          summary[category] += Number(activity.quantity)

          return summary
        }, {})

        const chartData = Object.entries(activitySummary).map(
          ([name, value]) => ({ name, value })
        )

        setActivityData(chartData)
        setError('')

      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchReportData()
    }
  }, [token])

  const totalProjects = projectData.length

  const totalTarget = projectData.reduce(
    (sum, project) => sum + Number(project.target),
    0
  )

  const totalPlanted = projectData.reduce(
    (sum, project) => sum + Number(project.planted),
    0
  )

  const progress = totalTarget > 0
    ? Math.round((totalPlanted / totalTarget) * 100)
    : 0

  const activeProjects = projectData.filter(
    project => project.status === 'Active'
  ).length

  return (
    <section className="dashboard-content">

      <div className="welcome-section">
        <h1>Environmental Reports</h1>
        <p>Analyze project progress and environmental performance.</p>
      </div>

      {loading ? (
        <p>Loading reports...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <>

          {/* Summary Cards */}
          <div className="stats-grid">

            <div className="stat-card">
              <FolderKanban size={28} />
              <p>Total Projects</p>
              <h2>{totalProjects}</h2>
            </div>

            <div className="stat-card">
              <TreePine size={28} />
              <p>Trees Planted</p>
              <h2>{totalPlanted.toLocaleString()}</h2>
            </div>

            <div className="stat-card">
              <Activity size={28} />
              <p>Active Projects</p>
              <h2>{activeProjects}</h2>
            </div>

            <div className="stat-card">
              <Leaf size={28} />
              <p>Overall Progress</p>
              <h2>{progress}%</h2>
            </div>

          </div>

          {/* Project Progress Chart */}
          <div className="stat-card report-chart">
            <h2>Project Progress Report</h2>
            <p>Target trees compared with trees planted.</p>

            {projectData.length === 0 ? (
              <p>No project data available.</p>
            ) : (
              <ResponsiveContainer width="100%" height={400}>
                <BarChart
                  data={projectData}
                  margin={{
                    top: 20,
                    right: 20,
                    left: 10,
                    bottom: 65
                  }}
                  barCategoryGap="20%"
                >
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis
                    dataKey="name"
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                    height={90}
                    tick={{ fontSize: 12 }}
                    tickMargin={12}
                  />

                  <YAxis />

                  <Tooltip />

                  <Legend />

                  <Bar
                    dataKey="target"
                    fill="#A5D6B5"
                    name="Target"
                  />

                  <Bar
                    dataKey="planted"
                    fill="#287A50"
                    name="Planted"
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Activity Chart */}
          <div className="stat-card report-chart">
            <h2>Activity Distribution</h2>
            <p>Environmental activities by category.</p>

            {activityData.length === 0 ? (
              <p>No activity data available.</p>
            ) : (
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={activityData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    label
                  >
                    {activityData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Project Details */}
          <div className="stat-card">
            <h2>Project Performance Details</h2>

            {projectData.length === 0 ? (
              <p>No project records available.</p>
            ) : (
              projectData.map(project => {
                const percentage = project.target > 0
                  ? Math.round(
                      (project.planted / project.target) * 100
                    )
                  : 0

                return (
                  <div
                    key={project._id}
                    className="report-project"
                  >
                    <h3>{project.name}</h3>

                    <p>
                      {project.planted} / {project.target} trees
                    </p>

                    <div className="project-progress">
                      <div
                        className="project-progress-fill"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <p>{percentage}% completed</p>
                  </div>
                )
              })
            )}
          </div>

        </>
      )}

    </section>
  )
}

export default Reports
