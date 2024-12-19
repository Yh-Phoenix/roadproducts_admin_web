<!-- 赔补偿列表 -->
<template>
    <div class="app-container">
        <!-- 路赔信息展示 -->
        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-row style="width: 100%;">
                    <el-col :span="8">
                        <el-form-item label="" prop="companyId">
                            <el-select clearable v-model="formInline.companyId" placeholder="请选择单位名称"
                                @change="companyChange">
                                <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">

                        <el-form-item label="" prop="companyDesc">
                            <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择年份"
                                @change="yearChange">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>

                    <el-col :span="8">
                        <el-form-item label="" prop="companyDesc">
                            <el-select v-model="month" placeholder="请选择月份">
                                <el-option v-for="item in monthList" :key="item.id" :label="item.month"
                                    :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <!-- 查询 -->
            <el-form :inline="true" style="width: 200px;text-align: center;">
                <el-form-item>
                    <el-button type="primary" @click="handleQuery">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button @click="resetForm('ruleForm')">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <!-- 表格数据 -->
        <div style="width: 100%;">
            <div class="title">业务收入</div>
            <vxe-grid show-overflow highlight-hover-row stripe border max-height="600" :loading="table.loading"
                :columns="columns" :data="table.datas" class="mytable-scrollbar">
                <template #businessStatusDesc="{ row }">
                    <el-row>
                        <el-col :span="12">
                            <span @click="lookUpTotal(row)" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="6">
                            <span @click="exportList('0', 'total')" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template>
                <template #option="{ row }">
                    <el-row>
                        <el-col :span="12">
                            <span @click="lookUpMonth('0')" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="6">
                            <span @click="exportList('0', 'part')" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template>
                <template #time="{ row }">
                    <div>{{ row.time }}</div>
                </template>
            </vxe-grid>
            <div class="title">各单位业务收入</div>
            <vxe-grid show-overflow highlight-hover-row stripe border max-height="600" :loading="deptTable.loading"
                :columns="deptColumns" :data="deptTable.datas" class="mytable-scrollbar">
                <template #businessStatusDesc="{ row }">
                    <el-row>
                        <el-col :span="8" style="text-align: center;">
                            <upload-file keyId="files" :objParams="{ replaceBtn: true, rId: row.rId }" :filesList="files"
                                @returnRes="_returnRes" :companyId="row.companyId" style="width: 100%;">
                                <span class="click-sapn">上传</span>
                            </upload-file>
                        </el-col>
                        <el-col :span="6">
                            <span @click="handleDetail(row)" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="6">
                            <span @click="exportMonth(row)" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template>
                <template #option="{ row }">
                    <el-row>
                        <el-col :span="12">
                            <span @click="lookUpMonth(row.companyId)" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="6">
                            <span @click="exportList(row.companyId, 'part')" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template>
                <template #time="{ row }">
                    <div>{{ row.time }}</div>
                </template>
            </vxe-grid>
            <!-- 下方填报说明 -->
            <div class="write-tip">
                <div class="tip-div">说明:</div>
                <p class="tip-p">1、每月5日前上报上一月报表数据，节日期自动顺延两天；</p>
                <p class="tip-p">2、所有数据以财务的实际入账为准；</p>
                <P class="tip-p">3、每月报表，需将加盖公章的报表扫描件上传系统；</P>
            </div>
            <el-dialog :title="fileName" :visible.sync="perviewFile" width="50vw">
                <div style="text-align: center;margin-bottom: 10px;">
                    <el-button type="primary" @click="zoomIn">放大</el-button>
                    <el-button type="primary" @click="zoomOut">缩小</el-button>
                </div>
                <div :style="{ height: '70vh', overflow: 'auto' }">
                    <img v-if="['jpg', 'png', 'jpeg', 'webp'].includes(fileUrl.split('.')[1])" :src="baseUrl + fileUrl"
                        class="pic_img" :style="{ transform: `scale(${pdfscale})` }"></img>
                    <vue-office-docx id="print-hz" ref="wordContent"
                        v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl" style="height: auto;" />
                    <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                        style="height: 100%;" />
                    <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" :page="pageNum"
                        @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="fileUrl"
                        :style="{ transform: `scale(${pdfscale})` }">
                    </pdf>
                </div>
            </el-dialog>
        </div>
    </div>
</template>

