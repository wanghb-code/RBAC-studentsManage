<template>
    <div class="header">
        <a href="#">
            <img src="@/assets/vite.svg" width="25px" class="logo" />
            <span class="title">RBAC学员管理系统</span>
        </a>

        <el-dropdown class="el-dropdowm" @command="handleCommand" trigger="click">
            <span class="el-dropdown-link">{{ useStore.user?.username }}<el-icon
                    class="el-icon--right"><arrow-down /></el-icon></span>
            <template #dropdown>
                <el-dropdown-menu>
                    <el-dropdown-item command="a">修改密码</el-dropdown-item>
                    <el-dropdown-item command="b">退出登录</el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>
        <span class="date">{{ currentTime }} |</span>

        <el-dialog v-model="dialogFormVisible" title="修改密码" width="500">
            <el-form :model="userForm" :rules="rules" ref="userFormRef" label-width="100px" label-position="right"
                style="width: 400px;">
                <el-form-item label="原始密码" prop="oldPass">
                    <el-input v-model="userForm.oldPass" type="password" />
                </el-form-item>
                <el-form-item label="新密码" prop="Pass">
                    <el-input v-model="userForm.pass" type="password" />
                </el-form-item>
                <el-form-item label="确认密码" prop="checkPass">
                    <el-input v-model="userForm.checkPass" type="password" />
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button type="primary" @click="onSubmit(userFormRef)">
                        确定
                    </el-button>
                </div>
            </template>
        </el-dialog>


    </div>
</template>
<script setup lang="ts">
import { formateTime } from "@/utils/dateUtils";
import { ElMessage, ElNotification, type FormInstance, type FormRules } from "element-plus";
import { onMounted, reactive, ref, nextTick } from "vue";
import useUserStore from "@/store/modules/user";
import { useRouter } from "vue-router";
import { reqCheckPwd, reqUpdatePwd } from "@/api/user";
const $router = useRouter()
const useStore = useUserStore()
//、
const dialogFormVisible = ref(false);
//
const userFormRef = ref<FormInstance>()
//
const userForm = reactive({
    oldPass: "",
    pass: "",
    checkPass: "",
})


//自定义校验规则-校验密码是否正确
const validateOldPass = (_rule: any, value: any, callback: any) => {
    reqCheckPwd({
        userId: useStore.user?._id as string,
        password: value
    }).then((response) => {
        //
        if (response.status == 0) {
            callback();
        } else {
            callback(new Error(response.msg))
        }
    });
};
//自定义校验规则-确认密码是否和新密码一致
const validateCheckPass = (_rule: any, value: any, callback: any) => {
    if (value === '') {
        callback(new Error('请输入确认密码'))
    } else if (value !== userForm.pass) {
        callback(new Error("两次密码输入不一致"))
    } else {
        callback()
    }
}
//点击确认按钮的事件回调
const onSubmit = (formEl: FormInstance | undefined) => {
    if (!formEl) return;
    formEl.validate((valid) => {
        if (valid) {
            //
            reqUpdatePwd({
                userId: useStore.user?._id as string,
                password: userForm.pass,
            }).then((response) => {
                //修改成功
                if (response.status == 0) {
                    ElNotification({
                        title: '警告',
                        message: '修改密码后，需重新登录',
                        type: 'warning',
                    });
                    dialogFormVisible.value = false;
                    handleLogout();
                }
            })
        } else {
            console.log('error submit');

        }
    })
};
//表单数据校验规则
const rules = reactive<FormRules>({
    oldPass: [
        { required: true, validator: validateOldPass, trigger: "blur" }
    ],
    pass: [
        { required: true, message: "请输入密码", trigger: "blur" },
        { min: 4, message: "密码长度需大于等于4位", trigger: "blur" }
    ],
    checkPass: [
        { required: true, validator: validateCheckPass, trigger: "change" }
    ],
})
//

const handlePwd = () => {
    dialogFormVisible.value = true
    //
    nextTick(() => {
        userFormRef.value?.resetFields
    })
}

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
            handlePwd()
            break;
        case 'b':
            handleLogout()
            break;
        default:
            break;
    }
}
//
const handleLogout = () => {
    useStore.removeUser()
    if (!useStore.user.username) {
        $router.replace("/login")
    }
}
</script>

<style scoped>
.title {
    position: absolute;
    color: white;
}

.logo {
    vertical-align: middle;
    padding: 0 10px 0 40px;
}

.el-dropdowm {
    float: right;
    margin-right: 40px;
    height: 50px;
    line-height: 50px;
}

.el-dropdown-link {
    cursor: pointer;
    color: #fff;
}

.date {
    float: right;
    color: #fff;
    margin-right: 50px;
}
</style>