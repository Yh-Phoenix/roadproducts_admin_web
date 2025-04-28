<template>
    <div class="monthly_report">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
            <el-form-item label="" prop="companyId">
                <el-select v-model="formInline.companyId" clearable placeholder="请选择单位名称">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                        :value="item.deptId"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="年份" prop="year">
                <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择"
                    :picker-options="yearPickerOptions">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="">
                <el-select v-model="month" placeholder="请选择季度">
                    <el-option v-for="item in monthList" :key="item.id" :label="item.month" :value="item.id">
                    </el-option>
                </el-select>
            </el-form-item>
            <!-- <el-form-item label="业务类型" prop="businessType">
                <el-select v-model="formInline.businessType" clearable placeholder="请选择业务类型">
                    <el-option v-for="item in dict.type.business_report_monthly" :key="item.value" :label="item.label"
                        :value="item.value">
                    </el-option>
                </el-select>
            </el-form-item> -->

            <el-form-item>
                <el-button type="primary" @click="getData">查询</el-button>
            </el-form-item>
        </el-form>

        <div style="width: 100%;">
            <vxe-table highlight-hover-row border stripe :auto-resize="true" max-height="700" :loading="table.loading"
                :data="table.datas">

                <vxe-table-column title="序号" type="seq" width="100" align="center"></vxe-table-column>
                <!-- <vxe-table-column field="deptName" title="公司名称" tree-node></vxe-table-column> -->
                <vxe-table-column field="quarter" title="日期" align="center">

                </vxe-table-column>
                <vxe-table-column field="fileName" title="标题" align="center">

                </vxe-table-column>
                <vxe-table-column width="200" field="" title="操作" align="center">
                    <template v-slot="{ row }">
                        <el-row>
                            <el-col :span="8">
                                <span @click="handleDetail(row)" class="click-sapn">预览</span>
                            </el-col>
                            <el-col :span="8">
                                <span @click="downloadDoc(row)" class="click-sapn">导出</span>
                            </el-col>
                        </el-row>
                    </template>
                </vxe-table-column>
            </vxe-table>
        </div>

        <el-dialog append-to-body :title="fileName" :visible.sync="perviewFile" width="100vw" @close="beforeClose">
            <iframe :src="fileUrl" style="width: 100%;height: 100%;">
            </iframe>
        </el-dialog>

    </div>
</template>
<script>
import { monthAnalysisReportList } from '@/api/businessReport/index.js'
import { getDeptListByUser } from "@/api/common.js";
import moment from 'moment'
import pdf from 'vue-pdf'
import screenfull from 'screenfull'
// https://blog.csdn.net/heavenz19/article/details/135345457 pdf打印乱码问题
export default {
    dicts: ["business_report_monthly"],
    components: { pdf },
    data() {
        const that = this
        return {
            // 获取日期选择 只能选择当前日期之前的年份数据
            yearPickerOptions: {
                disabledDate(date) {
                    const currentDate = new Date(); // 获取当前日期
                    return date.getTime() > currentDate.getTime(); // 返回是否禁用该日期
                }
            },
            // 查询条件
            formInline: {
                timeType: 'QUARTER',
                statDateStr: null,
            },
            month: null,
            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    align: "center",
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
            depList: [],
            columns: [
                { type: 'seq', width: 100, title: "序号", align: "center", },
                { slots: { default: "dateStr" }, title: "日期", align: "center", width: 250 },
                { slots: { default: "fileName" }, title: "标题", align: "center" },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 250
                },
            ],
            year: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy'),
            monthList: [
                {
                    month: '第一季度',
                    id: '01'
                },
                {
                    month: '第二季度',
                    id: '04'
                },
                {
                    month: '第三季度',
                    id: '07'
                },
                {
                    month: '第四季度',
                    id: '10'
                },
            ],
            perviewFile: false,
            print: {
                id: 'print-hz'
            },
            pdfscale: 1,
            pageNum: 1,
            pageTotalNum: 1,
            pageRotate: 0,
            fileName: '',
            fileUrl: '',
            fileId: '',
            loadingFile: false,
        }
    },
    mounted() {
        // 选择当前季度
        let currentMonth = new Date().getMonth() + 1
        // 默认是第一季度
        this.month = '01'
        this.monthList.map((t, index) => {
            if (currentMonth >= Number(t.id)) {
                this.month = index == 0 ? this.monthList[this.monthList.length - 1].id : this.monthList[index - 1].id
            }
        })
        this.getData()
        this.getDptData()
    },
    methods: {
        async getDptData() {
            const res = await getDeptListByUser({});
            this.depList = res.data;
        },
        async getData() {
            this.table.loading = true
            let parmas = { ...this.formInline }
            parmas.statDateStr = this.year +'-'+this.month
            await  monthAnalysisReportList({ ...parmas }).then(res => {
                res.data.forEach((item)=>{
                    item.quarter = this.monthList.find(i =>i.id == this.month).month
                })
                this.table.datas = res.data
            })
            this.table.loading = false
        },
        // 操作预览
        handleDetail(row) {

            this.perviewFile = true
            // screenfull.toggle()
            // this.fileUrl = process.env.VUE_APP_BASE_API + row.filePath
            //  this.fileUrl = process.env.VUE_APP_BASE_API_ONLINE+'/pdfjs/web/viewer.html?file='+process.env.VUE_APP_BASE_API_ONLINE+process.env.VUE_APP_BASE_API+row.filePath
            this.fileUrl = process.env.VUE_APP_BASE_API_ONLINE + process.env.VUE_APP_BASE_API + row.filePath
            this.fileName = row.fileName
            this.fileId = row.id

        },
        beforeClose() {
            screenfull.exit()
        },
        // 操作导出
        downloadDoc(row) {
            this.downloadGet(`/statistics/monthAnalysisReport/downloadReport/${row.id}`, row.fileName)
        },

        // 打印
        pdfPrintAll() {
            this.$nextTick(() => {
                this.$refs.pdf[0].print()
            })
        },
    },
}
</script>
<style scoped lang="scss">
.monthly_report {

    padding: 30px;

    .click-sapn {
        color: #3783F5;
        cursor: pointer;
    }

    .audit_box {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;

        .audit {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background-color: green;
            color: #fff;
            text-align: center;
            line-height: 20px;
            cursor: pointer;
        }
    }

    .vxe-table--render-default .vxe-cell {
        text-align: center !important;
    }

}

::v-deep .el-dialog__body {
    height: 85vh !important;
}

.pdfViewer .page {
    background-color: red !important;
    /* 设置背景颜色 */
}

::v-deep #toolbarViewer {
    background-color: red;
}
</style>