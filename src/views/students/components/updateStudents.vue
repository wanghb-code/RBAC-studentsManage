<template>
    <div>
        <el-form ref="studentFormRef" :model="updateStudent" :rules="rules" label-width="100px" label-position="right"
            style="width: 100%;height: 100%;">
            <el-form-item label="姓名" prop="name">
                <el-input v-model="updateStudent.name" />
            </el-form-item>
            <el-form-item label="性别" prop="gender">
                <el-select v-model="updateStudent.gender" placeholder="请点击选择">
                    <el-option v-for="item in genderOpitions" :key="item._id" :value="item._id"
                        :label="item.name"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="学校" prop="school">
                <el-autocomplete v-model="updateStudent.school" :fetch-suggestions="querySearchSchool" clearable
                    class="w-50" placeholder="请输入学校" />
            </el-form-item>
            <el-form-item label="专业" prop="major">
                <el-autocomplete v-model="updateStudent.major" :fetch-suggestions="querySearchMajor" clearable
                    class="w-50" placeholder="请输入专业" />
            </el-form-item>
            <el-form-item label="年级" prop="grade">
                <el-select v-model="updateStudent.grade" placeholder="请点击选择">
                    <el-option v-for="item in gradeOptions" :key="item._id" :value="item._id"
                        :label="item.name"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="学历" prop="education">
                <el-select v-model="updateStudent.education" placeholder="请点击选择">
                    <el-option v-for="item in educationOptions" :key="item._id" :value="item._id"
                        :label="item.name"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="学习方向" prop="direction">
                <el-select v-model="updateStudent.direction" placeholder="请点击选择">
                    <el-option v-for="item in directionOptions" :key="item._id" :value="item._id"
                        :label="item.name"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="身份号码" prop="id_number">
                <el-input v-model="updateStudent.id_number" />
            </el-form-item>
            <el-form-item label="电话号码" prop="phone">
                <el-input v-model="updateStudent.phone" />
            </el-form-item>
            <el-form-item label="家长姓名" prop="parent">
                <el-input v-model="updateStudent.parent" />
            </el-form-item>
            <el-form-item label="家长联系电话" prop="parent_phone">
                <el-input v-model="updateStudent.parent_phone" />
            </el-form-item>
            <el-form-item label="家庭住址" prop="address">
                <el-input v-model="updateStudent.address" />
            </el-form-item>
            <el-form-item label="QQ号码" prop="qq">
                <el-input v-model="updateStudent.qq" />
            </el-form-item>
            <el-form-item label="所在班级" prop="class">
                <el-select v-model="updateStudent.class" placeholder="请点击选择">
                    <el-option v-for="item in classOpitions" :key="item._id" :value="item._id"
                        :label="item.classname"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="入学时间" prop="admission_date">

                <el-date-picker v-model="updateStudent.admission_date" type="date" placeholder="请点击选择"
                    value-format="YYYY-MM-DD" />
            </el-form-item>
            <el-form-item label="授课教师" prop="teacher_id">

                <el-select v-model="updateStudent.teacher_id" placeholder="请点击选择">
                    <el-option v-for="item in teacherOptions" :key="item._id" :value="item._id"
                        :label="item.name"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="学管" prop="manager_id">
                <el-select v-model="updateStudent.manager_id" placeholder="请点击选择">
                    <el-option v-for="item in manageOptions" :key="item._id" :value="item._id"
                        :label="item.name"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="照片" prop="pictures">
                <el-upload :action="baseApi + '/manage/img/upload'"
                 list-type="picture-card"
                 :auto-upload="true"
                 :on-change="handleChange"
                 accept="image/*"
                 name="image"
                 :file-list="fileList"
                 >
                    <el-icon>
                        <Plus />
                    </el-icon>

                    <template #file="{ file }">
                        <div>
                            <img class="el-upload-list__item-thumbnail" 
                            :src="file.url" 
                            alt="" />
                            <span class="el-upload-list__item-actions">
                                <span class="el-upload-list__item-preview" 
                                @click="handlePictureCardPreview(file)">
                                    <el-icon><zoom-in /></el-icon>
                                </span>
                                <span v-if="!disabled" class="el-upload-list__item-delete"
                                    @click="handleRemove(file)">
                                    <el-icon>
                                        <delete />
                                    </el-icon>
                                </span>
                            </span>
                        </div>
                    </template>
                </el-upload>

                <el-dialog v-model="dialogVisible">
                    <img w-full :src="dialogImageUrl" alt="Preview Image" />
                </el-dialog>
            </el-form-item>
            <el-form-item label="备注信息" prop="note">
                <Editor v-model="updateStudent.note" :api-key="tiny.apiKey" :init="tiny.init"></Editor>
            </el-form-item>
            <el-form-item>
                <el-button type="primary"
                    @click="updateStudent._id == null ? addData(studentFormRef) : updateData(studentFormRef)">
                    确定
                </el-button>
                <el-button type="danger" 
                    @click="quxiao()">
                    取消
                </el-button>
            </el-form-item>
        </el-form>

    </div>
