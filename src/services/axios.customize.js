import axios from "axios";
import NProgress from 'nprogress';

NProgress.configure({
    showSpinner: false,
    trickleSpeed: 100,
});


//set config defaults when creating the instance
const instance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL,
});

// Add global request interceptor
instance.interceptors.request.use(

    (config) => {
        NProgress.start();
        if (
            typeof window !== "undefined" &&
            window && window.localStorage &&
            window.localStorage.getItem('access_token')
        ) {
            config.headers.Authorization = 'Bearer ' + window.localStorage.getItem('access_token');
        }

        // Modify request config here, e.g., add headers
        return config;
    },
    (error) => {
        NProgress.done();

        return Promise.reject(error);
    }
);

// Add global response interceptor
instance.interceptors.response.use(

    (response) => {
        NProgress.done();
        // console.log(response)
        if (response.data && response.data.data) return response.data
        // Modify response data here, if needed
        return response;
    },
    (error) => {
        NProgress.done();

        if (error.response && error.response.data) return error.response.data;
        return Promise.reject(error);
    }
);


//after defaults after instance has been created
// instance.defaults.headers.common['Authorization'] = AUTH_TOKEN;
export default instance