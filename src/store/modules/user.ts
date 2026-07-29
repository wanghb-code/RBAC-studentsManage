import { reqLogin, reqUserAll, reqUserList } from "@/api/user";
import type {userInfoData,loginFormData, loginResponseData, userAllResponseData, userListData, userListFormData, userListResponseData} from "@/api/user/type";
import { defineStore } from "pinia";
import type { UserState } from "./types/types";

//
const useUserStore = defineStore('User',{
    state:():UserState=>{
        return{
            user:JSON.parse(localStorage.getItem('b0458-vue3-user') || "{}"),
            users:[]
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
        },
        //
        async getUserAll(){
            const result:userAllResponseData = await reqUserAll()
            if(result.status == 0){
                this.users = result.data as userInfoData[]
                return 'OK'
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //
        async getUserList(data:userListFormData){
            const result:userListResponseData = await reqUserList(data)
            if(result.status == 0){
                this.users = result.data?.data as userInfoData[]
                return result.data
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
    }
}) 
export default useUserStore