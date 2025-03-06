<!-- 新月报-改于24-08-02 -->
<template>
    <div class="new_moth_report">

        <div class="params">
            <el-form :inline="true" ref="params" :model="params">

                <el-row>
                    <el-col :span="21">
                        <el-row>
                            <el-col :span="3">
                                <el-form-item label="" prop="companyId">
                                    <el-select v-model="params.companyId" clearable placeholder="请选择单位"
                                        @change="companyChange">
                                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                            :value="item.deptId"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="3">
                                <el-form-item label="" prop="orgId">
                                    <el-cascader clearable placeholder="请选择部门名称" v-model="params.orgId"
                                        popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
                                        :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                        expand-trigger="hover"></el-cascader>
                                </el-form-item>
                            </el-col>
                            <el-col :span="3">
                                <el-form-item label="" prop="isDelayRescue">
                                    <el-select v-model="params.isDelayRescue" clearable placeholder="请选择是否延后救援"
                                        @change="getData">
                                        <el-option v-for="item in isDelayRescueList" :key="item.value"
                                            :label="item.label" :value="item.value"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="7">
                                <el-form-item label="清障救援工单创建时间" prop="timeType">
                                    <el-radio v-model="params.timeType" label="MONTH">本月</el-radio>
                                    <el-radio v-model="params.timeType" label="YEAR">本年</el-radio>
                                    <el-radio v-model="params.timeType" label="CUSTOM">自定义</el-radio>
                                </el-form-item>
                            </el-col>
                            <!-- <el-date-picker :disabled="params.timeType != 'CUSTOM'"
                                        value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="params.createBeginTime"
                                        type="datetime" placeholder="开始日期">
                                    </el-date-picker>
                                    <el-date-picker :disabled="params.timeType != 'CUSTOM'"
                                        value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="params.createEndTime"
                                        type="datetime" placeholder="结束日期">
                                    </el-date-picker> -->
                            <el-col :span="3">
                                <el-date-picker :disabled="params.timeType != 'CUSTOM'" v-model="xcdate[0]" type="year"
                                    format="yyyy" value-format="yyyy" placeholder="选择年份">
                                </el-date-picker>
                            </el-col>
                            <el-col :span="3">
                                <el-select v-model="xcdate[1]" placeholder="选择月份"
                                    :disabled="params.timeType != 'CUSTOM'">
                                    <el-option v-for="(item, index) in monthList" :label="item.label"
                                        :value="item.value"></el-option>
                                </el-select>
                            </el-col>
    `                        <!-- <el-col :span="3">
                                <el-date-picker :disabled="params.timeType != 'CUSTOM'" v-model="xcdate[0]" type="year"
                                    format="yyyy" value-format="yyyy" placeholder="选择年份">
                                </el-date-picker>
                            </el-col>
                            <el-col :span="3">
                                <el-select v-model="xcdate[1]" placeholder="选择月份"
                                    :disabled="params.timeType != 'CUSTOM'">
                                    <el-option v-for="(item, index) in monthList" :label="item.label"
                                        :value="item.value"></el-option>
                                </el-select>
                            </el-col>` -->


                        </el-row>
                    </el-col>

                    <el-col :span="3">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('params')">重置</el-button>
                    </el-col>
                </el-row>
            </el-form>
        </div>
        <h2 style="text-align: center;">{{ title || '' }}</h2>
        <div class="export_btn" style="float: right;margin-bottom: 10px;">
            <el-button type="primary" @click="handlerExport(0)">导出</el-button>
        </div>
        <el-table :data="table.datas" style="width: 100%;" lazy row-key="id" :load="loadFn"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" v-loading="table.loading">
            <el-table-column prop="deptName" label="单位名称" align="left" width="170">
            </el-table-column>

            <el-table-column label="调度任务数" align="center" label-class-name="no_border">
                <el-table-column prop="orderTotal" label="" align="center">
                </el-table-column>
                <el-table-column prop="gzOrderCount" label="其中故障调度任务数" align="center" label-class-name="top_border">
                </el-table-column>
                <el-table-column prop="sgOrderCount" label="其中事故调度任务数" align="center" label-class-name="top_border">
                </el-table-column>
            </el-table-column>

            <el-table-column label="总体清障救援任务数/10分钟出发率/40分钟到达率/平均作业时间" align="center" label-class-name="no_border">
                <el-table-column width="160px" prop="overallStatus" label="" align="center">
                    <template slot-scope="scope">
                        <el-row style="background-color: #D0E3FF;width: 140px;">
                            <el-col title="总体清障救援任务数" :span="12">
                                {{ scope.row.overallStatus.split('/')[0] }} 个
                            </el-col>
                            <el-col title="平均作业时间" :span="12">
                                {{ scope.row.overallStatus.split('/')[3] }} 分钟
                            </el-col>
                        </el-row>
                        <el-row style="background-color: #FFF6E1; margin-top: 3px; width: 140px;">
                            <el-col title="10分钟出发率" :span="12">
                                {{ scope.row.overallStatus.split('/')[1] }}
                            </el-col>
                            <el-col title="40分钟到达率" :span="12">
                                {{ scope.row.overallStatus.split('/')[2] }}
                            </el-col>
                        </el-row>
                    </template>
                </el-table-column>


                <el-table-column label="其中故障服务情况" align="center" label-class-name="top_border">
                    <template slot="header">
                        <span @click="openDialog(1)" style="cursor: pointer;color: #278dda;">其中故障服务情况</span>
                    </template>
                    <el-table-column label="任务数/完成率" align="center" label-class-name="no_border">
                        <el-table-column prop="" label="" align="center">
                            <template slot-scope="scope">
                                <div title="任务数" style="background-color: #D0E3FF;width: 100%;">
                                    {{ scope.row.gzCount }} 个
                                </div>
                                <div title="完成率" style="background-color: #FFF6E1;width: 100%;margin-top: 3px;">
                                    {{ scope.row.gzCompletedRate }}
                                </div>

                            </template>
                        </el-table-column>
                        <el-table-column prop="companyName" label="已完成/未完成任务数" align="center"
                            label-class-name="top_border">
                            <template slot-scope="scope">
                                <div title="已完成" style="background-color: #E4FFFB;width: 100%;">
                                    {{ scope.row.gzCompletedCount }}
                                </div>
                                <div title="未完成任务数" style="background-color: #FFE8E8;width: 100%;margin-top: 3px;">
                                    {{ scope.row.gzUnfinishedCount }}
                                </div>

                            </template>
                        </el-table-column>
                    </el-table-column>
                    <el-table-column prop="gz10MinuteDeparture" label="10分钟出发率" align="center">
                    </el-table-column>
                    <el-table-column prop="gz40MinutesArrive" label="40分钟到达率" align="center">
                    </el-table-column>
                    <el-table-column prop="gzAverageDuration" label="平均清障救援时长（分钟）" align="center">
                    </el-table-column>
                </el-table-column>
                <el-table-column label="其中事故处置情况" align="center" label-class-name="top_border">
                    <template slot="header">
                        <span @click="openDialog(2)" style="cursor: pointer;color: #278dda;">其中事故处置情况</span>
                        <span @click="openDialog(2)" style="cursor: pointer;color: #278dda;">其中事故处置情况</span>
                    </template>
                    <el-table-column label="任务数/完成率" align="center" label-class-name="no_border">
                        <el-table-column prop="" label="" align="center">
                            <template slot-scope="scope">
                                <div title="任务数" style="background-color: #D0E3FF;width: 100%;">
                                    {{ scope.row.sgCount }} 个
                                </div>
                                <div title="完成率" style="background-color: #FFF6E1;width: 100%;margin-top: 3px;">
                                    {{ scope.row.sgCompletedRate }}
                                </div>

                            </template>
                        </el-table-column>
                        <el-table-column prop="companyName" label="已完成/未完成任务数" align="center"
                            label-class-name="top_border">
                            <template slot-scope="scope">
                                <div title="已完成" style="background-color: #E4FFFB;width: 100%;">
                                    {{ scope.row.sgCompletedCount }} 
                                </div>
                                <div title="未完成任务数" style="background-color: #FFE8E8;width: 100%;margin-top: 3px;">
                                    {{ scope.row.sgUnfinishedCount }}
                                </div>

                            </template>
                        </el-table-column>
                    </el-table-column>
                    <el-table-column prop="sg10MinuteDeparture" label="10分钟出发率" align="center">
                    </el-table-column>
                    <el-table-column prop="sg40MinutesArrive" label="40分钟到达率" align="center">
                    </el-table-column>
                    <el-table-column prop="sgAverageDuration" label="平均清障救援时长（分钟）" align="center">
                    </el-table-column>
                </el-table-column>
            </el-table-column>

        </el-table>


        <el-dialog :title="currentClearanceType == 1 ? '故障服务情况分析表' : '事故处置情况分析表'" :visible.sync="serviceAnalysisDialog"
            width="90%">
            <div class="export_btn" style="float: right;margin-bottom: 10px;">
                <el-button type="primary" @click="handlerExport(currentClearanceType)">导出</el-button>
            </div>

            <el-table :loading="table.loading" :data="table.datas2" style="width: 100%;" lazy row-key="id"
                :load="loadFn2" :tree-props="{ children: 'children', hasChildren: 'hasChildren' }">
                <el-table-column prop="deptName" label="单位名称" align="left" width="170">
                </el-table-column>

                <el-table-column label="清障救援任务数（项）" align="center" label-class-name="no_border">
                    <el-table-column prop="totalCount" label="" align="center">
                    </el-table-column>

                    <el-table-column prop="gzOrderCount" label="自主清障救援任务数（项）" align="center"
                        label-class-name="top_border no_border">

                        <el-table-column prop="zzTotalCount" label="" align="center">
                        </el-table-column>

                    <el-table-column prop="" label="其中正常清障救援任务数（项）" align="center"
                        label-class-name="no_border top_border">

                        <el-table-column prop="zzNormalCount" label="" align="center">
                        </el-table-column>
                        <el-table-column prop="zzNormalCompletedCount" label="已完成任务数（项）" align="center"
                            label-class-name="top_border">
                        </el-table-column>

                        <el-table-column prop="zzNormalUnfinishedCount" label="未完成任务数（项）" align="center"
                            label-class-name="top_border">
                        </el-table-column>
                        <el-table-column prop="zzNormalCompletedRate" label="完成率（%）" align="center"
                            label-class-name="top_border">
                        </el-table-column>


                        </el-table-column>


                    <el-table-column prop="" label="其中空驶清障救援任务数（项）" align="center"
                        label-class-name="no_border top_border">
                        <el-table-column prop="zzAbnormalCount" label="" align="center">
                        </el-table-column>
                        <el-table-column prop="zzAbnormalDepartureCount" label="出发空驶任务数（项）" align="center"
                            label-class-name="top_border">
                        </el-table-column>
                        <el-table-column prop="zzAbnormalArriveCount" label="到达空驶任务数（项）" align="center"
                            label-class-name="top_border">
                        </el-table-column>



                    </el-table-column>

                        <el-table-column prop="zzDelayRescueCount" label="其中延后救援任务数（项）" align="center"
                            label-class-name="top_border">
                        </el-table-column>

                    </el-table-column>



                    <el-table-column prop="" label="社会清障救援任务数（项）" align="center"
                        label-class-name="top_border no_border">

                        <el-table-column prop="shTotalCount" label="" align="center">
                        </el-table-column>

                        <el-table-column prop="" label="其中正常清障救援任务数（项）" align="center"
                            label-class-name="no_border top_border">

                            <el-table-column prop="shNormalCount" label="" align="center">
                            </el-table-column>
                            <el-table-column prop="shNormalCompletedCount" label="已完成任务数（项）" align="center"
                                label-class-name="top_border">
                            </el-table-column>
                            <el-table-column prop="shNormalUnfinishedCount" label="未完成任务数（项）" align="center"
                                label-class-name="top_border">
                            </el-table-column>
                            <el-table-column prop="shNormalCompletedRate" label="完成率（%）" align="center"
                                label-class-name="top_border">
                            </el-table-column>


                        </el-table-column>




                        <el-table-column prop="shAbnormalCount" label="其中空驶清障救援任务数（项）" align="center"
                            label-class-name="top_border">
                        </el-table-column>

                    </el-table-column>


                </el-table-column>



            </el-table>

        </el-dialog>
    </div>
