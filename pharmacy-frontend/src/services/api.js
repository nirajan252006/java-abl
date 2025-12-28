import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:9080/api", // Must match server.port in application.properties
});

// Add this to handle the token if you are using security
API.interceptors.request.use((req) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.token) {
        req.headers.Authorization = `Bearer ${user.token}`;
    }
    return req;
});

export default API;