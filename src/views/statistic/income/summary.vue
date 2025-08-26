<template>
    <div class="compensation_print">
        <el-button v-print="print" type="primary" v-if="status == 1">打印</el-button>
        <el-button @click="$router.go(-1)">返回</el-button>

        <div id="printWrap">
            <h1 style="text-align: center;">{{ title }}</h1>
            <div class="title">
                <!-- <h3 style="text-align: center;">{{ title }}</h3> -->
                <span>单位名称：{{ dept }}</span>
            </div>


            <table v-loading="loadding" border="1" cellspacing="0px" align="center">

                <tr>
                    <td rowspan="2">序号</td>
                    <td rowspan="2">单位名称</td>
                    <td colspan="4">清障收入(万元)</td>
                    <td colspan="4">路赔收入(万元)</td>
                    <td colspan="4">涉路施工赔补偿收入(万元)</td>
                    <!-- <td rowspan="2">备注</td> -->
                </tr>
                <tr>
                    <td>本月收入</td>
                    <td>年度目标任务</td>
                    <td>累计收入</td>
                    <td>比例%</td>

                    <td>本月收入</td>
                    <td>年度目标任务</td>
                    <td>累计收入</td>
                    <td>比例%</td>

                    <td>本月路产损失赔偿</td>
                    <td>累计路产损失赔偿</td>
                    <td>本月补偿收入</td>
                    <td>累计补偿收入</td>
                </tr>
                <tr v-for="(t, i) in tableData" :key="i">
                    <td>{{ i + 1 }}</td>
                    <td>{{ t.companyName }}</td>

                    <td>{{ t.qzMonthAmount }}</td>
                    <td>{{ t.qzYearTargetTask }}</td>
                    <td>{{ t.qzTotalAmount }}</td>
                    <td>{{ t.qzRatio }}</td>

                    <td>{{ t.lpMonthAmount }}</td>
                    <td>{{ t.lpYearTargetTask }}</td>
                    <td>{{ t.lpTotalAmount }}</td>
                    <td>{{ t.lpRatio }}</td>

                    <td>{{ t.slMonthLossAmount }}</td>
                    <td>{{ t.slTotalLossAmount }}</td>
                    <td>{{ t.slMonthClaimAmount }}</td>
                    <td>{{ t.slTotalClaimAmount }}</td>

                </tr>

                <tr v-if="tableData.length < 1">
                    <td colspan="11">暂无数据</td>
                </tr>



            </table>
            <div style="margin-top: 20px; padding:0 20px;white-space: pre-wrap;">{{ desc }}</div>
        </div>

    </div>
</template>

<script>
import { companySummaryStat } from '@/api/income'
import moment from 'moment'
export default {

    data() {
        return {
             env:process.env.NODE_ENV,
            dept: '',
            title: '',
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
                statDateStr: '',
                companyId: '0',
            },

            tableData: [],
            desc: '',
            status: 0


        };
    },

    mounted() {
        const { year, month, companyName, companyId } = this.$route.query
        this.parmas.companyId = companyId
        if (year != 'null' && month != 'null') {
            this.parmas.statDateStr = year + '-' + month
            this.title = companyName + year + '年' + month + '月清障业务、路赔及涉路施工赔补偿收入'
        } else if (year && month == 'null') {
            let time = moment(new Date()).format('yyyy-MM').split('-')
            time[1] = this.padZero(time[1] - 1)
            this.parmas.statDateStr = year + '-' + time[1]
            this.title = companyName + year + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入'
        } else {
            let time = moment(new Date()).format('yyyy-MM').split('-')
            time[1] = this.padZero(time[1] - 1)
            this.parmas.statDateStr = time[0] + '-' + time[1]
            this.title = companyName + time[0] + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入'
        }
        if(companyId == 100){
            this.dept = this.env === 'production'?'山西交通控股集团有限公司':'测试'
        }else{
            this.dept = companyName
        }
        this.getData()
    },

    methods: {
        // 补零函数
        padZero(number) {
            return number.toString().padStart(2, '0');
        },
        async getData() {
            this.loadding = true
            let { data } = await companySummaryStat({ ...this.parmas, isReport: true, })
            this.tableData = data.list
            this.desc = data.desc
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