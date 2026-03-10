export const TODO_ACTION_TYPES = {
  CREATE: "todo/create",
  DELETE: "todo/delete",
} as const;

const create = (text: string) =>
  ({ type: TODO_ACTION_TYPES.CREATE, payload: { text } }) as const;
const remove = (id: number) =>
  ({ type: TODO_ACTION_TYPES.DELETE, payload: { id } }) as const;

export const todoActions = {
  create,
  remove,
};