</template>
<script setup lang="ts">
import type { classInfoData } from '@/api/class/type';
import type { majorInfoData } from '@/api/major/type';
import type { roleInfoData } from '@/api/role/type';
import type { schoolInfoData } from '@/api/school/type';
import type { studentInfoData } from '@/api/student/type';
import type { userInfoData } from '@/api/user/type';
import useClassState from '@/store/modules/class';
import useMajorState from '@/store/modules/major';
import useRoleStore from '@/store/modules/role';
import useSchoolStore from '@/store/modules/school';
import useStudentStore from '@/store/modules/student';
import useUserStore from '@/store/modules/user';
import type { FormInstance, FormRules, UploadFile, UploadProps, UploadUserFile } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
//富文本编辑
import Editor from '@tinymce/tinymce-vue';
import { Delete, Phone } from '@element-plus/icons-vue';

const tiny = reactive({
    apiKey: "w8593t1vo6t8c9rf9zdr5m40p28g9j790kfdk0lema1vq658",
    init: {
        toolbar_mode: "sliding",
        plugins:
            "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount checklist mediaembed casechange export formatpainter pageembed linkchecker a11ychecker tinymcespellchecker permanentpen powerpaste advtable advcode editimage advtemplate ai mentions tinycomments tableofcontents footnotes mergetags autocorrect typography inlinecss",
        toolbar:
            "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
        tinycomments_mode: "embedded",
        tinycomments_author: "Author name",
        mergetags_list: [
            { value: "First.Name", title: "First Name" },
            { value: "Email", title: "Email" },
        ],
        ai_request: (_request: any, respondWith: any) =>
            respondWith.string(() =>
                Promise.reject("See docs to implement AI Assistant"),
            ),
    },
});

const $route = useRoute()
console.log('_id', $route.params._id);
const updateStudent = ref<studentInfoData>({
    _id: null,
    name: '',
    gender: '',
    school: '',
    major: '',
    grade: '',
    education: '',
    direction: '',
    id_number: '',
    phone: '',
    parent: '',
    parent_phone: '',
    address: '',
    qq: '',
    class: '',
    admission_date: '',
    teacher_id: '',
    manager_id: '',
    pictures: [],
    note: ''
});

