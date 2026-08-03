<template>
    <div>
        <h1 class="home_title" style="text-align: center;">
            <el-button :icon="ArrowLeft" @click="getPreYearData">上一年</el-button>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <span>{{ year }}</span>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <el-button  @click="getNextYearData">下一年<el-icon><ArrowRight/></el-icon></el-button>
        </h1>
        <div id="main" style="height: 500px;"></div>
    </div>
</template>
<script setup lang="ts">
import { reqStudentsForYear } from '@/api/student';
import { ArrowLeft, ArrowRight } from '@element-plus/icons-vue';
import * as echarts from 'echarts';
import { ElMessage } from 'element-plus';
import { onMounted, ref } from 'vue';
const year = ref(2026)
const getPreYearData = () => {
    year.value--;
    drawChart()
}
const getNextYearData = () => {
    year.value++;
    drawChart()
}
//画柱状图
const drawChart = () => {
    reqStudentsForYear(year.value).then((response) => {
        if (response.status == 0) {
            var myChart = echarts.init(document.getElementById('main'));
            let option;
            //展示数据数组
            let dataArr:number[]=[];
            if(response.data && response.data.length){
                //
                response.data.forEach((item)=>{
                    dataArr[parseInt(item._id)-1] = item.count;
                });
            }else{
                ElMessage({
                    type:"warning",
                    message:'当前年份无数据'
                })
            }
            option = {
                xAxis:{
                    data:[
                        "01",
                        "02",
                        "03",
                        "04",
                        "05",
                        "06",
                        "07",
                        "08",
                        "09",
                        "10",
                        "11",
                        "12",
                    ],
                },
                yAxis:{type:"value"},
                series:[
                    {
                        type:"bar",
                        data:dataArr,
                    },
                ],
            };
            option && myChart.setOption(option)
        }
    })
}

onMounted(()=>{
    drawChart()
})
</script>