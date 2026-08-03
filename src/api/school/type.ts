//服务器返回学校信息中data选项的数据类型
export interface schoolInfoData{
    _id?:string | null,
    schoolname?:string,
    value?:string
    _v?:number
    total?:number
}
//获取学校列表需要带参数ts类型
export interface schoolListFormData{
    page:number,
    size:number
}
//学校信息接口返回数据类型
export interface schoolResponseData{
    status:number,
    data?:schoolInfoData,
    msg?:string
}
//获取所有学校接口返回数据类型
export interface schoolAllResponseData{
    status:number,
    data?:schoolInfoData[],
    msg?:string
}
//获取学校列表接口返回数据类型
export interface schoolListResponseData{
    status:number,
    data?:schoolList,
    msg?:string
    total:number
}
//学校列表data数据类型
export interface schoolList{
    data?:schoolInfoData[],
    total:number
}
