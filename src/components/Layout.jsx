import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";

function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const { stats } = useTasks();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="brand-block">
          <span className="brand-title">Task Manager</span>
          <span className="brand-sub">
            {stats.total} total · {stats.closed} completed
          </span>
        </div>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/tasks"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Tasks
          </NavLink>
          <NavLink
            to="/add-task"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Add Task
          </NavLink>
          <NavLink
            to="/completed"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Completed Tasks
          </NavLink>
          {!isAuthenticated && (
            <NavLink
              to="/login"
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              Login
            </NavLink>
          )}
        </nav>

        <div className="nav-auth-area">
          {isAuthenticated ? (
            <>
              <Link to="/login" className="user-pill" title="View JWT session">
                {user?.username}
              </Link>
              <button
                type="button"
                className="auth-btn locked"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="auth-btn unlocked link-btn-inline">
              Sign In
            </Link>
          )}
        </div>
      </header>

      <main className="page-container">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;