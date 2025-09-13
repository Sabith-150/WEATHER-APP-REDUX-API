import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "./features/weather/weatherSlice"; // 👈 remove .js

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
  },
});
