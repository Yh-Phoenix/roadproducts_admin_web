<template>
    <div class="pcxy-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-pcxy" class="clearfix">


            <div class="title" style=" width: 800px; margin: 20px auto;text-align: center;">
                <p style="font-weight: bold; font-size: 20px; ">
                    <span class="under-line">{{ data && data.companyDesc }}</span>
                </p>

                <p style="text-align: left;display: flex;align-items: center;">
                    <span class="under-line">{{ data && data.dd }}</span> 
                    <span class="under-line" style="margin-left: 3px;">{{ data && data.zd }}</span>（公章）
                    <!-- <span class="under-line">{{ data
                        && data.handlingUnit
                    }}</span>中队（公章） -->
                </p>
            </div>






            <table border="1" cellspacing="0px" align="center" width="800px">


                <tr>
                    <td colspan="2">
                        <div class="col-center">
                            <span>路产赔偿协议编号（高速</span>
                            <span>公路路产赔偿通知书编号）</span>
                        </div>

                    </td>

                    <td colspan="4">
                        {{ data && data.tzsNumber }}
                    </td>

                    <td colspan="2">
                        路产赔偿金额（元）
                    </td>
                    <td colspan="2">

                        <p v-for="(t, i) in data.inners" :key="i">{{ t.amount }}</p>

                    </td>
                </tr>

                <tr>
                    <td colspan="2">
                        路段及桩号

                    </td>

                    <td colspan="4">
                        {{ data && data.roadDirection }}

                    </td>


                    <td colspan="2">
                        车型车牌
                    </td>
                    <td colspan="2">
                        <p v-for="(t, i) in data.inners" :key="i">{{ t.car }}</p>
                    </td>
                </tr>

                <tr>

                    <td colspan="2" rowspan="4">
                        <div class="col-center">
                            <span>事实认定</span>
                            <span>（应写明事实经过描</span>
                            <span>述、损坏路产内容、</span>
                            <span>数量、单价等内容）</span>
                        </div>

                    </td>

                    <td colspan="8" rowspan="4">
                        <p v-for="(t, i) in data.inners" :key="i">{{ t.record }}</p>



                        <div class="bottom" style="height: 40%; width: 80%; text-align: right; padding: 0 15px;">
                            合计：{{ data.inners.map(t => t.chineseAmount).join('，') }}
                        </div>

                    </td>

                </tr>

                <tr></tr>
                <tr></tr>
                <tr></tr>

                <tr>
                    <td colspan="2" rowspan="2">
                        路产赔偿义务人
                    </td>

                    <td colspan="8" rowspan="2">

                        <div class="bottom" style="height: 80%;   padding: 0 15px;align-items: flex-end;">

                            <div class="span-list" style="width: 80%; margin: 0 auto;display: flex;justify-content: end;">
                                <div style="width: 65%;">
                                    （签名）：
                                </div>
                                <div class="list" style="width: 35%; display: flex;justify-content: space-around;">
                                    <span>
                                        年
                                    </span>
                                    <span>
                                        月
                                    </span>
                                    <span>
                                        日
                                    </span>
                                </div>
                            </div>

                        </div>


                    </td>
                </tr>

                <tr></tr>

                <tr>
                    <td colspan="2" rowspan="2">
                        <div class="col-center">
                            <span>路产赔偿</span>
                            <span>办理单位</span>
                            <span>经办人</span>
                        </div>

                    </td>

                    <td colspan="8" rowspan="2">

                        <div class="bottom" style="height: 80%;   padding: 0 15px;align-items: flex-end;">

                            <div class="span-list" style="width: 80%; margin: 0 auto;display: flex;justify-content: end;">
                                <div style="width: 65%;">
                                    （签名）：
                                </div>
                                <div class="list" style="width: 35%; display: flex;justify-content: space-around;">
                                    <span>
                                        年
                                    </span>
                                    <span>
                                        月
                                    </span>
                                    <span>
                                        日
                                    </span>
                                </div>
                            </div>

                        </div>


                    </td>
                </tr>

                <tr></tr>


                <tr>
                    <td colspan="2" rowspan="2">
                        <div class="col-center">
                            <span>路产赔偿</span>
                            <span>办理单位</span>
                            <span>负责人</span>
                        </div>

                    </td>

                    <td colspan="8" rowspan="2">

                        <div class="bottom" style="height: 80%;   padding: 0 15px;align-items: flex-end;">

                            <div class="span-list" style="width: 80%; margin: 0 auto;display: flex;justify-content: end;">
                                <div style="width: 65%;">
                                    （签名）：
                                </div>
                                <div class="list" style="width: 35%; display: flex;justify-content: space-around;">
                                    <span>
                                        年
                                    </span>
                                    <span>
                                        月
                                    </span>
                                    <span>
                                        日
                                    </span>
                                </div>
                            </div>

                        </div>


                    </td>
                </tr>

                <tr></tr>



            </table>


            <div class="th" style=" width: 800px;text-align: center;font-weight: bold;font-size: 20px;">
                高速公路路产赔偿缴费登记表
            </div>

            <div class="text"
                style="display: flex;justify-content: space-between; align-items: center; width: 800px;margin: 0 auto;padding: 0 25px;">

                <p style="display: flex;align-items: center;">
                    <span class="under-line">{{ data && data.jfzd }}</span>（支队）
                    <span class="under-line">{{ data && data.jfdd }}</span>（大队）
                </p>

                <p>
                   
                    <span class="under-line">{{ data && data.tzsNumber }}</span> 号
                </p>

            </div>

            <table border="1" cellspacing="0px" align="center" width="800px">

                <tr>
                    <td colspan="2">
                        <div class="col-center">
                            <span>路产赔偿</span>
                            <span>协议编号</span>
                        </div>

                    </td>

                    <td colspan="4">
                        {{ data && data.tzsNumber }}

                    </td>

                    <td colspan="2">
                        路产赔偿金额（元）
                    </td>
                    <td colspan="2">
                        <p v-for="(t, i) in data.inners" :key="i">{{ t.amount }}</p>

                    </td>
                </tr>

                <tr>
                    <td colspan="2">
                        路段及桩号
                    </td>

                    <td colspan="4">
                        {{ data && data.roadDirection }}

                    </td>

                    <td colspan="2">
                        车型车牌
                    </td>
                    <td colspan="2">
                        <p v-for="(t, i) in data.inners" :key="i">{{ t.car }}</p>

                    </td>
                </tr>



                <tr>
                    <td colspan="2" rowspan="2">
                        路产赔偿义务人
                    </td>

                    <td colspan="8" rowspan="2">

                        <div class="bottom" style="height: 80%;   padding: 0 15px;align-items: flex-end;">

                            <div class="span-list" style="width: 80%; margin: 0 auto;display: flex;justify-content: end;">
                                <div style="width: 65%;">
                                    （签名）：
                                </div>
                                <div class="list" style="width: 35%; display: flex;justify-content: space-around;">
                                    <span>
                                        年
                                    </span>
                                    <span>
                                        月
                                    </span>
                                    <span>
                                        日
                                    </span>
                                </div>
                            </div>

                        </div>


                    </td>
                </tr>

                <tr></tr>


                <tr>
                    <td colspan="2" rowspan="2">
                        <div class="col-center">
                            <span>路产赔偿</span>
                            <span>办理单位</span>
                            <span>名称</span>
                        </div>

                    </td>

                    <td colspan="8" rowspan="2">
                        {{ data && data.handlingUnit }}



                    </td>
                </tr>

                <tr></tr>


                <tr>
                    <td colspan="2" rowspan="2">
                        <div class="col-center">
                            <span>路产赔偿</span>
                            <span>办理单位</span>
                            <span>经办人</span>
                        </div>

                    </td>

                    <td colspan="8" rowspan="2">

                        <div class="bottom" style="height: 80%;   padding: 0 15px;align-items: flex-end;">

                            <div class="span-list" style="width: 80%; margin: 0 auto;display: flex;justify-content: end;">
                                <div style="width: 65%;">
                                    （签名）：
                                </div>
                                <div class="list" style="width: 35%; display: flex;justify-content: space-around;">
                                    <span>
                                        年
                                    </span>
                                    <span>
                                        月
                                    </span>
                                    <span>
                                        日
                                    </span>
                                </div>
                            </div>

                        </div>


                    </td>
                </tr>

                <tr></tr>

                <tr>
                    <td colspan="2" rowspan="2">
                        <div class="col-center">
                            <span>执法大队</span>
                            <span>经办人</span>
                        </div>

                    </td>

                    <td colspan="8" rowspan="2">

                        <div class="bottom" style="height: 80%;   padding: 0 15px;align-items: flex-end;">

                            <div class="span-list" style="width: 80%; margin: 0 auto;display: flex;justify-content: end;">
                                <div style="width: 65%;">
                                    （签名）：
                                </div>
                                <div class="list" style="width: 35%; display: flex;justify-content: space-around;">
                                    <span>
                                        年
                                    </span>
                                    <span>
                                        月
                                    </span>
                                    <span>
                                        日
                                    </span>
                                </div>
                            </div>

                        </div>


                    </td>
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
                id: 'print-pcxy',
                popTitle: '高速公路路产赔（补）偿协议', // 打印配置页上方标题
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
        currentYear() {
            let date = this.data.date ? this.data.date.slice(0, 4) : ''
            return date;
        },

    },


    mounted() {
        // console.log(this.data);
    },
}
</script>


