<template>
    <div class="third_party_organizations" v-loading="table.loading">
        <header>
            <div class="card parmas" style="margin: 0 auto;">
                <el-form :inline="true" ref="formInline" :model="formInline">

                    <el-row :gutter="24">
                        <el-col :span="20">
                            <el-form-item class="w_1" style="width: 100%;" label="" prop="keyWord">
                                <el-input v-model="formInline.keyWord" placeholder="请输入机构编号/名称/电话" clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="4">
                            <el-button type="primary" @click="getData(true)">搜索</el-button>
                        </el-col>
                    </el-row>

                    <el-row :gutter="24">
                        <el-col :span="8">
                            <el-form-item class="w_1" label="" prop="serveCompanyId">
                                <el-select v-model="formInline.serveCompanyId" clearable placeholder="请选择运营公司"
                                    @change="companyChange">
                                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                        :value="item.deptId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="8">
                            <el-form-item class="w_1" label="" prop="serveDeptId">
                                <el-cascader clearable placeholder="请选择部门名称" v-model="formInline.serveDeptId"
                                    popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
                                    :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                    expand-trigger="hover"></el-cascader>
                            </el-form-item>
                        </el-col>
                        <el-col :span="8">
                            <el-form-item style="width: 100%;" label-width="115px" label="机构状态：" prop="status">
                                <el-radio v-model="formInline.status" label="1">启用</el-radio>
                                <el-radio v-model="formInline.status" label="0">未用</el-radio>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row :gutter="24">
                        <el-col :span="16">
                            <el-button type="primary" @click="openDialog">新增机构</el-button>
                            <el-button type="primary" @click="headerExport">导出</el-button>
                            <el-button type="primary" @click="getData">筛选</el-button>
                            <el-button type="info" @click="resetForm('formInline', true)">重置</el-button>
                        </el-col>

                        <el-col :span="6" style="margin-left: 30px;">
                            <el-button type="danger" @click="changeStatus" style="margin-right: 15px;">状态变更</el-button>
                            <el-button type="danger" @click="delMultiple">批量删除</el-button>
                        </el-col>
                    </el-row>

                </el-form>

            </div>
            <div class="card">
                <div class="state_pie" style="width: 100%;height: 80%;"></div>
                <div class="state_text" style="text-align: center;font-size: 14px;">
                    <span style="font-size: 30px;font-weight: bold">{{ table.page.total }}</span> 家 第三方机构
                </div>
            </div>
        </header>

        <body>

            <div class="card">
                <vxe-grid @checkbox-all="selectAllCheckboxChange" @checkbox-change="checkboxChange" border ref="xTable"
                    @sort-change="handleTableChange" highlight-hover-row stripe resizable auto-resize max-height="720"
                    @page-change="handlePageChange" :pager-config="table.page" :loading="table.loading"
                    :columns="columns" :data="table.datas">

                    <template #statusDesc="{ row }">
                        <span :style="{ color: row.status == 1 ? '#1890ff' : 'red' }" style="cursor: pointer;">{{
                            row.statusDesc }}</span>
                    </template>

                    <template #operation="{ row }">
                        <el-button type="text" @click="handleEdit(row)">编辑</el-button>
                        <el-button type="text" @click="handleDel(row.id)">删除</el-button>
                        <el-button type="text" @click="handleChange(row.id)">状态变更</el-button>
                    </template>
                </vxe-grid>
            </div>


            <el-dialog class="process_orders_dialog" :visible.sync="detailsDialog" size="full" width="60%"
                :title="'新增机构'" top="20vh">
                <el-form v-loading="dialogLoading" :rules="rules" :inline="true" ref="ruleForm" :model="ruleForm"
                    label-width="110px" style="padding-bottom: 30px;">
                    <el-row :gutter="24">
                        <el-col :span="12">
                            <el-row>
                                <el-form-item class="w_80" label="社会机构名称" prop="orgName">
                                    <el-input v-model="ruleForm.orgName" placeholder="请输入社会机构名称" clearable />
                                </el-form-item>
                            </el-row>
                            <el-row>
                                <el-form-item class="w_80" label="服务公司" prop="serveCompanyId">
                                    <el-select v-model="ruleForm.serveCompanyId" clearable placeholder="请选择运营公司"
                                        @change="companyChange2">
                                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                            :value="item.deptId"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-row>
                            <el-row>
                                <el-form-item class="w_80" label="服务中队" prop="serveDeptId">
                                    <el-cascader clearable placeholder="请选择部门名称" v-model="ruleForm.serveDeptId"
                                        popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList2"
                                        :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                        expand-trigger="hover"></el-cascader>
                                </el-form-item>
                            </el-row>
                            <el-row>
                                <el-form-item class="w_80" label="机构电话" prop="orgPhone">
                                    <el-input v-model="ruleForm.orgPhone" placeholder="请输入社会机构名称" clearable />
                                </el-form-item>
                            </el-row>
                            <el-row>
                                <el-form-item class="w_80" label="机构地址" prop="orgAddress">
                                    <el-input v-model="ruleForm.orgAddress" placeholder="请输入社会机构名称" clearable />
                                </el-form-item>
                            </el-row>
                            <el-row>
                                <el-form-item class="w_80" label="机构负责人" prop="orgLeader">
                                    <el-input v-model="ruleForm.orgLeader" placeholder="请输入社会机构名称" clearable />
                                </el-form-item>
                            </el-row>
                            <el-row>
                                <el-form-item class="w_80" label="负责人电话" prop="leaderPhone">
                                    <el-input v-model="ruleForm.leaderPhone" placeholder="请输入社会机构名称" clearable />
                                </el-form-item>
                            </el-row>

                            <el-row>

                                <el-form-item style="width: 100%;" label-width="115px" label="机构状态：" prop="status">
                                    <el-radio v-model="ruleForm.status" label="1">启用</el-radio>
                                    <el-radio v-model="ruleForm.status" label="0">未用</el-radio>
                                </el-form-item>
                            </el-row>
                        </el-col>
                        <el-col :span="12" style="padding-left: 15px;">
                            <el-row>
                                <el-form-item label-width="120" label="上传机构资质文件" prop="">
                                </el-form-item>
                            </el-row>

                            <el-row>
                                <upload
                                    :objParams="{ showProgress: true, replaceBtn: true, hideList: true, newStyleClass: true, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'png', 'PNG', 'doc', 'docx'] }"
                                    :atmLimit="999" :filesList="filesList" @returnRes="_returnRes"
                                    @returnResDel="_returnResDel" @returnProgress="_returnProgress">
                                    <div class="attach_btn">
                                        <el-button size="small">上传文件</el-button> <span
                                            style="color: #ccc;padding-left: 15px;">支持批量上传，上传格式为pdf、png、jpg、word文件</span>
                                    </div>
                                </upload>
                            </el-row>

                            <el-row>
                                <upload class="file_list"
                                    :objParams="{ showProgress: true, drag: true, replaceBtn: true, hideList: true, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'png', 'PNG', 'doc', 'docx'] }"
                                    :atmLimit="999" :filesList="filesList" @returnRes="_returnRes"
                                    @returnResDel="_returnResDel" @returnProgress="_returnProgress">

                                    <vxe-grid v-if="currentFilesList.length > 0" style="height: 100%;" max-height="100%"
                                        ref="table" border :columns="columns2" :data="currentFilesList">

                                        <template #status="{ row }">
                                            <div v-if="row.status == 100">
                                                <i style="color: #85ce61;" class="el-icon-check"></i>
                                                <span style="margin-left: 5px;">已上传</span>
                                            </div>
                                            <div v-else>
                                                <i style="color: #409eff;" class="el-icon-loading"></i>
                                                <span style="margin-left: 5px;">上传中.....</span>
                                            </div>
                                        </template>

                                        <template #operation="{ row }">
                                            <i class="el-icon-close" @click.stop="_returnResDel(row)"></i>
                                        </template>
                                    </vxe-grid>

                                    <div v-else
                                        style="width: 100%;height: 100%; color: #ccc; display: flex;justify-content: center;align-items: center;">
                                        <span>
                                            点击上方“上传文件”或将文件拖拽到此区域
                                        </span>
                                    </div>

                                </upload>
                            </el-row>
                        </el-col>
                    </el-row>
                </el-form>

                <el-row>
                    <div style="float: right;">
                        <el-button type="primary" @click="handleSave('ruleForm')">确 定</el-button>
                        <el-button @click="detailsDialog = false">取 消</el-button>
                    </div>
                </el-row>
            </el-dialog>


        </body>


    </div>
