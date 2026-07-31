<template>
    <div>
        <el-form 
        :inline="true" 
        style="margin: 20px 0;"
        :model="searchMap" 
        ref="searchFormRef">
            <el-form-item prop="teacher_id">
                <el-select 
                v-model="searchMap.teacher_id" 
                style="width: 200px;"
                placeholder="根据教师查询" >
                    <el-option 
                    v-for="item in teacherOptions"
                    :label="item.name" 
                    :value="item._id" 
                    :key="item._id"
                    />
                </el-select>
            </el-form-item>
            <el-form-item prop="manager_id">
                <el-select 
                v-model="searchMap.manager_id" 
                style="width: 200px;"
                placeholder="根据学管查询" >
                    <el-option 
                    v-for="item in manageOptions"
                    :label="item.name" 
                    :value="item._id" 
                    :key="item._id"
                    />
                </el-select>
            </el-form-item>
            <el-form-item>
                <el-button type="success" @click="searchData">查询</el-button>
                <el-button type="primary" @click="resetForm(searchFormRef)">重置</el-button>
                <el-button type="primary" @click="handleAdd">添加班级</el-button>
            </el-form-item>
        </el-form>

        <el-table :data="classes" style="width: 100%; height: 380px;">
            <el-table-column label="编号" type="index" width="100">
            </el-table-column>
            <el-table-column label="班级名称" prop="classname">
            </el-table-column>
            <el-table-column label="授课教师" prop="teacher_id" :formatter="formatTeacher">
            </el-table-column>
            <el-table-column label="学管" prop="manager_id" :formatter="formatManager">
            </el-table-column>
            <el-table-column label="操作">
                <template #default="scope">
                    <el-button size="small" @click="handleEdit(scope.row._id)">
                        编辑
                    </el-button>
                    <el-button size="small" type="danger" @click="handleDelete(scope.row._id)">
                        删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页 -->
        <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[5, 10, 15, 20]"
            layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
            @current-change="handleCurrentChange" />
        <!-- 添加/编辑弹窗 -->
        <el-dialog v-model="classFormVisible" title="添加/编辑班级" width="500">
            <el-form :model="updateClass" ref="classFormRef" :rules="rules" style="width: 400px;" label-width="100px"
                label-position="right">
                <el-form-item label="班级名称" prop="classname">
                    <el-input v-model="updateClass.classname" placeholder="请输入班级名称" />
                </el-form-item>
                <el-form-item label="授课教师" prop="teacher_id">
                    <el-select v-model="updateClass.teacher_id" placeholder="选择授课教师">
                        <el-option v-for="item in teacherOptions" :label="item.name" :value="item._id"
                            :key="item._id" />
                    </el-select>
                </el-form-item>
                <el-form-item label="学管" prop="manager_id">
                    <el-select v-model="updateClass.manager_id" placeholder="选择学管">
                        <el-option v-for="item in manageOptions" :label="item.name" :value="item._id" :key="item._id" />
                    </el-select>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary"
                        @click="updateClass._id == null ? addData(classFormRef) : updateData(classFormRef)">
                        确定
                    </el-button>
                    <el-button @click="classFormVisible = false">取消</el-button>

                </div>
            </template>
        </el-dialog>
    </div>
</template>
<script setup lang="ts">
import type { classInfoData, classResponseData } from '@/api/class/type';
import type { roleInfoData } from '@/api/role/type';
import type { userInfoData } from '@/api/user/type';
import useClassState from '@/store/modules/class';
import useRoleStore from '@/store/modules/role';
import useUserStore from '@/store/modules/user';
import { type FormRules, type FormInstance, ElMessageBox, ElMessage } from 'element-plus';

