<template>
    <div class="clear_detailed" v-loading="table.loading">

        <div class="params">
            <el-form :inline="true" ref="formInline" :model="formInline">
                <el-row>
                    <el-col :span="21">

                        <el-row>
                            <el-col :span="4">
                                <el-form-item label="" prop="companyId">
                                    <el-select v-model="formInline.companyId" clearable placeholder="请选择单位"
                                        @change="companyChange">
                                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                            :value="item.deptId"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="orgId">
                                    <el-cascader placeholder="请选择部门名称" v-model="formInline.deptId"
                                        popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
                                        @change="deptChange"
                                        :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                        expand-trigger="hover"></el-cascader>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="qzlxType">
                                    <el-select v-model="formInline.qzlxType" clearable placeholder="请选择清障类型">
                                        <el-option v-for="item in dict.type.qzjy_qzlx" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="sourceId">
                                    <el-select v-model="formInline.sourceType" clearable placeholder="请选择信息来源">
                                        <el-option v-for="item in dict.type.source_type" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="rescueType">
                                    <el-select  v-model="formInline.rescueType" clearable
                                        placeholder="请选择救援形式">
                                        <el-option v-for="item in rescueTypeList" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col> 

                            <el-col :span="4">
                                <el-form-item label="" prop="isChargeFees">
                                    <el-select v-model="formInline.isChargeFees" clearable placeholder="是否收取费用">
                                        <el-option v-for="item in isChargeFeesList" :key="item.id" :label="item.label"
                                            :value="item.val"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                        </el-row>

                        <el-row>
                            <el-col :span="9">
                                <el-form-item label="调度任务创建时间" prop="">

                                    <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.orderStartTime"
                                        type="datetime" placeholder="开始日期">
                                    </el-date-picker>
                                    <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.orderEndTime"
                                        type="datetime" placeholder="结束日期">
                                    </el-date-picker>

                                </el-form-item>
                            </el-col>

                            <el-col :span="15">
                                <el-form-item label="清障救援工单创建时间" prop="">
                                    <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                                    <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                                    <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>

                                    <el-date-picker :disabled=" formInline.timeType != 'CUSTOM'"
                                        value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.beginTime"
                                        type="datetime" placeholder="开始日期">
                                    </el-date-picker>
                                    <el-date-picker :disabled="formInline.timeType != 'CUSTOM'"
                                        value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.endTime"
                                        type="datetime" placeholder="结束日期">
                                    </el-date-picker>

                                </el-form-item>

                            </el-col>
                        </el-row>
                    </el-col>


                    <el-col :span="3">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('formInline')">重置</el-button>
                        
                    </el-col>

                </el-row>




            </el-form>
        </div>
        <div style="display: flex;justify-content: flex-end;"><el-button type="primary" @click="exportDoc">导出</el-button></div>
        <div class="clear_detailed_content">

            <div class="top_chart">
                <div class="quantity_amount_chart chart" v-loading="loading"></div>
                <div class="quantity_amount_chart2 chart" v-loading="loading2"></div>
            </div>

            <div class="clear_detailed_table">

                <!-- 不用分页前端排序 -->
                <vxe-table border ref="xTable" :sort-config="{ sortMethod: handleTableChange }" highlight-hover-row
                    stripe resizable auto-resize max-height="720" @page-change="handlePageChange"  
                    :loading="table.loading" :data="table.datas">

                    <vxe-table-column title="单位名称" field="companyName" align="center" fixed="left" width='150' />
                    <vxe-table-column title="部门名称" field="deptName" align="center" fixed="left" width='150' />
                    <vxe-table-column title="清障类型" field="clearanceType" align="center" fixed="left" width='150' />
                    <vxe-table-column title="信息来源" field="informationSource" align="center" width='150' />
                    <!-- <vxe-table-column title="清障救援形式" field="rescueType" align="center" width='150' /> -->
                    <vxe-table-column title="清障救援位置" field="location" align="center" width='150' />
                    <vxe-table-column title="清障人员及车辆" field="clearanceVehicleInfo" align="center" width='150' />
                    <vxe-table-column title="被救援车" field="rescuedVehicleInfo" align="center" width='150' />
                    <vxe-table-column title="调度任务创建时间" field="orderCreateTime" align="center" width='150' />
                    <vxe-table-column title="清障救援工单签发时长" field="issuingTimeStr" align="center" width='150' sortable />
                    <vxe-table-column title="清障车辆出车时长" field="departureTimeStr" align="center" width='150' sortable />
                    <vxe-table-column title="清障车辆到达现场时长" field="arriveTimeStr" align="center" width='150' sortable />
                    <vxe-table-column title="清障服务用时/事故清障时长" field="workingTimeStr" align="center" width='150'
                        sortable />
                    <vxe-table-column title="工单审核时间/耗时" field="approvalTimeStr" align="center" width='150' sortable />
                    <vxe-table-column title="清障服务费(元)" field="clearanceCost" align="center" width='150' />
                    <vxe-table-column title="操作" field="" align="center" width='100' fixed="right">
                        <template #default="{ row }">
                            <el-button type="text" @click="handleDetail(row)">详情</el-button>
                        </template>
                    </vxe-table-column>
                
                </vxe-table>
                <vxe-pager
                    :loading="table.loading"
                    :current-page="table.page.currentPage"
                    :page-size="table.page.pageSize"
                    :total="table.page.total"
                    :layouts="table.page.layouts"
                    @page-change="handlePageChange">
                </vxe-pager>    

                <!-- 分页排序 -->
                <!-- <vxe-grid border ref="xTable" @sort-change="handleSortChange" highlight-hover-row stripe resizable
                    auto-resize max-height="720" @page-change="handlePageChange" :loading="table.loading"
                    :data="table.datas"  :columns="columns">

                    <template #option="{ row }">
                        <el-button type="text" @click="handleDetail(row)">详情</el-button>
                    </template>

                </vxe-grid> -->

            </div>

        </div>

    </div>
