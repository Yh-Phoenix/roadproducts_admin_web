<template>
    <div v-loading="loading">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
            <el-form-item label="单位名称">
                <el-select v-model="formInline.companyId" placeholder="请选择单位名称" clearable @change="deptTreeChange">
                    <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="部门">
                <el-cascader :show-all-levels="false" placeholder="请选择部门名称" :key="cascaderKey" :options="orgList"
                    @change="handleChange" :props="{ value: 'id' }" ref="cascader"></el-cascader>
            </el-form-item>
            <el-form-item label="巡查来源">
                <el-select v-model="formInline.patrolType" placeholder="请选择巡查来源" clearable>
                    <el-option v-for="item in partolList" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="巡查时间">
                <el-date-picker
                    v-model="formInline.patrolBeginTime"
                    type="datetime"
                    format="yyyy-MM-dd HH:mm:ss"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="开始时间">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="">
                <el-date-picker
                    v-model="formInline.patrolEndTime"
                    type="datetime"
                    format="yyyy-MM-dd HH:mm:ss"
                    value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="结束时间">
                </el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="getData">查询</el-button>
            </el-form-item>
            <el-form-item>
                <el-button @click="resetForm">重置</el-button>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="exportDoc">导出</el-button>
            </el-form-item>
        </el-form>
        <!-- <div style="display: flex;justify-content: flex-end;">
            <el-button type="primary" @click="exportDoc">导出</el-button>
        </div> -->
        <div class="content_box">
            <div id="main" style="width: 800px; height: 300px;"></div>
        </div>
        <!-- <h2 style="text-align: center;">巡查异常情况统计表</h2> -->
        <el-table :data="tableData" style="width: 100%" :span-method="objectSpanMethod" border>
            <el-table-column prop="companyName" label="单位名称" align="center">
            </el-table-column>
            <el-table-column prop="deptName" label="部门名称" align="center">
            </el-table-column>
            <el-table-column prop="patrolType" label="异常巡查来源" align="center">
            </el-table-column>
            <el-table-column prop="patrolDate" label="巡查时间" align="center">
            </el-table-column>
            <el-table-column prop="roadName" label="巡查路段" align="center">
            </el-table-column>
            <el-table-column label="巡查人员及车辆" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.patrolPerson }}<br />{{ scope.row.patrolVehicle }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="abnormalTime" label="发现异常时间" align="center">
            </el-table-column>
            <el-table-column prop="abnormalType" label="异常类型" align="center">
            </el-table-column>
            <el-table-column  label="异常情况说明" prop="abnormalDesc" align="center">
            </el-table-column>
            <el-table-column prop="relatedWorkOrderDesc" label="关联工单" align="center">
                <!-- <template slot-scope="scope">
                    <div>调度任务<span class="click_item" @click="enterDd(scope.row)">{{ scope.row.orderCount || 0
                            }}</span>条<br />赔补偿工单<span class="click_item" @click="enterPbc(scope.row)">{{
        scope.row.claimCount ||0 }}</span>条</div>
                </template> -->
            </el-table-column>
            <el-table-column label="操作" align="center">
                <template slot-scope="scope">
                    <span class="click_item" @click="enterDetail(scope.row)">详情</span>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
            background
            layout="prev, pager, next"
            :total="table.total"
            :current-page="table.pageNum"
            @current-change="changeCurrent"
            >
        </el-pagination>
    </div>

</template>
<script>
import * as echarts from 'echarts';
import { TotalAbnormalList, monthAbnormalTrendStat } from '@/api/roadSecurity/anaysis.js'
import { getDeptListByUser, getDepartmentList } from '@/api/common.js'
import moment from 'moment';
import { rotate } from 'mathjs';
export default {
    data() {
        return {
            // 联级选择器的key
            cascaderKey: 0,
            deplist: [],//公司列表
            orgList: [],//部门列表
            loading: false,
            tableData: [],//表格数据
            
            table:{
                total:0,
                pageNum:1,
                pageSize:10
            },
            // 查询条件
            formInline: {
                companyId:null,
                deptId:null,
                patrolType:null,
                patrolBeginTime:null,
                patrolEndTime:null,
                timeType: 'SEVEN_DAYS',
                statDateStr: moment(new Date()).format('yyyy-MM'),
            },
            partolList:[
                {
                    label:'常规巡查',
                    value:0
                },
                {
                    label:'机动巡查',
                    value:1
                },
                {
                    label:'专项巡查',
                    value:2
                },
                {
                    label:'调度巡查',
                    value:3
                },
            ],
            title: "",//弹窗标题
            dialogVisible: false,//弹窗出现判断条件
            spanArr: [],
            pos: 0
        }
    },
    methods: {
        // 重置表单
        resetForm(){
            this.formInline = {
                companyId:null,
                deptId:null,
                patrolType:null,
                patrolBeginTime:null,
                patrolEndTime:null,
                timeType: 'SEVEN_DAYS',
                statDateStr: moment(new Date()).format('yyyy-MM'),
            }
            this.table.pageNum = 1
            this.getData()
        },
        // 单位名称选择方法
        async deptTreeChange() {
            this.cascaderKey++;
            let { data } = await getDepartmentList(this.formInline.companyId);
            this.orgList = data;
        },
        // 部门级联选择器
        handleChange(ids) {
            this.formInline.deptId = ids[ids.length - 1];
        },
        exportDoc(){
            this.download(`/statistics/xc/monthTotalAbnormalListExport`, {
                ...this.formInline
                }, '巡查异常情况明细.xlsx')
        },
        getSpanArr(data) {
            this.spanArr = []
            // data就是我们从后台拿到的数据
            for (var i = 0; i < data.length; i++) {
                if (i === 0) {
                    this.spanArr.push(1);
                    this.pos = 0;
                } else {
                    // 判断当前元素与上一个元素是否相同
                    if (data[i].id === data[i - 1].id) {
                        this.spanArr[this.pos] += 1;
                        this.spanArr.push(0);
                    } else {
                        this.spanArr.push(1);
                        this.pos = i;
                    }
                }
            }
        },
        // 同一条工单合并数据
        objectSpanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 0 || columnIndex === 1 || columnIndex === 2 || columnIndex === 3 || columnIndex ===  4 || columnIndex === 5) {
                const _row = this.spanArr[rowIndex];
                const _col = _row > 0 ? 1 : 0;
                console.log(`rowspan:${_row} colspan:${_col}`);
                return {
                    // [0,0] 表示这一行不显示， [2,1]表示行的合并数
                    rowspan: _row,
                    colspan: _col
                };
            }
        },
        // 表格表头样式
        headerStyle({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0 && columnIndex === 1) return 'border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
        },
        changeCurrent(e){
            this.table.pageNum = e
            this.getData()
        },
        // 获取数据
        async getData() {
            this.loading = true
            if(this.formInline.patrolBeginTime || this.formInline.patrolEndTime) this.formInline.timeType ='CUSTOM'
            // 列表数据
            const res = await TotalAbnormalList({ ...this.formInline,...this.table })
            this.tableData = res.rows
            this.table.total = res.total
            // echarts图表数据
            const tableRres = await monthAbnormalTrendStat({ ...this.formInline })
            this.tableEcharts(tableRres.data)
            this.loading = false
            this.getSpanArr(this.tableData)
        },
        // echarts图表画图
        tableEcharts(e) {
            let lineX = []//x轴
            let routineY = [] //常规巡查
            let speciallyY = [] //专项巡查
            let flexibleY = [] //机动巡查
            e.map((item) => {
                lineX.push(item.companyName)
                routineY.push(item.cgCount)
                speciallyY.push(item.zxCount)
                flexibleY.push(item.jdCount)
            })
            let chartDom = document.getElementById('main');
            let myChart = echarts.init(chartDom);
            let option = {
                title: {
                    text: '异常情况趋势图',
                    left: '40%'
                },
                legend: {
                    data: ['常规巡查', '专项巡查', '机动巡查'],
                    top: '10%'
                },
                grid: {
                    left: '10%',
                    right: '10%',
                    bottom: '3%',
                    containLabel: true
                },
                tooltip:{
                    trigger:'item',
                    formatter:(data)=>{
                        return  `${data.name}:(${data.value}项)`
                         }
                },
                xAxis: {
                    type: 'category',
                    axisLabel: {
                        interval: 0, // 0 表示强制显示所有标签
                        // 其他属性设置
                        rotate:45
                    },
                    boundaryGap: false,
                    data: lineX
                },
                yAxis: {
                    type: 'value',
                    name: '（项）',
                },
                series: [
                    {
                        name: '常规巡查',
                        type: 'line',
                        stack: '常规巡查',
                        // 设置线条样式
                        lineStyle: {
                            color: '#729EEF', // 设置线条颜色为蓝色
                            width: 2, // 设置线条宽度
                            type: 'solid' // 设置线条样式为实线
                        },
                        data: routineY
                    },
                    {
                        name: '专项巡查',
                        type: 'line',
                        stack: '专项巡查',
                        // 设置线条样式
                        lineStyle: {
                            color: '#93CED5', // 设置线条颜色为蓝色
                            width: 2, // 设置线条宽度
                            type: 'solid' // 设置线条样式为实线
                        },
                        data: speciallyY
                    },
                    {
                        name: '机动巡查',
                        type: 'line',
                        stack: '机动巡查',
                        // 设置线条样式
                        lineStyle: {
                            color: '#99C79B', // 设置线条颜色为蓝色
                            width: 2, // 设置线条宽度
                            type: 'solid' // 设置线条样式为实线
                        },
                        data: flexibleY
                    }
                ]
            };

            option && myChart.setOption(option);
        },
        enterDd(e) {
            if (!e.orderId) return
            this.$router.push(`/orderList/datails?id=${e.orderId}`)
        },
        enterPbc(e) {
            if (!e.claimId) return
            this.$router.push(`/compensationManagement/details?id=${e.claimId}&type=info`)
        },
        enterDetail(e) {
            this.$router.push(`/roadSecurity/roadSecurityDetails?id=${e.id}&type=info`)
        }
    },
    mounted() {
        getDeptListByUser().then(
            res => {
                this.deplist = res.data
            }
        )
        this.getData()
    },
}
</script>
<style lang="scss" scoped>
.header_title {
    text-align: center;
}

.content_box {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.click_item {
    color: cornflowerblue;
    cursor: pointer;
}
::v-deep .el-date-editor.el-input{
    width: 8.5vw;
}
</style>