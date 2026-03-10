import { TODO_ACTION_TYPES } from "../actions/todo-action";

interface Todo {
  id: number;
  text: string;
}
type State = { todos: Todo[] };

const initialState: State = { todos: [] };

const todoReducer = (state: State = initialState, action: any): State => {
  switch (action.type) {
    case TODO_ACTION_TYPES.CREATE: {
      const id = state.todos.length + 1;
      return { todos: [{ id, text: action.payload.text }, ...state.todos] };
    }

    case TODO_ACTION_TYPES.DELETE: {
      const id = action.payload.id;
      return { todos: state.todos.filter((todo) => todo.id !== id) };
    }

    default:
      return state;
  }
};

export default todoReducer;
