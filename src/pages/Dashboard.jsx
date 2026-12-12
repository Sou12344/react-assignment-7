import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const { stats, tasks } = useTasks();
  const recentTasks = tasks.slice(0, 3);

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of your tasks, statuses, and priorities</p>
        </div>
        <Link to="/add-task" className="primary-btn link-btn-solid">
          + Add New Task
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Tasks</span>
          <strong className="stat-value">{stats.total}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Raised</span>
          <strong className="stat-value status-raised-text">{stats.raised}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Pending</span>
          <strong className="stat-value status-pending-text">{stats.pending}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Closed (Completed)</span>
          <strong className="stat-value status-closed-text">{stats.closed}</strong>
        </div>
      </div>

      <div className="dashboard-recent">
        <div className="section-sub-header">
          <h2>Recent Tasks</h2>
          <Link to="/tasks" className="inline-link">
            View All Tasks →
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Create your first task!</p>
        ) : (
          <div className="tasks-grid">
            {recentTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Dashboard;