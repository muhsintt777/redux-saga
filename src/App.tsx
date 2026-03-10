import { useState, useRef, type SubmitEvent } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState<string[]>([]);
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  function addTodo(e: SubmitEvent<HTMLFormElement>) {
    e?.preventDefault();
    const value = text.trim();
    if (!value) return;
    setTodos((s) => [value, ...s]);
    setText("");
    inputRef.current?.focus();
  }

  function deleteTodo(index: number) {
    setTodos((s) => s.filter((_, i) => i !== index));
  }

  return (
    <div className="todo-app">
      <h1 className="title">Todos</h1>

      <form className="todo-top" onSubmit={addTodo}>
        <input
          ref={inputRef}
          className="todo-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="Todo input"
        />
        <button className="todo-add" type="submit">
          Add
        </button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 ? (
          <li className="todo-empty">No todos yet — add one above.</li>
        ) : (
          todos.map((t, i) => (
            <li key={i} className="todo-item">
              <span className="todo-text">{t}</span>
              <button
                type="button"
                className="todo-delete"
                onClick={() => deleteTodo(i)}
                aria-label={`Delete ${t}`}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
