<template>
    <div>
      <el-form 
            :model="updateRole"
            style="width: 400px;"
            :rules="rules"
            label-width="100px"
            ref="roleFormRef"
            >
                <el-form-item label="角色名称" prop="name">
                    <el-input 
                    v-model="updateRole.name" 
                    placeholder="请输入角色名称" />
                </el-form-item>
            </el-form>
    </div>
     <el-tree
      :data="authList"
      show-checkbox
      node-key="index"
      :default-expand-all="true"
      :default-checked-keys="checkedKeys"
      @check-change="handleCheckChange"
    />
</template>
<script setup lang="ts">
import type { roleInfoData } from '@/api/role/type';
import menuList from '@/config/menuConfig';
import type { FormRules } from 'element-plus/lib/components/form/src/types.js';
import type { Tree } from 'element-plus/lib/components/tree-v2/src/types.js';
import { onMounted, reactive, ref } from 'vue';

//接受父组件传递过来的要编辑的角色对象
const props =defineProps(['role'])
//
let updateRole:roleInfoData = reactive({
    name:''
})
//表单数据校验
const rules = reactive<FormRules>({
    name:[{required: true,message:"请输入角色名称",trigger:"blur"}]
});
//树形控件元素数组
const authList =ref([]);
//定义函数改造menuList里面的每一个对象属性名称（title->label）
const getAuthNodes = (menuList: any)=>{
    return menuList.map((item:any)=>{
        if(!item.children){
            return{
                index:item.index,
                label:item.title,
            };
        }else{
            return{
                index:item.index,
                label:item.title,
                children:getAuthNodes(item.children)
            }
        }

    })
}
//树形控件勾选数组
const checkedKeys =ref<any[]>([])
//树形控件，选项点击事件回调
const handleCheckChange = (
    data: Tree,
    checked:boolean,
    indeterminate:boolean,)=>{
    
    if(checked){
    //@ts-ignore
        if(data.index != "/students" && checkedKeys.value.indexOf(data.index) == -1){
    //@ts-ignore
            checkedKeys.value.push(data.index)
        }
    }else{
    //@ts-ignore
        if(checkedKeys.value.indexOf(data.index) !=-1){
    //@ts-ignore
            checkedKeys.value.splice(checkedKeys.value.indexOf(data.index),1)
        }
    }
    console.log("checkedKeys",checkedKeys.value);
    
};
//为父组件提供数据
const getUpdateRole=()=>{
    updateRole.menus = checkedKeys.value
    return updateRole
}
//组件内部的数据和方法默认对外不公开，所以需要通过以下方法对外暴露
defineExpose({
    getUpdateRole
})
onMounted(()=>{
    updateRole=reactive({...props.role});
    authList.value = getAuthNodes(menuList);
    //
    checkedKeys.value=[...props.role.menus]
})
</script>

<style scoped>

</style>