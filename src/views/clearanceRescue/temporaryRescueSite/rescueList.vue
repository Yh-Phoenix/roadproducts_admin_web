<template>
    <div class="temporary_rescue">
        <div class="params">
            <el-row :gutter="24">
                <el-col :span="18">
                    <el-row>
                        <el-form :inline="true" ref="formInline" :model="formInline">
                            <el-col :span="4">
                                <el-form-item label="" prop="rescuePointName">
                                    <!-- <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司"
                                        @change="companyChange">
                                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                            :value="item.deptId"></el-option>
                                    </el-select> -->
                                    <el-input v-model="formInline.rescuePointName" placeholder="请输入救援点名称" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="4">
                                <el-form-item label="" prop="rescuePointUnit">
                                    <el-input v-model="formInline.rescuePointUnit" placeholder="请输入救援点单位" clearable />
                                </el-form-item>
                            </el-col>

                        </el-form>
                    </el-row>
                </el-col>
                <el-col :span="5" style="float: right;display: flex;justify-content: flex-end">
                    <el-button  type="text" style="max-width: 200px;font-size: 18px;margin-right: 20px">{{$route.query.year}}{{ $route.query.name }}-{{ $route.query.companyName }} </el-button>
                    <el-button @click="$router.go(-1)">返回</el-button>
                </el-col>
            </el-row>
        </div>
        <el-row style="margin-bottom: 10px;">
            <el-button @click="getData()" type="primary">查询</el-button>
                    <el-button @click="resetForm('formInline')" >重置</el-button>
            <el-button @click="showDialog(undefined)" type="primary" v-if="$route.query.companyId!=100 && ($route.query.status != 1 || $route.query.status != '1')">新增</el-button>
            <el-button  @click="handleExport" type="primary">导出</el-button>
        </el-row>
   
        <vxe-grid @page-change="handlePageChange" :pager-config="table.page" ref="table" highlight-hover-row stripe
            border max-height="700" :loading="table.loading" :columns="columns" :data="table.datas">

            <template #option="{ row }">
                <el-button type="text" @click="showDialog(row)">修改</el-button>
                <el-button type="text" @click="delPointHoliday(row)" v-if="$route.query.status != 1 || $route.query.status != '1'">删除</el-button>
            </template>

        </vxe-grid>

        <el-dialog :title="'新增'" :visible.sync="addDialog">
            <el-form v-loading="dialogLoading" :inline="true" ref="ruleForm" :model="ruleForm" label-width="120px"
                :rules="rules">

                <el-row>
                    <!-- <el-col :span="12">
                        <el-form-item label="部门名称" prop="deptId">
                            <el-cascader placeholder="请选择部门名称" v-model="ruleForm.deptId" popper-class="cascader"
                                ref="cascader" :key="cascaderKey" :options="DWList" @change="deptChange"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col> -->

                    <!-- <el-col :span="12">
                        <el-form-item label="路段名称" prop="routeId">
                            <el-select @change="changeRouteName" v-model="ruleForm.routeId" clearable
                                placeholder="请选择路段名称">
                                <el-option v-for="item in mainRoadList" :key="item.id + Date.now()"
                                    :label="item.roadDesc" :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col> -->



                </el-row>

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="路线编码" prop="routeCode">
                            <el-input v-model="ruleForm.routeCode" placeholder="请输入路线编码"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="救援点桩号" prop="stakeNumber">
                            <el-input v-model="ruleForm.stakeNumber" placeholder="请输入救援点桩号"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>


                <el-row>
                    <el-col :span="12">
                        <el-form-item label="救援点名称" prop="rescuePointName">
                            <el-input v-model="ruleForm.rescuePointName" placeholder="请输入救援点名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="救援点单位" prop="rescuePointUnit">
                            <el-input v-model="ruleForm.rescuePointUnit" placeholder="请输入救援点单位"></el-input>
                        </el-form-item>
                    </el-col>

                </el-row>


            </el-form>

            <div slot="footer" class="dialog-footer">
                <div style="display: flex;justify-content: center;align-items: center;">
                    <el-button @click="addDialog = false">取 消</el-button>
                    <el-button type="primary" @click="addPointHoliday('ruleForm')">确 定</el-button>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
    getDeptListByUser,
    getMainRoadInfoList,
    getDepartmentTree
} from "@/api/common.js";
import { deleteRescuePointHoliday, listRescuePointHoliday, inertRescuePointHoliday, updateRescuePointHoliday } from "./api.js"
import { deepClone } from '@/utils/utils.js'
export default {
    name: 'RescueList',
    data() {
        return {
            formInline: {
                rescuePointName: undefined,
                rescuePointUnit: undefined,
            },
            depList: [],
            DWList: [],
            cascaderKey: 0,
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
                    title: "路线编码",
                    field: "routeCode",
                    align: "center",
                },
                {
                    title: "救援点单位",
                    field: "rescuePointUnit",
                    align: "center",
                },
                {
                    title: "救援点名称",
                    field: "rescuePointName",
                    align: "center",
                },

                {
                    title: "救援点桩号",
                    field: "stakeNumber",
                    align: "center",
                },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 200,
                },
            ],
            rules: {
                stakeNumber: [{ required: true, message: "请输入", trigger: "blur" }],
                routeCode: [{ required: true, message: "请输入", trigger: "blur" }],
                rescuePointName: [{ required: true, message: "请输入", trigger: "blur" }],
                rescuePointUnit: [{ required: true, message: "请输入", trigger: "blur" }],
                deptId: [{ required: true, message: "请选择", trigger: "blur" }],
                routeId: [{ required: true, message: "请选择", trigger: "blur" }],
            },
            // 弹窗绑定的数据
            ruleForm: {
                routeId: undefined,
                routeCode: undefined,
                rescuePointName: undefined,
                rescuePointUnit: undefined,
                stakeNumber: undefined,
            },
            // 是否开启弹窗
            addDialog: false,
            // 弹窗loading
            dialogLoading: false,
            // 路段集合
            mainRoadList: [],
            isEdit: false,
        };
    },
    activated() {
        this.initData()
        this.getData()
    },
    created() {
        this.initData()
    },

    mounted() {
        
        this.getData()
    },

    methods: {

        // 获取初始化数据
        initData() {
            this.getDptData()
            // this.getMainRoadList()
            this.getOrginList()
        },

        // 页码改变
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },

        // 删除救援点
        delPointHoliday(row) {
            this.$confirm(`是否删除${row.rescuePointName}该救援点?`, '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            }).then(() => {
                deleteRescuePointHoliday(row.id).then(res => {
                    if (res.code == 200) {
                        this.$message.success('已删除')
                        this.getData()
                    }
                }).catch((err) => {
                    console.error(err)
                });
            })
        },
        // 导出
        handleExport() {
            const param = {
                ...this.formInline,
                // pageNum: this.table.page.currentPage,
                // pageSize: this.table.page.pageSize,
                holidayId: this.$route.query.id,
                companyId: this.$route.query.companyId == 100 ? null :this.$route.query.companyId,
            };
            this.download('/roadProducts/rescuePointHoliday/exportRescuePointHoliday', {
                ...param
            }, `清障救援点假期列表.xlsx`)
        },
        // 重置
        resetForm(formName, resolve) {
            this.$nextTick(() => {
                this.$refs[formName].resetFields()
                this.ruleForm = {
                    routeId: undefined,
                    routeCode: undefined,
                    rescuePointName: undefined,
                    rescuePointUnit: undefined,
                    stakeNumber: undefined,
                }
                resolve && resolve()
                formName == 'formInline' && this.getData()
            })
        },

        // 路段名称选择
        changeRouteName(e) {

            if (e) {
                this.mainRoadList.map(t => {
                    if (t.id == e) {
                        this.ruleForm.routeCode = t.roadCode
                        this.ruleForm.routeName = t.roadDesc
                    }
                })
                return
            }

            this.ruleForm.routeCode = undefined
            this.ruleForm.routeName = undefined

        },
        // 部门改变
        deptChange(e) {
            getMainRoadInfoList({ orgId: e }).then(res => {
                this.mainRoadList = res.rows
            })
        },
        // 公司选择
        async companyChange(e) {
            // if (!e) {
            //     this.formInline.companyId = undefined
            //     this.formInline.orgId = undefined
            //     this.DWList = []
            //     return
            // }
            // const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            // this.cascaderKey++
            // this.DWList = res1.data;
        },
        // 获取公司
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },

        // 获取部门
        async getOrginList() {
            const res1 = await getDepartmentTree({ ancestors: this.$route.query.companyId, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },

        async getMainRoadList() {
            // 获取路段名称
            let res = await getMainRoadInfoList({ companyId: this.$route.query.companyId })
            this.mainRoadList = res.rows
        },

        // 显示弹窗
        async showDialog(row) {
            this.addDialog = true
            this.isEdit = false
            new Promise((resolve, reject) => {
                this.resetForm('ruleForm', resolve)
            }).then(res => {
                row && this.getDetails(row)
            })
        },

        getDetails(row) {
            this.dialogLoading = true
            this.isEdit = true
            this.mainRoadList.map(t => {
                if (t.roadDesc == row.routeName) {
                    row.routeId = t.id
                }
            })
            this.ruleForm = deepClone(row)
            this.dialogLoading = false

        },

        // 新增救援点提交
        addPointHoliday(formName) {

            this.$refs[formName].validate(async (valid) => {
                if (valid) {


                    let params = {
                        ...this.ruleForm,
                        holidayId: this.$route.query.id,
                        companyId: this.$route.query.companyId,
                        routeId: undefined,
                    }



                    this.dialogLoading = true

                    // 判断是修改还是新增
                    if (this.isEdit) {
                        updateRescuePointHoliday(params).then(res => {
                            if (res.code == 200) {
                                this.$message.success('修改成功')
                                this.dialogLoading = false
                                this.addDialog = false
                                this.getData()
                            }
                        }).catch((err) => {
                            console.error(err)
                            this.dialogLoading = false
                        });
                    } else {

                        inertRescuePointHoliday(params).then(res => {
                            if (res.code == 200) {
                                this.$message.success('新增成功')
                                this.dialogLoading = false
                                this.addDialog = false
                                this.getData()
                            }
                        }).catch((err) => {
                            console.error(err)
                            this.dialogLoading = false
                        });
                    }
                }
            })


        },

        handleDetail() {

        },

        async getData() {
            this.table.loading = true
            let parmas = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                holidayId: this.$route.query.id,
                companyId: this.$route.query.companyId
                // companyId: this.$route.query.companyId == 100 ? null:this.$route.query.companyId,
            }

            let { rows, total } = await listRescuePointHoliday(parmas)
            this.table.datas = rows
            this.table.page.total = total;


            this.table.loading = false
        },
    },
};
</script>


<style lang="scss" scoped>
.temporary_rescue {
    padding: 15px 25px;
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