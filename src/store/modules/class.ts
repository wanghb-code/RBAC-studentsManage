import { defineStore } from "pinia";
import type { ClassState } from "./types/types";
import type { classInfoData, classListFormData, classResponseAllData, classResponseData, classResponseListData } from "@/api/class/type";
import { reqClassAddData, reqClassById, reqClassData, reqClassDelete, reqClassListData, reqClassUpdate } from "@/api/class/index";

const useClassState = defineStore("Class",{
    state:(): ClassState => {
        return {
            classes: []
        }
    },
    actions:{
        //获取所有班级信息
        async getClassAll() {
            const result: classResponseAllData = await reqClassData()
            if (result.status == 0) {
                this.classes = result.data as classInfoData[]
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //获取列表分页
        async getClassList(data:classListFormData){
            const result:classResponseListData = await reqClassListData(data)
            if(result.status == 0){
                this.classes = result.data?.data as classInfoData[]
                return result.data
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //添加班级
        async getClassAdd(data:classInfoData){
            const result:classResponseData = await reqClassAddData(data)
            if(result.status == 0){
                return "ok"
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //根据id查询
        async getClassById(_id:string){
            const result:classResponseData = await reqClassById(_id)
            if(result.status == 0){
                return result.data
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //更新班级
        async getClassUpdate(data:classInfoData){
            const result:classResponseData = await reqClassUpdate(data) 
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //删除班级
        async getClassDelete(classId:string){
            const result:classResponseData = await reqClassDelete(classId)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        }
    }
})
export default useClassState