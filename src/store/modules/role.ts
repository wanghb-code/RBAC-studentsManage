import { defineStore } from "pinia";
import type { RoleState } from "./types/types";
import type { addRoleResponseData, roleInfoData, roleListResponseData } from "@/api/role/type";
import { getRoleList, reqAddRole, reqUpdateRole } from "@/api/role";
import { reqUpdatePwd } from "@/api/user";

//角色小仓库
const useRoleStore = defineStore("Role",{
    state:():RoleState=>{
        return{
            roles:[]
        }
    },
    actions:{
        async roleList(){
            const result:roleListResponseData = await getRoleList()
            if(result.status == 0){
                this.roles = result.data as roleInfoData[]
                return 'ok'
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //添加角色
        async addRole(data:roleInfoData){
            const result:addRoleResponseData = await reqAddRole(data)
            if(result.status == 0){
                return 'ok'
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },

        //修改角色信息
        async updateRole(data:roleInfoData){
            const result:addRoleResponseData = await reqUpdateRole(data)
            if(result.status == 0){
                return 'ok'
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
    }
})
export default useRoleStore


