import axios from "axios";
import { ElNotification } from "element-plus";
const request = axios.create({
    // baseURL: "/mock",
    baseURL: import.meta.env.VITE_APP_BASE_API,
    timeout: 5000,
});
//请求拦截器
request.interceptors.request.use((config) => {
    console.log('请求拦截器');
    return config;
})
//相应拦截器
request.interceptors.response.use(
    (response) => {
        console.log('响应拦截器');
        // console.log(response.data);
        
        return response.data
    },
    (err) => {
        //定义变量用于存储错误信息
        let msg = "";
        //获取http请求状态码
        let status = err.response.status;
        switch (status) {
            case 401:
                msg="token过期";
                break;
            case 402:
                msg= "无权访问";
                break;
            case 403:
                msg= "请求地址错误";
                break;
            case 404:
                msg= "服务器出现错误";
                break;
            case 500:
                msg= "未知错误";
                break;
            default:
                break;
        }
        ElNotification({
            title: 'error',
            message: msg,
            type:"error",
        })
    }
)
export default request