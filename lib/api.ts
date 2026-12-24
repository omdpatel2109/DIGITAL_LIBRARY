// import axios from "axios";
// const api = axios.create({
//     baseURL: "https://openlibrary.org",
//     timeout: 10000,
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// export default api;

import axios from "axios";

const api = axios.create({
    baseURL: "/api/books",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor
api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("access_token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

    return config;
});

export default api;
