import { all } from "redux-saga/effects";
// import { watchTodoSaga } from "./todo-saga";

export function* rootSaga() {
  yield all([
    // fork(watchTodoSaga),
    // Add other sagas here
  ]);
}
