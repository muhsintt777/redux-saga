export const CREATE = "todo/CREATE";
export const DELETE = "todo/DELETE";

export const createTodo = (text: string) =>
  ({ type: CREATE, payload: { text } }) as const;
export const deleteTodo = (id: number) =>
  ({ type: DELETE, payload: { id } }) as const;
