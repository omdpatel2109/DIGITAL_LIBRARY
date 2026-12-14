import axios from "axios";

const authApi = axios.create({
    baseURL: "https://dummyjson.com",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor
authApi.interceptors.request.use((config) => {
    if(typeof window !== "undefined"){
        const token = localStorage.getItem("access_token");

        if(token && config.url !== "/auth/login"){
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

    return config;
});

export default authApi;