import { useState, useId, FormEvent, KeyboardEvent } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const formId = useId();
  const inputId = useId();
  const listId = useId();

  const pendingCount = tasks.filter((t) => !t.completed).length;

  function addTask(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
    ]);
    setInput("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    addTask(input);
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") setInput("");
  }

  return (
    <div className="task-manager">
      <div className="task-manager__card">
        <header className="task-manager__header">
          <h1 className="task-manager__title">Tasks</h1>
          <p className="task-manager__subtitle">
            {tasks.length === 0
              ? "No tasks yet — add one below."
              : `${pendingCount} of ${tasks.length} remaining`}
          </p>
        </header>

        <form
          id={formId}
          className="task-manager__form"
          onSubmit={handleSubmit}
          aria-label="Add a new task"
        >
          <label htmlFor={inputId} className="task-manager__sr-only">
            New task
          </label>
          <input
            id={inputId}
            type="text"
            className="task-manager__input"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            maxLength={200}
          />
          <button
            type="submit"
            className="task-manager__add-btn"
            disabled={!input.trim()}
            aria-label="Add task"
          >
            Add
          </button>
        </form>

        {tasks.length > 0 && (
          <ul
            id={listId}
            className="task-manager__list"
            aria-label="Task list"
          >
            {tasks.map((task) => (
              <li key={task.id} className="task-manager__item">
                <label className="task-manager__checkbox-label">
                  <input
                    type="checkbox"
                    className="task-manager__checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    aria-label={`Mark "${task.text}" as ${
                      task.completed ? "incomplete" : "complete"
                    }`}
                  />
                  <span
                    className={`task-manager__text${
                      task.completed ? " task-manager__text--done" : ""
                    }`}
                  >
                    {task.text}
                  </span>
                </label>
                <button
                  type="button"
                  className="task-manager__delete-btn"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete "${task.text}"`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h3.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.334H4.667a1.333 1.333 0 0 1-1.334-1.334V4h9.334Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <style>{`
        .task-manager {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          background: linear-gradient(145deg, #f0f4ff 0%, #e8ecf4 50%, #f5f0ff 100%);
          font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
          color: #1e293b;
        }

        .task-manager__card {
          width: 100%;
          max-width: 480px;
          background: #fff;
          border-radius: 16px;
          box-shadow:
            0 1px 3px rgba(15, 23, 42, 0.06),
            0 8px 24px rgba(15, 23, 42, 0.08);
          overflow: hidden;
        }

        .task-manager__header {
          padding: 1.75rem 1.75rem 0;
        }

        .task-manager__title {
          margin: 0;
          font-size: 1.625rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #0f172a;
        }

        .task-manager__subtitle {
          margin: 0.375rem 0 0;
          font-size: 0.875rem;
          color: #64748b;
        }

        .task-manager__form {
          display: flex;
          gap: 0.625rem;
          padding: 1.25rem 1.75rem 1.75rem;
        }

        .task-manager__input {
          flex: 1;
          padding: 0.625rem 0.875rem;
          font-size: 0.9375rem;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          background: #f8fafc;
          color: #0f172a;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
        }

        .task-manager__input::placeholder {
          color: #94a3b8;
        }

        .task-manager__input:focus {
          border-color: #6366f1;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
        }

        .task-manager__add-btn {
          padding: 0.625rem 1.25rem;
          font-size: 0.9375rem;
          font-weight: 600;
          color: #fff;
          background: #6366f1;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.15s, opacity 0.15s;
          white-space: nowrap;
        }

        .task-manager__add-btn:hover:not(:disabled) {
          background: #4f46e5;
        }

        .task-manager__add-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .task-manager__list {
          list-style: none;
          margin: 0;
          padding: 0;
          border-top: 1px solid #f1f5f9;
        }

        .task-manager__item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.875rem 1.75rem;
          border-bottom: 1px solid #f1f5f9;
          transition: background 0.12s;
        }

        .task-manager__item:last-child {
          border-bottom: none;
        }

        .task-manager__item:hover {
          background: #f8fafc;
        }

        .task-manager__checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
          cursor: pointer;
          min-width: 0;
        }

        .task-manager__checkbox {
          width: 1.125rem;
          height: 1.125rem;
          accent-color: #6366f1;
          cursor: pointer;
          flex-shrink: 0;
        }

        .task-manager__text {
          font-size: 0.9375rem;
          line-height: 1.4;
          word-break: break-word;
          transition: color 0.15s, text-decoration 0.15s;
        }

        .task-manager__text--done {
          color: #94a3b8;
          text-decoration: line-through;
        }

        .task-manager__delete-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2rem;
          height: 2rem;
          padding: 0;
          border: none;
          border-radius: 8px;
          background: transparent;
          color: #94a3b8;
          cursor: pointer;
          flex-shrink: 0;
          transition: color 0.15s, background 0.15s;
        }

        .task-manager__delete-btn:hover {
          color: #ef4444;
          background: #fef2f2;
        }

        .task-manager__delete-btn:focus-visible {
          outline: 2px solid #6366f1;
          outline-offset: 2px;
        }

        .task-manager__sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </div>
  );
}
