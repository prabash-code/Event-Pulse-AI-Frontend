import axios from "axios";

const axiosInstance= axios.create(
    {baseURL:import.meta.env.VITE_API_BASE_URL,
        timeout:5000,
        headers:{
            "Content-Type":"application/json"
        }
}
);

axiosInstance.interceptors.request.use(

    (config)=>{
       const token=localStorage.getItem("token");

       if(token){
        config.headers.Authorization=`Beraer ${token}`
       }
       return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
        
);

export default axiosInstance;