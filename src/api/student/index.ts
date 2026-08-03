import request from "@/utils/request";
import type { studentAllResponseData, studentInfoData, studentListFormData, studentListResponseData, studentResponseData, studentYearResponseData } from "./type";

//获取所有学生
export const reqStudentAll =()=>request.get<any,studentAllResponseData>("manage/student/all");
//获取学生列表（分页）
export const reqStudentList = (data:studentListFormData)=>request.post<any,studentListResponseData>("manage/student/list",data)
//添加学生
export const reqStudentAdd = (data:studentInfoData)=>request.post<any,studentResponseData>("manage/student/add",data)
//根据id查询学生
export const reqStudentById = (_id:string)=>request.get<any,studentResponseData>(`/manage/student/find?_id=${_id}`)
//更新学生信息
export const reqStudentUpdate = (data:studentInfoData)=>request.post<any,studentResponseData>("manage/student/update",data)
//删除学生
export const reqStudentDelete = (studentId:string)=>request.post<any,studentResponseData>("manage/student/delete",{studentId})
//获取某一年每月学员数量
export const reqStudentsForYear = (year:number)=>request.post<any,studentYearResponseData>("/manage/student/date",{year})