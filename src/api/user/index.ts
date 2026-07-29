import request from "@/utils/request";
//
import type {checkPwdResponseData, loginFormData,loginResponseData,userInfoResponseData,pwdData, userAllResponseData, userListFormData, userListResponseData  } from "./type";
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