import type { roleInfoData } from "@/api/role/type";
import type { userInfoData } from "@/api/user/type";
//用户小仓库中state数据类型
export interface UserState{
    // token:string
    user:userInfoData,
    users:userInfoData[]
}
//角色小仓库
export interface RoleState{
    roles:roleInfoData[]
}