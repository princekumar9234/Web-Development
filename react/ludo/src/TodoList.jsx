import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
export default function TodoList() {
  let [Todos, setTodos] = useState([
    { task: "sample task", id: uuidv4(), isDone: false },
  ]);
  let [newTodo, setnewTodo] = useState("");

  let addnewTask = () => {
    setTodos((prevTodo) => {
      return [...Todos, { task: newTodo, id: uuidv4(), isDone: false }];
    });
    setnewTodo("");
  };

  let updateTodoValue = (event) => {
    setnewTodo(event.target.value);
  };
  let deleteTodo = (id) => {
    setTodos((prevTodo) => Todos.filter((prevTodo) => prevTodo.id != id));
  };

  let markAsDoneAll = () => {
    setTodos((Todos) =>
      Todos.map((Todos) => {
        return {
          ...Todos,
          isDone: true,
        };
      }),
    );
  };
  let markAsDone = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((Todos) => {
        if (Todos.id == id) {
          return {
            ...Todos,
            isDone: true,
          };
        } else {
          return Todos;
        }
      }),
    );
  };

  return (
    <div>
      <input
        placeholder="Add to Tasks"
        value={newTodo}
        onChange={updateTodoValue}
      />
      <br />
      <br />
      <button onClick={addnewTask}>Add Task</button>
      <br />
      <br />
      <hr />
      <ul>
        {Todos.map((Todos) => (
          <li key={Todos.id}>
            <span
              style={Todos.isDone ? { textDecoration: "line-through" } : {}}
            >
              {" "}
              {Todos.task}{" "}
            </span>
            &nbsp; &nbsp; &nbsp;
            <button onClick={() => deleteTodo(Todos.id)}>Delete</button> &nbsp;
            &nbsp;
            <button onClick={() => markAsDone(Todos.id)}>markAsDone</button>
          </li>
        ))}
      </ul>
      <br />
      <button onClick={markAsDoneAll}>markAsDoneAll</button>
    </div>
  );
}
