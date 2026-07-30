<template>
    <div>
        <div style="margin: 20px 0;">
            <el-button @click="handleAdd" type="primary">添加学校</el-button>
        </div>
        <el-table :data="schools" style="width: 100%; height: 380px;">
            <el-table-column label="编号" type="index" width="100">
            </el-table-column>
            <el-table-column label="学校名称" prop="schoolname">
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
    </div>
    <!-- 对话框 -->
    <el-dialog v-model="schoolFormVisible" title="添加/编辑学校" width="500">
        <el-form :model="school" label-width="100px" ref="schoolFormRef" :rules="rules" style="width: 400px;">
            <el-form-item label="学校名称" prop="schoolname">
                <el-input v-model="school.schoolname" autocomplete="off" />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="schoolFormVisible = false">取消</el-button>
                <el-button type="primary" @click="school._id == null ? addData(schoolFormRef) : updateData(schoolFormRef)">
                    确定
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import type { schoolInfoData } from '@/api/school/type';
import useSchoolStore from '@/store/modules/school';
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
const schoolStore = useSchoolStore()
const schools = ref<schoolInfoData[]>([])
const handleEdit = (_id: string) => {
    handleAdd();
    schoolStore.getSchoolById(_id).then((response) => {
        school.value = response as schoolInfoData
    });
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
            schoolStore.getSchoolDelete(_id).then(() => {
                ElMessage({
                    type: "success",
                    message: "删除成功",
                })
            })
            getSchool()
        })
        .catch(() => {

        })
}
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)
const handleSizeChange = (val: number) => {
    pageSize.value = val
    getSchool()
}
const handleCurrentChange = (val: number) => {

    currentPage.value = val
    getSchool()
}
//获取学校列表
const getSchool = () => {
    schoolStore.getSchoolList({ page: currentPage.value, size: pageSize.value }).then((response) => {
        schools.value = schoolStore.schools;
        console.log('response',schools.value);
        
        total.value = response?.total as number
    })
}
//添加/编辑学校对话框是否展示
const schoolFormVisible = ref(false)
//
const school = ref<schoolInfoData>({
    _id: null,
    schoolname: "",
});
//表单ref对象
const schoolFormRef = ref<FormInstance>();
//表单校验规则
const rules = reactive<FormRules>({
    schoolname: [
        { required: true, message: "请输入学校名称", trigger: "blur" }
    ]
})
const addData = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            schoolStore.getSchoolAdd(school.value).then(() => { 
                schoolFormVisible.value = false
                getSchool();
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
            schoolStore.getSchoolUpdate(school.value).then(() => {
                schoolFormVisible.value = false
                getSchool()
            })
        } else {
            console.log('error submit!')
        }
    })
}
//打开添加/编学校对话框
const handleAdd = () => {
    schoolFormVisible.value = true;
    schoolFormRef.value?.resetFields();
    school.value = {
        _id: null,
        schoolname: "",
    };
};
//
onMounted(() => {
    getSchool()
})
</script>