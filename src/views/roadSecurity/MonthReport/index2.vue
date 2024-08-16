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
            <el-form-item label="年份">
                <el-date-picker
                    v-model="xcdate[0]"
                    type="year"
                    format="yyyy"
                    value-format="yyyy"
                    placeholder="选择年份">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="月份">
                <el-select v-model="xcdate[1]" placeholder="请选择月份">
                    <el-option v-for="(item,index) in monthList" :label="item.label" :value="item.value"></el-option>
                </el-select>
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
            <h2 style="text-align: center;">{{ tableTitle||'' }}</h2>
            <el-table :data="tableData" style="width: 100%" row-key="id" border lazy :load="changeExpand"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" >
            <el-table-column prop="deptName" label="单位名称" align="center">
            </el-table-column>
            <el-table-column  label="巡查任务" align="center">
                <el-table-column prop="totalCount" label="总巡查任务数（项）" align="center">
                </el-table-column>
                <el-table-column prop="startedCount" label="已开始巡查任务数（项）" align="center">
                </el-table-column>
                <el-table-column prop="notStartedCount" label="未开始巡查任务数（项）" align="center">
                </el-table-column>
                <el-table-column prop="patrolRate" label="巡查率（%）" align="center">
                </el-table-column>
                <el-table-column prop="completedCount" label="已完成巡查任务数（项）" align="center">
                </el-table-column>
                <el-table-column prop="patrolAbnormalCount" label="巡查异常任务数（项）" align="center">
                </el-table-column>
                <el-table-column prop="abnormalCount" label="异常巡查异常数（条）" align="center">
                </el-table-column>
                <el-table-column prop="notCompletedCount" label="未完成巡查任务数（项）" align="center">
                </el-table-column>
                <el-table-column prop="completedRate" label="完成率（%）" align="center">
                </el-table-column>
            </el-table-column>
            <el-table-column  label="巡查里程" align="center">
                <el-table-column prop="totalMileage" label="巡查总里程（公里）" align="center">
                </el-table-column>
                <el-table-column prop="completedMileage" label="已完成巡查里程（公里）" align="center">
                </el-table-column>
                <el-table-column prop="notCompletedMileage" label="未完成巡查里程（公里）" align="center">
                </el-table-column>
            </el-table-column>
        </el-table>
        </div>
    </div>

</template>
<script>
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
            monthList:[
                {
                    label:'一月',
                    value:'01'
                },
                {
                    label:'二月',
                    value:'02'
                },
                {
                    label:'三月',
                    value:'03'
                },
                {
                    label:'四月',
                    value:'04'
                },
                {
                    label:'五月',
                    value:'05'
                },
                {
                    label:'六月',
                    value:'06'
                },
                {
                    label:'七月',
                    value:'07'
                },
                {
                    label:'八月',
                    value:'08'
                },
                {
                    label:'九月',
                    value:'09'
                },
                {
                    label:'十月',
                    value:'10'
                },
                {
                    label:'十一月',
                    value:'11'
                },
                {
                    label:'十二月',
                    value:'12'
                },

            ]
        }
    },
    methods: {
        // 获取数据
        async getData() {
            if(this.xcdate && this.xcdate.length >0){
                if(this.xcdate[1] && this.xcdate[0]){
                    this.formInline.timeType = 'MONTH'
                    this.tableTitle = `${this.xcdate[0]}年${this.xcdate[1]}月路网巡查总体情况报表`
                    this.formInline.statDateStr = moment(this.xcdate[0]).format('yyyy')+'-'+this.xcdate[1]
                }else if(this.xcdate[0] && !this.xcdate[1]){
                    this.tableTitle = `${this.xcdate[0]}年路网巡查总体情况报表`
                    this.formInline.timeType = 'YEAR'
                    this.formInline.statDateStr = moment(this.xcdate[0]).format('yyyy')
                }else if(!this.xcdate[0] && this.xcdate[1]){
                    this.formInline.timeType = 'MONTH'
                    this.formInline.statDateStr = moment(new Date()).format('yyyy')+'-'+this.xcdate[1]
                    this.tableTitle = `${moment(new Date()).format('yyyy')}年${this.xcdate[1]}月路网巡查总体情况报表`
                }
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
            this.orgList = []
            this.getData()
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
        let time = moment(new Date()).format('yyyy-MM').split('-')
        this.xcdate[0] = time[0]
        this.xcdate[1] = time[1]
        this.getData()
    },
}
</script>
<style lang="scss" scoped>
.header_title {
    text-align: center;
}
 ::v-deep .el-table--border .el-table__cell:first-child .cell{
    display: flex;
}
::v-deep .el-date-editor.el-input{
    width: 8vw;
}
</style>