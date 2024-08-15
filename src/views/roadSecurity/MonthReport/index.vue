<!-- 路赔月报 -->
<template>
    <div>
        <el-form :inline="true" ref="ruleForm" :model="formInline">
            <el-form-item label="单位名称" prop="companyDesc">
                <el-select v-model="formInline.companyId" placeholder="请选择单位名称" clearable>
                    <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="年份" prop="companyDesc">
                <!-- <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择" @change="yearChange"
                    :picker-options="yearPickerOptions">
                </el-date-picker> -->
            </el-form-item>
            <el-form-item label="月份" prop="companyDesc">
                <!-- <el-date-picker v-model="month" type="month" value-format="yyyy-MM" placeholder="请选择"
                    @change="monthChange" :picker-options="pickerOptions">
                </el-date-picker> -->
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="handleQuery">查询</el-button>
            </el-form-item>
            <!-- <el-form-item>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item> -->
        </el-form>
        <!-- 表格数据 -->
        <!-- <div style="width: 100%;">
            <vxe-grid highlight-hover-row border stripe :auto-resize="true" max-height="700" :loading="table.loading"
                :columns="columns" :data="table.datas">
                <template #option="{ row }">
                    <el-row>
                        <el-col :span="8">
                            <span @click="handleDetail(row)" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="8">
                            <span @click="toPages(row)" class="click-sapn">打印</span>
                        </el-col>
                        <el-col :span="8">
                            <span @click="downloadDoc(row)" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template>
<template #statistical="{ row }">
                    <span class="click-sapn" @click="lookUp(row)">查看</span>
                </template>
</vxe-grid>
</div> -->
        <el-table :data="tableData" style="width: 100%" row-key="id" border lazy :load="load"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"  :span-method="objectSpanMethod">
            <el-table-column label="公司类型" align="center" type="">
                <template slot-scope="scope">
                    <div>{{ scope.row.companyType == 2 ?'还贷性公司':scope.row.companyType == 1 ?'经营性公司':'' }}</div>
                </template>
            </el-table-column>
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
</template>
<script>
import { getDeptListByUser } from '@/api/common.js'
import {getMonthStat} from '@/api/roadSecurity/index'
import moment from 'moment'
import { uuid } from '@/utils/utils'
export default {
    data() {
        const that = this
        return {
            // 查询条件
            formInline: {
                companyId: null,
                timeType: 'MONTH',
                statDateStr: moment(new Date()).format('yyyy-MM'),
                isReport: true
            },
            // 单位列表
            deplist: [],
            // 表格
            tableData:[],
            loading:false,
               //合并表格
            mergingRows: [],
            mergingPos: 0, //临时组
        }
    },
    mounted() {
        getDeptListByUser().then(
            res => {
                this.deplist = res.data
            }
        )
        this.getData()
        this.formInline.timeType = 'MONTH'
    },
    methods: {
        async getData() {
            this.loading = true
            const res =  await getMonthStat({...this.formInline})
            res.data.forEach((item)=>{
                if(item.deptName !='还贷性小计' && item.deptName !='经营性小计' && item.deptName !='总计'){
                    item.hasChildren = true
                    item.id = uuid()
                }
            })
            this.tableData = res.data
            this.loading = false
            this.getSpanData(this.tableData)
        },
        // 合并单位格数据处理
        getSpanData(data){
            console.log(data,'@@@@@@@');
            this.mergingRows = []
            this.mergingPos = 0
            data.map((item,i)=>{
                if (i === 0) {
                        this.mergingRows.push(1)
                        this.mergingPos = 0
                    } else {
                        if (data[i].companyType === data[i - 1].companyType) { //哪些数据是要合并的 合并的条件是什么
                            this.mergingRows[this.mergingPos] += 1
                            this.mergingRows.push(0)
                            console.log(data[i].children,'@@@');
                            if(data[i].children && data[i].children.length>0){
                                console.log(111);
                                this.mergingRows[this.mergingPos] += data[i].children.length
                                data[i].children.map((item)=>{
                                    this.mergingRows.push(0)
                                })
                            }
                        } else {
                            this.mergingRows.push(1)
                            this.mergingPos = i
                        }
                    }
            })
        },
        // 合并单元格方法
        objectSpanMethod({ row, column, rowIndex, columnIndex }) {
            if (columnIndex === 0) { //第一列
                    const _row = this.mergingRows[rowIndex];
                    const _col = 1;
                    return {
                        rowspan: _row,
                        colspan: _col
                    }
            }else{
                return {
                        rowspan: 1,
                        colspan: 1
                    }
            }
        },
        // 树形数据下拉
        async load(tree, treeNode, resolve){
            const res =  await getMonthStat({...this.formInline,companyId:tree.deptId})
            res.data.forEach((item)=>{
                item.id = uuid()
            })
            resolve(res.data)
            this.tableData.forEach((item)=>{
                if(item.deptId == tree.deptId) item.children = res.data
            })
            this.getSpanData(this.tableData)
        },


        handleQuery() {
            this.getData()
        },
        // 操作导出
        downloadDoc(e) {
            const param = {
                ...this.formInline,
                companyId: e.deptId,

            };
            if (this.year && !this.month) {
                let startStr = e.title.slice(0, 4)
                let endStr = e.title.slice(5, 7)
                param.timeType = 'MONTH',
                    param.statDateStr = startStr + '-' + endStr
            }
            this.download('/roadProducts/tReportRoadInfo/export', {
                ...param
            }, `巡查信息.xlsx`)
        },
        // 年份改变
        yearChange(e) {
            this.month = null
            this.formInline.timeType = 'YEAR'
            this.formInline.statDateStr = e
        },
        // 月份改变
        monthChange(e) {
            this.formInline.timeType = 'MONTH'
            this.formInline.statDateStr = e
        }
    },
}
</script>
<style scoped lang="scss">
.click-sapn {
    color: #3783F5;
    cursor: pointer;
}
</style>