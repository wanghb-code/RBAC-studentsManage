//登录请求携带数据的数据类型
export interface loginFormData{
    username:string
    password:string
}
//登录响应数据的数据类型
export interface loginResponseData{
    status:number,
    data?:userInfoData,
    msg?:string
}
//
// interface dataType{
//     token:string
// }
//
export interface userInfoResponseData{
    status:number,
    data?:userInfoData,
    msg?:string
}
//
export interface userInfoData{
    _id?:string
    username?:string
    name?:string
    password?:string
    phone?:string
    role_id?:string
    create_time?:number
    token?:string
    __v?:number
    role?:userRoleData
}
//
export interface userRoleData{
    _id?:string,
    name?:string,
    menus:string[],
    create_time?:number,
    __v?:number,
    auth_name?:string,
    auth_time?:number
}
//
export interface pwdData{
    userId:string
    password:string
}
//
export interface checkPwdResponseData{
    status:number,
    data?:userInfoData,
    msg?:string
}