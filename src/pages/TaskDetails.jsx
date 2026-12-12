import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  CATEGORIES,
  DEFAULT_DUE_DATE,
  formatDueDate,
  PRIORITIES,
  STATUSES,
} from "../data/initialTasks";
import { useTasks } from "../context/TaskContext";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask, completeTask, deleteTask } = useTasks();

  const task = getTaskById(id);

  const [header, setHeader] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Academic");
  const [dueDate, setDueDate] = useState(DEFAULT_DUE_DATE);
  const [status, setStatus] = useState("Raised");
  const [savedNotice, setSavedNotice] = useState("");

  useEffect(() => {
    if (task) {
      setHeader(task.header);
      setDescription(task.description);
      setPriority(task.priority);
      setCategory(task.category);
      setDueDate(task.dueDate || DEFAULT_DUE_DATE);
      setStatus(task.status);
    }
  }, [task]);

  if (!task) {
    return (
      <section className="page-section">
        <div className="empty-state-box">
          <h2>Task Not Found</h2>
          <p>No task exists with ID: {id}</p>
          <Link to="/tasks" className="primary-btn link-btn-solid">
            Back to Tasks
          </Link>
        </div>
      </section>
    );
  }

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!header.trim() || !description.trim()) return;

    updateTask(task.id, {
      header,
      description,
      priority,
      category,
      dueDate: dueDate || DEFAULT_DUE_DATE,
      status,
    });
    setSavedNotice("Task updated successfully.");
    setTimeout(() => setSavedNotice(""), 2500);
  };

  const handleDelete = () => {
    deleteTask(task.id);
    navigate("/tasks");
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <Link to="/tasks" className="inline-link">
            ← Back to Tasks
          </Link>
          <h1>Task Details</h1>
          <p>Task ID: {task.id} · Raised: {task.raisedAt}</p>
        </div>

        <div className="detail-top-actions">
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
            onClick={handleDelete}
          >
            Delete Task
          </button>
        </div>
      </div>

      <div className="details-meta-strip">
        <div>
          <strong>Status:</strong> {task.status}
        </div>
        <div>
          <strong>Category:</strong> {task.category}
        </div>
        <div>
          <strong>Priority:</strong> {task.priority}
        </div>
        <div>
          <strong>Due Date:</strong> {formatDueDate(task.dueDate)}
        </div>
      </div>

      <form className="task-form" onSubmit={handleUpdate}>
        <h2>Update Task</h2>
        {savedNotice && <p className="form-success">{savedNotice}</p>}

        <div className="form-group">
          <label htmlFor="edit-header">Task Header</label>
          <input
            id="edit-header"
            type="text"
            value={header}
            onChange={(e) => setHeader(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="edit-description">Task Description</label>
          <textarea
            id="edit-description"
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div className="form-row-3">
          <div className="form-group">
            <label htmlFor="edit-priority">Priority</label>
            <select
              id="edit-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {PRIORITIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="edit-category">Category</label>
            <select
              id="edit-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="edit-status">Status</label>
            <select
              id="edit-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="edit-due-date">Due Date</label>
          <input
            id="edit-due-date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            Save Changes
          </button>
        </div>
      </form>
    </section>
  );
}

export default TaskDetails;