import {
    initializeuser,
    loginuser,
    logoutuser,
} from "../reducers/userSlice";
import axios from "../../api/config";

export const asynccurrentuser = () => (dispatch) => {
    try {
        const storedUser = localStorage.getItem("user");
        const user = storedUser ? JSON.parse(storedUser) : null;
        const validUser =
            user && typeof user === "object" && !Array.isArray(user)
                ? user
                : null;
        dispatch(initializeuser(validUser));
    } catch (error) {
        console.error("Could not restore the saved user session:", error);
        try {
            localStorage.removeItem("user");
        } catch (storageError) {
            console.error("Could not clear the invalid saved session:", storageError);
        }
        dispatch(initializeuser(null));
    }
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

    localStorage.setItem("user", JSON.stringify(data[0]));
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
    localStorage.setItem("user", JSON.stringify(data));
    dispatch(loginuser(data));
    return data;
};

export const asynclogoutuser = () => (dispatch) => {
    localStorage.removeItem("user");
    dispatch(logoutuser());
};

export const asyncdeleteuser = (id) => async (dispatch) => {
    await axios.delete(`/users/${id}`);
    localStorage.removeItem("user");
    dispatch(logoutuser());
};