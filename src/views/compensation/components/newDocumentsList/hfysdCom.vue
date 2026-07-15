<template>
    <div class="kybg-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>
        <div id="print_ysd" v-for="(item,index) in dataObj.hfysdList" :key="index+new Date()">
            <div class="title">高速公路路产恢复验收单</div>
            <div class="row">
                <div class="right">
                    编号：<div class="border_b">{{ dataObj && dataObj.baseData &&
            (dataObj.baseData.notificationNumber || dataObj.baseData.protocolNumber) }}</div>
                </div>
            </div>
            <table border="1" cellspacing="0px" align="center" width="800px">
                <tr>
                    <td colspan="2">损坏时间</td>
                    <td colspan="3">{{ item.fsTime || '' }}</td>
                    <td colspan="2">事件编号</td>
                    <td colspan="5">{{ dataObj && dataObj.baseData && dataObj.baseData.protocolNumber }}</td>
                </tr>

                <tr>
                    <td colspan="2">损坏部位</td>
                    <td colspan="10">{{ dataObj.baseData && dataObj.baseData.lossesInfoList[0] ?
            dataObj.baseData.accidentLocation + '第' + dataObj.baseData.lossesInfoList[0].no : '' }}</td>
                </tr>
                <tr>
                    <td colspan="2">验收时间</td>
                    <td colspan="10">{{ item.ysTime || '' }}</td>
                </tr>
                <tr>
                    <td colspan="12">验收内容</td>
                </tr>

                <tr>
                    <td colspan="3">项目</td>
                    <td colspan="1">单位</td>
                    <td colspan="1">通知数量</td>
                    <td colspan="1">更换数量</td>
                    <td colspan="1">修复数量</td>
                    <td colspan="2">质量</td>
                    <td colspan="2">备注</td>
                </tr>
                <tr v-if="!item.acceptanceList">
                    <td colspan="3"></td>
                    <td colspan="1"></td>
                    <td colspan="1"></td>
                    <td colspan="1"></td>
                    <td colspan="1"></td>
                    <td colspan="2"></td>
                    <td colspan="2"></td>
                </tr>
                    <tr v-else v-for="(item1, index1) in item.acceptanceList" :key="index">
                    <td colspan="3">{{ item1.name || '' }}</td>
                    <td colspan="1">{{ item1.unit || '' }}</td>
                    <td colspan="1">{{ item1.count || '' }}</td>
                    <td colspan="1">{{ item1.replaceCount || '' }}</td>
                    <td colspan="1">{{ item1.repairCount || '' }}</td>
                    <td colspan="2">{{ item1.quality || '良' }}</td>
                    <td colspan="2">{{ item1.remark || '' }}</td>
                </tr>
                <tr>
                    <td colspan="12" style="text-align: left;padding-left: 12px">验收人签字:{{ item.squadronLeaderName || '' }}&nbsp; &nbsp;&nbsp;&nbsp;{{ item.recoveryLeader || '' }}</td>
                </tr>


                <tr style="height: 200px;">
                    <td colspan="6" style="position: relative;">
                        <div style="position: absolute;top:20px;left:12px">路网运行保障队负责人:{{ item.squadronLeaderName || '' }}
                        </div>


<!-- 
                        <div class="bottom"
                            style=" position: absolute; bottom: 10px;right: 0px; width: 80%; text-align: right; padding: 0 15px;">
                            （路网运行保障队印章）
                        </div> -->

                    </td>
                    <td colspan="6" style="position: relative;">
                        <div style="position: absolute;top:20px;left:12px">公路路产所属管养部门负责人: {{ item.recoveryLeader || '' }}</div>



                        <!-- <div class="bottom"
                            style=" position: absolute; bottom: 10px;right:0px; width: 80%; text-align: right; padding: 0 15px;">
                            （公路路产所属管养部门印章）
                        </div> -->

                    </td>
                </tr>



                <tr>
                    <td colspan="2">备注</td>

                    <td colspan="10">
                        {{ dataObj && data.remark }}
                    </td>

                </tr>






            </table>
            <div style="text-align: center;">此表一式两份，路网运行保障队、公路路产恢复责任主体各执一份。</div>
        </div>
    </div>
</template>

