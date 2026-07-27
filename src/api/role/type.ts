//角色列表返回数据类型
export interface roleListResponseData{
    status:number,
    data?:roleInfoData[],
    msg?:string
}
export interface roleInfoData{
    _id?:string,
    name:string,
    menus?:string[],
    create_time?:number,
    auth_time?:number,
    auth_name?:string,
    __v?:number
}
//添加角色响应数据类型
export interface addRoleResponseData{
    status:number,
    data?:roleInfoData,
    msg?:string
}