import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null,
    isInitialized: false,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        initializeuser: (state, action) => {
            state.user = action.payload;
            state.isInitialized = true;
        },
        loginuser: (state, action) => {
            state.user = action.payload;
            state.isInitialized = true;
        },
        logoutuser: (state) => {
            state.user = null;
            state.isInitialized = true;
        },
    },
});
export default userSlice.reducer;
export const { initializeuser, loginuser, logoutuser } = userSlice.actions;