<template>
    <div class="hz-com">
        <!-- <el-col :span="24" style="display: flex;justify-content: end;position: absolute;left: -30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col> -->

        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-hz">

            <el-row>
                <el-col :span="20" style="display: flex;justify-content: end;padding: 15px 25px; margin: 0 auto; ">
                    编号（{{ data.caseYear }}）年（{{ data.caseNumber }}）号
                </el-col>
            </el-row>

            <table border="1" cellspacing="0px" align="center" width="800px">

                <tr>
                    <td colspan="5">
                        受送达人：{{ data.inners.map(t => t.ssdr).join('，') }}
                    </td>
                </tr>

                <tr>
                    <td colspan="5">
                        事由：{{ data.caseDesc }}
                    </td>
                </tr>


                <tr>
                    <td colspan="5">
                        送达单位：{{ data.sdUnit }}
                    </td>
                </tr>

                <tr>
                    <td colspan="5">
                        送达地点：{{ data.sdAddress }}
                    </td>
                </tr>

                <tr class="center">
                    <td colspan="2">
                        送达文书名称
                    </td>
                    <td>
                        送达人
                    </td>
                    <td>
                        收到日期
                    </td>
                    <td>
                        收件人签章
                    </td>
                </tr>

                <!-- <tr class="center" v-show="data.inners.length > 0" v-for="(t, i) in data.inners" :key="i">
                    <td colspan="2">{{ t.wsmc }}</td>
                    <td>{{ t.sdr }}</td>
                    <td>{{ t.sdrq }}</td>
                    <td></td>
                </tr> -->

                <tr class="center" v-for="i in 2" :key="i + 2">
                    <td colspan="2">{{ data.inners && data.inners[i - 1] ? data.inners[i - 1].wsmc : '' }}</td>
                    <td>{{ data.inners && data.inners[i - 1] ? data.inners[i - 1].sdr : '' }}</td>
                    <td>{{ data.inners && data.inners[i - 1] ? data.inners[i - 1].sdrq : '' }}</td>
                    <td></td>
                </tr>



                <tr>
                    <td colspan="5" rowspan="3">
                        备注：
                    </td>
                </tr>

                <tr>
                </tr>
                <tr></tr>

            </table>



        </div>
    </div>
</template>

<script>
export default {

    props: ['data'],
    data() {
        return {
            print: {
                id: 'print-hz',
                popTitle: '高速公路路产赔（补）偿通知书送达回证', // 打印配置页上方标题
                extraHead: "", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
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
        };
    },

    computed: {
        // currentYear() {
        //     let date = (this.data.inners && this.data.inners.length > 0 && this.data.inners[0].sdrq) ? this.data.inners[0].sdrq.slice(0, 4) : ''
        //     return date;
        // },

    },


    mounted() {
        // console.log(this.data);
    },
}
</script>


<style lang="scss" scoped>
table {
    td {
        width: 20%;
        height: 55px;
        padding: 15px;

    }

    tr {
        &.center {
            text-align: center;
        }
    }
}

@media print {
    #print-hz {
        width: 220mm;
        /* A4 纸张宽度 */
        height: 297mm;
        /* A4 纸张高度 */
        margin: 0 auto;
        transform: scale(1) translateX(3%);

        flex-wrap: wrap;

        .no-print {
            display: none;
        }

        @page {
            size: auto A4 landscape;
            /* auto is the initial value */
            margin: 3mm;
            /* this affects the margin in the printer settings */
        }

        table {
            td {
                width: 8.33%;
                height: 55px;
                padding: 15px;

            }

            tr {
                &.center {
                    text-align: center;
                }
            }
        }

    }
}
</style>

