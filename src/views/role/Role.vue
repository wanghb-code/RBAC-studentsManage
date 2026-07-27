<template>
    <div>
        <div>
            <el-button type="primary" @click="handleAdd">创建角色</el-button>
            <el-button type="primary" :disabled="currentRow==null?true:false" @click="roleAuthVisible=true">设置角色权限</el-button>
        </div>
        <el-table :data="roleList" height="380" style="width: 100%" highlight-current-row @current-change="handleCurrentChange">
            <el-table-column prop="name" label="角色名称" />
            <el-table-column prop="create_time" label="创建时间" :formatter="resetDate" />
            <el-table-column prop="auth_name" label="授权人" />
            <el-table-column prop="auth_time" label="授权时间" :formatter="resetDate"/>
        </el-table>
        <!-- 创建角色对话框 -->
        <el-dialog v-model="dialogFormVisible" title="创建角色" width="500">
            <el-form 
            :model="role"
            style="width: 400px;"
            :rules="rules"
            label-width="100px"
            ref="roleFormRef"
            >
                <el-form-item label="角色名称" prop="name">
                    <el-input 
                    v-model="role.name" 
                    placeholder="请输入角色名称" />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary" @click="addData(roleFormRef)">确定</el-button>
                    <el-button type="primary" @click="dialogFormVisible = false">
                        取消
                    </el-button>
                </div>
            </template>
        </el-dialog>
         <!-- 创建角色权限对话框 -->
        <el-dialog v-model="roleAuthVisible" title="设置角色权限" width="500">
           <Auth :role="currentRow" ref="authRef" v-if="roleAuthVisible"></Auth>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary" @click="updateData()">确定</el-button>
                    <el-button type="primary" @click="roleAuthVisible = false">
                        取消
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>
<script setup lang="ts">
import { formateDate } from "@/utils/dateUtils.ts";
import Auth from "./components/Auth.vue";
import { onMounted, reactive, ref } from "vue";
import useRoleStore from "@/store/modules/role";
import type { roleInfoData } from "@/api/role/type";
import type { FormInstance, FormRules } from "element-plus";
import useUserStore from "@/store/modules/user.ts";
const roleStore = useRoleStore()
// import useRoleStore from "@/store/modules/role";
//记录当前被点击的表格行
const currentRow = ref<roleInfoData|null>(null)
//表格被点击事件回调
const handleCurrentChange = (val: roleInfoData)=>{
    currentRow.value = val
};
const userStore = useUserStore()
//设置角色权限对话框是否显示
const roleAuthVisible = ref(false)
//
const authRef = ref()
//格式化时间
const resetDate =(_row:any,_column:any,cellValue:any,_index:number)=>{
    return formateDate(cellValue)
}
//更新角色数据
const updateData = ()=>{
    const newRole = authRef.value.getUpdateRole()
    //@ts-ignore
    currentRow.value.name = newRole.name
    //@ts-ignore
    currentRow.value.menus = newRole.menus
    //@ts-ignore
    currentRow.value.auth_name = userStore.user.username
    //@ts-ignore
    //发送请求更新角色数据
    roleStore.updateRole(currentRow.value).then(()=>{
        roleAuthVisible.value = false
        getRoleList()
    })
}
//打开创建角色对话框
const handleAdd = ()=>{
    dialogFormVisible.value = true
}
//创建角色对话框是否显示
const dialogFormVisible =ref(false);
//表单数据收集对象
const role = reactive({
    name:"",
});
//表单ref对象（el-form这个组件的对象）
const roleFormRef = ref<FormInstance>()
//表单数据校验规则
const rules = reactive<FormRules>({
    name:[{required: true,message:"请输入角色名称",trigger:"blur"}]
});
//确定按钮点击事件回调
const addData = (formEl:FormInstance | undefined)=>{
    if(!formEl) return;
    formEl.validate((valid)=>{
        if(valid){
            roleStore.addRole(role).then(()=>{
                //关闭添加角色对话框
                dialogFormVisible.value = false;
                //重新获取角色列表
                getRoleList()
            })
        }else{
            console.log('错误提交');  
        }
    })
}
//
const roleList = ref<roleInfoData[]>([]);
//
const getRoleList = () => {
    roleStore.roleList().then(() => {
        roleList.value = roleStore.roles
    })
}
onMounted(() => {
    getRoleList()
})
</script>
