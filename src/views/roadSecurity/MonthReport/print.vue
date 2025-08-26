<template>
    <div class="compensation_print">
        <el-button v-print="print" type="primary" v-if="status == 1">打印</el-button>
        <el-button @click="$router.go(-1)">返回</el-button>

        <div id="printWrap">

            <div class="title">
                <h3 style="text-align: center;">集团辖区高速公路路网巡查情况统计表</h3>
                <span>单位名称：{{ parmas.companyName }}</span>
            </div>


            <table v-loading="loadding" border="1" cellspacing="0px" align="center">

                <tr>
                    <td style="width: 80px;">序号</td>
                    <td>
                        <div class="sort">
                            <span class="td_left">巡查公司</span>
                            <span class="td_right" v-if="$route.query.status == 0">
                                <svg :class="{ 'active': activeIndex == 1 }"
                                    @click="handleSort(1, { isAsc: 'asc', orderByColumn: 'companyName' })" t="1712131314749"
                                    class="icon" viewBox="0 0 1085 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    p-id="4611" width="12" height="12">
                                    <path d="M545.20232799 240.601164L1087.99999999 783.398836l-1085.595343 0z" p-id="4612">
                                    </path>
                                </svg>
                                <svg :class="{ 'active': activeIndex == 2 }"
                                    @click="handleSort(2, { isAsc: 'desc', orderByColumn: 'companyName' })"
                                    t="1712131436034" class="icon" viewBox="0 0 1085 1024" version="1.1"
                                    xmlns="http://www.w3.org/2000/svg" p-id="4821" width="12" height="12">
                                    <path d="M542.797672 783.398836L0 240.601164h1085.595343z" p-id="4822"></path>
                                </svg>
                            </span>
                        </div>
                    </td>

                    <td>
                        <div class="sort">
                            <span class="td_left">单位名称</span>
                            <span class="td_right" v-if="$route.query.status == 0">
                                <svg :class="{ 'active': activeIndex == 3 }"
                                    @click="handleSort(3, { isAsc: 'asc', orderByColumn: 'deptName' })" t="1712131314749"
                                    class="icon" viewBox="0 0 1085 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    p-id="4611" width="12" height="12">
                                    <path d="M545.20232799 240.601164L1087.99999999 783.398836l-1085.595343 0z" p-id="4612">
                                    </path>
                                </svg>
                                <svg :class="{ 'active': activeIndex == 4 }"
                                    @click="handleSort(4, { isAsc: 'desc', orderByColumn: 'deptName' })" t="1712131436034"
                                    class="icon" viewBox="0 0 1085 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    p-id="4821" width="12" height="12">
                                    <path d="M542.797672 783.398836L0 240.601164h1085.595343z" p-id="4822"></path>
                                </svg>
                            </span>
                        </div>
                    </td>


                    <td>
                        <div class="sort">
                            <span class="td_left">巡查日期/趟次</span>
                            <span class="td_right" v-if="$route.query.status == 0">
                                <svg :class="{ 'active': activeIndex == 5 }"
                                    @click="handleSort(5, { isAsc: 'asc', orderByColumn: 'patrolDate' })" t="1712131314749"
                                    class="icon" viewBox="0 0 1085 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    p-id="4611" width="12" height="12">
                                    <path d="M545.20232799 240.601164L1087.99999999 783.398836l-1085.595343 0z" p-id="4612">
                                    </path>
                                </svg>
                                <svg :class="{ 'active': activeIndex == 6 }"
                                    @click="handleSort(6, { isAsc: 'desc', orderByColumn: 'patrolDate' })" t="1712131436034"
                                    class="icon" viewBox="0 0 1085 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    p-id="4821" width="12" height="12">
                                    <path d="M542.797672 783.398836L0 240.601164h1085.595343z" p-id="4822"></path>
                                </svg>
                            </span>
                        </div>
                    </td>

                    <td>巡查开始时间</td>
                    <td>巡查结束时间</td>
                    <td>

                        <div class="sort">
                            <span class="td_left">巡查审核时间</span>
                            <span class="td_right" v-if="$route.query.status == 0">
                                <svg :class="{ 'active': activeIndex == 7 }"
                                    @click="handleSort(7, { isAsc: 'asc', orderByColumn: 'auditTime' })" t="1712131314749"
                                    class="icon" viewBox="0 0 1085 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    p-id="4611" width="12" height="12">
                                    <path d="M545.20232799 240.601164L1087.99999999 783.398836l-1085.595343 0z" p-id="4612">
                                    </path>
                                </svg>
                                <svg :class="{ 'active': activeIndex == 8 }"
                                    @click="handleSort(8, { isAsc: 'desc', orderByColumn: 'auditTime' })" t="1712131436034"
                                    class="icon" viewBox="0 0 1085 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                    p-id="4821" width="12" height="12">
                                    <path d="M542.797672 783.398836L0 240.601164h1085.595343z" p-id="4822"></path>
                                </svg>
                            </span>
                        </div>

                    </td>
                    <td>巡查用时</td>
                    <td>审核用时</td>

                    <td>路段</td>
                    <td>巡查车辆</td>
                    <td>巡查人员</td>
                    <td>巡查里程</td>
                    <td>巡查节点</td>
                    <td v-if="$route.query.status == 0">操作</td>

                </tr>

                <tr v-for="(t, i) in tableData" :key="i">
                    <td style="width: 80px;">{{ t.title || i + 1 }}</td>
                    <td>{{ t.companyName }}</td>
                    <td>{{ t.deptName }}</td>

                    <td>{{ t.patrolDate }}</td>
                    <td>{{ t.patrolStartTime }}</td>
                    <td>{{ t.patrolEndTime }}</td>
                    <td>{{ t.auditTime }}</td>
                    <td>{{ t.patrolConsumeTime }}</td>
                    <td
                        :style="{ color: Number(t.auditConsumeTime && t.auditConsumeTime.replace('分钟', '')) > (24 * 60 )? '#f04949' : '' }">
                        {{ t.auditConsumeTime }}</td>

                    <td>{{ t.roadName }}</td>
                    <td>{{ t.patrolVehicle }}</td>
                    <td>{{ t.patrolPerson }}</td>
                    <td>{{ t.patrolMileage }}</td>
                    <td>{{ t.node }}</td>
                    <td v-if="$route.query.status == 0" style="color:#3783F5; cursor:pointer;padding:5px;"> <span
                            @click="nodeDialog(t.id)">详情</span> </td>
                </tr>

                <tr v-if="tableData.length < 1">
                    <td colspan="15">暂无数据</td>
                </tr>



            </table>
        </div>

        <el-dialog class="process_orders_dialog" :visible.sync="openDetails" size="full" :title="'巡查记事'">
            <el-table v-if="openDetails && detailInfo" row-height="80" :data="detailInfo.childList[0].nodeList"
                style="width: 96%; margin: 20px 30px">
                <el-table-column label="巡查内容详情" align="center">
                    <el-table-column width="50px" type="index" label="序号" align="center">
                    </el-table-column>
                    <el-table-column width="100px" prop="patrolTypeDesc" label="巡查内容" align="center">
                    </el-table-column>
                    <el-table-column width="150px" prop="time" label="时间" align="center">
                    </el-table-column>
                    <el-table-column prop="roadDesc" label="路段" align="center">
                    </el-table-column>
                    <el-table-column prop="roadDirectionDesc" label="路段方向" align="center">
                    </el-table-column>
                    <el-table-column label="桩号" align="center">
                        <template slot-scope="scope">
                            <div v-if="!scope.row.endLocationKm || !scope.row.endLocationM">
                                {{ scope.row.rampCode || '' }}{{ scope.row.startZh || '' }}
                            </div>
                            <div v-else>
                                <div>
                                    起点桩号:<span>{{ scope.row.rampCode || '' }}{{ scope.row.startZh || '' }}</span>
                                </div>
                                <div>
                                    终点桩号:<span>{{ scope.row.rampCode || '' }}{{ scope.row.endZh || '' }}</span>
                                </div>
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="具体情况" align="center">
                        <template slot-scope="scope">
                            <div class="over" :title="scope.row.patrolDesc">
                                {{ scope.row.patrolDesc }}
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="处理结果" align="center">
                        <template slot-scope="scope">
                            <div class="over" :title="scope.row.processingResult">
                                {{ scope.row.processingResult }}
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="备注" align="center">
                        <template slot-scope="scope">
                            <div class="over" :title="scope.row.remark">
                                {{ scope.row.remark }}
                            </div>
                        </template>
                    </el-table-column>
                    <el-table-column label="图片" align="center">
                        <template slot-scope="scope">
                            <el-image v-for="(item, index) in scope.row.fileList" :key="index"
                                style="width: 70px; height: 70px" :src="imgSrc + item.fileUrl"
                                :preview-src-list="[...(imgSrc + item.fileUrl)]">
                            </el-image>
                        </template>
                    </el-table-column>
                </el-table-column>
            </el-table>
        </el-dialog>

    </div>
