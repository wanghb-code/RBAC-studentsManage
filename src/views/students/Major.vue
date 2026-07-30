<template>
    <div>
        <div style="margin: 20px 0;">
            <el-button @click="handleAdd" type="primary">添加专业</el-button>
        </div>
        <el-table :data="majors" style="width: 100%; height: 380px;">
            <el-table-column label="编号" type="index" width="100">
            </el-table-column>
            <el-table-column label="专业名称" prop="majorname">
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
    <el-dialog v-model="majorFormVisible" title="添加/编辑专业" width="500">
        <el-form :model="major" label-width="100px" ref="majorFormRef" :rules="rules" style="width: 400px;">
            <el-form-item label="专业名称" prop="majorname">
                <el-input v-model="major.majorname" autocomplete="off" />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="majorFormVisible = false">取消</el-button>
                <el-button type="primary" @click="major._id == null ? addData(majorFormRef) : updateData(majorFormRef)">
                    确定
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script setup lang="ts">
import type { majorInfoData } from '@/api/major/type';
import useMajorStore from '@/store/modules/major';
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
const majorStore = useMajorStore()
const majors = ref<majorInfoData[]>([])
const handleEdit = (_id: string) => {
    handleAdd();
    majorStore.getMajorById(_id).then((response) => {
        major.value = response as majorInfoData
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
            majorStore.getMajorDelete(_id).then(() => {
                ElMessage({
                    type: "success",
                    message: "删除成功",
                })
            })
            getMajor()
        })
        .catch(() => {

        })
}
const currentPage = ref(1)
const pageSize = ref(5)
const total = ref(0)
const handleSizeChange = (val: number) => {
    pageSize.value = val
    getMajor()
}
const handleCurrentChange = (val: number) => {

    currentPage.value = val
    getMajor()
}
//获取专业列表
const getMajor = () => {
    majorStore.getMajorList({ page: currentPage.value, size: pageSize.value }).then((response) => {
        majors.value = majorStore.majors;
        console.log('response',majors.value);
        total.value = response?.total as number
    })
}
//添加/编辑专业对话框是否展示
const majorFormVisible = ref(false)
//表单中的数据
const major = ref<majorInfoData>({
    _id: null,
    majorname: "",
});
//表单ref对象
const majorFormRef = ref<FormInstance>();
//表单校验规则
const rules = reactive<FormRules>({
    majorname: [
        { required: true, message: "请输入专业名称", trigger: "blur" }
    ]
})
const addData = (formEl: FormInstance | undefined) => {
    if (!formEl) return
    formEl.validate((valid) => {
        if (valid) {
            majorStore.getMajorAdd(major.value).then(() => { 
                majorFormVisible.value = false
                getMajor();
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
            majorStore.getMajorUpdate(major.value).then(() => {
                majorFormVisible.value = false
                getMajor()
            })
        } else {
            console.log('error submit!')
        }
    })
}
//打开添加/编专业对话框
const handleAdd = () => {
    majorFormVisible.value = true;
    majorFormRef.value?.resetFields();
    major.value = {
        _id: null,
        majorname: "",
    };
};
//
onMounted(() => {
    getMajor()
})
</script>