</template>

<script>
import {
    getDeptListByUser,
    getDepartmentTree,
    getMainRoadInfoList
} from "@/api/common.js";
import {
    monthTotalList,
    monthQuantityAndAmountStat,
    monthEfficiencyStat
} from '@/api/clearanceRescue/anaysis'
import lineBarCharTwo from '@/views/echartsComponents/lineBarCharTwo'
import * as echarts from 'echarts';

export default {
    dicts: ["qzjy_qzlx", 'source_type'],
    data() {
        return {
            depList: [],
            DWList: [],
            formInline: {
                timeType: 'YEAR',
                companyId:null
            },
            cascaderKey: 0,
            rescueTypeList: [
                {
                    label: '自主救援',
                    value: 1
                },
                {
                    label: '社会救援',
                    value: 2
                },
            ],
            // 是否收取费用
            isChargeFeesList: [
                {
                    id: 0,
                    label: '否',
                    val: false
                },
                {
                    id: 1,
                    label: '是',
                    val: true
                },
            ],

            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: 'left',
                    pageSizes: [10, 20, 50],
                    layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
                        'Total'],
                    perfect: true
                },
                datas: []
            },

            columns: [
                { title: "单位名称", field: "companyName", align: "center", fixed: "left", width: 150 },
                { title: "部门名称", field: "deptName", align: "center", fixed: "left", width: 150 },
                { title: "清障类型", field: "clearanceType", align: "center", fixed: "left", width: 150 },
                { title: "信息来源", field: "informationSource", align: "center", width: 150 },
                { title: "清障救援形式", field: "rescueType", align: "center", width: 150 },
                { title: "清障救援位置", field: "location", align: "center", width: 150 },
                { title: "清障人员及车辆", field: "clearanceVehicleInfo", align: "center", width: 150 },
                { title: "被救援车", field: "rescuedVehicleInfo", align: "center", width: 150 },
                { title: "调度任务创建时间", field: "orderCreateTime", align: "center", width: 150 },
                { title: "清障救援工单签发时长", field: "issuingTimeStr", align: "center", width: 150, sortable: true },
                { title: "清障车辆出车时长", field: "departureTimeStr", align: "center", width: 150, sortable: true },
                { title: "清障车辆到达现场时长", field: "arriveTimeStr", align: "center", width: 150, sortable: true },
                { title: "清障服务用时/事故清障时长", field: "workingTimeStr", align: "center", width: 150, sortable: true },
                { title: "工单审核时间/耗时", field: "approvalTimeStr", align: "center", width: 150, sortable: true },
                { title: "清障服务费(元)", field: "clearanceCost", align: "center", width: 150 },
                { title: "操作", field: "cz", align: "center", fixed: "right", width: 100, slots: { default: 'option' }, },

            ],

            loading:false,
            loading2:false,
        };
    },
    props:{
        ClearanceType:{
            type:String
        },
        CompanyId:{
            type:String||Number
        }
    },
    watch: {
        CompanyId: {
          deep: true,
          immediate: true,
          handler(newValue, oldValue) {
            if(newValue){
                this.formInline.companyId = Number(newValue)
                !this.table.loading && this.getData()
            }
          },
        },
        ClearanceType: {
          deep: true,
          immediate: true,
          handler(newValue, oldValue) {
            if(newValue){
                this.formInline.clearanceType = newValue
                !this.table.loading && this.getData()
            }
          },
        },
        
    },
    mounted() {
        // if(this.ClearanceType) this.formInline.clearanceType = this.ClearanceType
        // if(this.CompanyId) this.formInline.companyId = Number(this.CompanyId)
        this.getDptData()
        this.getData()
    },

    methods: {
        handleDetail(data) {
            this.$router.push({
                path: '/clearanceRescue/clearanceDetails',
                query: {
                    id: data.id
                }
            })
        },

        // 处理排序变化
        handleSortChange({ column, order }) {
            // 发送排序请求到后端，获取排序后的数据
            this.formInline.isAsc = order
            this.formInline.orderByColumn = column.field
            this.getData()
        },

        //筛选排序设置
        handleTableChange({ data, sortList }) {
            const sortItem = sortList[0]; // 取第一个排序项
            if (!sortItem) {
                return data; // 没有排序项直接返回原数据
            }

            const { field, order } = sortItem;

            // 检查是否为特定字段，例如 'issuingTimeStr', 'departureTimeStr' 等
            if (['issuingTimeStr', 'departureTimeStr', 'arriveTimeStr', 'workingTimeStr', 'approvalTimeStr'].includes(field)) {
                let sortedData = data.slice(0); // 复制一份数据以免直接修改原数据

                sortedData.sort((a, b) => {
                    const timeA = this.getTimeFromField(a[field]);
                    const timeB = this.getTimeFromField(b[field]);

                    // 按时间进行升序或降序排序
                    if (order === 'asc') {
                        return timeA - timeB;
                    } else {
                        return timeB - timeA;
                    }
                });

                return sortedData;
            } else {
                // 对于其他字段，使用默认排序
                let sortedData = data.slice(0); // 复制一份数据以免直接修改原数据
                sortedData.sort(); // 使用默认排序方法
                if (order === 'desc') {
                    sortedData.reverse(); // 如果是降序，反转数组
                }
                return sortedData;
            }
        },

        // 提取时间数据的函数
        getTimeFromField(fieldValue) {
            // 判断为空就返回0
            if (!fieldValue) {
                return -1
            }
            const match = fieldValue.match(/历时(\d+)分钟/);
            if (match) {
                return parseInt(match[1]); // 返回分钟数
            } else {
                return -1; // 如果字段不符合预期格式，返回默认值或者处理方式
            }
        },

        // 页码改变
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage
            this.table.page.pageSize = pageSize
            this.getData('page')
        },

        // 重置筛选条件
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.formInline.orderStartTime = null
            this.formInline.orderEndTime = null
            this.formInline.timeType = 'MONTH'
            this.formInline.createBeginTime = null
            this.formInline.createEndTime = null
            this.getData()
        },

        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.formInline.companyId = undefined
                this.formInline.orgId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },
        // 部门改变
        deptChange(e) {
            // getMainRoadInfoList({ orgId: e }).then(res => {
            //     this.roadList = res.rows
            // })
        },
        // 获取公司列表
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },

        // 金额统计
        async getQuantityAndAmountStat() {
            this.loading = true
            let params = JSON.parse(JSON.stringify(this.formInline))
            // params.sourceType = params.sourceType?.length > 0 ? params.sourceType.join(',') : undefined
            params.clearanceType = params.clearanceType?.length > 0 ? params.clearanceType.join(',') : undefined
            let { data } = await monthQuantityAndAmountStat(params)
            let quantity = []
            let amountStat = []
            let xData = []
            data.map(t => {
                quantity.push(t.totalCount)
                amountStat.push(t.totalAmount)
                xData.push(t.day)
            })
            let el = document.querySelector('.quantity_amount_chart')

            let yData = [
                {
                    name: '清障数量',
                    data: quantity
                },
                {
                    name: '清障金额',
                    data: amountStat
                },
            ]
            lineBarCharTwo.init(el)
            lineBarCharTwo.setData(xData, yData)
            lineBarCharTwo.show()
            this.loading = false

        },

        // 效率统计(上面两条折线  下面一个柱状图)
        async getMonthEfficiencyStat() {
            this.loading2 = true

            let params = JSON.parse(JSON.stringify(this.formInline))
            // params.sourceType = params.sourceType?.length > 0 ? params.sourceType.join(',') : undefined
            params.clearanceType = params.clearanceType?.length > 0 ? params.clearanceType.join(',') : undefined
            let { data } = await monthEfficiencyStat(params)

            // 十分钟出发率
            let arrY = []
            // 四十分钟到达率
            let arrY2 = []
            // x轴横坐标的标题
            let arrX = []
            // x轴横坐标的数据
            let arrX2 = []

            data.map(t => {
                arrX.push(t.day)
                arrX2.push(t.averageDuration)
                arrY2.push(t.within40MinutesArrive)
                arrY.push(t.within10MinuteDeparture)
            })


            let el = document.querySelector('.quantity_amount_chart2')

            let chartObj = echarts.init(el)
            let option = {
                title: {
                    text: '清障救援效率统计', // 主标题文本
                    // subtext: '这是副标题', // 副标题文本
                    left: 'left', // 标题水平居中
                    textStyle: {
                        fontSize: 18, // 主标题文本样式
                        color: '#333' // 主标题文本颜色
                    },
                    subtextStyle: {
                        fontSize: 14, // 副标题文本样式
                        color: '#666' // 副标题文本颜色
                    }
                },
                grid: {
                    top: '20%',
                    left: '2%',
                    right: '2.5%',
                    bottom: '0%',
                    containLabel: true,
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                    },
                },
                legend: {
                    itemWidth: 8,
                    itemHeight: 8,
                    data: [
                        {
                            name: '平均作业时间',
                            icon: 'square'
                        },
                        {
                            name: '10分钟出发率',
                            icon: 'rect',
                        },
                        {
                            name: '40分钟到达率',
                            icon: 'rect',
                        },
                    ],

                },
                xAxis: [
                    {
                        type: 'category',
                        data: arrX,
                        axisLabel: {
                            // rotate: 40,
                        },
                        triggerEvent: true  // 注意这里
                    }
                ],
                yAxis: [
                    {
                        name: '分钟',

                        splitNumber: 2,
                        axisLabel: {
                            show: true,
                            fontSize: 14,

                        },
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            lineStyle: {
                                type: 'dashed',
                                color: '#3E4A82',
                            },
                        },
                    },
                    {
                        name: '%',
                        splitNumber: 2,
                        position: 'right', // 放在右边
                        axisLabel: {
                            show: true,
                            fontSize: 14,

                        },
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        splitLine: {
                            lineStyle: {
                                type: 'dashed',
                                color: '#3E4A82',
                            },
                        },
                    },

                ],
                series: [
                    {
                        name: '平均作业时间',
                        type: 'bar',
                        silent: true,
                        itemStyle: {
                            color: '#2F8FFF',
                        },
                        barWidth: 14,
                        data: arrX2,

                    },
                    {
                        name: '10分钟出发率',
                        type: 'line',
                        yAxisIndex: 1, // 与第二个 y 轴关联
                        itemStyle: {
                            color: '#29cdcd', // 设置折线颜色为黄色
                        },
                        data: arrY, // 折线图的数据
                    },
                    {
                        name: '40分钟到达率',
                        type: 'line',
                        yAxisIndex: 1, // 与第二个 y 轴关联
                        itemStyle: {
                            color: '#ff8a1a', // 设置折线颜色为黄色
                        },
                        data: arrY2, // 折线图的数据
                    },
                ],
            }

            chartObj.setOption(option)
            this.loading2 = false

        },

        async getData(data) {
            this.table.loading = true
            let params = JSON.parse(JSON.stringify(this.formInline))
            params.pageNum = this.table.page.currentPage
            params.pageSize = this.table.page.pageSize
            // params.sourceType = params.sourceType?.length > 0 ? params.sourceType.join(',') : undefined
            params.pageNum = this.table.page.currentPage
            params.pageSize = this.table.page.pageSize
            params.clearanceType = params.clearanceType?.length > 0 ? params.clearanceType.join(',') : undefined
            let { rows,total } = await monthTotalList(params)

            this.table.datas = rows
            this.table.page.total = total
            this.table.loading = false
            if(data =='page') return
            this.getQuantityAndAmountStat()
            this.getMonthEfficiencyStat()
            // console.log(data);
        },
        // 导出
        exportDoc(){
             const params = {...this.formInline}
             if(params.clearanceType.length ==0) params.clearanceType = null
             if(params.sourceId.length ==0) params.sourceId = null
                this.download(`/statistics/qz/monthTotalListExport`, {
                ...params
                }, '清障救援明细.xlsx')
        }
    },
};
</script>


<style lang="scss" scoped>
.clear_detailed {
    padding: 15px;

    .clear_detailed_content {

        .top_chart {
            display: flex;
            justify-content: space-between;
            margin: 15px 0 30px;

            .chart {
                flex: 49.5% 0 0;
                height: 300px;
                padding: 15px;
                box-sizing: border-box;
                border-radius: 6px;
                border: 1px solid #ccc;
            }
        }


        .clear_detailed_table {
            margin-top: 15px;
        }

    }
}
</style>