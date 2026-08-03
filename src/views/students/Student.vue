<template>
    <div>
        <el-form :inline="true" style="margin: 20px 0;" :model="searchMap" ref="searchFormRef">
            <el-form-item props="name">
                <el-input v-model="searchMap.name" placeholder="根据姓名查询" />
            </el-form-item>
            <el-form-item prop="direction" style="width: 150px;">
                <el-select v-model="searchMap.direction" placeholder="根据学习方向查询">
                    <el-option v-for="item in directionOptions" :label="item.name" :value="item._id" :key="item._id" />
                </el-select>
            </el-form-item>
            <el-form-item prop="class" style="width: 150px;">
                <el-select v-model="searchMap.class" placeholder="根据班级查询">
                    <el-option v-for="item in classOpitions" :label="item.classname" :value="item._id"
                        :key="item._id" />
                </el-select>
            </el-form-item>
            <el-form-item prop="teacher_id" style="width: 150px;">
                <el-select v-model="searchMap.teacher_id" placeholder="根据授课教师查询">
                    <el-option v-for="item in teacherOptions" :label="item.name" :value="item._id" :key="item._id" />
                </el-select>
            </el-form-item>
            <el-form-item prop="manager_id" style="width: 150px;">
                <el-select v-model="searchMap.manager_id" placeholder="根据授课教师查询">
                    <el-option v-for="item in manageOptions" :label="item.name" :value="item._id" :key="item._id" />
                </el-select>
            </el-form-item>
            <el-form-item>
                <el-button type="success" @click="searchData">查询</el-button>
                <el-button type="primary" @click="resetForm(searchFormRef)">重置</el-button>
                <el-button type="primary" @click="handleAdd">添加学生</el-button>
            </el-form-item>
        </el-form>

        <el-table :data="students" :border="true" style="width: 100%;height: 380px;">
            <el-table-column type="expand">
                <template #default="props">
                    <div m="4" style="padding: 0 30px;">
                        <p m="t-0 b-2">学生姓名: {{ props.row.name }}</p>
                        <p m="t-0 b-2">性别: {{ dataFilter(props.row.gender, genderOpitions) }}</p>
                        <p m="t-0 b-2">学校: {{ props.row.school }}</p>
                        <p m="t-0 b-2">专业: {{ props.row.major }}</p>
                        <p m="t-0 b-2">年级: {{ dataFilter(props.row.grade, gradeOptions) }}</p>
                        <p m="t-0 b-2">学历: {{ dataFilter(props.row.education, educationOptions) }}</p>
                        <p m="t-0 b-2">学习方向: {{ dataFilter(props.row.direction, directionOptions) }}</p>
                        <p m="t-0 b-2">身份证号码: {{ props.row.id_number }}</p>
                        <p m="t-0 b-2">电话号码: {{ props.row.phone }}</p>
                        <p m="t-0 b-2">家长姓名: {{ props.row.parent }}</p>
                        <p m="t-0 b-2">家长联系电话: {{ props.row.parent_phone }}</p>
                        <p m="t-0 b-2">家庭住址: {{ props.row.address }}</p>
                        <p m="t-0 b-2">QQ号码: {{ props.row.qq }}</p>
                        <p m="t-0 b-2">所在班级: {{ classFilter(props.row.class, classOpitions) }}</p>
                        <p m="t-0 b-2">入学时间: {{ props.row.admission_date }}</p>
                        <p m="t-0 b-2">教师id: {{ dataFilter(props.row.teacher_id, teacherOptions) }}</p>
                        <p m="t-0 b-2">学管id: {{ dataFilter(props.row.manager_id, manageOptions) }}</p>
                        <p m="t-0 b-2">照片数组: <el-image v-for="(item, index) in props.row.pictures" :key="index"
                                style="width: 200px; height: 200px; margin-right: 5px;"
                                :src="baseApi + '/upload/' + item" :max-scale="7" :min-scale="0.2"
                                :preview-src-list="getScrList(props.row.pictures)" show-progress :initial-index="0" />
                        </p>
                        <p m="t-0 b-2">备注信息: <span v-html="props.row.note"></span></p>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="序号" type="index" width="80px" />
            <el-table-column label="学生姓名" prop="name" width="100px" />
            <el-table-column label="性别" prop="gender" width="60px">
                <template #default="scope">
                    {{ dataFilter(scope.row.gender, genderOpitions) }}
                </template>
            </el-table-column>
            <el-table-column label="学习方向" prop="direction">
                <template #default="scope">
                    {{ dataFilter(scope.row.direction, directionOptions) }}
                </template>

            </el-table-column>
            <el-table-column label="电话号码" prop="phone" />
            <el-table-column label="所在班级" prop="class">
                <template #default="scope">
                    {{ classFilter(scope.row.class, classOpitions) }}
                </template>
            </el-table-column>
            <el-table-column label="授课教师" prop="teacher_id" width="100px">
                <template #default="scope">
                    {{ dataFilter(scope.row.teacher_id, teacherOptions) }}
                </template>
            </el-table-column>
            <el-table-column label="学管" prop="manager_id" width="100px">
                <template #default="scope">
                    {{ dataFilter(scope.row.manager_id, manageOptions) }}
                </template>
            </el-table-column>
            <el-table-column label="入学时间" prop="admission_date" />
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
        <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[1, 5, 10, 15]"
            layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
            @current-change="handleCurrentChange" />
    </div>
