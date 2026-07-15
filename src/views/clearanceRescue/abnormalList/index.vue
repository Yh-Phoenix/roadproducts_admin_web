<template>
    <div class="app-container">
        <div class="params">
            <el-row>
                <el-form :inline="true" ref="ruleForm" :model="formInline">

                    <el-form-item label="" prop="companyId">
                        <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司"
                            @change="companyChange">
                            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                :value="item.deptId"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="" prop="deptId">
                        <el-cascader clearable placeholder="请选择部门名称" v-model="formInline.deptId" popper-class="cascader"
                            ref="cascader" :key="cascaderKey" :options="DWList"
                            :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                            expand-trigger="hover"></el-cascader>
                    </el-form-item>
                    <el-form-item label="查询时间" prop="timeType">
                        <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                        <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                        <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>

                        <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                            format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;"
                            v-model="formInline.beginTime" type="datetime" placeholder="开始日期">
                        </el-date-picker>
                        <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                            format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;"
                            v-model="formInline.endTime" type="datetime" placeholder="结束日期">
                        </el-date-picker>
                    </el-form-item>

                    <el-form-item label="" prop="">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('ruleForm')">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-row>
        </div>

        <el-row>
            <div style="float: right;margin: 0 0 10px;">
                <el-button @click="handleExport">导出</el-button>
            </div>
        </el-row>
        <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" @page-change="handlePageChange" @cell-click="handleCellClick"
            :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas"
            class="mytable-scrollbar">
            <template #handle="{ row }">
                <el-button @click="openDialog(row)" type="primary" size="small">修改时间</el-button>
                <el-button @click="openNoNormal(row)" type="primary" size="small">确认无异常</el-button>
          </template>
        </vxe-grid>
        <el-dialog
            title="修改时间"
            :visible.sync="dialogVisible"
            width="40%">
            <el-form ref="form" :model="form" label-width="160px">
                <el-form-item label="作业开始时间">
                    <el-col :span="12">
                    <el-date-picker type="datetime" placeholder="选择日期" value-format='yyyy-MM-dd HH:mm:ss' v-model="form.inWorkTime" style="width: 100%;"></el-date-picker>
                    </el-col>
                </el-form-item>
                <el-form-item label="作业结束时间">
                    <el-col :span="12">
                    <el-date-picker type="datetime" placeholder="选择日期" value-format='yyyy-MM-dd HH:mm:ss' v-model="form.endWorkTime" style="width: 100%;"></el-date-picker>
                    </el-col>
                </el-form-item>
            </el-form>


            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="confirmChangeTime">确 定</el-button>
            </span>
            </el-dialog>
    </div>
</template>

<script>
import {
    getDeptListByUser,
    getDepartmentTree,
} from "@/api/common.js";
import { abnormalDataList,changeNormalTime} from '@/api/clearanceRescue/abnormalList.js'
import {editClear} from '@/api/clearanceRescue/index.js'
export default {

    data() {
        return {
            formInline: {
                timeType: 'MONTH'
            },
            dialogVisible:false,//修改时间弹窗
            cascaderKey: 0,
            DWList: [],
            depList: [],
            // 表格配置
            table: {
                loading: true,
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
            },
            columns: [
                { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
                {
                    title: "公司名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "中队名称",
                    field: "orgName",
                    align: "center",
                },
                {
                    title: "工单编号",
                    field: "workOrderNumber",
                    align: "center",
                },
                {
                    title: "作业开始时间",
                    field: "zyStartTime",
                    align: "center",
                },
                {
                    title: "作业结束时间",
                    field: "zyEndTime",
                    align: "center",
                },
                {
                    title: "作业时间",
                    field: "zyTime",
                    align: "center",
                },
                {
                    title: "操作",
                    align: "center",
                    slots: { default: 'handle' },
                },
            ],
            form:{
                id:null,
                inWorkTime:null,
                endWorkTime:null
            }
        };
    },

    mounted() {
        this.getDptData()
        this.getData()
    },

    methods: {
        // 确定修改时间
        async confirmChangeTime(){
            try {
                const res =  await changeNormalTime({...this.form})
                this.dialogVisible = false
                this.$message.success('修改成功')
                this.getData()
            } catch (error) {
                this.$message.error('修改失败')
                this.dialogVisible = false
            }

        },
        // 确认无异常
        openNoNormal(e){
            this.$confirm('此操作将改变异常工单状态！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(async () => {
             const res = await editClear({
                id:e.id,
                isAbnormalDisplay:1
             })
             if(res.code==200){
                this.getData()
                this.$message({
            type: 'success',
            message: '已确认成功!'
          });
             }
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '取消确认'
          });          
        });
        },
        // 打开修改时间弹窗
        openDialog(e){
            this.form.id = e.id,
            this.form.inWorkTime = e.zyStartTime,
            this.form.endWorkTime = e.zyEndTime,
            this.dialogVisible = true
        },
        async handleExport() {
            this.download('/statistics/qz/abnormalDataListExport', {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize
            }, `清障异常数据列表_${new Date().getTime()}.xlsx`)
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage
            this.table.page.pageSize = pageSize
            this.getData()
        },
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.formInline.beginTime = undefined
            this.formInline.endTime = undefined
            this.getData()
        },
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },
        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.formInline.companyId = undefined
                this.formInline.deptId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },

        async getData() {
            if (this.formInline.endTime && !this.formInline.beginTime) {
                this.$message.warning('请选择开始时间')
                return
            }
            if (this.formInline.beginTime && !this.formInline.endTime) {
                this.$message.warning('请选择结束时间')
                return
            }
            this.table.loading = true
            let res = await abnormalDataList({ ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize })
            this.table.datas = res.rows
            this.table.page.total = res.total
            this.table.loading = false
        },

          handleCellClick(data){
            if(data.columnIndex==3){
                 this.$router.push(`/clearanceRescue/clearanceDetails?id=${data.row.id}&type=info`)


             
            }
        }
    },
};
</script>


<style lang="scss" scoped>
.app-container {
    background-color: #fff;
    min-height: 100vh;
    box-sizing: border-box
}
</style>
<style>
.cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}
</style>