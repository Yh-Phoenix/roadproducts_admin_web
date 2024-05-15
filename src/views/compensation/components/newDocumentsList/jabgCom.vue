<template>
    <div class="jabg-com">
        <!-- <el-col :span="24" style="display: flex;justify-content: end;position: absolute;left: -30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col> -->

        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-jabg">

            <el-row>
                <el-col :span="20" style="display: flex;justify-content: end;padding: 15px 25px; margin: 0 auto; ">
                    编号 （ {{ data.caseYear }} ） 年（{{ data.caseNumber }}）号
                </el-col>
            </el-row>

            <table border="1" cellspacing="0px" align="center" width="800px">

                <tr>
                    <td rowspan="3">
                        <div class="col-center">
                            <span>事</span>
                            <span>由</span>
                        </div>
                    </td>

                    <td colspan="3" rowspan="3">
                        {{ data ? data.caseDesc : '' }}
                    </td>

                    <td rowspan="3">
                        <div class="col-center">
                            <span>事</span>
                            <span>件</span>
                            <span>承</span>
                            <span>办</span>
                            <span>人</span>
                        </div>
                    </td>

                    <td colspan="2">
                        姓名
                    </td>

                    <td colspan="3">
                        证件号
                    </td>

                </tr>



                <tr v-for="i in 2" :key="i + Date.now()">
                    <td colspan="2">
                        {{ data.cbrList && data.cbrList[i - 1] && data.cbrList[i - 1].name }}
                    </td>

                    <td colspan="3">
                        {{ data.cbrList && data.cbrList[i - 1] && data.cbrList[i - 1].idNumber }}

                    </td>

                </tr>


                <tr class="nocenter">
                    <td colspan="10" rowspan="8">
                        <div class="text">
                            路产赔偿决定：{{ data && data.pcjd }}
                        </div>
                    </td>
                </tr>


                <tr v-for="i in 7" :key="i">

                </tr>

                <tr class="nocenter">
                    <td colspan="10" rowspan="8">
                        <div class="text" style="display: flex;flex-direction: column;justify-content: space-between;">
                            执行情况：{{ data && data.zxqk }}

                            <div class="bottom-text" style="display: flex;flex-direction: column;align-items: flex-end;">
                                <p style="width: 30%;">承办人签字：</p>
                                <p style="width: 20%;display: flex;justify-content: space-around;"><span>年</span><span>月</span><span>日</span></p>
                            </div>
                        </div>



                    </td>
                </tr>

                <tr v-for="i in 7" :key="i + 7">

                </tr>

                <tr class="nocenter">
                    <td colspan="10" rowspan="2">
                        <div class="text">
                            备注：
                        </div>
                    </td>
                </tr>

                <tr></tr>

            </table>

            <el-row>
                <el-col :span="24" style="text-align: center;margin-top: 10px;">
                    本报告一式两份，其中一份用于备案，本页填写不下的可加附纸，并在备注中说明。
                </el-col>
            </el-row>

        </div>
    </div>
</template>

<script>
export default {

    props: ['data'],
    data() {
        return {
            print: {
                id: 'print-jabg',
                popTitle: '高速公路路产赔（补）偿事件办结报告', // 打印配置页上方标题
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
        //     let date = (this.data.inners && this.data.inners.length > 0) ? this.data.inners[0].sdrq.slice(0, 4) : ''
        //     return date;
        // },

    },


    mounted() {
        // console.log(this.data);
    },
}
</script>


<style lang="scss" scoped>
.jabg-com {
    padding-bottom: 15px;
}

table {
    td {
        width: 80px;
        height: 55px;
        padding: 15px;
        text-align: center;

    }

    tr {
        height: 55px;

        &.nocenter {
            td {
                text-align: left;

                .text {
                    width: 100%;
                    height: 100%;
                }

            }
        }

        .col-center {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 8px 0;
            box-sizing: border-box;

            span {
                line-height: 20px;
            }
        }
    }
}

@media print {
    #print-jabg {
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
                width: 80px;
                height: 55px;
                padding: 15px;
                text-align: center;

            }

            tr {
                &.nocenter {
                    td {
                        text-align: left;

                    }
                }

                .col-center {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 8px 0;
                    box-sizing: border-box;

                    span {
                        line-height: 20px;
                    }
                }
            }
        }

    }
}
</style>

