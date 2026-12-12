import { CATEGORIES, PRIORITIES, STATUSES } from "../data/initialTasks";
import { useTasks } from "../context/TaskContext";

function TaskFilterBar() {
  const { filters, setFilter, resetFilters } = useTasks();

  return (
    <div className="filter-bar">
      <div className="filter-field search-field">
        <label htmlFor="task-search">Search</label>
        <input
          id="task-search"
          type="text"
          placeholder="Search by header or description..."
          value={filters.search}
          onChange={(e) => setFilter("search", e.target.value)}
        />
      </div>

      <div className="filter-field">
        <label htmlFor="filter-status">Status</label>
        <select
          id="filter-status"
          value={filters.status}
          onChange={(e) => setFilter("status", e.target.value)}
        >
          <option value="All">All Statuses</option>
          {STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-category">Category</label>
        <select
          id="filter-category"
          value={filters.category}
          onChange={(e) => setFilter("category", e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="filter-priority">Priority</label>
        <select
          id="filter-priority"
          value={filters.priority}
          onChange={(e) => setFilter("priority", e.target.value)}
        >
          <option value="All">All Priorities</option>
          {PRIORITIES.map((pr) => (
            <option key={pr} value={pr}>
              {pr}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className="secondary-btn reset-btn"
        onClick={resetFilters}
      >
        Reset
      </button>
    </div>
  );
}

export default TaskFilterBar;