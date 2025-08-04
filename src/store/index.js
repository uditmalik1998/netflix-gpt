import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import configReducer from "./configSlice";

const store = configureStore({
    reducer: {
        user: userReducer,
        config: configReducer
    }
});

export default store;