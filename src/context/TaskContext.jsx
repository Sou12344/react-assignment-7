import { createContext, useContext, useMemo, useReducer } from "react";
import {
  DEFAULT_DUE_DATE,
  formatRaisedDateTime,
  INITIAL_TASKS,
} from "../data/initialTasks";

const TaskContext = createContext(null);

const initialState = {
  tasks: INITIAL_TASKS,
  isAuthenticated: true,
  filters: {
    status: "All", // All | Raised | Pending | Closed
    category: "All", // All | Academic | Personal
    priority: "All", // All | High | Medium | Low
    search: "",
  },
};

function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK": {
      const payload = action.payload || {};
      const newTask = {
        id: `task-${Date.now()}`,
        header: (payload.header || "").trim(),
        description: (payload.description || "").trim(),
        priority: payload.priority || "Medium",
        category: payload.category || "Academic",
        raisedAt: formatRaisedDateTime(new Date()),
        dueDate: payload.dueDate || DEFAULT_DUE_DATE,
        status: payload.status || "Raised",
      };

      return {
        ...state,
        tasks: [newTask, ...state.tasks],
      };
    }

    case "UPDATE_TASK": {
      const { id, updates } = action.payload;
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === id
            ? {
                ...task,
                ...updates,
                header:
                  updates.header !== undefined
                    ? updates.header.trim()
                    : task.header,
                description:
                  updates.description !== undefined
                    ? updates.description.trim()
                    : task.description,
              }
            : task
        ),
      };
    }

    case "COMPLETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload ? { ...task, status: "Closed" } : task
        ),
      };
    }

    case "DELETE_TASK": {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }

    case "SET_FILTER": {
      const { key, value } = action.payload;
      return {
        ...state,
        filters: {
          ...state.filters,
          [key]: value,
        },
      };
    }

    case "RESET_FILTERS": {
      return {
        ...state,
        filters: {
          status: "All",
          category: "All",
          priority: "All",
          search: "",
        },
      };
    }

    case "TOGGLE_AUTH": {
      return {
        ...state,
        isAuthenticated: !state.isAuthenticated,
      };
    }

    case "SET_AUTH": {
      return {
        ...state,
        isAuthenticated: Boolean(action.payload),
      };
    }

    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const stats = useMemo(() => {
    const total = state.tasks.length;
    const raised = state.tasks.filter((t) => t.status === "Raised").length;
    const pending = state.tasks.filter((t) => t.status === "Pending").length;
    const closed = state.tasks.filter((t) => t.status === "Closed").length;
    const highPriority = state.tasks.filter((t) => t.priority === "High").length;

    return { total, raised, pending, closed, highPriority };
  }, [state.tasks]);

  const filteredTasks = useMemo(() => {
    const query = state.filters.search.trim().toLowerCase();

    return state.tasks.filter((task) => {
      const matchesStatus =
        state.filters.status === "All" || task.status === state.filters.status;
      const matchesCategory =
        state.filters.category === "All" ||
        task.category === state.filters.category;
      const matchesPriority =
        state.filters.priority === "All" ||
        task.priority === state.filters.priority;
      const matchesSearch =
        !query ||
        task.header.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);

      return matchesStatus && matchesCategory && matchesPriority && matchesSearch;
    });
  }, [state.tasks, state.filters]);

  const getTaskById = (id) => state.tasks.find((task) => task.id === id);

  const value = {
    tasks: state.tasks,
    filteredTasks,
    stats,
    filters: state.filters,
    isAuthenticated: state.isAuthenticated,
    getTaskById,
    addTask: (taskData) => dispatch({ type: "ADD_TASK", payload: taskData }),
    updateTask: (id, updates) =>
      dispatch({ type: "UPDATE_TASK", payload: { id, updates } }),
    completeTask: (id) => dispatch({ type: "COMPLETE_TASK", payload: id }),
    deleteTask: (id) => dispatch({ type: "DELETE_TASK", payload: id }),
    setFilter: (key, value) =>
      dispatch({ type: "SET_FILTER", payload: { key, value } }),
    resetFilters: () => dispatch({ type: "RESET_FILTERS" }),
    toggleAuth: () => dispatch({ type: "TOGGLE_AUTH" }),
    setAuth: (value) => dispatch({ type: "SET_AUTH", payload: value }),
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}