<template>
    <div class="compensation_print">
        <el-button v-print="print" type="primary" v-if="status == 1">打印</el-button>
        <el-button @click="$router.go(-1)">返回</el-button>

        <div id="printWrap">

            <div class="title">
                <h3 style="text-align: center;">集团辖区高速公路清障救援情况统计表</h3>
                <span>单位名称：{{ parmas.companyName }}</span>
            </div>


            <table v-loading="loadding" border="1" cellspacing="0px" align="center">

                <tr>
                    <td>序号</td>
                    <td>所属公司</td>
                    <td>清障单位</td>
                    <td>清障出车时间</td>
                    <td>清障路段</td>
                    <td>清障车辆</td>
                    <td>清障人员</td>

                    <td>被清理车辆</td>
                    <td>清障用时</td>
                    <td>是否空驶</td>

                    <td>清障费用</td>
                    <td>是否收取费用</td>
                    <td>未收取费用原因</td>
                    <td>办结情况</td>
                    <td>备注</td>
                </tr>

                <tr v-for="(t, i) in tableData" :key="i">
                    <td>{{ t.title || i + 1 }}</td>
                    <td>{{ t.company }}</td>
                    <td>{{ t.orgDesc }}</td>
                    <td>{{ t.yksTime }}</td>
                    <td>{{ t.section }}</td>
                    <td>{{ t.clearanceVehicleList.map(t => t.licensePlate).join('') }}</td>
                    <td>{{ t.personList }}</td>

                    <td>{{ t.rescueVehicleList.map(t => t.rescuedWreckerNumber).join('') }}</td>
                    <td>{{ t.sumConsumeTime }}</td>
                    <td>{{ t.optNotDrive == 1 ? '是' : '否' }}</td>

                    <td>{{ t.qzfwfTotal }}</td>
                    <td>{{ t.isChargeFees==1?'是':'否' }}</td>
                    <td>{{ t.notChargeFeesReason }}</td>
                    <td>{{ t.statusName }}</td>
                    <td>{{ t.remark }}</td>
                </tr>

                <tr v-if="tableData.length < 1">
                    <td colspan="15">暂无数据</td>
                </tr>



            </table>
        </div>

    </div>
</template>

<script>

import { getClearanceRescueQuery } from "@/api/clearanceRescue/index.js";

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
            let { rows } = await getClearanceRescueQuery(this.parmas)
            rows.map(item => {

                // 处理清障救援费用
                item.qzfwfTotal = 0
                item.rescueCostList.map(t => {
                    item.qzfwfTotal += t.totalCost ? Number(t.totalCost) : 0
                })

                if (item.rescueType != 2) {
                    // 处理清障人员
                    item.personList = item.clearanceVehicleList.map(t => t.clearancePersonList).flat().filter(t => t != null).map(item2 => item2.name).join(',') //flat:将二维数组转成一维 再用map函数返回清障人名 最后用 , 切割开
                } else {
                    item.personList = item.clearanceVehicleList[0].clearancePersonList.map(t => t.name).join(',')
                }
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