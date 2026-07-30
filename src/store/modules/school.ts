import type { schoolAllResponseData, schoolInfoData, schoolListFormData, schoolListResponseData, schoolResponseData } from "@/api/school/type";
import { defineStore } from "pinia";
import type { SchoolState } from "./types/types";
import { reqSchoolAdd, reqSchoolAll, reqSchoolById, reqSchoolDelete, reqSchoolList, reqSchoolUpdate } from "@/api/school";
const useSchoolStore = defineStore("School", {
    state: (): SchoolState => {
        return {
            schools: []
        }
    },
    actions: {
        //获取所有学校
        async getSchoolAll() {
            const result: schoolAllResponseData = await reqSchoolAll()
            if (result.status == 0) {
                this.schools = result.data as schoolInfoData[]
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //获取学校列表分页
        async getSchoolList(data: schoolListFormData) {
            const result: schoolListResponseData = await reqSchoolList(data)
            if (result.status == 0) {
                this.schools = result.data?.data as schoolInfoData[]
                return result.data
                
            } else {
                return Promise.reject(new Error(result.msg))
            }

        },
        //添加学校
        async getSchoolAdd(data: schoolInfoData) {
            const result: schoolResponseData = await reqSchoolAdd(data)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }

        },
        //根据_id查询学校
        async getSchoolById(_id: string) {
            const result: schoolResponseData = await reqSchoolById(_id)
            if (result.status == 0) {
                return result.data
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //更新学校
        async getSchoolUpdate(data: schoolInfoData) {
            const result: schoolResponseData = await reqSchoolUpdate(data)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //删除学校信息
        async getSchoolDelete(UseId: string) {
            const result: schoolResponseData = await reqSchoolDelete(UseId)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        }
    }
})
export default useSchoolStore