</template>

<script>
import {
    getDeptListByUser,
    getDepartmentTree
} from "@/api/common.js";
import {
    monthTotalStat,
    monthTotalStatByType
} from '@/api/clearanceRescue/anaysis'
import { uuid } from '@/utils/utils'
import moment from "moment";
export default {

    data() {
        return {
            exportTimeType: null,
            isDelayRescueList: [
                {
                    label: '是',
                    value: 1
                },
                {
                    label: '否',
                    value: 0
                },
            ],
            depList: [],
            DWList: [],
            cascaderKey: 0,
            // 服务情况的弹窗
            serviceAnalysisDialog: false,
            currentClearanceType: 1,
            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: "left",
                    pageSizes: [10, 20, 50],
                    layouts: [
                        "Sizes",
                        "PrevJump",
                        "PrevPage",
                        "Number",
                        "NextPage",
                        "NextJump",
                        "FullJump",
                        "Total",
                    ],
                    perfect: true,
                },
                datas: [],
                datas2: []
            },

            params: {
                timeType: 'MONTH',
                beginTime: '',
                endTime: '',
            },
            monthList: [
                {
                    label: '一月',
                    value: '01'
                },
                {
                    label: '二月',
                    value: '02'
                },
                {
                    label: '三月',
                    value: '03'
                },
                {
                    label: '四月',
                    value: '04'
                },
                {
                    label: '五月',
                    value: '05'
                },
                {
                    label: '六月',
                    value: '06'
                },
                {
                    label: '七月',
                    value: '07'
                },
                {
                    label: '八月',
                    value: '08'
                },
                {
                    label: '九月',
                    value: '09'
                },
                {
                    label: '十月',
                    value: '10'
                },
                {
                    label: '十一月',
                    value: '11'
                },
                {
                    label: '十二月',
                    value: '12'
                },

            ],
            xcdate: [],
            title: ''
        };
    },

    created() {
        // this.setDate()
    },

    mounted() {
        this.getData()
        this.getDptData()
        let time = moment(new Date()).format('yyyy-MM').split('-')
        this.title = `${time[0]}年${time[1]}月清障救援情况统计月报`
    },

    methods: {

        // 重置筛选条件
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.params.createBeginTime = ''
            this.params.createEndTime = ''
            this.exportTimeType = null
            this.params.statDateStr = null
            this.xcdate = []
            this.getData()
        },

        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.params.companyId = undefined
                this.params.orgId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },

        // 获取公司列表
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },

        // 设置日期
        setDate() {
            // 获取当前日期
            let currentDate = new Date();

            // 获取上个月的日期
            currentDate.setMonth(currentDate.getMonth() - 1);

            // 获取上个月的第一天
            let firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
            // 获取上个月的最后一天
            let lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);


            this.params.beginTime = moment(firstDayOfMonth).format('yyyy-MM-DD HH:mm:ss');  // 上个月的开始时间
            this.params.endTime = moment(lastDayOfMonth).format('yyyy-MM-DD HH:mm:ss');    // 上个月的结束时间

        },

        // 三个报表的导出
        handlerExport(type) {

            let code = ''
            let title = ''
            switch (type) {
                case 0:
                    code = 'qz_month_report'
                    title = '清障救援情况统计月报表'
                    break;
                case 1:
                    code = 'qz_month_by_type'
                    title = '故障服务情况分析表'
                    break;
                case 2:
                    code = 'qz_month_by_type'
                    title = '事故处置情况分析表'
                    break;

                default:
                    break;
            }
            let exportParams = {
                ...this.params
            }
            if (type == 1) exportParams.clearanceType = 2
            if (type == 2) exportParams.clearanceType = 1
            if (this.params.timeType == 'CUSTOM' && this.exportTimeType) exportParams.timeType = this.exportTimeType
            this.download(`/statistics/qz/monthReportExportTemplate/${code}`, {
                ...exportParams
            }, `${title}.xlsx`)
        },

        // 故障服务情况分项表、事故处置情况分项表弹窗
        async openDialog(type) {
            this.table.loading = true
            this.serviceAnalysisDialog = true
            let bodyData = {
                ...this.params,
                clearanceType: type,
                groupByColumn: 'company_id'
            }

            let { data } = await monthTotalStatByType(bodyData)
            data?.map(t => {
                t.id = uuid()
                t.hasChildren = true
            })
            this.table.datas2 = data
            this.currentClearanceType = type
            this.table.loading = false

        },

        // 故障服务情况分项表、事故处置情况分项表弹窗 子节点懒加载
        async loadFn2(tree, treeNode, resolve) {
            let bodyData = {
                ...this.params,
                companyId: tree.deptId,
                clearanceType: this.currentClearanceType
            }
            let { data } = await monthTotalStatByType(bodyData)
            data?.map(t => {
                t.id = uuid()
            })
            resolve(data)
        },

        // 子节点懒加载
        async loadFn(tree, treeNode, resolve) {
            let bodyData = {
                ...this.params,
                companyId: tree.deptId,
                isTotal: false
            }
            let { data } = await monthTotalStat(bodyData)
            data?.map(t => {
                t.id = uuid()
            })
            resolve(data)
        },


        async getData() {
            this.table.loading = true
            let timeType1 = null
            if (this.xcdate && this.xcdate[0] && !this.xcdate[1]) {
                timeType1 = 'YEAR'
                this.params.statDateStr = this.xcdate[0]
                this.title = `${this.xcdate[0]}年清障救援情况统计月报`
            }
            if (this.xcdate && !this.xcdate[0] && this.xcdate[1]) {
                timeType1 = 'MONTH'
                this.params.statDateStr = moment(new Date()).format('yyyy') + '-' + this.xcdate[1]
                this.title = `${this.xcdate[1]}月清障救援情况统计月报`
            }
            if (this.xcdate && this.xcdate[0] && this.xcdate[1]) {
                timeType1 = 'MONTH'
                this.params.statDateStr = this.xcdate[0] + '-' + this.xcdate[1]
                this.title = `${this.xcdate[0]}年${this.xcdate[1]}月清障救援情况统计月报`
            }
            if (this.params.timeType == 'MONTH') {
                let time = moment(new Date()).format('yyyy-MM').split('-')
                this.title = `${time[0]}年${time[1]}月清障救援情况统计月报`
            }
            if (this.params.timeType == 'YEAR' && !this.xcdate[0]) this.title = `${moment(new Date()).format('yyyy')}年清障救援情况统计月报`
            let bodyData = {
                ...this.params,
                groupByColumn: 'company_id'
            }
            if (timeType1) {
                bodyData.timeType = timeType1
                this.exportTimeType = timeType1
            }
            let { data } = await monthTotalStat(bodyData)
            data?.map(t => {
                t.hasChildren = t.deptId ? true : false
                t.id = uuid()
            })
            this.table.datas = data
            this.table.loading = false
        }
        
    },
};
</script>

<style lang="scss" scoped>
::v-deep .el-table--border th.el-table__cell.no_border {
    border-bottom: none !important;
}

::v-deep .el-table--border th.el-table__cell.top_border {
    border-top: 1px solid #dfe6ec !important;
}

::v-deep .el-date-editor.el-input {
    width: 8.5vw;
}
</style>