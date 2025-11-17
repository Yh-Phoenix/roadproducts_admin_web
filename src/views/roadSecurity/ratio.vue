<!-- 路网巡查查询 -->
<template>
    <div class="app-container">
        <div class="params" style="display: flex;justify-content: space-between;margin-bottom: 10px;">
            <el-form :inline="true" ref="ruleForm" :model="formInline" style="width: 70%;">
                <el-row>
                    <el-col :span="4">
                        <el-form-item label="" prop="companyId">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择单位名称"
                                @change="deptTreeChange">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-form-item label="" prop="orgId">
                            <el-cascader :show-all-levels="false" placeholder="请选择部门名称" :key="cascaderKey"
                                :options="orgList" @change="handleChange" :props="{ value: 'id' }"
                                ref="cascader"></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-form-item label="" prop="companyId" v-if="!isAudit">
                            <el-select v-model="formInline.reviewStatus" clearable placeholder="请选择状态"
                               >
                                <el-option v-for="item in statusList" :key="item.value" :label="item.label"
                                    :value="item.value"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-form :inline="true" style="width: 200px;text-align: center;">
                <el-form-item>
                    <el-button type="primary" @click="getData">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button @click="resetForm('ruleForm')">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div>
            <vxe-grid highlight-hover-row stripe border max-height="700" :loading="table.loading" :columns="columns"
                :data="table.datas" :sort-config="{ remote: true }" class="mytable-scrollbar">
                <template #fileList="{ row }">
                    <p v-for="p in row.supportingDocumentList" :key="p.id"
                        style="display: flex;align-items: center;justify-content: center">
                        <span style="color: #1890ff; cursor: pointer;margin-right: 5px;" @click="handlePreviewDoc(p)">{{
                            p.fileName }}</span>

                    </p>
                </template>
                <template #option="{ row }">
                    <el-button type="text" @click="handleAudit(row)" v-hasPermi="['roadSecurity:ratio:btn']">审核</el-button>
                </template>
                <template #status="{ row }">
                    <span>{{ row.reviewStatus == 0?'未审核':row.reviewStatus == 1?'通过审核':'未通过审核' }}</span>
                </template>
            </vxe-grid>
            <VxePager align="left" background :loading="table.loading" :current-page="table.page.currentPage"
                :page-size="table.page.pageSize" :total="table.page.total"
                :layouts="['Sizes', 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Total']"
                @page-change="handlePageChange">
            </VxePager>
        </div>

        <el-dialog :title="fileName" :visible.sync="perviewFile" width="80vw">
            <div :style="{ height: '70vh', overflow: 'auto' }" ref="scrollContainer">
                <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
                    :src="fileUrl" style="height: auto;" />
                <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                    style="height: 100%;" />
                <iframe v-if="fileUrl.split('.')[1] == 'pdf'" :src="fileUrl" style="width: 100%;height: 98%;">
                </iframe>
                <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                    style="display: flex;justify-content: center;align-items: center;">
                    <el-image style="width: 400px; height: 400px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                    </el-image>
                </div>
            </div>
        </el-dialog>
        <el-dialog
  title="是否通过审核"
  :visible.sync="dialogVisible"
  width="30%"
  >
  <span slot="footer" class="dialog-footer">
    <el-button @click="dialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
  </span>
</el-dialog>
    </div>
</template>
  
<script>

import {
    patrolRatePendingReview,
    patrolRateReview
} from "@/api/roadSecurity/index.js";
import {
    getDeptListByUser,
    getDepartmentList,
} from "@/api/common.js";
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import DeptTree from "@/components/DeptTree/index.vue";
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'

