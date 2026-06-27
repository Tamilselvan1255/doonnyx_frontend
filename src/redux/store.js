import { configureStore } from "@reduxjs/toolkit";
import tokenReducer from "./tokenSlice";

const store = configureStore({
  reducer: {
    auth: tokenReducer,
  },
});

export default store;
