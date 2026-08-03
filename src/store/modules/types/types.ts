import type { classInfoData } from "@/api/class/type";
import type { majorInfoData } from "@/api/major/type";
import type { roleInfoData } from "@/api/role/type";
import type { schoolInfoData } from "@/api/school/type";
import type { studentInfoData } from "@/api/student/type";
import type { userInfoData } from "@/api/user/type";
//用户小仓库中state数据类型
export interface UserState{
    // token:string
    user:userInfoData,
    users:userInfoData[]
}
//角色小仓库
export interface RoleState{
    roles:roleInfoData[]
}
//学校小仓库
export interface SchoolState{
    schools:schoolInfoData[]
}
//专业小仓库
export interface MajorState{
    majors:majorInfoData[]
}
//班级小仓库
export interface ClassState{
    classes:classInfoData[]
}
//学生小仓库
export interface StudentState{
    students:studentInfoData[]
}