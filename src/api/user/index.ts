import request from "@/utils/request";
//
import type {checkPwdResponseData, loginFormData,loginResponseData,userInfoResponseData,pwdData  } from "./type";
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
