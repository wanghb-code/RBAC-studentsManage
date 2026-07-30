<template>
    <div>
        <el-button type="primary" style="margin: 10px;" @click="handleAdd">添加用户</el-button>
    </div>
    <div>
        <el-table :data="users" style="width: 100%;" height="380px" border>
            <el-table-column type="index" width="60" label="序号" />
            <el-table-column prop="username" label="用户名" />
            <el-table-column prop="name" label="姓名" />
            <el-table-column prop="phone" label="电话号码" />
            <el-table-column prop="create_time" label="创建时间" :formatter="resetDate" />
            <el-table-column prop="role_id" label="所属角色" :formatter="formateRole" />
            <el-table-column label="操作">
                <template #default="scope">
                    <el-button size="small" @click="handleEdit(scope.row._id)">编辑</el-button>
                    <el-button size="small" type="danger" @click="handleDelete(scope.row._id)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页控件 -->
        <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[5, 10, 15, 20]"
            layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
            @current-change="handleCurrentChange" />
    </div>
    <!-- 添加用户对话框 -->
    <el-dialog v-model="userFormVisible" title="添加/编辑" width="500">
        <el-form :model="user" ref="userFormRef" label-width="100" label-position="right" style="width: 400px;"
            :rules="rules">
            <el-form-item label="用户名" prop="username">
                <el-input v-model="user.username" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
                <el-input v-model="user.password" />
            </el-form-item>
            <el-form-item label="姓名" prop="name">
                <el-input v-model="user.name" />
            </el-form-item>
            <el-form-item label="所属角色" prop="role_id">
                <el-select v-model="user.role_id" placeholder="请点击选择">
                    <el-option v-for="item in roleOptions" :label="item.name" :value="item._id" :key="item._id" />
                </el-select>
            </el-form-item>
            <el-form-item label="电话号码" prop="phone">
                <el-input v-model="user.phone" />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button type="primary"
                    @click="user._id == null ? addData(userFormRef) : updateData(userFormRef)">确定</el-button>
                <el-button @click="userFormVisible = false">
                    取消
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import type { userInfoData } from '@/api/user/type';
import { onMounted, reactive, ref } from "vue";
//引入格式化日期方法
import { formateDate } from '@/utils/dateUtils';
//
import useUserStore from '@/store/modules/user';
import type { roleInfoData } from '@/api/role/type';
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus';

const userStore = useUserStore()
//添加/编辑用户对话框是否显示
const userFormVisible = ref(false);
//表单ref对象
const userFormRef = ref<FormInstance>()
//打开添加用户对话框
const handleAdd = () => {
    userFormVisible.value = true
    userFormRef.value?.resetFields()
    user.value._id = null
}
//添加/编辑用户表单数据收集对象
const user = ref<userInfoData>({
    _id: null,
    username: '',
    password: '',
    name: '',
    role_id: '',
    phone: ''
})

//自定义校验规则，出来账号的校验
const validateUserName = (rule: any, value: any, callback: any) => {
    value = value.trim()
    const length = value.lengrh;
    const usernameReg = /^[a-zA-Z0-9_]+$/
    if (value === '') {
        callback(new Error("请输入账号"))
    } else if (length < 4 || length > 12) {
        callback(new Error("请输入4~12位之间的账号"))
    } else if (!usernameReg.test(value)) {
        callback(new Error("账号只能由英文字母，数字或下划线组成"))
    } else {
        callback()
    }
}
//
const validatePhone = (rule: any, value: any, callback: any) => {
    value = value.trim()
    const phoneRef = /^[1](([3][0-9])|([4][0,1,4-9])|([5][0-3,5-9])|([6][2,5-7])|([7][0-8])|([8][0-9])|([9][0-3,5-9]))[0-9]{8}$/;
    if (value === '') {
        callback(new Error("请输入手机号"))
    } else if (!phoneRef.test(value)) {
        callback(new Error("请输入正确的手机号码"))
    } else {
        callback()
    }
}



//表单校验规则对象
const rules = reactive<FormRules>({
    username: [
        { required: true, validator: validateUserName, trigger: ['blur'] }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 4, message: '密码长度不小于4位', trigger: 'change' },
    ],
    name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
    role_id: [{ required: true, message: '请选择角色', trigger: 'blur' }]
    ,
    phone: [{ required: true, validator: validatePhone, trigger: ['blur', 'change'] }]
})


//添加按钮点击事件回调


const addData = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            userStore.addUser(user.value).then(() => {
                userFormVisible.value = false
                getUserList()
            })
        } else {
            console.log('error submit!')
        }
    })
}
//
const updateData = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            userStore.Updateuser(user.value).then(() => {
                userFormVisible.value = false
                getUserList()
            })
              
        } else {
            console.log('error submit!')
        }
    })
}

//
const handleEdit = (_id: string) => {

    handleAdd()
    userStore.getUserById(_id).then((data) => {
        user.value = data as userInfoData
        // console.log(data);

    })

}
const handleDelete = (_id: string) => {
    ElMessageBox.confirm(
        '确定删除这条数据?',
        '警告',
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(() => {
            userStore.deleteuser(_id).then(() => {
                getUserList()
            }
            )
        })
        .catch(() => {

        })

}
//当前显示页码
const currentPage = ref(1)
//每页显示多少条数据
const pageSize = ref(5)
//总数据条数
const total = ref(0)
//每页显示多少条数据变化事件
const handleSizeChange = (val: number) => {
    pageSize.value = val
    getUserList()
}
//页面改变事件
const handleCurrentChange = (val: number) => {
    currentPage.value = val
    getUserList()
}
//用户数据列表
const users = ref<userInfoData[]>([])
//角色列表数据
const roleOptions = ref<roleInfoData[]>([])
//获取用户列表
const getUserList = () => {
    userStore.getUserList({ page: currentPage.value, size: pageSize.value }).then(response => {
        users.value = userStore.users
        total.value = response?.total as number
        roleOptions.value = response?.roles as roleInfoData[]
    })
}
//格式化创建时间数据
const resetDate = (row: any, cloum: any, cellValue: number) => {
    return formateDate(cellValue)
}
//格式化角色名称
const formateRole = (row: any, cloum: any, cellValue: string) => {
    let role = roleOptions.value.find(item => item._id == cellValue)
    return role?.name
}
onMounted(() => {
    getUserList()
})
</script>