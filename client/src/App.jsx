import { useEffect, useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    const response = await fetch('/api/todos');
    const data = await response.json();
    setTodos(data);
  }

  async function saveTodo(event) {
    event.preventDefault();
    if (!text.trim()) return;

    if (editId) {
      await fetch(`/api/todos/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim() })
      });
      setEditId(null);
    } else {
      await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim() })
      });
    }

    setText('');
    fetchTodos();
  }

  async function removeTodo(id) {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    setTodos((current) => current.filter((item) => item._id !== id));
  }

  async function toggleComplete(todo) {
    await fetch(`/api/todos/${todo._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed })
    });
    setTodos((current) =>
      current.map((item) =>
        item._id === todo._id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  function startEdit(todo) {
    setEditId(todo._id);
    setText(todo.text);
  }

  return (
    <div className="app-shell">
      <div className="todo-card">
        <h1>Todo App</h1>
        <p>Add, edit, complete, and delete tasks.</p>

        <form onSubmit={saveTodo} className="todo-form">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter todo item"
          />
          <button type="submit">{editId ? 'Update' : 'Add'}</button>
        </form>

        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-state">No todos found.</p>
          ) : (
            todos.map((todo) => (
              <div key={todo._id} className="todo-item">
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo)}
                  />
                  <span className={todo.completed ? 'completed' : ''}>
                    {todo.text}
                  </span>
                </label>
                <div className="actions">
                  <button onClick={() => startEdit(todo)}>Edit</button>
                  <button className="delete" onClick={() => removeTodo(todo._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
