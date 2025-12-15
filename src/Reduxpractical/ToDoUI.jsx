import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtodo, deletetodo } from "./ToDoSlice";

export const ToDoUI = () => {
  const [todovalue, setTodovalue] = useState("");

  const updatedtodovalues = useSelector(
    (state) => state.todoreducer.todoitem
  );

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addtodo(todovalue));
    setTodovalue("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input className="border-2 border-black border-solid"
          value={todovalue}
          onChange={(e) => setTodovalue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {updatedtodovalues.map((item) => (
          <li key={item.id}>
            {item.text}
            <button onClick={() => dispatch(deletetodo(item.id))}>
              delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
