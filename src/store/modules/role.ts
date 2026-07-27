import { defineStore } from "pinia";
import type { RoleState } from "./types/types";
import type { roleInfoData, roleListResponseData } from "@/api/role/type";
import { getRoleList } from "@/api/role";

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
        }
    }
})
export default useRoleStore


