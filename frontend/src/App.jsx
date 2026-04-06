import { useEffect, useState } from "react";
import { createTodo, deleteTodo, fetchTodos, updateTodo } from "./api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadTodos = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchTodos();
      setTodos(res.data);
    } catch (err) {
      setError("Failed to load tasks. Check API URL.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleCreate = async (data) => {
    try {
      const res = await createTodo(data);
      setTodos((prev) => [...prev, res.data]);
    } catch {
      setError("Unable to create task.");
    }
  };

  const handleUpdate = async (data) => {
    if (!editing) return;
    try {
      const res = await updateTodo(editing.id, data);
      setTodos((prev) => prev.map((t) => (t.id === editing.id ? res.data : t)));
      setEditing(null);
    } catch {
      setError("Unable to update task.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      if (editing?.id === id) setEditing(null);
    } catch {
      setError("Unable to delete task.");
    }
  };

  const handleToggle = async (todo) => {
    try {
      const res = await updateTodo(todo.id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? res.data : t)));
    } catch {
      setError("Unable to toggle task.");
    }
  };

  const onSubmit = editing ? handleUpdate : handleCreate;

  return (
    <main className="page">
      <header>
        <p className="eyebrow">Todo</p>
        <h1>Task list</h1>
        <p className="muted">
          Add tasks, mark them done, and keep notes. Backend URL is set via
          VITE_API_URL.
        </p>
      </header>

      <TodoForm onSubmit={onSubmit} editing={editing} />

      {error && <div className="alert">{error}</div>}
      {loading ? <p>Loading…</p> : null}

      <TodoList
        items={todos}
        onEdit={(t) => setEditing(t)}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </main>
  );
}
