import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./Reduxpractical/ConterSlice";  // FIX: Import reducer

const Store = configureStore({
  reducer: {
    counter: counterReducer
  }
});

export default Store;