<style lang="scss" scoped>
.pcxy-com {
    width: 80%;
    margin: 0 auto;

    #print-pcxy {

        .under-line {
            display: inline-block;
            min-width: 20px;
            height: 24px;
            padding: 0 25px;
            box-sizing: border-box;
            border-bottom: 1px solid black;
        }

        table {

            tr {
                height: 56px;
                box-sizing: border-box;

                .col-center {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 8px 0;
                    box-sizing: border-box;

                }


                td {
                    width: 80px;
                    height: 56px;
                    box-sizing: border-box;
                    text-align: center;

                    .item {
                        display: flex;
                        align-items: center;

                        .leble {
                            width: 50%;
                            flex-wrap: nowrap;
                        }

                        .content {
                            flex-grow: 1;
                            text-align: center;

                            p {
                                margin: 5px 0;
                                line-height: 16px;
                            }
                        }
                    }

                }
            }

        }

        .right {
            // float: right;
            display: flex;
            justify-content: end;
        }

        .left {
            // float: left;
            display: flex;
            justify-content: start;

        }

        .bottom {
            display: flex;
            flex-direction: column;
            justify-content: end;

        }



        .th {
            margin: 20px auto;
        }
    }


}


@media print {
    #print-pcxy {
        width: 220mm;
        /* A4 纸张宽度 */
        height: 297mm;
        /* A4 纸张高度 */
        margin: 0 auto;
        transform: scale(1) translate(4%, 8%);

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

        .th {
            margin: 100% auto 20px;
        }

        .bottom {
            display: flex;
            flex-direction: column;
            justify-content: end;

        }

        .right {
            // float: right;
            display: flex;
            justify-content: end;
            line-height: 45px;
        }

        .left {
            // float: left;
            display: flex;
            justify-content: start;
            line-height: 45px;

        }

        .under-line {
            display: inline-block;
            min-width: 20px;
            height: 24px;
            padding: 0 25px;
            box-sizing: border-box;
            border-bottom: 1px solid black;
        }

        table {

            tr {
                height: 56px;
                box-sizing: border-box;

                .col-center {
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 8px 0;
                    box-sizing: border-box;

                }


                td {
                    width: 80px;
                    height: 56px;
                    box-sizing: border-box;
                    text-align: center;

                    .item {
                        display: flex;
                        align-items: center;

                        .leble {
                            width: 50%;
                            flex-wrap: nowrap;
                        }

                        .content {
                            flex-grow: 1;
                            text-align: center;

                            p {
                                margin: 5px 0;
                                line-height: 16px;
                            }
                        }
                    }

                }
            }

        }




    }
}
</style>