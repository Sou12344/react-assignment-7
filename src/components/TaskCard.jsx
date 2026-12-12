import { Link } from "react-router-dom";
import { formatDueDate } from "../data/initialTasks";
import { useTasks } from "../context/TaskContext";

function TaskCard({ task }) {
  const { completeTask, deleteTask } = useTasks();

  return (
    <article className="task-card">
      <div className="task-card-top">
        <div className="badges">
          <span className={`badge priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <span className="badge category-badge">{task.category}</span>
          <span className={`badge status-${task.status.toLowerCase()}`}>
            {task.status}
          </span>
        </div>
        <span className="due-text">Due: {formatDueDate(task.dueDate)}</span>
      </div>

      <h3 className="task-title">{task.header}</h3>
      <p className="task-desc">{task.description}</p>

      <div className="task-meta">
        <span>Raised: {task.raisedAt}</span>
      </div>

      <div className="task-card-actions">
        <Link to={`/tasks/${task.id}`} className="link-btn">
          View Details
        </Link>

        {task.status !== "Closed" && (
          <button
            type="button"
            className="complete-btn"
            onClick={() => completeTask(task.id)}
          >
            Mark Closed
          </button>
        )}

        <button
          type="button"
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;