</template>
<script setup lang="ts">
const baseApi = import.meta.env.VITE_APP_BASE_API
//处理大图片显示地址数组
const getScrList = (imgList: string[]) => {
    return imgList.map(item => baseApi + "/upload/" + item)
}
import type { classInfoData } from '@/api/class/type';
import type { roleInfoData } from '@/api/role/type';
import type { schoolInfoData } from '@/api/school/type';
import type { userInfoData } from '@/api/user/type';
import useClassState from '@/store/modules/class';
import useRoleStore from '@/store/modules/role';
import useStudentStore from '@/store/modules/student';
import useUserStore from '@/store/modules/user';
import { ElMessage, ElMessageBox, type FormInstance } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
const classStore = useClassState()
const roleStore = useRoleStore()
const userStore = useUserStore();
const studentStore = useStudentStore()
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
//班级列表
const classOpitions = ref<classInfoData[]>([])
//性别/年纪/学历/学习方向数据类型
interface FilterData {
    _id: string;
    name: string;
}
//性别列表
const genderOpitions = ref<FilterData[]>([
    { _id: "0", name: "男" },
    { _id: "1", name: "女" },
])
//年级列表
const gradeOptions = ref<FilterData[]>([
    { _id: "1", name: "大一" },
    { _id: "2", name: "大二" },
    { _id: "3", name: "大三" },
    { _id: "4", name: "大四" },
    { _id: "5", name: "在读研究生" }

]);
//学历列表
const educationOptions = ref<FilterData[]>([
    { _id: "1", name: "专科" },
    { _id: "2", name: "本科" },
    { _id: "3", name: "硕士" },
    { _id: "4", name: "社会" }
]);
//学习方向
const directionOptions = ref<FilterData[]>([
    { _id: "1", name: "Web前端" },
    { _id: "2", name: "Java" },
    { _id: "3", name: "C/C++" },
    { _id: "4", name: "直播电商" }
])

//获取所有角色
const getRoleList = () => {
    return new Promise((resolve) => {
        if (roleStore.roles.length) {
            roleOptions.value = roleStore.roles
            //变量所有角色，将教师的_id和学管的_id分别存储
            roleOptions.value.forEach(item => {
                if (item.name == '教师') {
                    teacher_role_id.value = item._id as string
                } else if (item.name == '学管') {
                    manager_role_id.value = item._id as string
                }
            });
            resolve(true)
        } else {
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
            });
            resolve(true)
        }
    })

}
//获取所有用户
const getUserList = () => {
    return new Promise((resolve) => {
        if (userStore.users.length) {
            userOPtions.value = userStore.users;
            //循环遍历所有用户，将教师和学管分别存储到数组中
            userOPtions.value.forEach(item => {
                //如果当前被循环遍历到的用户是教师，就存储到教师数组中
                //
                if (item.role_id == teacher_role_id.value) {
                    teacherOptions.value.push(item)
                } else if (item.role_id == manager_role_id.value) {
                    manageOptions.value.push(item)
                }
            });
            resolve(true);
        } else {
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
            });
            resolve(true);
        }
    })

}
//获取班级列表
const getClassList = () => {
    return new Promise((resolve) => {
        if (classStore.classes.length) {
            classOpitions.value = classStore.classes;
            resolve(true);
        } else {
            classStore.getClassAll().then(() => {
                classOpitions.value = classStore.classes
            });
            resolve(true);
        }
    })
}
//格式化
const dataFilter = (_id: string, options: any) => {
    //@ts-ignore
    const obj = options.find((item) => item._id == _id);
    return obj ? obj.name : ''
}
//格式化学管数据
const classFilter = (_id: string, options: any) => {
    //@ts-ignore
    const obj = options.find((item) => item._id == _id);
    return obj ? obj.classname : ''
}

const students = ref<schoolInfoData[]>([])
const handleEdit = (_id: string) => {
    $router.push(`/student/update/${_id}`)
}
const handleDelete = (_id: string) => {
    ElMessageBox.confirm(
        '确定要删除此条数据吗?',
        '警告',
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
        }
    )
        .then(() => {
            studentStore.getStudentDelete(_id).then(() => {
                ElMessage({
                    type: 'success',
                    message: '删除成功！',
                })
                getStudents()
            })

        })
        .catch(() => {
        })
}


const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)
const searchMap = reactive({
    name: '',
    class: '',
    direction: '',
    teacher_id: "",
    manager_id: ''
})
const handleSizeChange = (val: number) => {
    pageSize.value = val
    getStudents()
}
const handleCurrentChange = (val: number) => {
    currentPage.value = val
    getStudents()
}
const getStudents = () => {
    studentStore.getStudentList({ page: currentPage.value, size: pageSize.value, searchMap }).then(response => {
        students.value = studentStore.students
        total.value = response?.total as number
    })
}
const searchData = () => {
    currentPage.value = 1;
    getStudents();
};
//引入路由器对象
import { useRouter } from 'vue-router';
const $router = useRouter()
const handleAdd = () => {
    $router.push("/student/update/-1")
};
const searchFormRef = ref<FormInstance>()
const resetForm = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.resetFields()
    getStudents()
}
onMounted(() => {
    getRoleList().then(() => {
        getUserList().then(() => {
            getClassList().then(() => {
                getStudents();
            });
        });
    });
})
</script>