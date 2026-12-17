
import { useState, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate
} from 'react-router-dom';

import {
  LayoutDashboard,
  FolderKanban,
  TreePine,
  Activity,
  Users,
  Settings as SettingsIcon,
  Bell,
  Search,
  Leaf,
  LogOut,
  Menu,
  X
} from 'lucide-react';

import { useAuth } from './context/AuthContext';

import Projects from './pages/Projects';
import Activities from './pages/Activities';
import Reports from './pages/Reports';
import Team from './pages/Team';
import Settings from './pages/Settings';

import './App.css';

// ==============================
// LOGIN PAGE
// ==============================

function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <Leaf size={42} />
        <h1>EcoTrack</h1>
        <p>Environmental Project Management</p>

        <h2>Welcome Back</h2>
        <p>Sign in to continue</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ==============================
// DASHBOARD
// ==============================

function Dashboard() {
  const { token } = useAuth();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(
          'http://https://ecotrack-backend-7y1s.onrender.com/api/projects',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        if (!response.ok) {
          throw new Error('Failed to load dashboard data');
        }

        const data = await response.json();
        setProjects(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [token]);

  const totalProjects = projects.length;

  const treesPlanted = projects.reduce(
    (total, project) => total + Number(project.planted || 0),
    0
  );

  const activeProjects = projects.filter(
    project => project.status === 'Active'
  ).length;

  const totalTarget = projects.reduce(
    (total, project) => total + Number(project.target || 0),
    0
  );

  const overallProgress = totalTarget > 0
    ? Math.round((treesPlanted / totalTarget) * 100)
    : 0;

  return (
    <section className="dashboard-content">
      <div className="welcome-section">
        <h1>Environmental Overview</h1>
        <p>
          Monitor your organization's sustainability progress.
        </p>
      </div>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <FolderKanban />
            <p>Total Projects</p>
            <h2>{totalProjects}</h2>
          </div>

          <div className="stat-card">
            <TreePine />
            <p>Trees Planted</p>
            <h2>{treesPlanted.toLocaleString()}</h2>
          </div>

          <div className="stat-card">
            <Activity />
            <p>Active Projects</p>
            <h2>{activeProjects}</h2>
          </div>

          <div className="stat-card">
            <Leaf />
            <p>Overall Progress</p>
            <h2>{overallProgress}%</h2>
          </div>
        </div>
      )}
    </section>
  );
}

// ==============================
// MAIN APPLICATION LAYOUT
// ==============================

function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdmin = user?.role === 'admin';

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMobileMenu();
    navigate('/login', { replace: true });
  };

  const navLinks = (
    <>
      <NavLink
        to="/"
        end
        className="nav-link"
        onClick={closeMobileMenu}
      >
        <LayoutDashboard size={20} />
        Dashboard
      </NavLink>

      <NavLink
        to="/projects"
        className="nav-link"
        onClick={closeMobileMenu}
      >
        <FolderKanban size={20} />
        Projects
      </NavLink>

      <NavLink
        to="/activities"
        className="nav-link"
        onClick={closeMobileMenu}
      >
        <TreePine size={20} />
        Activities
      </NavLink>

      <NavLink
        to="/reports"
        className="nav-link"
        onClick={closeMobileMenu}
      >
        <Activity size={20} />
        Reports
      </NavLink>

      <NavLink
        to="/team"
        className="nav-link"
        onClick={closeMobileMenu}
      >
        <Users size={20} />
        Team
      </NavLink>
    </>
  );

  return (
    <div className="app-container">

      {/* MOBILE MENU BACKDROP */}

      {mobileMenuOpen && (
        <div
          className="mobile-menu-backdrop"
          onClick={closeMobileMenu}
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`sidebar ${mobileMenuOpen ? 'mobile-open' : ''}`}
      >
        <div className="brand">
          <Leaf size={28} />
          <h2>EcoTrack</h2>

          <button
            className="mobile-close-button"
            onClick={closeMobileMenu}
            aria-label="Close navigation menu"
          >
            <X size={24} />
          </button>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          {navLinks}
        </nav>

        <div className="sidebar-bottom">

          {isAdmin && (
            <NavLink
              to="/settings"
              className="nav-link"
              onClick={closeMobileMenu}
            >
              <SettingsIcon size={20} />
              Settings
            </NavLink>
          )}

          <button
            className="nav-link"
            onClick={handleLogout}
            style={{
              width: '100%',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="mobile-menu-button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={25} />
            </button>

            <div>
              <h2>EcoTrack</h2>
              <p>Environmental Project Management</p>
            </div>

          </div>

          <div className="topbar-actions">
            <button className="icon-button">
              <Search size={20} />
            </button>

            <button className="icon-button">
              <Bell size={20} />
            </button>

            <div className="profile">
              <span>
                {user?.name?.slice(0, 2).toUpperCase()}
              </span>

              <div>
                <strong>{user?.name}</strong>
                <small>
                  {isAdmin ? 'Administrator' : 'User'}
                </small>
              </div>
            </div>
          </div>
        </header>

        {/* APPLICATION ROUTES */}

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/team" element={<Team />} />

          <Route
            path="/settings"
            element={
              isAdmin
                ? <Settings />
                : <Navigate to="/" replace />
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

      </main>
    </div>
  );
}

// ==============================
// AUTHENTICATION PROTECTION
// ==============================

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated
    ? <AppLayout />
    : <Navigate to="/login" replace />;
}

// ==============================
// MAIN APP
// ==============================

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={<ProtectedRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
