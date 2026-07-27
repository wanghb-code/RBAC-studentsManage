<template>
    <div>
        <el-table :data="users" style="width: 100%;" height="380px" border>
            <el-table-column type="index" width="60" label="序号" />
            <el-table-column prop="username" label="用户名" />
            <el-table-column prop="name" label="姓名" />
            <el-table-column prop="phone" label="电话号码" />
            <el-table-column prop="create_time" label="创建时间" />
            <el-table-column prop="role_id" label="所属角色" />
            <el-table-column label="操作">
                <template #default="scope">
                    <el-button size="small" @click="handleEdit(scope.row_id)">编辑</el-button>
                    <el-button size="small" type="danger" @click="handleDelete(scope.row_id)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页控件 -->
        <el-pagination 
        v-model:current-page="currentPage" 
        v-model:page-size="pageSize"
        :page-sizes="[5, 10, 15, 20]" 
        layout="total, sizes, prev, pager, next, jumper" 
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange" />
    </div>
</template>
<script setup lang="ts">
import type { userInfoData } from '@/api/user/type';
import {ref} from "vue";

const handleEdit = (_id:string)=>{
    console.log("编辑",_id);
    
}
const handleDelete = (_id:string)=>{
    console.log('删除',_id);
    
}
//当前显示页码
const currentPage = ref(1)
//每页显示多少条数据
const pageSize = ref(5)
//总数据条数
const total = ref(0)
//每页显示多少条数据变化事件
const handleSizeChange = (val:number)=>{
    pageSize.value = val
}
//页面改变事件
const handleCurrentChange = (val:number)=>{
    currentPage.value = val
}
//用户数据列表
const users = ref<userInfoData[]>([])
</script>