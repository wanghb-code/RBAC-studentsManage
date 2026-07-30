import request from "@/utils/request";
import type { majorInfoData, majorListFormData, majorResponseAllData, majorResponseData, majorResponseListData } from "./type";

//获取专业信息
export const reqMajorData = ()=>request.get<any,majorResponseAllData>("/manage/major/all")
//获取列表分页
export const reqMajorListData = (data:majorListFormData)=>request.post<any,majorResponseListData>("/manage/major/list",data)
//添加专业
export const reqMajorAddData = (data:majorInfoData)=>request.post<any,majorResponseData>("/manage/major/add",data)
//根据_id查询
export const reqMajorById = (_id:string)=>request.get<any,majorResponseData>(`manage/major/find?_id=${_id}`)
//更新专业
export const reqMajorUpdate =(data:majorInfoData)=>request.post<any,majorResponseData>("manage/major/update",data)
//删除专业
export const reqMajorDelete = (majorId:string)=>request.post<any,majorResponseData>("/manage/major/delete",{majorId})