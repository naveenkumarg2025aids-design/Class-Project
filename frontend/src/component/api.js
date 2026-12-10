import axios from "axios";

const API = axios.create({
    baseURL: window.location.hostname === "localhost"
        ? "http://localhost:5001"
        : "https://class-project-yex4.vercel.app"
});

export default API;