import { reqLogin, reqUpdateuser, reqUserAdd, reqUserAll, reqUserList, reqUserInfo, reqGetuser, reqdeleteuser } from "@/api/user";
import type {userInfoData,loginFormData, loginResponseData, userAllResponseData, userListData, userListFormData, userListResponseData, userInfoResponseData} from "@/api/user/type";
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
        //添加角色
        async addUser(data:userInfoData){
            const result:loginResponseData = await reqUserAdd(data)
            if(result.status == 0){
                // this.users = result.data as userInfoData[]
                return 'OK'
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //根据id查询用户
        async getUserById(_id:string){
            console.log('_id',_id);
            
            const result:userInfoResponseData = await reqGetuser(_id)
            if(result.status == 0){
                return result.data
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //update
        async Updateuser(data:userInfoData){
            const result:loginResponseData = await reqUpdateuser(data)
            if(result.status == 0){
                // this.users = result.data as userInfoData[]
                return 'OK'
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //删除用户
        async deleteuser(userId:string){
            const result:loginResponseData = await reqdeleteuser(userId)
            if(result.status == 0){
                // this.users = result.data as userInfoData[]
                return 'OK'
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
    }
}) 
export default useUserStore