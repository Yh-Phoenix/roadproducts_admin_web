<template>
    <div class="temporary_rescue">
        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-form-item label="" prop="deptId">
                    <el-select v-model="formInline.deptId" clearable placeholder="请选择公司" @change="companyChange">
                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="" prop="status">
                    <el-select v-model="formInline.status" clearable placeholder="请选择状态" @change="statusChange">
                        <el-option v-for="item in statusList" :key="item.value" :label="item.label"
                            :value="item.value"></el-option>
                    </el-select>
                </el-form-item>
                <el-button style="float: right;margin-left: 12px;" @click="$router.go(-1)">返回</el-button>
                <el-button style="float: right;margin-left: 12px;" @click="handleExport" type="primary">导出</el-button>
                <el-button type="text" style="float: right;font-size: 18px;margin-right: 20px;">{{ $route.query.year
                }}-{{ $route.query.name }} </el-button>
            </el-form>
        </div>


        <vxe-grid ref="table" highlight-hover-row stripe border max-height="700" :loading="table.loading"
            :columns="columns" :data="table.datas">
            <template #statusStr="{ row }">
                <span v-if="row.status == 1">已提交</span>
                <span v-else-if="row.status == 0" @click="changeCompanyHoliday(row)"
                    style="color: #1890ff;cursor: pointer;">未提交</span>
                <span v-else @click="changeCompanyHoliday(row)" style="color:red;cursor: pointer;">已退回</span>
            </template>

            <template #dept="{ row }">
                <!-- <el-button type="text" @click="handleDetail(row)">查看</el-button> -->
                <!-- <el-button type="text" @click="handleDetail(row)">查看</el-button> -->
            </template>
            <template #option="{ row }">
                <el-button type="text" @click="handleClear(row)">清障救援点</el-button>
                <el-button type="text" @click="handleDetail(row)" v-if="row.deptId != 100">查看中队</el-button>
                <el-button type="text" v-if="row.status == 2" @click="handleReview(row)">回退原因</el-button>
                <el-button type="text" @click="handleReturn(row)"
                    v-if="row.orgType == 2 && row.status == 1 && userInfo.dept.type == 0">退回</el-button>
            </template>
        </vxe-grid>
        <!-- 回退原因弹窗 -->
        <el-dialog title="" :visible.sync="dialogVisible" width="40%">
            <el-table :data="returnData" style="width: 100%">
                <el-table-column prop="userName" label="回退人员" align="center">
                </el-table-column>
                <el-table-column prop="processTime" label="回退时间" align="center">
                </el-table-column>
                <el-table-column prop="systemMsg" label="回退原因" align="center">
                </el-table-column>
            </el-table>
        </el-dialog>
    </div>
</template>

