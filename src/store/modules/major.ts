import { defineStore } from "pinia";
import type { MajorState } from "./types/types";
import type { majorInfoData, majorListFormData, majorResponseAllData, majorResponseData, majorResponseListData } from "@/api/major/type";
import { reqMajorAddData, reqMajorById, reqMajorData, reqMajorDelete, reqMajorListData, reqMajorUpdate } from "@/api/major";

const useMajorState = defineStore("Major",{
    state:(): MajorState => {
        return {
            majors: []
        }
    },
    actions:{
        //获取所有专业信息
        async getMajorAll() {
            const result: majorResponseAllData = await reqMajorData()
            if (result.status == 0) {
                this.majors = result.data as majorInfoData[]
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //获取列表分页
        async getMajorList(data:majorListFormData){
            const result:majorResponseListData = await reqMajorListData(data)
            if(result.status == 0){
                this.majors = result.data?.data as majorInfoData[]
                return result.data
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //添加专业
        async getMajorAdd(data:majorInfoData){
            const result:majorResponseData = await reqMajorAddData(data)
            if(result.status == 0){
                return "ok"
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //根据id查询
        async getMajorById(_id:string){
            const result:majorResponseData = await reqMajorById(_id)
            if(result.status == 0){
                return result.data
            }else{
                return Promise.reject(new Error(result.msg))
            }
        },
        //更新专业
        async getMajorUpdate(data:majorInfoData){
            const result:majorResponseData = await reqMajorUpdate(data) 
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        },
        //删除专业
        async getMajorDelete(majorId:string){
            const result:majorResponseData = await reqMajorDelete(majorId)
            if (result.status == 0) {
                return 'ok'
            } else {
                return Promise.reject(new Error(result.msg))
            }
        }
    }
})
export default useMajorState