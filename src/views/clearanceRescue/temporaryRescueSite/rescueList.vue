<template>
    <div class="temporary_rescue">
        <div class="params">
            <el-form :inline="true" ref="formInline" :model="formInline">
                <el-form-item label="" prop="companyId">
                    <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司" @change="companyChange">
                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>
        </div>
        <el-row style="margin-bottom: 10px;">
            <el-button @click="showDialog(undefined)" type="primary">新增</el-button>
        </el-row>
        <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" :loading="table.loading"
            :columns="columns" :data="table.datas">

            <template #option="{ row }">
                <el-button type="text" @click="showDialog(row)">修改</el-button>
                <el-button type="text" @click="handleDetail(row)">删除</el-button>
            </template>

        </vxe-grid>

        <el-dialog :title="'新增'" :visible.sync="addDialog">
            <el-form v-loading="dialogLoading" :inline="true" ref="ruleForm" :model="ruleForm" label-width="120px">

                <el-row>

                    <el-col :span="12">
                        <el-form-item label="路段名称" prop="routeId">
                            <el-select @change="changeRouteName" v-model="ruleForm.routeId" clearable placeholder="请选择路段名称">
                                <el-option v-for="item in mainRoadList" :key="item.id + Date.now()"
                                    :label="item.roadDesc" :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="12">
                        <el-form-item label="路线编码" prop="routeCode">
                            <el-input v-model="ruleForm.routeCode" placeholder="请输入路线编码"></el-input>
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

                <el-row>
                    <el-col :span="12">
                        <el-form-item label="救援点桩号" prop="stakeNumber">
                            <el-input v-model="ruleForm.stakeNumber" placeholder="请输入救援点桩号"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>

            </el-form>

            <div slot="footer" class="dialog-footer">
                <div style="display: flex;justify-content: center;align-items: center;">
                    <el-button @click="addDialog = false">取 消</el-button>
                    <el-button type="primary" @click="addHoliday">确 定</el-button>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import {
    getDeptListByUser,
    getMainRoadInfoList
} from "@/api/common.js";
import moment from 'moment'
import { listRescuePointHoliday, inertRescuePointHoliday } from "./api.js"

export default {

    data() {
        return {
            formInline: {},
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
            isEdit:false,
        };
    },

    created() {
        this.getDptData()
    },

    mounted() {

        this.getData()
    },

    methods: {

        resetForm(formName) {
            this.$nextTick(() => {
                this.$refs[formName].resetFields()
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

        // 显示弹窗
        async showDialog(row) {
            this.addDialog = true
            this.resetForm('ruleForm')
            row && this.getDetails(row)
        },

        getDetails(row) {
            this.dialogLoading = true
            this.mainRoadList.map(t=>{
                if (t.roadDesc==row.routeName) {
                    row.routeId = t.id
                }
            })
            this.ruleForm = row
            this.dialogLoading = false

        },

        // 新增救援点提交
        addHoliday() {

            if (this.isEdit) {
                return
            }

            let params = {
                ...this.ruleForm,
                holidayId: this.$route.query.id,
                companyId: this.$route.query.companyId,
                routeId: undefined,
            }



            this.dialogLoading = true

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
        },

        handleDetail() {

        },

        async getData() {
            this.table.loading = true

            let parmas = {
                holidayId: this.$route.query.id,
                companyId: this.$route.query.companyId,
            }

            let { rows } = await listRescuePointHoliday(parmas)
            this.table.datas = rows.map(t => {
                t.routeCode = t.routeCode + '-' + t.routeName
                return t
            })

            // 获取路段名称
            let res = await getMainRoadInfoList({ companyId: this.$route.query.companyId })
            this.mainRoadList = res.rows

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