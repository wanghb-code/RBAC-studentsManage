////服务器返回专业信息中data选项的数据类型
export interface majorInfoData {
    majorname?: string,
    _id?: string | null,
    value?:string
    _v?: number,
    total?:number
}
//获取专业列表需要带参数ts类型
export interface majorListFormData {
    page: number,
    size: number
}
//专业信息接口返回数据类型
export interface majorResponseData {
    status: number,
    data?: majorInfoData,
    msg?: string
}
//获取所有专业接口返回数据类型
export interface majorResponseAllData {
    status: number,
    data?: majorInfoData[],
    msg?: string
}
//获取专业列表接口的返回数据类型
export interface majorResponseListData {
    status: number,
    data?: majorList,
    msg?: string
}
//专业列表data数据类型
export interface majorList{
    data?:majorInfoData[],
    total:number
}