</template>

<script>
import { monthTotalList } from "@/api/roadSecurity/anaysis.js";
import { gettReportRoadInfo } from "@/api/roadSecurity/index.js";
import { color } from "echarts";

export default {

    data() {
        return {
            activeIndex: 0,

            print: {
                id: "printWrap",
                popTitle: " ", // 打印配置页上方标题
                extraHead: " ", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
                preview: "", // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
                previewTitle: "", // 打印预览的标题（开启预览模式后出现）,
                previewPrintBtnLabel: "", // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
                zIndex: "", // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
                previewBeforeOpenCallback() { }, //预览窗口打开之前的callback（开启预览模式调用）
                previewOpenCallback() { }, // 预览窗口打开之后的callback（开启预览模式调用）
                beforeOpenCallback() { }, // 开启打印前的回调事件
                openCallback() { }, // 调用打印之后的回调事件
                closeCallback() { }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
                url: "",
                standard: "",
                extraCss: "",
            },


            loadding: true,
            parmas: {
                timeType: 'MONTH',
                isReport: true,
                statDateStr: '',
                companyId: '',
                companyName: ''
            },

            tableData: [],
            status: 0,

            openDetails: false,
            imgSrc: process.env.VUE_APP_BASE_API,

            detailInfo: undefined,


        };
    },

    mounted() {
        this.$nextTick(() => {

            if (this.$route.query.companyId) {
                this.parmas.companyId = this.$route.query.companyId
                this.parmas.companyName = this.$route.query.companyFullName || this.$route.query.companyName
                this.parmas.statDateStr = this.$route.query.date
                this.status = this.$route.query.status
            }

            this.getData()
        });
    },

    methods: {

        // 记事详情弹窗
        async nodeDialog(id) {
            this.openDetails = true
            const { data } = await gettReportRoadInfo(id);


            this.detailInfo = data

        },

        // 排序
        handleSort(index, { isAsc, orderByColumn }) {
            this.activeIndex = index

            this.getData({ ...this.parmas, isAsc, orderByColumn })
        },

        async getData(parmas = undefined) {
            this.loadding = true
            let { data } = await monthTotalList(parmas || this.parmas)



            // console.log(rows);
            this.tableData = data



            this.loadding = false

        }
    },
};
</script>


