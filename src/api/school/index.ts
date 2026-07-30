import request from "@/utils/request";
import type { schoolAllResponseData, schoolInfoData, schoolListFormData, schoolListResponseData, schoolResponseData } from "./type";

//获取所有学校
export const reqSchoolAll =()=>request.get<any,schoolAllResponseData>("manage/school/all");
//获取学校列表（分页）
export const reqSchoolList = (data:schoolListFormData)=>request.post<any,schoolListResponseData>("manage/school/list",data)
//添加学校
export const reqSchoolAdd = (data:schoolInfoData)=>request.post<any,schoolResponseData>("manage/school/add",data)
//根据id查询学校
export const reqSchoolById = (_id:string)=>request.get<any,schoolResponseData>(`/manage/school/find?_id=${_id}`)
//更新学校信息
export const reqSchoolUpdate = (data:schoolInfoData)=>request.post<any,schoolResponseData>("manage/school/update",data)
//删除学校
export const reqSchoolDelete = (schoolId:string)=>request.post<any,schoolResponseData>("manage/school/delete",{schoolId})