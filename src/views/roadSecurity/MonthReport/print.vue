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
                    <td>序号</td>
                    <td>巡查公司</td>
                    <td>单位名称</td>
                    <td>巡查时间</td>
                    <td>路段</td>
                    <td>巡查车辆</td>

                    <td>巡查人员</td>
                    <td>出车里程</td>
                    <td>收车里程</td>

                    <td>是否有异常情况</td>
                    <td>异常情况详情</td>
                    <td>备注</td>
                </tr>

                <tr v-for="(t, i) in tableData" :key="i">
                    <td>{{ t.title || i + 1 }}</td>
                    <td>{{ t.companyDesc }}</td>
                    <td>{{ t.orgDesc }}</td>
                    <td>{{ t.rwksTime }}--{{ t.rwjsTime }}</td>
                    <td>{{ t.patrolRoadName }}</td>
                    <td>{{ t.patrolNub }}</td>

                    <td>{{ t.patrolUserName }}</td>
                    <td>{{ t.startMileage }}</td>
                    <td>{{ t.endMileage }}</td>

                    <td>{{ t.hasAbnormal }}</td>
                    <td>{{ t.nodeList.map(t=>t.patrolTypeDesc).join(',') }}</td>
                    <td>{{ t.remark }}</td>
                </tr>

                <tr v-if="tableData.length < 1">
                    <td colspan="12">暂无数据</td>
                </tr>



            </table>
        </div>

    </div>
</template>

<script>
import { getQueryList } from "@/api/roadSecurity/index.js";
export default {

    data() {
        return {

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
            status: 0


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
        async getData() {
            this.loadding = true
            let { rows } = await getQueryList(this.parmas)


            rows.map(t => {
                t.nodeList = t.childList && t.childList[0] && t.childList[0].nodeList ? t.childList[0].nodeList : []
            })
            // console.log(rows);
            this.tableData = rows

            // let obj = {
            //     title: '合计',
            //     accidentDesc: this.tableData.length + '件',
            //     claimAmount: 0,
            //     receivedAmount: 0,
            //     unreceivedAmount: 0,
            //     accidentTime: '',
            //     accidentRoad: '',
            //     accidentLocationKm: '',
            //     accidentLocationM: '',
            //     notCompleteReason: '',
            //     completeStatus: '',
            //     remark: '',
            // }

            // this.tableData.map(t => {
            //     obj.claimAmount += Number(t.claimAmount)
            //     obj.receivedAmount += Number(t.receivedAmount)
            //     obj.unreceivedAmount += Number(t.unreceivedAmount)
            // })

            // this.tableData.push(obj)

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
            padding: 3px;
            min-height: 25px;
            text-align: center;

        }
    }
}
</style>