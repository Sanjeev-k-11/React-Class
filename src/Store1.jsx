import { configureStore } from "@reduxjs/toolkit";
 import todoreducer from './Reduxpractical/ToDoSlice'
const Store1 = configureStore({
  reducer: {
    todoreducer: todoreducer,  
  }
});

export default Store1;