<script>
import { removeWorkOrder, getRoadClaimInfo, getRoadClaimTotal } from "@/api/compensation/anaysis.js";
import { getDeptListByUser, workOrderFallback, getDepartmentTree, getMainRoadInfoList } from '@/api/common.js'
import uploadFile from "@/components/upload/uploadFile";
import { listCompanyMonthAttach } from '@/api/income'
import moment from 'moment'
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'
export default {
    dicts: ['lp_status'],
    name: 'List',
    watch: {
        '$route.query': {
            handler(n, o) {
                if (n.anaysis) {
                    this.anaysis = n.anaysis
                } else {
                    this.anaysis = null
                }
            },
            immediate: true
        }
    },
    data() {
        const that = this
        return {
            pdfscale: 1,
            baseUrl: process.env.VUE_APP_BASE_API,
            fileUrl: '',
            fileName: '',
            perviewFile: false,
            companyId: null,
            files: [],
            monthList: [
                {
                    month: '一月',
                    id: '01'
                },
                {
                    month: '二月',
                    id: '02'
                },
                {
                    month: '三月',
                    id: '03'
                },
                {
                    month: '四月',
                    id: '04'
                },
                {
                    month: '五月',
                    id: '05'
                },
                {
                    month: '六月',
                    id: '06'
                },
                {
                    month: '七月',
                    id: '07'
                },
                {
                    month: '八月',
                    id: '08'
                },
                {
                    month: '九月',
                    id: '09'
                },
                {
                    month: '十月',
                    id: '10'
                },
                {
                    month: '十一月',
                    id: '11'
                },
                {
                    month: '十二月',
                    id: '12'
                },
            ],
            formInline: {
                companyId: null,
                timeType: null,
            },
            // 月份
            month: null,
            // 年份
            year: moment(new Date()).format('yyyy'),
            // 限制月份选择器
            pickerOptions: {
                disabledDate(time) {
                    if (that.year) {
                        const currentYear = new Date(that.year).getFullYear();
                        const selectedYear = time.getFullYear();
                        return selectedYear !== currentYear; // 只能选择当前年份的月份
                    }
                }
            },
            // 业务收入表格配置
            table: {
                loading: false,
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
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyDesc",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: "分公司总统计表",
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: "月统计表",
                    slots: { default: "option" },
                    align: "center",
                },
                {
                    title: "上报时间",
                    // field: "time",
                    slots: { default: "time" },
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ],
            // 各单位业务收入
            deptTable: {
                loading: false,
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
            deptColumns: [
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyDesc",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: "月统计表",
                    slots: { default: "option" },
                    align: "center",
                },
                {
                    title: "月报表扫描件(加盖公章)",
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: "上报时间",
                    // field: "time",
                    slots: { default: "time" },
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ],
            deplist: [],
            // 部门列表
            DWList: [],
            cascaderKey: 0,
        };
    },
    mounted() {
        getDeptListByUser().then(
            res => {
                let time = moment(new Date()).format('yyyy-MM').split('-')
                time[1] = this.padZero(time[1] - 1)
                this.deplist = res.data
                this.getData()
            }
        )
    },
    methods: {
        // 补零函数
        padZero(number) {
            return number.toString().padStart(2, '0');
        },
        // 放大
        zoomIn() {
            if (this.pdfscale > 1.7) return
            this.pdfscale += 0.1
        },
        // 缩小
        zoomOut() {
            if (this.pdfscale < 0.7) return
            this.pdfscale -= 0.1
        },
        // 页面顺时针翻转90度。
        clock() {
            this.pageRotate += 90
        },
        // 页面逆时针翻转90度。
        counterClock() {
            this.pageRotate -= 90
        },
        handleDetail(row) {
            if (!row.attach) {
                this.$message({
                    message: '无月报扫描件',
                });
                return
            } else {
                this.fileName = row.attach.fileName
                this.fileUrl = row.attach.fileUrl
                this.perviewFile = true
            }
        },
        _returnRes(row) {
            this.$message({
                message: '上传成功',
                type: 'success'
            });
        },
        // 导出列表数据
        exportList(id, type) {
            if (this.month) {
                this.formInline.timeType = 'MONTH'
                this.formInline.statDateStr = (this.year || moment(new Date()).format('yyyy')) + '-' + this.month
            } else if (this.year && !this.month) {
                // this.formInline.timeType = 'YEAR'
                // this.formInline.statDateStr = this.year
                let time = moment(new Date()).format('yyyy-MM').split('-')
                time[1] = this.padZero(time[1] - 1)
                this.formInline.timeType = 'MONTH'
                this.formInline.statDateStr = (this.year || moment(new Date()).format('yyyy')) + '-' + time[1]
            } else {
                this.formInline.timeType = null
                this.formInline.statDateStr = null
            }
            if (type == 'total') {
                this.download('/statistics/businessIncome/companySummaryStatExport', {
                    ...this.formInline,
                    isReport: true,
                    companyId: id
                }, `分公司总统计表.xlsx`)
            } else if (type == 'part') {
                this.download('/statistics/businessIncome/monthStatExport', {
                    ...this.formInline,
                    isReport: true,
                    companyId: id
                }, `月统计表.xlsx`)
            }
        },
        lookUpTotal() {
            this.$router.push(`/statistic/income/summary?year=${this.year}&month=${this.month}`)
        },
        lookUpMonth(id) {
            let deptName = '山西交通控股集团有限公司'
            if (id != 0) {
                deptName = this.deplist.find(item => item.deptId == id).deptName
            }
            this.$router.push(`/statistic/income/monthSummary?year=${this.year}&month=${this.month}&companyId=${id}&companyName=${deptName}`)
        },
        // 工单状态改变
        yearChange() {
            this.month = null
        },
        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.formInline.companyId = undefined
                this.formInline.orgId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },
        handleQuery() {
            this.getData()
        },
        resetForm(formName) {
            this.formInline = {
                companyId: null,
                timeType: null,
                statDateStr: null,
            }
            this.workOrderStatus = null
            // this.year = null
            this.month = null
            this.getData()
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },
        async getData() {
            this.table.loading = true
            this.deptTable.loading = true
            let time = moment(new Date()).format('yyyy-MM').split('-')
            if (this.year) time[0] = this.year
            if (this.month) {
                time[1] = this.month
            } else {
                time[1] = this.padZero(time[1] - 1)
            }
            const res = await listCompanyMonthAttach({ timeType: 'MONTH', statDateStr: time[0] + '-' + time[1] })
            // 过滤出所选公司
            this.table.datas = [{
                companyDesc: '山西交控',
                title: time[0] + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入',
            }]
            if (this.formInline.companyId) {
                let companyList = this.deplist.find(item => item.deptId == this.formInline.companyId)
                let attach_type = res.data.find(item => item.companyId == this.formInline.companyId)
                this.deptTable.datas = [
                    {
                        companyDesc: companyList.deptName,
                        title: time[0] + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入',
                        companyId: companyList.deptId,
                        rId: `YW_SR${time[0]}${time[1]}${companyList.deptId}`,
                        time: attach_type.attach ? attach_type.attach.createTime : '',
                        attach: attach_type.attach
                    }
                ]
            } else {
                this.deptTable.datas = []
                this.deplist.map(item => {
                    res.data.map((item1) => {
                        if (item1.companyId == item.deptId) {
                            this.deptTable.datas.push({
                                companyDesc: item.deptName,
                                title: time[0] + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入',
                                companyId: item.deptId,
                                rId: `YW_SR${time[0]}${time[1]}${item.deptId}`,
                                time: item1.attach ? item1.attach.createTime : '',
                                attach: item1.attach
                            })
                        }
                    })
                })
            }
            this.table.loading = false
            this.deptTable.loading = false
        },
        exportMonth(row) {
            console.log(row);
            if (!row.attach) {
                this.$message({
                    message: '无月报扫描件',
                });
                return
            } else {
                this.$confirm('是否下载文件?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(async () => {
                    // await downLoadDocument({ id })
                    await this.downloadGet(`/roadProducts/attach/download/${row.attach.id}`, row.attach.fileName)

                }).catch(() => {
                    // this.$message({
                    //   type: 'info',
                    //   message: '已取消删除'
                    // });
                });
            }
        }
    },
    components: { uploadFile, VueOfficeDocx, VueOfficeExcel, pdf },
    computed: {
    }
};
</script>


<style lang="scss" scoped>
.params {
    display: flex;
    width: 100%;
}

.app-container {
    background-color: #fff;

    .title {
        padding: 12px;
        position: relative;
        font-weight: 700;

        &::before {
            display: block;
            content: '';
            width: 3px;
            height: 30%;
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            background-color: #0087ff;
        }
    }

    .pic_img {
        width: 100%;
        height: 85%;
    }

    .click-sapn {
        color: #3783F5;
        cursor: pointer;
    }

    .btn-group {
        display: flex;
        justify-content: space-between;
        flex-wrap: nowrap;
    }

    .write-tip {
        width: 100%;
        padding: 10px;
        background-color: #FFF1F0;
        margin-top: 20px;
        color: #e01313;
        font-weight: 700;

        .tip-p {
            margin: 3px 10px;
        }
    }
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