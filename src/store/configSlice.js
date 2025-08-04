import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    lang: "en",
    isGpt: false
}

const configSlice = createSlice({
    name: "config",
    initialState,
    reducers: {
        toggleGpt: (state) => {
            state.isGpt = !state.isGpt;
        },
        updateAppLanguage: (state, action) => {
            state.lang = action.payload
        }
    }
});

export const { toggleGpt, updateAppLanguage } = configSlice.actions;

export default configSlice.reducer;