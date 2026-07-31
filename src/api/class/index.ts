import request from "@/utils/request";
import type { classInfoData, classListFormData, classResponseAllData, classResponseData, classResponseListData } from "./type";

//获取班级信息
export const reqClassData = ()=>request.get<any,classResponseAllData>("/manage/class/all")
//获取列表分页
export const reqClassListData = (data:classListFormData)=>request.post<any,classResponseListData>("/manage/class/list",data)
//添加班级
export const reqClassAddData = (data:classInfoData)=>request.post<any,classResponseData>("/manage/class/add",data)
//根据_id查询
export const reqClassById = (_id:string)=>request.get<any,classResponseData>(`manage/class/find?_id=${_id}`)
//更新班级
export const reqClassUpdate =(data:classInfoData)=>request.post<any,classResponseData>("manage/class/update",data)
//删除班级
export const reqClassDelete = (classId:string)=>request.post<any,classResponseData>("/manage/class/delete",{classId})