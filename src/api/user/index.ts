import request from "@/utils/request";
//
import type {checkPwdResponseData, loginFormData,loginResponseData,userInfoResponseData,pwdData, userAllResponseData, userListFormData, userListResponseData, userInfoData  } from "./type";
//
//@ts-ignore
enum API{
    LOGIN_URL ="/login",
    USERINFO_URL="/user/info",
    LOGOT_URL="/logout"
}
//发送登录请求
export const reqLogin = (data:loginFormData)=>request.post<any,loginResponseData>(API.LOGIN_URL,data)
//获取用户信息
export const reqUserInfo = ()=>request.get<any,userInfoResponseData>(API.USERINFO_URL)
//退出登录
export const reqLogout = ()=>request.post<any,any>(API.LOGOT_URL)
//
export const reqCheckPwd = (data:pwdData)=>request.post<any,checkPwdResponseData>("/manage/user/pwd",data)
//
export const reqUpdatePwd = (data:pwdData)=>request.put<any,checkPwdResponseData>("/manage/user/pwd",data)
//获取所有用户
export const reqUserAll = ()=>request.get<any,userAllResponseData>("/manage/user/all")
//获取用户列表(分页)
export const reqUserList = (data:userListFormData)=>request.post<any,userListResponseData>("/manage/user/list",data)
//添加用户
export const reqUserAdd = (data:userInfoData)=>request.post<any,loginResponseData>("/manage/user/add",data)
//根据id获取用户信息
export const reqGetuser = (_id:string)=>request.get<any,userInfoResponseData>(`/manage/user/find?_id=${_id}`)
//修改用户信息
export const reqUpdateuser = (data:userInfoData)=>request.post<any,loginResponseData>('/manage/user/update',data)
//删除用户信息
export const reqdeleteuser = (userId:string)=>request.post<any,loginResponseData>('/manage/user/delete',{userId})