</template>

<script>
import {
    getDeptListByUser,
    getDepartmentTree,
} from "@/api/common.js";
const upload = () => import("@/components/upload/uploadFile");
import { socialList, updateStatus, statStatus, updateSocialOrg, socialOrg, socialOrgDetails, delSocialOrg } from './api.js';
import { uuid } from '@/utils/utils'
import * as echarts from 'echarts';
export default {
    components: { upload },
    data() {
        return {
            formInline: {
            },
            depList: [],
            DWList: [],
            cascaderKey: 0,
            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: 'left',
                    pageSizes: [10, 20, 50],
                    layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
                        'Total'],
                    perfect: true
                },
                datas: []
            },
            columns: [
                { type: 'checkbox', width: 50, align: "center", fixed: "left", },
                { title: "编号", field: "orgCode", align: "center", sortable: true },
                { title: "服务公司", field: "serveCompanyName", align: "center", sortable: true },
                { title: "服务中队", field: "serveDeptName", align: "center", },
                { title: "社会机构名称", field: "orgName", align: "center", },
                { title: "机构电话", field: "orgPhone", align: "center", },
                { title: "状态", slots: { default: "statusDesc" }, field: "statusDesc", align: "center", sortable: true },
                { title: "相关操作", slots: { default: "operation" }, align: "center", },


            ],

            // 列表复选框选中的
            checkedList: [],
            detailsDialog: false,

            // 弹窗绑定的数据
            ruleForm: {
                status: '1'
            },
            // 文件集合
            filesList: [],
            // 当前文件列表
            currentFilesList: [],
            columns2: [
                { title: "文件名", field: "name", align: "center" },
                { title: "大小", field: "size", align: "center", width: 80, },
                { title: "状态", slots: { default: "status" }, field: "status", align: "center", width: 100, },
                { title: "操作", slots: { default: "operation" }, align: "center", width: 80, },
            ],
            rules: {
                serveCompanyId: [{ required: true, message: "请选择", trigger: "change" }],
                serveDeptId: [{ required: true, message: "请选择", trigger: "change" }],
                orgName: [{ required: true, message: "请输入", trigger: "blur" }],
                orgPhone: [{ required: true, message: "请输入", trigger: "blur" }],
            },
            // 弹窗的部门列表
            DWList2: [],
            methodType: 'POST',
            dialogLoading: false,
        };
    },

    mounted() {
        this.getDptData()
        this.getData()
    },

    methods: {

        // 删除按钮
        async handleDel(ids) {
            this.table.loading = true
            delSocialOrg(ids).then(res => {
                if (res.code == 200) {
                    this.$message.success('删除成功')
                    this.table.loading = false
                    this.getData()
                }
            }).catch(err => [
                this.$message.error(err)
            ])

        },

        // 修改按钮
        async handleEdit(row) {
            this.methodType = 'PUT'
            this.detailsDialog = true
            this.dialogLoading = true

            // 重置表单
            this.ruleForm = {
                status: '1'
            }
            this.resetForm('ruleForm')

            let { data } = await socialOrgDetails(row.id)
            this.companyChange2(data.serveCompanyId)
            data.status = data.status ? String(data.status) : data.status

            this.currentFilesList = []
            data.deptQualificationList?.map(t => {
                this.currentFilesList.push({
                    name: t.fileName,
                    id: t.id,
                    status: 100,
                    size: t.fileSize ? this.setFileSize(t.fileSize) : '0KB',
                    uid: uuid()
                })
            })

            this.ruleForm = data

            this.dialogLoading = false


        },

        // 列表状态变更按钮
        handleChange(id) {
            this.table.loading = true
            updateStatus(id).then((res) => {
                if (res.code == 200) {
                    this.table.loading = false
                    this.$message({
                        message: "已变更",
                        type: "success",
                    });
                    this.getData();
                }

            }).catch(err => [
                this.$message.error(err)
            ])
        },

        // 删除-多选
        delMultiple() {
            if (this.checkedList.length == 0) {
                this.$message.warning('请选择机构')
                return
            }

            this.$confirm(`是否删除所选${this.checkedList.length}家机构?`, "警告", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then((res) => {
                let ids = this.checkedList.join(",");
                this.table.loading = true
                delSocialOrg(ids).then((res) => {
                    if (res.code == 200) {
                        this.$message({
                            message: "已删除",
                            type: "success",
                        });
                        // 删除完置空
                        this.checkedList = []
                        this.getData();
                    }

                }).catch(err => {
                    this.$message.error(err)
                })
            });

        },

        // 状态改变-多选
        changeStatus() {
            if (this.checkedList.length == 0) {
                this.$message.warning('请选择机构')
                return
            }

            this.$confirm(`是否变更已选${this.checkedList.length}家机构状态?`, "警告", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then((res) => {
                let ids = this.checkedList.join(",");

                updateStatus(ids).then((res) => {
                    this.$message({
                        message: "已变更",
                        type: "success",
                    });
                    // 改变完置空
                    this.checkedList = []
                    this.getData();
                });
            });

        },

        // 提交
        handleSave(formName) {
            this.$refs[formName].validate((valid) => {
                if (valid) {
                    let params = JSON.parse(JSON.stringify(this.ruleForm))

                    // 过滤上传未成功的 并转成字符串数组id
                    params.deptQualification = this.currentFilesList.filter(t => t.status == 100).map(t => t.id).join(',')

                    this.dialogLoading = true
                    if (this.methodType == 'POST') {
                        updateSocialOrg(params, this.methodType).then(res => {
                            if (res.code == 200) {
                                this.$message.success('提交成功')
                                this.dialogLoading = false
                                this.detailsDialog = false
                                this.getData()
                            }
                        })
                    } else {
                        socialOrg(params, this.methodType).then(res => {
                            if (res.code == 200) {
                                this.$message.success('提交成功')
                                this.dialogLoading = false
                                this.detailsDialog = false
                                this.getData()
                            }
                        })
                    }
                }
            })
        },

        setFileSize(size) {

            if (size <= 0) {
                return size + 'KB'
            }

            // 得到kb
            let num = size / 1024

            return num > 1024 ? parseInt(size / 1024 / 1024) + 'M' : parseInt(size / 1024) + 'KB'



        },

        // 文件上传中
        _returnProgress(percent, file) {
            // console.log(file);
            let files = { ...file }
            if (file.response && file.response.data) {
                files = { ...file, ...file.response.data }
            }


            // 先把旧的去掉 uid是上传文件后 el组件提供的
            this.currentFilesList = this.currentFilesList.filter(t => t.uid != files.uid)

            this.currentFilesList.push({
                name: files.name || files.fileName,
                id: files.id,
                status: percent,
                size: this.setFileSize(file.size),
                uid: files.uid
            })

        },
        // 文件上传完成
        _returnRes(file) {

            let files = { ...file }
            if (file.response && file.response.data) {
                files = { ...file, ...file.response.data }
            }

            // 先把旧的去掉
            this.currentFilesList = this.currentFilesList.filter(t => t.uid != files.uid)

            this.currentFilesList.push({
                name: files.name || files.fileName,
                id: files.id,
                status: 100,
                size: this.setFileSize(file.size),
                uid: files.uid
            })
            // console.log(this.filesList);
        },
        _returnResDel(file) {
            this.currentFilesList = this.currentFilesList.filter(t => t.id != file.id)
        },
        openDialog() {

            this.resetForm('ruleForm')
            console.log(this.ruleForm);
            this.methodType = 'POST'

            this.detailsDialog = true
        },

        headerExport() {
            const param = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
            };
            this.download('/roadProducts/social-org/export', {
                ...param
            }, `第三方机构信息.xlsx`)
        },
        resetForm(formName, flag) {

            this.$nextTick(() => {
                this.filesList = []
                this.currentFilesList = []
                this.$refs[formName].resetFields();
                // 重置表单 
                this.ruleForm = {
                    status: '1'
                }
                flag && this.getData()
            })
        },



        // 复选框选中方法
        checkboxChange(e) {
            if (e.checked) {
                this.checkedList.push(e.row.id)
            } else {
                this.checkedList = this.checkedList.filter(item => item != e.row.id)
            }
        },

        // 复选框全选方法
        selectAllCheckboxChange(e) {
            if (e.checked) {
                this.checkedList = []
                e.records.map((item) => {
                    this.checkedList.push(item.id)
                })
            } else {
                this.checkedList = []
            }
        },

        //筛选排序设置
        handleTableChange({ field, order }) {
            this.formInline.isAsc = order
            this.formInline.orderByColumn = field == 'statusDesc' ? 'status' : field
            this.getData()
        },


        // 页码切换
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage
            this.table.page.pageSize = pageSize
            this.getData()
        },

        async setStatePie(parmas) {
            let { data } = await statStatus(parmas)
            let stateArr = [
                { value: 0, name: '启用', itemStyle: { color: '#6685de' } },
                {
                    value: 0,
                    name: '禁用',
                    itemStyle: {
                        color: '#bebebe'
                    }
                },
            ]
            data.map(t => {
                stateArr.map(item => {
                    if (t.name == item.name) {
                        item.value = t.data
                    }
                })
            })
            let dom = document.querySelector('.state_pie')

            let curOption = {
                backgroundColor: '#fff',
                tooltip: {

                },
                legend: {
                    orient: 'vertical',
                    // itemGap: 10,
                    // itemWidth: 16,
                    // itemHeight: 16,
                    bottom: 'center',
                    right: '25%',
                    textStyle: {
                        color: '#000000'
                    },
                },
                series: [
                    {
                        name: '',
                        type: 'pie',
                        radius: ['50%', '75%'],
                        center: ['50%', '50%'],

                        label: {
                            show: false,
                            position: 'center'
                        },
                        labelLine: {
                            show: false
                        },
                        data: stateArr,
                    },
                ],
            };
            echarts.init(dom).clear()
            echarts.init(dom).setOption(curOption);
        },

        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },
        // 公司选择
        async companyChange2(e) {
            if (!e) {
                this.ruleForm.serveCompanyId = undefined
                this.ruleForm.serveDeptId = undefined
                this.DWList2 = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList2 = res1.data;
        },
        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.formInline.serveCompanyId = undefined
                this.formInline.serveDeptId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },
        async getData(isKeyWord = false) {
            this.table.loading = true
            let parmas = JSON.parse(JSON.stringify(this.formInline))

            // 如果是通过模糊查询  只传一个参数
            if (typeof (isKeyWord) == 'boolean' && isKeyWord) {
                parmas = {
                    keyWord: parmas.keyWord
                }
            }

            parmas.pageNum = this.table.page.currentPage
            parmas.pageSize = this.table.page.pageSize

            let res = await socialList(parmas)
            this.table.datas = res.rows
            this.table.page.total = res.total

            this.setStatePie(parmas)
            this.table.loading = false

        },
    },
};
</script>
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