//自定义校验规则，处理电话号码的校验
const validatePhone = (_rule: any, value: any, callback: any) => {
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
//自定义校验规则，处理身份证号码的校验
const validateIdNumber = (_rule: any, value: any, callback: any) => {
    value = value.trim()
    const idRege = /^([1-6][1-9]|50)\d{4}(18|19|20)\d{2}((0[1-9])|10|11|12)(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/;
    if (value === '') {
        callback(new Error("请输入身份证号"))
    } else if (!idRege.test(value)) {
        callback(new Error("请输入正确的身份证号码"))
    } else {
        callback()
    }
}
const studentFormRef = ref<FormInstance>();
const rules = reactive<FormRules>({
    name:[{required:true,message:'请输入姓名',tirgger:'blur'}],
    gender:[{required:true,message:'请选择性别',tirgger:'blur'}],
    direction:[{required:true,message:'请选择学习方向',tirgger:'blur'}],
    class:[{required:true,message:'请选择班级',tirgger:'blur'}],
    admission_date:[{required:true,message:'请选择入学时间',tirgger:'blur'}],
    teacher_id:[{required:true,message:'请选择授课教师',tirgger:'blur'}],
    manager_id:[{required:true,message:'请选择学管',tirgger:'blur'}],
    phone:[{required:true,validator:validatePhone,tirgger:'blur'}],
    id_number:[{required:true,validator:validateIdNumber,tirgger:'blur'}]    
});
//引入学生小仓库
import { useRouter } from 'vue-router';
const $router = useRouter()
const addData = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid, fields) => {
        if (valid) {
            // console.log('submit!')
            updateStudent.value.pictures = getImg()
            studentStore.getStudentAdd(updateStudent.value).then(()=>{
                $router.replace("/student")
            })
        } else {
            
        }
    })
}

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
const classStore = useClassState()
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
//获取学校列表
const schoolStore = useSchoolStore()
const schoolOptions = ref<schoolInfoData[]>([])
const getSchoolList = () => {
    return new Promise((resolve) => {
        if (schoolStore.schools.length) {
            schoolOptions.value = schoolStore.schools;
            resolve(true)
        } else {
            schoolStore.getSchoolAll().then(() => {
                schoolOptions.value = schoolStore.schools
            });
            resolve(true)
        }
    })
}
//获取专业
const majorStore = useMajorState()
const majorOptions = ref<majorInfoData[]>([])
const getMajorList = () => {
    return new Promise((resolve) => {
        if (majorStore.majors.length) {
            majorOptions.value = majorStore.majors;
            resolve(true)
        } else {
            majorStore.getMajorAll().then(() => {
                majorOptions.value = majorStore.majors
            });
            resolve(true)
        }
    })
}
const querySearchSchool = (queryString: string, cb: any) => {
    schoolOptions.value.forEach(item => {
        return (item.value = item.schoolname)
    })
    const results = queryString ? schoolOptions.value.filter(createFilter(queryString)) : schoolOptions.value

    cb(results)
}
const querySearchMajor = (queryString: string, cb: any) => {
    majorOptions.value.forEach(item => {
        return (item.value = item.majorname)
    })
    const results = queryString ? majorOptions.value.filter(createFilter(queryString)) : majorOptions.value

    cb(results)
}

const createFilter = (queryString: string) => {
    return (restaurant: any) => {
        return (
            restaurant.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0
        )
    }
}
//获取baesApi
const baseApi = import.meta.env.VITE_APP_BASE_API;
//已上传的图片地址数组
const fileList = ref<UploadUserFile[]>([])
//上传图片发生变化事件
const handleChange:UploadProps['onChange'] = (uploadFile,uploadFiles)=>{
    console.log('上传图片',uploadFile, uploadFiles);
    if(uploadFile.status == 'success'){
        //获取服务器响应的内容（图片名称和图片地址）
        const result = uploadFile.response
        //@ts-ignore
        if(result.status == 0){
            //取出图片名称和图片地址
            //@ts-ignore
            const {name,url} = result.data
            uploadFile = uploadFiles[uploadFiles.length - 1];
            uploadFile.name = name;
            uploadFile.url = url
        }
    }
    //记录已上传的图片
    fileList.value = uploadFiles
    console.log('fileList.value',fileList.value);
}
const dialogImageUrl = ref('')
const dialogVisible = ref(false)
const disabled = ref(false)
//引入自己封装的axios对象
import request from '@/utils/request';
const handleRemove = (file: UploadFile) => {
    request.post<any,any>("/manage/img/delete",{name:file.name}).then(response=>{
        if(response.status == 0){
            fileList.value.splice(fileList.value.indexOf(file),1)
            console.log('fileList.value',fileList.value);
        }
    })
  
};
const handlePictureCardPreview = (file: UploadFile) => {
  dialogImageUrl.value = file.url!
  dialogVisible.value = true
};
//计算所有已上传照片名称数组
const getImg=()=>{
    return fileList.value.map(item=>item.name)
}

//获取要编辑的学生原数据
const getStudent = ()=>{
    const {_id} = $route.params;
    if(_id !="-1"){
        studentStore.getStudentById(_id as string).then(response=>{
            updateStudent.value = response as studentInfoData
            const {pictures} = response as studentInfoData
            if(pictures && pictures.length){
                fileList.value = pictures.map(item=>{
                    return{
                        name:item,
                        url:baseApi + "/upload/"+ item
                    }
                })
            }
        })
    }
}
//
const updateData = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            // console.log('submit!')
            updateStudent.value.pictures = getImg()
            studentStore.getStudentUpdate(updateStudent.value).then(()=>{
                $router.replace("/student")
            })
        } else {
            
        }
    })
}
//
const quxiao = ()=>{
    $router.replace('/student')
}

onMounted(() => {
    getRoleList().then(() => {
        getUserList().then(() => {
            getClassList().then(() => {
                getSchoolList().then(() => {
                    getMajorList().then(()=>{
                        getStudent()
                    })
                })
            });
        });
    });
})
</script>

<style scoped></style>