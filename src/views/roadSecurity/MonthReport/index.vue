<template>
    <div>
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
            <el-form-item label="开始日期">
                <el-date-picker  style="width: 150px;margin-right: 8px;"
                  v-model="xcdate[0]" type="date" placeholder="开始日期">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="结束日期">
                <el-date-picker  style="width: 150px;margin-right: 8px;"
                  v-model="xcdate[1]" type="date" placeholder="结束日期">
                </el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="getData">查询</el-button>
            </el-form-item>
            <el-form-item>
                <el-button @click="resetForm">重置</el-button>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="exportDoc('xc_month_report')">导出</el-button>
            </el-form-item>
        </el-form>
        <div v-loading="loading">
            <!-- <h2 style="text-align: center;">{{ tableTitle||'' }}</h2> -->
            <el-table :data="tableData" style="width: 100%" :header-cell-style="headerStyle" @header-click="handleCellClick"
                :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" row-key="id"  lazy :load="changeExpand" :indent="4"
                >
                <el-table-column prop="deptName" label="单位名称"  width="180">
                </el-table-column>
                <el-table-column label="总体巡查任务数/巡查率/完成率" align="center">
                    <el-table-column label="" align="center">
                        <template slot-scope="scope">
                            <span>{{ scope.row.totalCount }}/{{ scope.row.patrolRate }}/{{ scope.row.completedRate }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column align="center">
                        <!-- 表头标题 -->
                        <template slot="header">
                            <span>常规巡查、机动巡查、专项巡查<br />任务数/巡查率/完成率</span>
                        </template>
                        <el-table-column label="" align="center">
                            <template slot-scope="scope">
                                <span>{{ scope.row.xcCount }}/{{ scope.row.xcPatrolRate }}/{{ scope.row.xcCompletedCount
                                    }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="city" align="center">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中常规巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <el-table-column label="" align="center">
                                <template slot-scope="scope">
                                    <span :title="scope.row.cgPatrolRoadMileage">{{ scope.row.cgCount }}/{{ scope.row.cgPatrolRate }}/{{ scope.row.cgCompletedRate
                                        }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="province" align="center" width="180">
                                <!-- 表头标题 -->
                                <template slot="header">
                                    <span>其中存在巡查异常的巡查<br />任务数/异常数</span>
                                </template>
                                <template slot-scope="scope">
                                    <span>{{ scope.row.cgPatrolAbnormalCount }}/{{ scope.row.cgAbnormalCount }}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                        <el-table-column prop="city" align="center">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中机动巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <el-table-column label="" align="center">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.jdCount }}/{{ scope.row.jdPatrolRate }}/{{ scope.row.jdCompletedRate
                                        }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="province" align="center" width="180">
                                <!-- 表头标题 -->
                                <template slot="header">
                                    <span>其中存在巡查异常的巡查<br />任务数/异常数</span>
                                </template>
                                <template slot-scope="scope">
                                    <span>{{ scope.row.jdPatrolAbnormalCount }}/{{ scope.row.jdAbnormalCount }}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                        <el-table-column prop="city" align="center">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中专项巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <el-table-column prop="province" label="" align="center">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.zxCount }}/{{ scope.row.zxPatrolRate }}/{{ scope.row.zxCompletedRate
                                        }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="province" align="center" width="180">
                                <!-- 表头标题 -->
                                <template slot="header">
                                    <span>其中存在巡查异常的巡查<br />任务数/异常数</span>
                                </template>
                                <template slot-scope="scope">
                                    <span>{{ scope.row.zxPatrolAbnormalCount }}/{{ scope.row.zxAbnormalCount }}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="调度任务数(项)" align="center">
                        <el-table-column prop="province" label="" align="center">
                            <template slot-scope="scope">
                                <span>{{ scope.row.ddCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="city" align="center" width="180">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中发起的调度巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <template slot-scope="scope">
                                <span>{{ scope.row.ddCount }}/{{ scope.row.ddPatrolRate }}/{{
                scope.row.ddCompletedRate }}</span>
                            </template>
                        </el-table-column>
                    </el-table-column>
                </el-table-column>
            </el-table>
        </div>
        <!-- 弹窗 -->
        <el-dialog title="" :visible.sync="dialogVisible" width="80%" :before-close="handleClose">
            <!-- 常规+机动+专项 -->
            <PatrolTable :Title="title" :TypeData="typeData" :partoltype="partolType" :formInLine="formInline" v-if="dialogType == 'xc'" />
            <!-- 调度 -->
            <div v-if="dialogType == 'ddxc'" v-loading="ddLoading">
                <div style="display: flex;justify-content: flex-end;">
                    <el-button type="primary" @click="exportDoc('xc_month_by_type')">导出</el-button>
                </div>
                <h2 class="header_title">{{ title || '' }}</h2>
                <el-table :data="typeData" style="width: 100%" :header-cell-style="dispatchStyle" 
                 :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
                  row-key="id"   lazy
                  :load="changeExpandDd">
                    <el-table-column prop="deptName" label="单位名称" align="center" width="180">
                    </el-table-column>
                    <el-table-column prop="orderCount" label="调度任务数（项）" align="center">
                    </el-table-column>
                    <el-table-column label="巡查任务数（项）" align="center">
                        <el-table-column prop="name" label="" align="center">
                            <template slot-scope="scope">
                                <span>{{ scope.row.totalCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中已开始巡查任务数">
                            <template slot-scope="scope">
                                <span>{{ scope.row.startedCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中未开始巡查任务数">
                            <template slot-scope="scope">
                                <span>{{ scope.row.notStartedCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="巡查率（%）">
                            <template slot-scope="scope">
                                <span>{{ scope.row.patrolRate }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中已完成巡查任务数（项）">
                            <template slot-scope="scope">
                                <span>{{ scope.row.completedCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中未完成巡查任务数（项）">
                            <template slot-scope="scope">
                                <span>{{ scope.row.notCompletedCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="完成率（%）">
                            <template slot-scope="scope">
                                <span>{{ scope.row.completedRate }}</span>
                            </template>
                        </el-table-column>
                    </el-table-column>
                    <el-table-column prop="date" label="巡查任务里程（公里）" align="center">
                        <el-table-column prop="name" label="" align="center">
                            <template slot-scope="scope">
                                <span>{{ scope.row.totalMileage }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中已完成巡查任务里程">
                            <template slot-scope="scope">
                                <span>{{ scope.row.completedMileage }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中未完成巡查任务里程">
                            <template slot-scope="scope">
                                <span>{{ scope.row.notCompletedMileage }}</span>
                            </template>
                        </el-table-column>
                    </el-table-column>
                </el-table>
            </div>
        </el-dialog>
    </div>

</template>
<script>
import PatrolTable from './patrolTable.vue'
import { monthTotalStat, monthStatByType } from '@/api/roadSecurity/anaysis.js'
import { getDeptListByUser, getDepartmentList } from '@/api/common.js'
import moment from 'moment'
import { uuid } from '@/utils/utils'
export default {
    data() {
        return {
            xcdate:[],
            partolType:null,//巡查类型
            ddLoading:false,
            loading:false,
            typeData:[],//分项表数据
            // 联级选择器的key
            cascaderKey: 0,
            deplist: [],//公司列表
            orgList: [],//部门列表
            dialogType: '',//弹窗内容
            tableData: [],//表格数据
            // 查询条件
            formInline: {
                companyId: null,
                deptId: null,
                timeType: 'MONTH',
                statDateStr: moment(new Date()).format('yyyy-MM'),
                isReport: true
            },
            title: "",//弹窗标题
            tableTitle:'',//表格标题
            dialogVisible: false,//弹窗出现判断条件
        }
    },
    components: {
        PatrolTable
    },
    methods: {
        // 获取数据
        async getData() {
            if(this.xcdate && this.xcdate.length >0){
                this.xcdate[0]?this.formInline.beginTime = moment(this.xcdate[0]).format('yyyy-MM-DD')+' 00:00:00': this.formInline.beginTime = null
                this.xcdate[1]?this.formInline.endTime = moment(this.xcdate[1]).format('yyyy-MM-DD')+' 23:59:59':this.formInline.endTime = null
                this.formInline.timeType = 'CUSTOM'
                this.formInline.statDateStr = null
                let time = moment(this.xcdate[0]).format('yyyy-MM-DD').split('-')
                this.tableTitle = `${time[0]}年${time[1]}月路网巡查总体情况表`
            }else{
                let time = this.formInline.statDateStr.split('-')
                this.tableTitle = `${time[0]}年${time[1]}月路网巡查总体情况表`
            }
            this.loading = true
            const res = await monthTotalStat({ ...this.formInline })
            // 排除部门和公司查询
            if (!this.formInline.deptId && !this.formInline.companyId) {
                res.data.forEach((i, index) => {
                    //排除各小计
                    if(i.deptName != '总计' && i.deptName != '还贷性小计' && i.deptName != '经营性小计') {
                        i.hasChildren = true
                        i.id = uuid()
                    }
                })
            }
            this.tableData = res.data
            this.loading = false
        },
        // 展开行方法
        async changeExpand(tree, treeNode, resolve) {
            // 展开
                const res = await monthTotalStat({ timeType: 'YEAR', companyId: tree.deptId, isTotal:false })
                res.data.forEach(i =>{
                    i.id = uuid()
                })
                // this.tableData.forEach((i) => {
                //     if (i.deptId == tree.deptId) i.children = Object.freeze(res.data)
                // })
                resolve(res.data)
        },
        // 导出
        exportDoc(type){
            // 总表
            if(type =='xc_month_report') { 
                this.download(`/statistics/xc/monthReportExportTemplate/${type}`, {
                ...this.formInline
                }, '路网巡查月报.xlsx')
            }
            // 调度巡查
            if(type =='xc_month_by_type'){
                this.download(`/statistics/xc/monthReportExportTemplate/${type}`, {
                ...this.formInline,
                patrolType:3
                }, '调度巡查分项表.xlsx')
            }
        },
        // 调度任务展开行
        async changeExpandDd(tree, treeNode, resolve){
                // 展开
                const res = await monthStatByType({ timeType: 'YEAR', companyId: tree.deptId,patrolType:3 })
                // this.typeData.forEach((i) => {
                //     if (i.deptId == row.deptId) i.children = Object.freeze(res.data)
                // })
                res.data.forEach(i =>{
                    i.id = uuid()
                })
                resolve(res.data)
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
        handleClose(){
            this.dialogVisible = false
            this.dialogType = null
        },
        // 重置查询条件
        resetForm() {
            this.formInline = {
                companyId: null,
                deptId: null,
                timeType: 'MONTH',
                statDateStr: moment(new Date()).format('yyyy-MM'),
                isReport: true
            }
            this.xcdate = []
            this.getData()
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
        // 调度列表表头样式
        dispatchStyle({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0 && columnIndex === 2) return 'border-bottom:none;'
            if (rowIndex === 0 && columnIndex === 3) return 'border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 4) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 6) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 8) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 9) return 'border-top:1px solid #dfe6ec;'
        },
        // 表头单元格
        async handleCellClick(column, event) {
            let time = ''
            if(this.xcdate && this.xcdate.length >0){
                time = moment(this.xcdate[0]).format('yyyy-MM-DD').split('-')
            }else{
                time = this.formInline.statDateStr.split('-')
            }
            switch (event.target.innerText) {
                case '其中常规巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]}月常规巡查情况分项统计表`
                    this.changeStatus(0)
                    break;
                case '其中机动巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]}月机动巡查情况分项统计表`
                    this.changeStatus(1)
                    break;
                case '其中专项巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]}月专项巡查情况分项统计表`
                    this.changeStatus(2)
                    break;
                case '其中发起的调度巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]}月调度巡查情况分项统计表`
                    const res = await monthStatByType({...this.formInline,patrolType:3})
                    // 排除部门和公司查询
                    if (!this.formInline.deptId && !this.formInline.companyId) {
                        res.data.forEach((i, index) => {
                            i.hasChildren = true
                            i.id = uuid()
                        })
                    }
                    this.typeData = res.data
                    this.dialogType = 'ddxc'
                    this.dialogVisible = true
                default:
                    break;
            }
        },
        // 修改巡查状态值
        async changeStatus(type) {
            const res = await monthStatByType({...this.formInline,patrolType:type})
            // 排除部门和公司查询
            if (!this.formInline.deptId && !this.formInline.companyId) {
                res.data.forEach((i, index) => {
                    i.hasChildren = true
                    i.id = uuid()
                })
            }
            this.typeData = res.data
            this.dialogType = 'xc'
            this.partolType = type
            this.dialogVisible = true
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
</style>