<script>
import { listCompanyHoliday, submitCompanyHoliday, listRescuePointHoliday, returnRescuePointHoliday } from "./api.js"
import { deepClone } from '@/utils/utils.js'
import { status } from "nprogress";
import { mapState } from 'vuex'
export default {
    name: 'CompanyList',
    data() {
        return {
            returnData: [],
            dialogVisible: false,
            isHasSubmit: false,
            formInline: {
                deptId: undefined,
                status: undefined,
            },
            depList: [],
            statusList: [
                {
                    label: '未提交',
                    value: '0',
                },
                {
                    label: '已提交',
                    value: '1',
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
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left", },
                {
                    title: "公司名称",
                    field: "deptName",
                    align: "center",
                },
                {
                    title: "状态",
                    field: "statusStr",
                    slots: { default: "statusStr" },
                    align: "center",
                },
                // {
                //     title: "中队",
                //     slots: { default: "dept" },
                //     align: "center",
                //     width: 200,
                // },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 300,
                },
            ],
        };
    },
    activated() {
        this.getData()
    },

    created() {
    },

    mounted() {
        this.getData()
        let permissions = this.$store.state.user.permissions
        if (permissions.includes("*:*:*") || permissions.includes("*") || permissions.includes('clearanceRescue:temporaryRescueSite:companyList')) {
            // 是否有提交权限
            this.isHasSubmit = true
        }
    },
    computed: {
        ...mapState({
            userInfo: (state) => state.user.userInfo,
        }),
    },

    methods: {
        handleReview(row) {
            this.returnData = row.returnRecords
            this.dialogVisible = true
        },
        // 退回清障救援点
        handleReturn(row) {
            this.$confirm(`此操作将回退该清障救援点, 是否继续?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {
                    this.$prompt(`请填写回退原因?`, "提示", {
                        confirmButtonText: "确定",
                        cancelButtonText: "取消",
                        inputValidator: (value) => {
                            if (!value) {
                                return "回退原因不能为空";
                            }
                        },
                    })
                        .then(({ value }) => {
                            returnRescuePointHoliday({
                                holidayId: this.$route.query.id,
                                deptId: row.deptId,
                                comment: value
                            }).then((res) => {
                                this.getData();
                                this.$message({
                                    message: "已回退",
                                    type: "success",
                                });
                            });
                        })
                        .catch(() => { });
                })
                .catch(() => { });
        },
        handleExport() {
            const param = {
                holidayId: this.$route.query.id,
                status: 1
            };
            this.download('/roadProducts/rescuePointHoliday/exportRescuePointHoliday', {
                ...param
            }, `清障救援点假期列表.xlsx`)
        },
        // 公司选择
        async companyChange(e) {
            if (e) {
                let arr = deepClone(this.depList)
                this.table.datas = arr.filter(t => t.deptId == e).filter(t => {
                    // 判断有没有选了状态 如果选了则需要根据状态过滤
                    return Boolean(this.formInline.status) ? t.status == this.formInline.status : t
                })
                return
            }
            // 如果清除了公司选择  而又选了状态 就需要根据状态去过滤
            if (Boolean(this.formInline.status)) {
                this.statusChange(this.formInline.status)
                return
            }
            // 如果清除了公司 没有选择状态 那就恢复初始值
            this.table.datas = deepClone(this.depList)
        },
        // 状态选择
        statusChange(e) {
            if (e) {
                let arr = deepClone(this.depList)
                this.table.datas = arr.filter(t => t.status == e).filter(t => {
                    return Boolean(this.formInline.deptId) ? t.deptId == this.formInline.deptId : t
                })
                return
            }

            if (Boolean(this.formInline.deptId)) {
                this.companyChange(this.formInline.deptId)
                return
            }

            this.table.datas = deepClone(this.depList)
        },

        // 改变状态
        changeCompanyHoliday(row) {

            this.$confirm(`是否修改${row.deptName}的状态?`, '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
            }).then(() => {

                let parmas = {
                    holidayId: this.$route.query.id,
                    deptId: row.deptId,
                    deptName: row.deptName,
                    status: 1
                }
                listRescuePointHoliday({
                    deptId: row.deptId == 100 ? null : row.deptId,
                    holidayId: this.$route.query.id,
                    pageNum: 1,
                    pageSize: 10
                }).then(res => {
                    // if(res.rows.length>0){
                    submitCompanyHoliday(parmas).then((result) => {
                        if (result.code == 200) {
                            this.$message.success('已修改')
                            this.getData()
                        }
                    }).catch((err) => {
                        console.error(err)
                    });
                    // }else{
                    //     this.$message.error('没有清障救援点数据')
                    // }
                })

            })


        },

        // 查看按钮
        handleDetail(row) {
            this.$router.push({
                path: '/clearanceRescue/temporaryRescueSite/deptList',
                query: {
                    id: this.$route.query.id,
                    deptId: row.deptId,
                    deptName: row.deptName,
                    name: this.$route.query.name,
                    year: this.$route.query.year,
                    status: row.status
                }
            })
        },
        handleClear(row) {
            this.$router.push({
                path: '/clearanceRescue/temporaryRescueSite/rescueList',
                query: {
                    id: this.$route.query.id,
                    companyId: row.deptId,
                    deptName: row.deptName,
                    name: this.$route.query.name,
                    year: this.$route.query.year,
                    status: 1
                }
            })
        },
        async getData() {
            this.table.loading = true

            let { data } = await listCompanyHoliday({ holidayId: this.$route.query.id })
            this.table.datas = data
            this.depList = deepClone(data)
            let orgList = null
            orgList = this.table.datas.find((item) => item.deptId == 100)
            if ((this.userInfo.companyId == 100 || this.userInfo.admin) && !orgList) {
                this.table.datas.unshift({
                    holidayId: this.$route.query.id,
                    deptId: 100,
                    deptName: '集团总部',
                    status: 0
                })
            }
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