export default {
    components: { VideoPreview, DeptTree, VueOfficeDocx, VueOfficeExcel, },
    name: 'RoadSecurityQuery',
    data() {
        return {
            dialogVisible:false,
            fileName: null,
            fileUrl: '',
            perviewFile: false,
            cascaderKey: 0,
            formInline: {
                companyId: null,
                orgId: null,
                reviewStatus:null,
            },
            isAudit:false,
            depList: [],
            orgList: [],
            statusList:[
                {
                    label:'待审核',
                    value:0
                },
                {
                    label:'通过审核',
                    value:1
                },
                {
                    label:'未通过审核',
                    value:2
                },
            ],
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
                        "Home",
                        "PrevJump",
                        "PrevPage",
                        "Number",
                        "NextPage",
                        "NextJump",
                        "End",
                        "FullJump",
                        "Total",
                    ],
                    perfect: true,
                },
                datas: [],
            },
           
        };
    },
    mounted() {
        if(this.$store.state.user.permissions.includes('roadSecurity:ratio:btn') || this.$store.state.user.permissions.includes('*:*:*')){
            this.isAudit = true // 集团审核领导不给看状态过滤筛选条件
            this.formInline.reviewStatus = 0
        }else{
            this.formInline.companyId = this.$store.state.user.userInfo.companyId
        }
        this.getDptData();
        this.getData();
    },
    computed:{
        columns(){
            if(this.$store.state.user.permissions.includes('roadSecurity:ratio:btn') || this.$store.state.user.permissions.includes('*:*:*')){
                return [
                { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    fixed: "left"
                },
                {
                    title: "部门名称",
                    field: "orgName",
                    align: "center",
                    fixed: "left",
                },
                {
                    title: "开始日期",
                    field: "startTime",
                    align: "center",
                },
                {
                    title: "结束日期",
                    field: "endTime",
                    align: "center",
                },
                {
                    title: "情况说明",
                    field: "situationDescription",
                    align: "center",
                },
                {
                    title: "证明材料",
                    slots: { default: "fileList" },
                    align: "center",
                    fixed: "right"
                },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    fixed: "right"
                },
            ]
            }else{
                return [
                { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    fixed: "left"
                },
                {
                    title: "部门名称",
                    field: "orgName",
                    align: "center",
                    fixed: "left",
                },
                {
                    title: "开始日期",
                    field: "startTime",
                    align: "center",
                },
                {
                    title: "结束日期",
                    field: "endTime",
                    align: "center",
                },
                {
                    title: "情况说明",
                    field: "situationDescription",
                    align: "center",
                },
                {
                    title: "证明材料",
                    slots: { default: "fileList" },
                    align: "center",
                    fixed: "right"
                },
                {
                    title: "状态",
                    slots: { default: "status" },
                    align: "center",
                    fixed: "right"
                },
            ]
            }
        }
    },
    methods: {
        handleAudit(data) {
            this.$confirm(`是否通过审核?`, "提示", {
                distinguishCancelAndClose: true,
                confirmButtonText: "通过",
                cancelButtonText: "不通过",
                type: "warning",
            })
                .then(async () => {
                   const res = await patrolRateReview({id:data.id,reviewStatus:1})
                   this.$message.success('通过审核')
                   this.getData();
                })
                .catch(async (action) => { 
                    if(action === 'cancel'){
                    const res = await patrolRateReview({id:data.id,reviewStatus:2}) 
                    this.$message.success('不通过审核')
                    this.getData();
                    }else{
                        return
                    }
          
                });
        },
        // 部门级联选择器
        handleChange(ids) {
            this.formInline.orgId = ids[ids.length - 1];
        },

        // 单位名称选择方法
        async deptTreeChange() {
            this.cascaderKey++;
            let { data } = await getDepartmentList(this.formInline.companyId);
            this.orgList = data;
        },

        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },
        // 在线预览
        handlePreviewDoc({ id, fileUrl, fileName }) {
            this.fileName = fileName
            this.fileUrl = process.env.VUE_APP_BASE_API + fileUrl
            this.perviewFile = true
        },

        resetForm(formName) {
            this.formInline = {
                companyId: null,
                orgId: null,
                reviewStatus:null,
            }
            this.cascaderKey = 0;
            if(this.$store.state.user.permissions.includes('roadSecurity:ratio:btn') || this.$store.state.user.permissions.includes('*:*:*')){
            this.formInline.reviewStatus = 0
        }else{
            this.formInline.companyId = this.$store.state.user.userInfo.companyId
        }
            this.getData();
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },
        async getData() {
            this.table.loading = true;
            const param = {
                ...this.formInline,
            };
            const res = await patrolRatePendingReview(param);
            this.table.datas = res.rows;
            this.table.page.total = res.total;
            this.table.loading = false;
        },
    },
};
</script>
  
<style lang="scss" scoped>
.app-container {
    background-color: #fff;
}

::v-deep .el-input--medium .el-input__inner {
    width: 155px;
}

::v-deep .vxe-table--render-default .col--last.col--ellipsis:not(.col--active)>.vxe-cell {
    overflow: visible !important;
    white-space: normal !important;
}
</style>