<style media="print">
html {
    background-color: #ffffff;
    height: auto;
    margin: 0px;
}
</style>

<style lang="scss" scoped>
@media print {
    #printWrap {

        // width: 290mm;
        /* A4 纸张宽度 */
        // height: 297mm;
        /* A4 纸张高度 */
        // margin: 0 auto;
        // transform: scale(1) translateY(3%);
        .noprint {
            display: none;
        }

        table {
            width: 1060px;

            td {
                padding: 1px;
                min-height: 25px;
                text-align: center;


                &:first-child {
                    text-wrap: nowrap;
                    padding: 1px 0px;

                }



                &:last-child {
                    text-wrap: nowrap;
                    padding: 1px 0px;
                }







            }
        }

        .title {
            margin-bottom: 8px;

            span {
                margin: 3px 25px;
            }
        }


        @page {
            size: auto A4 landscape;
            /* auto is the initial value */
            margin: 3mm;
            /* this affects the margin in the printer settings */
        }


    }


}

.compensation_print {
    min-height: 100vh;
    padding: 15px;
    // background-color: #ecf0f4;
    background-color: #fff;

    .title {
        margin-bottom: 8px;

        span {
            margin: 3px 45px;
        }
    }


    table {
        // margin: 20px auto;
        width: 1600px;

        td {
            width: 106px;
            padding: 6px 3px;
            box-sizing: border-box;
            min-height: 25px;
            text-align: center;

            .sort {

                display: flex;
                justify-content: center;
                align-items: center;


                .td_right {
                    display: flex;
                    flex-direction: column;
                    cursor: pointer;
                    margin-left: 3px;

                    color: red;

                    .active {
                        fill: currentColor;
                        /* 子元素继承父元素的颜色 */
                    }

                }
            }

        }
    }
}
</style>