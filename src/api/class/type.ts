////服务器返回班级信息中data选项的数据类型
export interface classInfoData {
    classname?: string,
    _id?: string | null,
    teacher_id:string,
    manager_id:string,
    _v?: number
}
//获取班级列表需要带参数ts类型
export interface classListFormData {
    page: number,
    size: number,
    searchMap:{
        teacher_id?:string,
        manager_id?:string,
    }
}
//班级信息接口返回数据类型
export interface classResponseData {
    status: number,
    data?: classInfoData,
    msg?: string
}
//获取所有班级接口返回数据类型
export interface classResponseAllData {
    status: number,
    data?: classInfoData[],
    msg?: string
}
//获取班级列表接口的返回数据类型
export interface classResponseListData {
    status: number,
    data?: classList,
    msg?: string
}
//班级列表data数据类型
export interface classList{
    data?:classInfoData[],
    total:number
}