import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CATEGORIES,
  DEFAULT_DUE_DATE,
  PRIORITIES,
  STATUSES,
} from "../data/initialTasks";
import { useTasks } from "../context/TaskContext";

function AddTask() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const [header, setHeader] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Academic");
  const [dueDate, setDueDate] = useState(DEFAULT_DUE_DATE);
  const [status, setStatus] = useState("Raised");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!header.trim()) {
      setError("Please enter a Task Header.");
      return;
    }

    if (!description.trim()) {
      setError("Please enter a Task Description.");
      return;
    }

    addTask({
      header,
      description,
      priority,
      category,
      dueDate: dueDate || DEFAULT_DUE_DATE,
      status,
    });

    navigate("/tasks");
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Add Task</h1>
          <p>
            Raised Date &amp; Time is picked automatically; Due Date defaults to 28 Aug 2026
          </p>
        </div>
      </div>

      <form className="task-form" onSubmit={handleSubmit}>
        {error && <p className="form-error">{error}</p>}

        <div className="form-group">
          <label htmlFor="task-header">Task Header *</label>
          <input
            id="task-header"
            type="text"
            placeholder="e.g., Prepare presentation slides"
            value={header}
            onChange={(e) => {
              setHeader(e.target.value);
              setError("");
            }}
          />
        </div>

        <div className="form-group">
          <label htmlFor="task-description">Task Description *</label>
          <textarea
            id="task-description"
            rows="4"
            placeholder="Write details about what needs to be done..."
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setError("");
            }}
          />
        </div>

        <div className="form-row-3">
          <div className="form-group">
            <label htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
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
            <label htmlFor="task-category">Category</label>
            <select
              id="task-category"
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
            <label htmlFor="task-status">Status</label>
            <select
              id="task-status"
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
          <label htmlFor="task-due-date">Due Date</label>
          <input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="primary-btn">
            Create Task
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => navigate("/tasks")}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddTask;