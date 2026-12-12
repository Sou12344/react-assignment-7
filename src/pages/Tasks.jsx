import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import TaskFilterBar from "../components/TaskFilterBar";
import TaskCard from "../components/TaskCard";

function Tasks() {
  const { filteredTasks, resetFilters } = useTasks();

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>All Tasks</h1>
          <p>Filter tasks by status, category, priority, or keyword</p>
        </div>
        <Link to="/add-task" className="primary-btn link-btn-solid">
          + Add Task
        </Link>
      </div>

      <TaskFilterBar />

      {filteredTasks.length === 0 ? (
        <div className="empty-state-box">
          <p>No matching tasks found for the selected filters.</p>
          <button
            type="button"
            className="secondary-btn"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Tasks;