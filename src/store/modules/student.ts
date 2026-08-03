import type { studentAllResponseData, studentInfoData, studentListFormData, studentListResponseData, studentResponseData } from "@/api/student/type";
import { defineStore } from "pinia";
import type { StudentState } from "./types/types";
import { reqStudentAdd, reqStudentAll, reqStudentById, reqStudentDelete, reqStudentList, reqStudentUpdate } from "@/api/student";
const useStudentStore = defineStore("Student", {
    state: (): StudentState => {
        return {
            students: []
        }
    },
    actions: {
        //获取所有学生
        async getStudentAll() {
            const result: studentAllResponseData = await reqStudentAll()
            if (result.status == 0) {
                this.students = result.data as studentInfoData[]
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //获取学生列表分页
        async getStudentList(data: studentListFormData) {
            const result: studentListResponseData = await reqStudentList(data)
            if (result.status == 0) {
                this.students = result.data?.data as studentInfoData[]
                return result.data
                
            } else {
                return Promise.reject(new Error(result.msg))
            }

        },
        //添加学生
        async getStudentAdd(data: studentInfoData) {
            const result: studentResponseData = await reqStudentAdd(data)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }

        },
        //根据_id查询学生
        async getStudentById(_id: string) {
            const result: studentResponseData = await reqStudentById(_id)
            if (result.status == 0) {
                return result.data
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //更新学生
        async getStudentUpdate(data: studentInfoData) {
            const result: studentResponseData = await reqStudentUpdate(data)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //删除学生信息
        async getStudentDelete(UseId: string) {
            const result: studentResponseData = await reqStudentDelete(UseId)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        }
    }
})
export default useStudentStore