<script>
export default {
    props: ['data'],
    computed: {
        kyStartTime() {
            let time = ['年', '月', '日', '时', '分']
            if (this.data.kyStartTime) {
                time = [this.data.kyStartTime]

            }

            return time;
        },

        kyEndTime() {
            let time = ['年', '月', '日', '时', '分']
            if (this.data.kyEndTime) {

                time = [this.data.kyEndTime]
            }

            return time;
        },

        ywrPersonListSlice() {
            return this.data && this.data.ywrPersonList ? this.data.ywrPersonList.slice(2) : []
        },

    },
    data() {
        return {
            dataObj: {},
            print: {
                id: 'print_ysd',
                popTitle: '高速公路路产恢复验收单', // 打印配置页上方标题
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
            lossesInfoList: []
        }
    },
    mounted() {
        this.dataObj = { ...this.data }
        
        this.lossesInfoList = this.data.baseData.lossesInfoList

    },

}
</script>


<style lang="scss" scoped>
#print_ysd {
    margin: 0 auto;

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

.border_b {
    min-width: 100px;
    box-sizing: border-box;
    display: inline-block;
    border-bottom: 1px solid black;
    padding: 0 3px;
    text-align: center;
}

.line {
    margin: 80px 0;
    display: flex;
    justify-content: center;
    width: 100%;
    font-size: 12px;
    font-weight: bold;

    .xuxian {
        width: 140px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
    }

    .dxian {
        width: 60px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
    }

    .text {
        padding: 0 2px;
    }
}

td {
    text-align: center;
}

.title {
    font-weight: bold;
    font-size: 20px;
    text-align: center;
}

.row {
    width: 80%;
    margin: 20px auto;


    &:after {
        content: "";
        display: table;
        clear: both;
    }


    .right {
        float: right;
        // display: flex;
        // justify-content: end;
        line-height: 1;
    }

    .left {
        float: left;
        // display: flex;
        // justify-content: start;
        line-height: 1;

        .border_c {
            min-width: 280px;
            box-sizing: border-box;
            display: inline-block;
            border-bottom: 1px solid black;
            padding: 0 3px;
            position: relative;

            .colon {
                position: absolute;
                right: 0;
                top: -20px;
            }
        }
    }
}

.col-center {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 8px 0;

    span {
        line-height: 20px;
    }
}

.kybg-com {
    width: 80%;
    margin: 0 auto;

}

@media print {
    .border_b {
        min-width: 140px;
        box-sizing: border-box;
        display: inline-block;
        border-bottom: 1px solid black;
        padding: 0 3px;
        text-align: center;
    }

    #print_ysd {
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

        #print_ysd {
            margin: 0 auto;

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

        .border_b {
            min-width: 100px;
            box-sizing: border-box;
            display: inline-block;
            border-bottom: 1px solid black;
            padding: 0 3px;
            text-align: center;
        }

        .line {
            margin: 80px 0;
            display: flex;
            justify-content: center;
            width: 100%;
            font-size: 12px;
            font-weight: bold;

            .xuxian {
                width: 140px;
                border-bottom: 2px dotted #000;
                margin-bottom: 4px;
            }

            .dxian {
                width: 60px;
                border-bottom: 2px dotted #000;
                margin-bottom: 4px;
            }

            .text {
                padding: 0 2px;
            }
        }

        td {
            text-align: center;
        }

        .title {
            font-weight: bold;
            font-size: 20px;
            text-align: center;
        }

        .row {
            width: 80%;
            margin: 20px auto;


            &:after {
                content: "";
                display: table;
                clear: both;
            }


            .right {
                float: right;
                // display: flex;
                // justify-content: end;
                line-height: 1;
            }

            .left {
                float: left;
                // display: flex;
                // justify-content: start;
                line-height: 1;

                .border_c {
                    min-width: 280px;
                    box-sizing: border-box;
                    display: inline-block;
                    border-bottom: 1px solid black;
                    padding: 0 3px;
                    position: relative;

                    .colon {
                        position: absolute;
                        right: 0;
                        top: -20px;
                    }
                }
            }
        }

        .col-center {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 8px 0;

            span {
                line-height: 20px;
            }
        }

        .kybg-com {
            width: 80%;
            margin: 0 auto;

        }
    }

}
</style>