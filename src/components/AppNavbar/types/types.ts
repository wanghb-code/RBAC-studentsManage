//
export interface MenuData{
    title:string,
    index:string,
    icon:string,
    isPublic?:boolean,
    children?:MenuData[]
}