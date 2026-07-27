import  request  from "@/utils/request";
import type { addRoleResponseData, roleInfoData, roleListResponseData } from "./type";

export const getRoleList = ()=>request.get<any,roleListResponseData>("/manage/role/list")
//添加角色
export const reqAddRole = (data:roleInfoData)=>request.post<any,addRoleResponseData>("/manage/role/add",data)
//更新角色
export const reqUpdateRole = (data:roleInfoData)=>request.post<any,addRoleResponseData>("/manage/role/update",data)