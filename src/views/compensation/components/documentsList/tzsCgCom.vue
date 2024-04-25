<template>
    <div class="tzs-cg-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-tzs-cg" class="clearfix">

            <div class="right" style="width: 800px;margin: 0 auto;">
                编号（{{ data.caseYear }}）年（{{ data.caseNumber }}）号
            </div>


            <table border="1" cellspacing="0px" align="center" width="800px">

                <tr>
                    <td rowspan="3" colspan="1">
                        <div class="col-center">
                            <span>事件人</span>
                            <span>基本情况</span>
                        </div>
                    </td>

                    <td colspan="2">
                        <div class="item">
                            <div class="leble">
                                姓名：
                            </div>
                            <div class="content" v-if="data && data.inners &&  data.inners.length > 0">
                                <p v-for="(n, i) in data.inners" :key="i">{{  n.dsr.name  }}</p>
                            </div>
                        </div>
                    </td>
                    <td colspan="4">
                        <div class="item">
                            <div class="leble">
                                地址：
                            </div>
                            <div class="content">
                                <p v-for="(n, i) in data.inners" :key="i">{{ n.dsr.address }} </p>
                            </div>
                        </div>
                    </td>

                </tr>

                <tr>
                    <td colspan="2">
                        <div class="item">
                            <div class="leble">
                                单位名称：
                            </div>
                            <div class="content">
                                <p v-for="(n, i) in data.inners" :key="i">{{ n.dsr.occupation }}</p>
                            </div>
                        </div>
                    </td>
                    <td colspan="4">
                        <div class="item">
                            <div class="leble">
                                法人代表：
                            </div>
                            <div class="content">
                                <p v-for="(n, i) in data.inners" :key="i">{{ n.dsr.dlr && n.dsr.dlr.name }}</p>
                            </div>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td colspan="2">
                        <div class="item">
                            <div class="leble">
                                车辆所在地：
                            </div>
                            <div class="content">
                                <p v-for="(n, i) in data.inners" :key="i">{{ n.dsr.carAddress }}</p>
                            </div>
                        </div>
                    </td>

                    <td colspan="4">
                        <div class="item">
                            <div class="leble">
                                车型、车牌号：
                            </div>
                            <div class="content">
                                <p v-for="(n, i) in data.inners" :key="i">{{ n.dsr.car }}</p>
                            </div>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td rowspan="3" colspan="1">
                        <div class="col-center">
                            <span>事</span>
                            <span>实</span>
                            <span>认</span>
                            <span>定</span>
                        </div>
                    </td>

                    <td colspan="2">
                        时间：{{ data && data.date }}
                    </td>
                    <td colspan="4">
                        地点：{{ data && data.address }}
                    </td>
                </tr>

                <tr>
                    <td colspan="6" rowspan="2">
                        <!-- {{ n.dsr.record }}  -->
                        <p v-for="(n, i) in data.inners" :key="i">
                         <span v-html="n.record"></span>
                        </p>
                    </td>
                </tr>

                <tr></tr>



                <tr>
                    <td rowspan="2" colspan="1">
                        <div class="col-center">
                            <span>法律法规</span>
                            <span>依据</span>
                        </div>
                    </td>

                    <td rowspan="2" colspan="6">
                        违反了《 中华人民共和国公路法 》第 <span style="margin: 0 8px;">{{data && data.lawsAndRegulationsOpt1}} </span> 条，《 公路安全保护条例 》第<span
                            style="margin: 0 8px;">{{data && data.lawsAndRegulationsOpt2}} </span> 条的规定。
                    </td>
                </tr>

                <tr></tr>

                <tr>
                    <td rowspan="2" colspan="1">
                        <div class="col-center">
                            <span>路</span>
                            <span>产</span>
                            <span>赔</span>
                            <span>偿</span>
                            <span>决</span>
                            <span>定</span>
                        </div>
                    </td>

                    <td rowspan="2" colspan="6">
                        根据《 中华人民共和国公路法 》第<span style="margin: 0 8px;"> {{data && data.roadPropertyCompensationOpt1}} </span>条，《 公路安全保护条例 》第<span style="margin: 0 8px;">{{data && data.roadPropertyCompensationOpt2}}
                        </span>条的规定，当事人应当赔偿如下。
                    </td>
                </tr>

                <tr></tr>

                <tr>
                    <td rowspan="3" colspan="1">
                        <div class="col-center">
                            <span>告</span>
                            <span>知</span>
                            <span>事</span>
                            <span>项</span>
                        </div>
                    </td>

                    <td rowspan="3" colspan="6">
                        <p>1、当事人收到本通知书之日起3日内可向本执法单位陈述申辩。逾期则视为当事人放弃其上述权利。</p>
                        <p>2、当事人收到本通知书之日起15日内，到：________________（地址）缴纳路产损坏赔偿费。如有疑义，可向本单位申请复核。</p>
                        <p>3、超过15日不予赔（补）偿的，本机关将申请人民法院强制执行或依法强制执行。</p>


                    </td>
                </tr>

                <tr></tr>
                <tr></tr>

                <tr>
                    <td colspan="7">
                        <div class="content" style="display: flex; justify-content: space-between;">
                            <div class="left">
                                <span style="display: inline-block;width: 114px;"> 执行人：</span>{{ data && data.zxr }}
                            </div>
                            <div class="right">
                                <span style="margin: 0 15px;"> 年</span>
                                <span style="margin: 0 15px;"> 月</span>
                                <span style="margin: 0 15px;"> 日</span>
                            </div>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td>备注：{{ data && data.remark }}</td>
                    <td colspan="6">
                        <div class="right" style="padding: 0 15px;">（是否当场执行等）</div>
                    </td>

                </tr>


            </table>




            <div class="trip" style="margin: 10px auto; width: 800px;padding: 0 8px;">
                注:在引用法律依据时，如对同一行为在不同的依据中有不同的表述时，则须引用法律效力高的作为依据。

            </div>



        </div>
    </div>
</template>

<script>
export default {

    props: ['data'],
    data() {
        return {
            print: {
                id: 'print-tzs-cg',
                popTitle: '高速公路路产赔（补）偿通知书（存根）', // 打印配置页上方标题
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
        //     let date = this.data.date ? this.data.date.slice(0, 4) : ''
        //     return date;
        // },

    },


    mounted() {
        // console.log(this.data);
    },
}
</script>


<style lang="scss" scoped>
.tzs-cg-com {
    width: 80%;
    margin: 0 auto;
    font-size: 16px;

    #print-tzs-cg {

        table {
            td {
                width: 114.3px;
                height: 54px;
                padding: 15px;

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




    }


}


@media print {
    #print-tzs-cg {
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

        table {
            td {
                width: 114.3px;
                height: 54px;
                padding: 15px;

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




    }
}
</style>