<style lang="scss" scoped>
::v-deep .w_80 {
    width: 100%;

    .el-form-item__content {
        width: calc(100% - 200px);


    }
}

::v-deep .w_1 {
    width: 100%;
}

::v-deep .w_1 {
    .el-form-item__content {
        width: 100%;


    }
}

::v-deep .w_1 .el-select,
.w_1 .el-cascader,
.w_80 .el-select,
.w_80 .el-cascader {
    width: 100%;
}

.process_orders_dialog ::v-deep .el-dialog__body {
    padding: 15px 35px;
    border-top: 1px solid #ccc;
    box-sizing: border-box;
}


.file_list {
    width: 100%;
    min-height: 300px;
    margin-top: 15px;
    display: grid !important;
    float: none !important;
}

.file_list ::v-deep .upload-demo {
    width: 100%;
    height: 100%;

    .el-upload {
        width: 100%;
        height: 100%;
    }
}

.file_list ::v-deep .el-upload-dragger {
    width: 100%;
    height: 100%;
}

.third_party_organizations {
    background-color: #f7f8fa;
    padding: 25px;
    min-height: 100vh;

    header {
        margin-bottom: 20px;
    }


    .card {
        background-color: #fff;
        padding: 15px;
    }


    header {
        display: flex;

        .card {
            flex: 1 1 65%;
            padding: 20px 15px 40px;

            &:last-child {
                flex: 1 1 30%;
                margin-left: 15px;
                padding: 15px;
            }
        }
    }
}
</style>