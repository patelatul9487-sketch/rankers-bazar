import axios from "axios";
const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:3000/",
});

export default instance;