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
                <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择" @change="yearChange"
                    :picker-options="yearPickerOptions">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="月份" prop="month">
                <el-date-picker v-model="month" type="month" value-format="yyyy-MM" placeholder="请选择"
                    @change="monthChange" :picker-options="pickerOptions">
                </el-date-picker>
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
                <vxe-table-column field="date" title="日期" align="center">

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

        <el-dialog :title="fileName" :visible.sync="perviewFile" width="80vw" :show-close="false" v-dialogDrag
            class="aboutDia">
            <div slot="title" class="dialog-title">
                <div class="title-text">{{ fileName || '' }}</div>
                <div class="title_icon">
                    <svg t="1747898183406" class="icon" @click="lessenDialog(false)" style="cursor: pointer;"
                        viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3641" width="24"
                        height="24">
                        <path
                            d="M319.978667 304.622933V173.085867c-0.085333-23.633067 6.0672-43.204267 29.678933-43.2896h0.196267c23.748267 0.029867 34.082133 19.626667 34.146133 43.392v170.624a41.7536 41.7536 0 0 1-41.9584 41.984H171.003733c-23.739733-0.029867-42.973867-10.752-43.003733-34.5088-0.029867-23.633067 19.089067-29.568 42.7008-29.597867H302.912a17.066667 17.066667 0 0 0 17.066667-17.066667z m0 418.346667a17.066667 17.066667 0 0 0-17.066667-17.066667H170.7008c-23.611733-0.0256-42.730667-5.960533-42.7008-29.5936 0.029867-23.761067 19.264-34.478933 43.003733-34.513066H342.208a41.7536 41.7536 0 0 1 41.792 41.984v170.628266c-0.064 23.765333-10.397867 43.362133-34.146133 43.392h-0.196267c-23.611733-0.085333-29.76-19.6608-29.678933-43.2896v-131.541333z m384.042666-418.346667a17.066667 17.066667 0 0 0 17.066667 17.066667H853.2992c23.611733 0.029867 42.730667 5.9648 42.7008 29.597867-0.029867 23.7568-19.264 34.478933-43.003733 34.5088H681.792a41.7536 41.7536 0 0 1-41.792-41.984v-170.624c0.064-23.765333 10.397867-43.362133 34.146133-43.392h0.196267c23.611733 0.085333 29.76 19.656533 29.678933 43.2896v131.541333z m0 418.346667v131.541333c0.085333 23.6288-6.0672 43.204267-29.678933 43.285334h-0.196267c-23.748267-0.0256-34.082133-19.618133-34.146133-43.387734v-170.624a41.7536 41.7536 0 0 1 41.9584-41.984h171.037867c23.739733 0.029867 42.973867 10.752 43.003733 34.5088 0.029867 23.633067-19.089067 29.568-42.7008 29.597867H721.088a17.066667 17.066667 0 0 0-17.066667 17.066667z"
                            fill="#000" p-id="3642"></path>
                    </svg>
                    <svg t="1747898210111" @click="closeDialog(false)" style="cursor: pointer;" class="icon"
                        viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4634" width="24"
                        height="24">
                        <path
                            d="M512 977.454545a462.289455 462.289455 0 0 1-329.122909-136.331636C1.442909 659.642182 1.442909 364.311273 182.877091 182.877091 270.754909 94.952727 387.630545 46.545455 512 46.545455s241.198545 48.407273 329.169455 136.331636c181.387636 181.434182 181.387636 476.765091 0 658.245818A462.568727 462.568727 0 0 1 512 977.454545z m0-861.090909a393.029818 393.029818 0 0 0-279.784727 115.898182c-154.205091 154.251636-154.205091 405.271273 0 559.522909A393.309091 393.309091 0 0 0 512 907.636364a393.309091 393.309091 0 0 0 279.784727-115.851637c154.205091-154.251636 154.205091-405.271273 0-559.522909A393.076364 393.076364 0 0 0 512 116.363636z m176.872727 572.509091a34.909091 34.909091 0 0 0 0-49.384727l-304.407272-304.407273A34.909091 34.909091 0 1 0 335.080727 384.465455l304.407273 304.407272a34.816 34.816 0 0 0 49.384727 0z m-304.407272 0l304.407272-304.407272a34.909091 34.909091 0 1 0-49.384727-49.384728l-304.407273 304.407273A34.909091 34.909091 0 1 0 384.465455 688.872727z"
                            fill="#000" p-id="4635"></path>
                    </svg>
                </div>
            </div>
            <!-- <div style="text-align: center;margin-bottom: 10px;">
                <el-button type="primary" @click.stop="clock" class="mr10">
                    顺时针</el-button>
                <el-button type="primary" @click.stop="counterClock" class="mr10">
                    逆时针</el-button>
                <el-button type="primary" @click="zoomIn">放大</el-button>
                <el-button type="primary" @click="zoomOut">缩小</el-button>
            </div>
            <div v-loading="loadingFile" :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleDiaScroll"
                ref="scrollDiaContainer">
                <pdf ref="pdf" id="print-hz" 
                    v-for="(i, index) in pageTotalNum" :page="i" :key="i" :rotate="pageRotate" :src="fileUrl"
                    :style="{ transform: `scale(${pdfscale})` }">
                </pdf>

            </div> -->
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
import { mapMutations } from 'vuex'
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
                timeType: 'YEAR',
                statDateStr: null,
            },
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
                // { slots: { default: "deptName" }, title: "单位名称", align: "center", width: 250 },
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
            month: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy-MM'),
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
        this.getData()
        this.getDptData()
    },
    methods: {
        ...mapMutations(['setIsperviewFile', 'setIsfileName', 'setIsfileUrl', 'setIsShow']),
        closeDialog() {
            this.perviewFile = false
        },
        lessenDialog() {
            this.setIsfileName(this.fileName)
            this.setIsfileUrl(this.fileUrl)
            this.setIsShow(true)
            this.closeDialog()

        },
        async getDptData() {
            const res = await getDeptListByUser({});
            this.depList = res.data;
        },
        async getData() {
            this.table.loading = true
            let parmas = { ...this.formInline }
            if (this.month) {
                parmas.timeType = 'MONTH'
                parmas.statDateStr = this.month
            } else if (this.year) {
                parmas.timeType = 'YEAR'
                parmas.statDateStr = this.year
            }
            await monthAnalysisReportList({ ...parmas }).then(res => {
                // this.table.datas = res.data.map(t => {
                //     t.dateStr = moment(t.date).format('YYYY-MM-DD')
                //     return t
                // })
                this.table.datas = res.data
            })

            // console.log(this.table.datas);
            this.table.loading = false
        },
        // 操作预览
        handleDetail(row) {

            this.perviewFile = true
            // screenfull.toggle()
            // this.fileUrl = process.env.VUE_APP_BASE_API + row.filePath
            //  this.fileUrl = process.env.VUE_APP_BASE_API_ONLINE+'/pdfjs/web/viewer.html?file='+process.env.VUE_APP_BASE_API_ONLINE+process.env.VUE_APP_BASE_API+row.filePath
            this.fileUrl =  process.env.VUE_APP_BASE_API + row.filePath


            this.fileName = row.fileName
            this.fileId = row.id
            // this.getNumPages(this.fileUrl)

        },
        beforeClose() {
            screenfull.exit()
        },
        // 操作导出
        downloadDoc(row) {
            this.downloadGet(`/statistics/monthAnalysisReport/downloadReport/${row.id}`, row.fileName)
        },
        // 年份改变
        yearChange(e) {
            this.month = null
            this.formInline.timeType = 'YEAR'
            this.formInline.statDateStr = e
        },
        // 月份改变
        monthChange(e) {
            this.formInline.timeType = 'MONTH'
            this.formInline.statDateStr = e
        },

        // 切片获取pdf 并加loading
        getNumPages(url) {
            if (!url) return
            const scrollContainer = this.$refs.scrollContainer;
            scrollContainer && scrollContainer.scrollTo(0, 50)
            this.loadingFile = true
            let loadingTask = pdf.createLoadingTask(url);
            loadingTask.promise
                .then((pdf) => {
                    this.pageTotalNum = pdf.numPages;

                    const pagePromises = [];
                    for (let i = 1; i <= this.pageTotalNum; i++) {
                        pagePromises.push(pdf.getPage(i));
                    }

                    return Promise.all(pagePromises);

                })
                .then(() => {

                    this.loadingFile = false; // 所有页面加载完成，更新状态
                    console.log(`PDF加载完成，总页数: ${this.pageTotalNum}`);
                })
                .catch((err) => {
                    // this.loadingFile = false;
                    console.error("pdf 加载失败", err);
                });
        },

        // 弹窗滚动翻页
        handleDiaScroll(e) {
            if (this.fileUrl.split('.')[1] != 'pdf') return
            const scrollContainer = this.$refs.scrollDiaContainer;
            if (e.target.scrollTop === 0 && this.pageNum > 1) {
                this.pageNum = this.pageNum - 1
                scrollContainer.scrollTo(0, 50);
            }
            if (this.pageNum >= this.pageTotalNum) return
            const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
            if (bottomOfContainer) {
                this.pageNum = this.pageNum + 1
                scrollContainer.scrollTo(0, 50);
            }
        },

        // 打印
        pdfPrintAll() {
            this.$nextTick(() => {
                this.$refs.pdf[0].print()
            })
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
        // 上一页
        prePage() {
            let page = this.pageNum
            page = page > 1 ? page - 1 : this.pageTotalNum
            this.pageNum = page
        },

        // 下一页
        nextPage() {
            let page = this.pageNum
            page = page < this.pageTotalNum ? page + 1 : 1
            this.pageNum = page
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
    height: 85vh;
}

.pdfViewer .page {
    background-color: red !important;
    /* 设置背景颜色 */
}

::v-deep #toolbarViewer {
    background-color: red;
}

.dialog-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;

    .title-text {
        color: #000;
        font-weight: 700;
        font-size: 16px;
    }

    .title_icon {
        width: 5%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
}
</style>