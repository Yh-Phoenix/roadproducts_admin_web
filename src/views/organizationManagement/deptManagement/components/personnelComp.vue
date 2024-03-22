<template>
    <div class="personnel_comp">

        <el-row>
            <el-form ref="ruleForm" label-width="90px" :inline="true" :model="formInline">

                <el-col :span="6">
                    <el-form-item label="姓名" prop="nickName">
                        <el-input v-model="formInline.nickName" placeholder="请输入" style="width: 100%" />
                    </el-form-item>
                </el-col>
                <el-col :span="6">
                    <el-form-item label="电话号码" prop="phonenumber">
                        <el-input v-model="formInline.phonenumber" placeholder="请输入" style="width: 100%" />
                    </el-form-item>

                </el-col>

                <el-col :span="6">

                    <el-form-item label="合同性质" prop="personContract">
                        <el-select v-model="formInline.personContract" clearable placeholder="请选择">
                            <el-option v-for="item in dict.type.person_contract" :key="item.value" :label="item.label"
                                :value="item.value"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="6">
                    <el-form-item label="任职状态：" prop="jobStatus">
                        <el-select v-model="formInline.jobStatus" placeholder="请选择">
                            <el-option v-for="item in optionsJobStatus" :key="item.value" :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col>



            </el-form>
        </el-row>

        <div style="display: flex; justify-content: flex-end;padding-right: 15px;">
            <el-button type="primary" @click="handleQuery(undefined)">查询</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
        </div>

        <el-button type="primary" style="margin-bottom: 15px;" @click="setAdd">新增</el-button>
        <el-button type="primary" style="margin-bottom: 15px;" @click="handleExport" >导出</el-button>

        <vxe-grid :pager-config="table.page" border resizable auto-resize height="700" @page-change="handlePageChange"
            :loading="table.loading" :columns="columns" :data="table.datas">

            <template #sex="{ row }">
                {{ row.sex == '0' ? '男' : '女' }}
            </template>

            <template #jobStatus="{ row }">
                <div style="display: flex;align-items: center;justify-content: center;">
                    <span :style="{ background: row.jobStatus == '1' ? '#1ab74a' : '#d01d1d' }"
                        style="display: inline-block;width: 10px;height: 10px;border-radius: 50%;margin-right: 4px;">
                    </span>
                    <span>
                        {{ row.jobStatus == '1' ? '在职' : '离职' }}
                    </span>
                </div>
            </template>


            <template #operation="{ row }">
                <el-button type="text" @click="handleEdit(row)">修改</el-button>
                <el-button type="text" @click="handleDel(row)">删除</el-button>
            </template>

        </vxe-grid>

        <details-dialog ref="details" :search="crow" @notice="handleQuery" :show.sync="isShowAdd"></details-dialog>

    </div>
</template>
  
<script>
import { geteMployeePage, delEmployee } from "@/api/organizationManagement.js";
const detailsDialog = () => import("../../unitDetails/personnelnfo/details.vue");

export default {
    dicts: ['person_contract'],
    components: { detailsDialog, },
    props: ['deptId'],
    watch: {
        // 监听传过来的id 如果改变就重新获取数据 重新渲染表格
        deptId: {
            handler(n, o) {
                // console.log(n);
                this.handleQuery(n)
                this.crow.deptId = n
            },
            immediate: true
        }
    },
    data() {
        return {
            table: {
                loading: true,
                page: {
                    currentPage: 1,
                    pageSize: 10,
                    pageSizes: [10, 20, 50],
                    total: 0,
                },
                datas: []
            },
            columns: [
                {
                    title: "公司名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "部门名称",
                    field: "deptName",
                    align: "center",
                },
                {
                    title: "姓名",
                    field: "nickName",
                    align: "center",
                },
                {
                    title: "性别",
                    slots: { default: "sex" },
                    align: "center",
                },
                {
                    title: "电话号码",
                    field: "phonenumber",
                    align: "center",
                },
                {
                    title: "合同性质",
                    field: "personContractDesc",
                    align: "center",
                },
                {
                    title: "任职状态",
                    slots: { default: "jobStatus" },
                    align: "center",
                },
                {
                    title: "备注",
                    field: "remark",
                    align: "center",
                },
                {
                    title: "操作",
                    // field: "companyName",
                    slots: { default: 'operation' },
                    align: "center",
                },
            ],
            // 添加弹窗
            isShowAdd: false,
            // 传给详情页的数据(只用到了公司名称)
            crow: {},

            formInline: {
                nickName: undefined,
                phonenumber: undefined,
                personContract: undefined,
                jobStatus: undefined,
                // isFilter: false
            },

            // 任职状态
            optionsJobStatus: [
                { label: "在职", value: "1" },
                { label: "离职", value: "2" },
            ],

        };
    },

    mounted() {
    },

    methods: {

        handleExport() {
            let queryParams = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: this.deptId,
            }
            this.download('/roadProducts/employee/export', {
                ...queryParams
            }, `人员管理_${new Date().getTime()}.xlsx`)
        },

        resetForm(formName) {
            this.$refs[formName].resetFields();
        },

        // 新增按钮
        setAdd() {
            this.isShowAdd = true;
            this.crow.deptId = this.deptId
            this.$nextTick(() => {
                this.$refs.details.initData(this.crow)
                this.$refs.details.setUrl("add");
                this.$refs.details.getUser();
                this.$refs.details.resetForm("ruleForm");
            })
        },

        // 列表删除按钮
        handleDel(row) {
            this.$confirm(`确定删除该条数据吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {
                    delEmployee(row.id)
                        .then((res) => {
                            // console.log({
                            //   res: res,
                            // });
                            if (res.code == 200) {
                                this.$message({
                                    message: "成功!",
                                    type: "success",
                                });
                                this.handleQuery();
                            }
                        })
                        .catch((err) => {
                            console.log(err);
                        });
                })
                .catch(() => { });
        },

        // 列表修改按钮
        handleEdit(row) {
            this.crow.deptId = row.companyId
            this.$nextTick(() => {
                this.$refs.details.initData(this.crow)
                this.$refs.details.getInfo(row.id);
                this.$refs.details.setUrl("edit");
            })

        },



        // 页码改变
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.handleQuery();
        },

        /** 获取列表数据 */
        handleQuery(n) {
            this.table.loading = true;
            let queryParams = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: n || this.deptId,
            }
            // console.log(queryParams);
            geteMployeePage(queryParams).then(response => {
                response.rows.map(t => {
                    // 将部门信息里的东西搬出来 方便表格字段绑定
                    t.deptName = t.dept.deptName
                    t.remark = t.remark || t.dept.remark
                })
                this.table.datas = response.rows;
                this.table.page.total = response.total;
                this.table.loading = false;
            }
            );
        },
    },
};
</script>