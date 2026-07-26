<template>
    <div class="header">
        <a href="#">
            <img src="@/assets/vite.svg" width="25px" class="logo" />
            <span class="title">RBAC学员管理系统</span>
        </a>

        <el-dropdown class="el-dropdowm" @command="handleCommand" trigger="click">
            <span class="el-dropdown-link">{{ useStore.user.username }}<el-icon class="el-icon--right"><arrow-down /></el-icon></span>
            <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item command="a">修改密码</el-dropdown-item>
                    <el-dropdown-item command="b">退出登录</el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>
        <span class="date">{{ currentTime }} |</span>
    </div>
</template>
<script setup lang="ts">
import { formateTime } from "@/utils/dateUtils";
import { ElMessage } from "element-plus";
import { onMounted, ref } from "vue";
import useUserStore from "@/store/modules/user";
const useStore = useUserStore()
const currentTime = ref('');
const getTime = () => {
    setInterval(() => {
        currentTime.value = formateTime(Date.now())
    }, 1000)
}
onMounted(() => {
    getTime()
})

const handleCommand = (command: string | number | object) => {
    switch (command) {
        case 'a':
            ElMessage(`修改密码`)
            break;
        case 'b':
            ElMessage(`退出登录`)
            break;
        default:
            break;
    }
}
</script>

<style scoped>
    .title{
        position: absolute;
        color: white;
    }
    .logo{
        vertical-align: middle;
        padding: 0 10px 0 40px;
    }
    .el-dropdowm{
        float: right;
        margin-right: 40px;
        height: 50px;
        line-height: 50px;
    }
    .el-dropdown-link{
        cursor: pointer;
        color: #fff;
    }
    .date{
        float: right;
        color: #fff;
        margin-right: 50px;
    }
</style>