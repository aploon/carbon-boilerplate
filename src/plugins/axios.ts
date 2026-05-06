import axios from "axios";


const axiosInstance = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api`
})

axiosInstance.interceptors.request.use(config => {
    // const token = auth.getToken();
    // if (token) {
    //     config.headers.Authorization = `Bearer ${token}`;
    // } else {
    //     delete config.headers.Authorization;
    // }
    return config;
})

export default axiosInstance;