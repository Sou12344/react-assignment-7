import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import TaskCard from "../components/TaskCard";

function CompletedTasks() {
  const { tasks } = useTasks();
  const completedList = tasks.filter((task) => task.status === "Closed");

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Completed Tasks</h1>
          <p>Tasks with status marked as Closed ({completedList.length})</p>
        </div>
        <Link to="/tasks" className="secondary-btn link-btn-outline">
          All Tasks
        </Link>
      </div>

      {completedList.length === 0 ? (
        <div className="empty-state-box">
          <p>No completed (Closed) tasks yet.</p>
          <Link to="/tasks" className="primary-btn link-btn-solid">
            Browse Tasks
          </Link>
        </div>
      ) : (
        <div className="tasks-grid">
          {completedList.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CompletedTasks;