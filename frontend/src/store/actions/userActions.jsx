import {
    initializeuser,
    loginuser,
    logoutuser,
} from "../reducers/userSlice";
import axios from "../../api/config";

const clearSavedUser = () => {
    try {
        localStorage.removeItem("user");
    } catch (error) {
        console.error("Could not clear the saved user session:", error);
    }
};

export const asynccurrentuser = () => (dispatch) => {
    clearSavedUser();
    dispatch(initializeuser(null));
};

export const asyncsigninuser = (user) => async (dispatch) => {
    const identifier = user.identifier.trim();
    let { data } = await axios.get("/users", {
        params: { username: identifier },
    });

    if (!data[0]) {
        ({ data } = await axios.get("/users", {
            params: { email: identifier },
        }));
    }

    if (!data[0] || data[0].password !== user.password) return false;

    dispatch(loginuser(data[0]));
    return true;
};

export const asyncsignupuser = (user) => async () => {
    const { data: existingUsers } = await axios.get("/users", {
        params: { email: user.email },
    });
    if (existingUsers.length > 0) return false;

    await axios.post("/users", user);
    return true;
};

export const asyncupdateuser = (id, user) => async (dispatch) => {
    const { data } = await axios.patch(`/users/${id}`, user);
    dispatch(loginuser(data));
    return data;
};

export const asynclogoutuser = () => (dispatch) => {
    clearSavedUser();
    dispatch(logoutuser());
};

export const asyncdeleteuser = (id) => async (dispatch) => {
    await axios.delete(`/users/${id}`);
    clearSavedUser();
    dispatch(logoutuser());
};