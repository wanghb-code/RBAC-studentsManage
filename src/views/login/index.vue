<template>
    <div class="login-container" :style="{ backgroundImage: `url(${bgImg})` }">
        <el-form ref="ruleFormRef" class="login-form" :model="ruleForm" :rules="rules" label-width="80px">
            <h2 style="text-align: center;">登录</h2>
            <el-form-item label="账号" prop="username">
                <el-input v-model="ruleForm.username" placeholder="请输入账号" />
            </el-form-item>
            <el-form-item label="密码" prop="password">
                <el-input v-model="ruleForm.password" placeholder="请输入密码" type="password" />
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="submitForm(ruleFormRef)">
                    登录
                </el-button>
            </el-form-item>
        </el-form>
    </div>
</template>


<script lang='ts' setup>
import { ElNotification, type FormInstance, type FormRules } from "element-plus";
import { reactive, ref } from "vue";
//
import useUserStore from "@/store/modules/user";
const userStore = useUserStore();
//
import { useRouter } from "vue-router";
const $router = useRouter()
import bgImg from "../../assets/bg1.png";

const ruleFormRef = ref()
const ruleForm = reactive({
    username: '',
    password: ''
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

const rules = reactive<FormRules>({
    username:[
        {required:true,validator:validateUserName,trigger:['blur','change']}
    ],
    password:[
        {required:true,message:'请输入密码',trigger:'blur'},
        {min:4,message:'密码长度不小于4位',trigger:'change'},
    ]
})


const submitForm = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    await formEl.validate(async(valid, fields) => {
        if (valid) {
            try{
                await userStore.userLogin(ruleForm);
                ElNotification({
                    title:'success',
                    message:'登陆成功',
                    type:'success',
                });
                //
                $router.replace("/")
            }catch(error){
                 ElNotification({
                    title:'警告',
                    message:(error as Error).message,
                    type:'error',
                });
                //
            }
        } else {
            console.log('error submit!', fields)
        }
    })
}

</script>

<style scoped>
.login-container {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    overflow: hidden;
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
}

.login-form {
    width: 350px;
    margin: 160px auto;
    background-color: rgba(255, 255, 255, 0.8);
    padding: 30px;
    border-radius: 20px;
}
</style>