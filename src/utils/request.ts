import useUserStore from "@/store/modules/user";
import axios from "axios";
import { ElLoading, ElNotification } from "element-plus";

const loading = {
    loadingInstance: null as any,
    open() {
        if (this.loadingInstance == null) {

            this.loadingInstance = ElLoading.service({
                lock: true,
                text: '拼命加载中.....',
                background: 'rgba(0, 0, 0, 0.7)',
                target: '.main'
            });
        }
    },
    close() {
        if (this.loadingInstance != null) {

            this.loadingInstance.close();
            this.loadingInstance = null

        }
    }
}



const request = axios.create({
    // baseURL: "/mock",
    baseURL: import.meta.env.VITE_APP_BASE_API,
    timeout: 5000,
});
//获取当前登录用户权限列表
const getMenus = () => {
    //用户小仓库
    const userStore = useUserStore();
    //获取当前登录的用户所属的角色_id
    const roleId = userStore.user.role_id;
    console.log('roleId', roleId);
    //当前登录的用户存储的权限列表
    const userMenus = userStore.user.role?.menus;
    //如果是超级管理员
    if (userStore.user.username == "admin") {
        return;
    }
    //发送请求获取最新的权限列表，之后和本地存储的权限列表进行比对
    request({
        url: "/menus",
        method: "post",
        data: {
            roleId,
        },
    }).then((response) => {
        console.log('response', response);
        if (response.status == 0) {
            //最新的权限列表
            const menus = response.data.menus;
            if (userMenus?.length == menus.length) {
                userMenus?.forEach((item) => {
                    if (menus.indexOf(item) == -1) {
                        userStore.removeUser();
                        ElNotification({
                            title: 'Error',
                            message: "用户权限被修改，请重新登录",
                            type: 'error',
                        });
                        window.location.href = "/login";
                    }
                });
            } else {
                userStore.removeUser();
                ElNotification({
                    title: 'Error',
                    message: "用户权限被修改，请重新登录",
                    type: 'error',
                });
                //跳转到登录页面
                window.location.href = "/login";
            }
        }
    })
}
//请求拦截器
request.interceptors.request.use((config) => {
  if(config.url != "/menus" && config.url !="/login"){
    getMenus()
  }
    loading.open();
    return config;
})
//相应拦截器
request.interceptors.response.use(
    (response) => {
        loading.close()
        console.log('响应拦截器', response);
        if (response.data.status != 0) {
            ElNotification({
                title: 'Error',
                message: response.data.msg,
                type: 'error',
            });
        }
        return response.data
    },
    (err) => {
        loading.close()
        //定义变量用于存储错误信息
        let msg = "";
        //获取http请求状态码
        let status = err.response.status;
        switch (status) {
            case 401:
                msg = "token过期";
                break;
            case 402:
                msg = "无权访问";
                break;
            case 403:
                msg = "请求地址错误";
                break;
            case 404:
                msg = "服务器出现错误";
                break;
            case 500:
                msg = "未知错误";
                break;
            default:
                break;
        }
        ElNotification({
            title: 'error',
            message: msg,
            type: "error",
        })
    }
)
export default request