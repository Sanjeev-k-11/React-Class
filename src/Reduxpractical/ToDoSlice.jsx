import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todoitem: [{ id: 1, text: "item1" }],
};

export const ToDoSlice = createSlice({
  name: "TodoList",
  initialState,
  reducers: {
    addtodo: (state, action) => {
      state.todoitem.push({
        id: nanoid(),
        text: action.payload,
      });
    },

    deletetodo: (state, action) => {
      state.todoitem = state.todoitem.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const { addtodo, deletetodo } = ToDoSlice.actions;
export default ToDoSlice.reducer;
