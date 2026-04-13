import { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [inputValue, setInputValue] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    const text = inputValue.trim();
    if (text === '') return;
    setTodos([...todos, { text, completed: false }]);
    setInputValue('');
  }

  function toggleTodo(index) {
    const newTodos = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
  }

  function deleteTodo(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }

  function updateTodo(index) {
    const text = editValue.trim();
    if (text === '') return;
    const newTodos = todos.map((todo, i) =>
      i === index ? { ...todo, text } : todo
    );
    setTodos(newTodos);
    setEditingIndex(null);
    setEditValue('');
  }

  function startEdit(index) {
    setEditingIndex(index);
    setEditValue(todos[index].text);
  }

  function cancelEdit() {
    setEditingIndex(null);
    setEditValue('');
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      addTodo();
    }
  }

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="container">
      <h1>📝 Todo App</h1>

      <div className="input-group">
        <input
          type="text"
          className="todo-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new todo..."
        />
        <button className="add-btn" onClick={addTodo}>
          Add
        </button>
      </div>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-state">No todos yet! Add one above.</p>
        ) : (
          todos.map((todo, index) => (
            <li key={index} className={todo.completed ? 'completed' : ''}>
              <input
                type="checkbox"
                className="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(index)}
              />
              {editingIndex === index ? (
                <div className="edit-container">
                  <input
                    type="text"
                    className="edit-input"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && updateTodo(index)}
                  />
                  <button className="save-btn" onClick={() => updateTodo(index)}>
                    Save
                  </button>
                  <button className="cancel-btn" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              ) : (
                <span>{escapeHtml(todo.text)}</span>
              )}
              {editingIndex !== index && (
                <button
                  className="edit-btn"
                  onClick={() => startEdit(index)}
                >
                  ✎
                </button>
              )}
              <button
                className="delete-btn"
                onClick={() => deleteTodo(index)}
              >
                ×
              </button>
            </li>
          ))
        )}
      </ul>

      {todos.length > 0 && (
        <p className="count">
          {remaining} item{remaining !== 1 ? 's' : ''} remaining
        </p>
      )}
    </div>
  );
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

export default App;