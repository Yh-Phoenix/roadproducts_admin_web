<template>
    <div class="compensation_print">
        <el-button @click="$router.go(-1)">返回</el-button>

        <div id="printWrap" style="margin-top: 30px;">
            <h1 style="text-align: center;">{{ totalTitle }}</h1>
            <div class="title">
                <span>单位名称：{{ $route.query.deptName }}</span>
            </div>


            <table v-loading="loadding" border="1" cellspacing="0px" align="center">
                <tr>
                    <td>序号</td>
                    <td>单位名称</td>
                    <td>巡查次数</td>
                    <td>巡查率</td>
                    <!-- <td>巡查完成率</td> -->

                    <td>清障总数</td>
                    <td>故障类任务数</td>
                    <td>事故类任务数</td>
                    <td>10分钟出发率（总数/故障/事故）</td>
                    <td>40分钟到达率（总数/故障/事故）</td>

                    <td>路赔案件数</td>
                    <td>文书已办结案件数</td>
                    <td>办结率</td>
                    <td>应收金额</td>
                    <td>实收金额</td>
                    <td>赔付率</td>

                </tr>
                <tr v-for="(t, i) in tableData" :key="i">
                    <td>{{ t.serialNumber }}</td>
                    <td>{{ t.deptName }}</td>

                    <td>{{ t.xcCount }}</td>
                    <td>{{ t.xcRate }}</td>
                    <!-- <td>{{ t.xcWjRate }}</td> -->

                    <td>{{ t.qzCount }}</td>
                    <td>{{ t.qzGzCount }}</td>
                    <td>{{ t.qzSgCount }}</td>
                    <td>{{ t.qzCf10Rate }}/{{ t.qzCfGz10Rate }}/{{ t.qzCfSg10Rate }}</td>
                    <td>{{ t.qzDd40Rate }}/{{ t.qzDdGz40Rate }}/{{ t.qzDdSg40Rate }}</td>

                    <td>{{ t.lpCount }}</td>
                    <td>{{ t.lpBjCount }}</td>
                    <td>{{ t.lpBjRate }}</td>
                    <td>{{ t.lpYsAmount }}</td>
                    <td>{{ t.lpSsAmount }}</td>
                    <td>{{ t.lpPfRate }}</td>

                </tr>

                <tr v-if="tableData.length < 1">
                    <td colspan="11">暂无数据</td>
                </tr>



            </table>
        </div>

    </div>
</template>

<script>
import { assessmentList,staticAssessmentList } from '@/api/assessment/index.js'
import moment from 'moment'
export default {

    data() {
        return {
            totalTitle: '',
            loadding: true,
            tableData: [],
        };
    },

    mounted() {
        let strY = this.$route.query.time.split('-')[0] + '年'
        let strM = this.$route.query.quarterlyName || (this.$route.query.time.split('-')[1] ? this.$route.query.time.split('-')[1] + '月' : '')
        this.totalTitle = strY + strM + this.$route.query.deptName + (this.$route.query.type=='static'?'考核统计':'数据统计')
        this.getData(this.$route.query.type)
    },

    methods: {
        async getData(type) {
            this.loadding = true
            if(type){
                let { data } = await staticAssessmentList({ statDateStr: this.$route.query.time, companyId: this.$route.query.deptId, timeType: this.$route.query.timeType })
                this.tableData = data
            }else{
                let { data } = await assessmentList({ statDateStr: this.$route.query.time, companyId: this.$route.query.deptId, timeType: this.$route.query.timeType })
                this.tableData = data
            }
    
            this.loadding = false

        }
    },
};
</script>


<style media="print">
html {
    background-color: #ffffff;
    height: auto;
    margin: 0px;
}
</style>

<style lang="scss" scoped>
.compensation_print {
    min-height: 100vh;
    padding: 15px;
    // background-color: #ecf0f4;
    background-color: #fff;

    .title {
        margin-bottom: 8px;
     
    }


    table {
        // margin: 20px auto;
        width: 100%;

        td {
            padding: 3px;
            min-height: 25px;
            text-align: center;

        }
    }
}
</style>