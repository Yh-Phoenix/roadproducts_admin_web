<template>
    <div class="kybg-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>
        <div id="print_tyjl">
            <div class="title">高速公路路产损坏逃逸事件调查记录</div>
            <table border="1" cellspacing="0px" align="center" width="700px">
                <tr>
                    <td colspan="1">发现/接到通知时间</td>
                    <td colspan="3">{{ dataObj.fsTime || '' }}</td>
                    <td colspan="1">事件路段</td>
                    <td colspan="3">{{ dataObj.baseData && dataObj.baseData.accidentRoad || '' }}</td>
                    <td colspan="1">方向桩号</td>
                    <td colspan="3">
                        <div>{{( dataObj.baseData && dataObj.baseData.accidentDir) || '' }}</div>
                        <div>K{{ (dataObj.baseData && dataObj.baseData.stakeK) || '' }}+{{ (dataObj.baseData && dataObj.baseData.stakeM) || '' }}m</div>
                    </td>
                </tr>

                <tr style="height: 300px;">
                    <td colspan="1">公路路产损坏明细</td>
                    <td colspan="10">
                        <div v-if="dataObj.baseData && dataObj.baseData.lossesInfoList">
                            <div v-for="(item, index) in dataObj.baseData.lossesInfoList" :key="index"
                                style="text-align: left;">{{ index + 1 + '.' }}{{ item.name ? item.name + '：' : '' }}{{ item.count || ''
                                }}{{ item.unit || '' }}</div>
                        </div>
                    </td>
                </tr>
                <tr style="height: 300px;">
                    <td colspan="1">调查记录</td>
                    <td colspan="10">
                        <div v-for="(item, index) in dataObj.surveyRecordList" :key="index" style="text-align: left;">
                            {{ item.no ? item.no + "." : '' }}{{ item.record || "" }}</div>
                    </td>
                </tr>
                <tr style="min-height: 300px;">
                    <td colspan="1">调查过程印证照片</td>
                    <td colspan="10">
                        <div v-for="(item, index) in dataObj.surveyRecordList" :key="index"
                            style="text-align: left;display: flex;margin-bottom: 16px;">
                            {{ item.no ? item.no + "." : '' }}
                            <el-image v-for="(item1, index1) in item.photo" :key="index1"
                                style="width: 100px; height: 100px" :src="imgPath + item1.path"
                                :preview-src-list="[imgPath + item1.path]">
                            </el-image>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colspan="1">备注</td>
                    <td colspan="10">{{ dataObj.remark ||'' }}</td>
                </tr>
                <tr style="height: 200px;">
                    <td colspan="5" style="position: relative;">
                        <div style="position: absolute;top:20px;left:12px">经办人员签字：</div>
                    </td>
                    <td colspan="5" style="position: relative;">
                        <div style="position: absolute;top:20px;left:12px">负责人签字：（印章）</div>
                    </td>
                </tr>
            </table>
            <div style="text-align: center;">(此记录表双面彩色打印)</div>
        </div>
    </div>
</template>

<script>
export default {
    props: ['data'],
    data() {
        return {
            imgPath: process.env.VUE_APP_BASE_API,
            dataObj: {},
            print: {
                id: 'print_tyjl',
                popTitle: '高速公路路产损坏逃逸事件调查记录', // 打印配置页上方标题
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
        }
    },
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
    mounted() {
        // console.log(this.data);
        this.dataObj = { ...this.data }
    },

}
</script>


<style lang="scss" scoped>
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
    width: 58%;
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
    width: 100%;

    table {
        margin: 10px auto;

        td {
            width: 12.33%;
            height: 65px;
        }
    }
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

    #print_tyjl {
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
            width: 58%;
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
            width: 100%;

            table {
                margin: 10px auto;

                td {
                    width: 12.33%;
                    height: 65px;
                }
            }
        }
    }
}
</style>