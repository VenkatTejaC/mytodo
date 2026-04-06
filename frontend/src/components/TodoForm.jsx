import { useEffect, useState } from "react";

const emptyForm = { title: "", description: "", completed: false };

export default function TodoForm({ onSubmit, editing }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editing) {
      setForm({
        title: editing.title,
        description: editing.description ?? "",
        completed: editing.completed,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form);
    if (!editing) setForm(emptyForm);
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="field-row">
        <input
          name="title"
          placeholder="Add a task..."
          value={form.title}
          onChange={handleChange}
        />
        <button type="submit">{editing ? "Update" : "Add"}</button>
      </div>
      <textarea
        name="description"
        placeholder="Description (optional)"
        value={form.description}
        onChange={handleChange}
      />
      {editing && (
        <label className="inline">
          <input
            type="checkbox"
            name="completed"
            checked={form.completed}
            onChange={handleChange}
          />
          Mark as completed
        </label>
      )}
    </form>
  );
}
