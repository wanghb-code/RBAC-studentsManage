import { reqLogin } from "@/api/user";
import type {userInfoData,loginFormData, loginResponseData} from "@/api/user/type";
import { defineStore } from "pinia";
import type { UserState } from "./types/types";

//
const useUserStore = defineStore('User',{
    state:():UserState=>{
        return{
            user:JSON.parse(localStorage.getItem('b0458-vue3-user') || "{}")
        }
    },
    actions:{
        async userLogin(data:loginFormData){
            //
            const result:loginResponseData = await reqLogin(data)
            console.log('登录',result);
            
            if(result.status == 0){
                // this.token =result.data?.token as string;
                // localStorage.setItem('b0458-token',result.data.token)
                this.user = result.data as userInfoData
                localStorage.setItem("b0458-vue3-user",JSON.stringify(result.data))
                return 'ok'
            }else{
                return Promise.reject(new Error(result.msg))
            }   
        },
        removeUser(){
            this.user = {}
            localStorage.removeItem('b0458-vue3-user')
        }
    }
}) 
export default useUserStore