export default function TodoList({ items, onEdit, onDelete, onToggle }) {
  if (!items.length) {
    return <p className="muted">No tasks yet. Add your first one!</p>;
  }

  return (
    <div className="list">
      {items.map((todo) => (
        <article key={todo.id} className={`card todo ${todo.completed ? "done" : ""}`}>
          <div className="todo-header">
            <label className="inline">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo)}
              />
              <span className="title">{todo.title}</span>
            </label>
            <div className="actions">
              <button className="ghost" onClick={() => onEdit(todo)}>
                Edit
              </button>
              <button className="ghost danger" onClick={() => onDelete(todo.id)}>
                Delete
              </button>
            </div>
          </div>
          {todo.description && <p className="description">{todo.description}</p>}
        </article>
      ))}
    </div>
  );
}