import { onMounted, reactive, ref } from 'vue';
const classes = ref<classInfoData[]>([])
const classStore = useClassState()
const userStore = useUserStore()
const roleStore = useRoleStore()
//查询表单ref对象
const searchFormRef = ref<FormInstance>()
//重置查询表单
const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
    getClasses()
}
//条件筛选确定事件
const searchData = ()=>{
    currentPage.value = 1
    getClasses()
}
//添加/编辑表单对话框是否显示
const classFormVisible = ref(false)
//添加/编辑表单数据收集对象
const updateClass = ref<classInfoData>({
    _id: null,
    classname: "",
    teacher_id: "",
    manager_id: ""
})
//表单ref对象
const classFormRef = ref<FormInstance>()
const rules = reactive<FormRules>({
    classname: [{ required: true, message: "请输入班级名称", trigger: "blur" }],
    teacher_id: [{ required: true, message: "请选择授课教师", trigger: "blur" }],
    manager_id: [{ required: true, message: "请选择学管", trigger: "blur" }]
})
const handleAdd = () => {
    classFormVisible.value = true;
    classFormRef.value?.resetFields()
    updateClass.value = {
        _id: null,
        classname: "",
        teacher_id: "",
        manager_id: ""
    }
};
const addData = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            classStore.getClassAdd(updateClass.value).then(() => {
                classFormVisible.value = false
                getClasses()
            })
        } else {
            console.log('error submit!')
        }
    })
}
const updateData = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            classStore.getClassUpdate(updateClass.value).then(() => {
                classFormVisible.value = false
                getClasses()
            })
        } else {
            console.log('error submit!')
        }
    })
}
//角色列表
const roleOptions = ref<roleInfoData[]>([])
//用户列表
const userOPtions = ref<userInfoData[]>([])
//角色为教师的_id
const teacher_role_id = ref<string>('')
//角色为学管的_id
const manager_role_id = ref<string>('')
//教师数组
const teacherOptions = ref<userInfoData[]>([])
//学管数组
const manageOptions = ref<userInfoData[]>([])
//获取所有角色
const getRoleList = () => {
    roleStore.roleList().then(() => {
        roleOptions.value = roleStore.roles
        //变量所有角色，将教师的_id和学管的_id分别存储
        roleOptions.value.forEach(item => {
            if (item.name == '教师') {
                teacher_role_id.value = item._id as string
            } else if (item.name == '学管') {
                manager_role_id.value = item._id as string
            }
        });
    })
}
//获取所有用户
const getUserList = () => {
    userStore.getUserAll().then(() => {
        userOPtions.value = userStore.users
        //循环遍历所有用户，将教师和学管分别存储到数组中
        userOPtions.value.forEach(item => {
            //如果当前被循环遍历到的用户是教师，就存储到教师数组中
            //
            if (item.role_id == teacher_role_id.value) {
                teacherOptions.value.push(item)
            } else if (item.role_id == manager_role_id.value) {
                manageOptions.value.push(item)
            }
        })
    })
}
//
const formatTeacher = (_row: any, _colum: any, cellValue: string) => {
    let teacher = teacherOptions.value.find(item => item._id == cellValue)
    return teacher?.name
}
//格式化学管数据
const formatManager = (_row: any, _colum: any, cellValue: string) => {
    let manager = manageOptions.value.find(item => item._id == cellValue)
    return manager?.name
}


//
const handleEdit = (_id: string) => {
    handleAdd()
    classStore.getClassById(_id).then((response) => {
        updateClass.value = response as classInfoData
        getClasses()
    })
}
const handleDelete = (_id: string) => {
    ElMessageBox.confirm(
        '确定删除这个班级数据?',
        '警告',
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(() => {
            classStore.getClassDelete(_id).then(() => {
                ElMessage({
                    type: 'success',
                    message: '删除成功！',
                })
            }
            );
            getClasses()
        })
        .catch(() => {

        })
}
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)
const handleSizeChange = (val: number) => {
    pageSize.value = val
    getClasses()
}
const handleCurrentChange = (val: number) => {
    currentPage.value = val
    getClasses()
}
const searchMap = reactive({
    teacher_id: '',
    manager_id: ''
})
//
const getClasses = () => {
    classStore.getClassList({ page: currentPage.value, size: pageSize.value, searchMap }).then(response => {
        classes.value = classStore.classes
        total.value = response?.total as number
    })
}
onMounted(() => {
    getClasses()
    getRoleList()
    getUserList()
})
</script>