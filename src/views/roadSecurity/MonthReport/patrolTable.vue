<template>
    <div>
        <div style="display: flex;justify-content: flex-end;">
            <el-button type="primary" @click="exportDoc('xc_month_by_type')">导出</el-button>
        </div>
        <h2 class="header_title">{{ Title ||'' }}</h2>
        <div v-loading="loading">
            <el-table :data="tableData" style="width: 100%" :header-cell-style="headerStyle"
            :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" 
            row-key="id"
            lazy :load="changeExpand"
            >
                <el-table-column prop="deptName"  align="center" width="180">
                    <template slot="header">
                        <div style="justify-content: center; align-items: center;display: flex;width: 100%;">单位名称</div>
                    </template>
                </el-table-column>
                <el-table-column label="巡查任务数（项）" align="center">
                    <el-table-column prop="name" label="" align="center">
                        <template slot-scope="scope">
                            <span>{{ scope.row.totalCount }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column align="center" class="origin" label="其中已开始巡查任务数（项）">
                        <template slot-scope="scope">
                            <span>{{ scope.row.startedCount }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column align="center" class="origin" label="其中未开始巡查任务数（项）">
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
                        <el-table-column prop="name" label="" align="center">
                            <template slot-scope="scope">
                                <span>{{ scope.row.completedCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中存在巡查异常的巡查任务数">
                            <template slot-scope="scope">
                                <span>{{ scope.row.patrolAbnormalCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column align="center" class="origin" label="其中存在巡查异常的巡查异常数">
                            <template slot-scope="scope">
                                <span>{{ scope.row.abnormalCount }}</span>
                            </template>
                        </el-table-column>
                    </el-table-column>
                    <el-table-column align="center" class="origin" label="其中未完成巡查任务数（项）">
                        <template slot-scope="scope">
                                <span>{{ scope.row.notCompletedCount }}</span>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column align="center" class="origin" label="完成率（%）">
                        <template slot-scope="scope">
                                <span>{{ scope.row.completedRate }}</span>
                        </template>
                    </el-table-column> -->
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
    </div>

</template>
<script>
import { monthTotalStat,monthStatByType } from '@/api/roadSecurity/anaysis.js'
import { uuid } from '@/utils/utils'
export default {
    data() {
        return {
            tableData:[],
            loading:false,
        }
    },
    props:{
        Title:{
            type:String
        },
        TypeData:{
            type:Array,
        },
        partoltype:{
            type:Number
        },
        formInLine:{
            type:Object
        }
    },
    methods: {
        // 表格表头样式
        headerStyle({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0 && columnIndex === 1) return 'border-bottom:none;'
            if (rowIndex === 0 && columnIndex === 2) return 'border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 4) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 6) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 2 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 2 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 2 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 8) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 9) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 2 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
        },
        // 展开行方法
        async changeExpand(tree, treeNode, resolve) {
                const res = await monthStatByType({ timeType: 'YEAR', companyId: tree.deptId,patrolType:this.partoltype })
                res.data.forEach(i =>{
                    i.id = uuid()
                })
                resolve(res.data)
                // this.tableData.forEach((i) => {
                //     if (i.deptId == row.deptId) i.children = Object.freeze(res.data)
                // })
        },
                // 导出
            exportDoc(type){
                let name = ''
                if(this.partoltype == 0) name ='常规巡查分项表.xlsx'
                if(this.partoltype == 1) name ='机动巡查分项表.xlsx'
                if(this.partoltype == 2) name ='专项巡查分项表.xlsx'
                this.download(`/statistics/xc/monthReportExportTemplate/${type}`, {
                ...this.formInLine,
                patrolType:this.partoltype
                }, name)
        },
    },
    mounted() {
        this.tableData = this.TypeData
    },
    // watch:{
    //     TypeData:{
    //         handler(newValue, oldValue){
    //             this.tableData = newValue
    //             console.log(this.tableData,'@@');
    //         },
    //         immediate:true,
    //         deep:true
    //     }
    // }
}
</script>
<style lang="scss" scoped>
.header_title{
    text-align: center;
}
</style>