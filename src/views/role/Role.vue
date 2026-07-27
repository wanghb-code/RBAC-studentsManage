<template>
    <div>
        <el-table :data="roleList" height="380" style="width: 100%">
            <el-table-column prop="name" label="角色名称"  />
            <el-table-column prop="create_time" label="创建时间"  />
            <el-table-column prop="auth_name" label="授权人" />
            <el-table-column prop="auth_time" label="授权时间" />
        </el-table>
    </div>
</template>
<script setup lang="ts">
    import { onMounted, ref } from "vue";
    import useRoleStore from "@/store/modules/role";
import type { roleInfoData } from "@/api/role/type";
    const roleStore = useRoleStore()
    const roleList = ref<roleInfoData[]>([]);
    //
    const getRoleList = () =>{
        roleStore.roleList().then(()=>{
            roleList.value = roleStore.roles
        })
    }
    onMounted(()=>{
        getRoleList()
    })
</script>



