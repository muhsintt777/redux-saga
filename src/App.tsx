import { useState, useRef, type SubmitEvent, useEffect } from "react";
import "./App.css";
import { useAppDispatch, useAppSelector } from "./store";
import { todoActions } from "./actions/todo-action";
import { todoService } from "./service";

function App() {
  const dispatch = useAppDispatch();
  const { todos } = useAppSelector((state) => state.todos);

  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  function addTodo(e: SubmitEvent<HTMLFormElement>) {
    e?.preventDefault();
    const value = text.trim();
    if (!value) return;
    dispatch(todoActions.create(value));
    setText("");
    inputRef.current?.focus();
  }

  function handleDelete(index: number) {
    dispatch(todoActions.remove(index));
  }

  useEffect(() => {
    todoService.getAllTodo();
  }, []);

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
          todos.map((t) => (
            <li key={t.id} className="todo-item">
              <span className="todo-text">{t.text}</span>
              <button
                type="button"
                className="todo-delete"
                onClick={() => handleDelete(t.id)}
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
