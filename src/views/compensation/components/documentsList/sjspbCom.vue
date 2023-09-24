<template>
    <div class="sjspb-com">
        <el-col :span="24" style="display: flex;justify-content: end;position: absolute;left: -30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-sjspb">

            <table border="1" cellspacing="0px" align="center" width="800px">

                <tr>
                    <td colspan="1">
                        事件来源
                    </td>
                    <td colspan="4">
                        {{ data ? data.caseSource : '' }}
                    </td>
                    <td colspan="2">
                        事件发生时间
                    </td>
                    <td colspan="4">
                        {{ data ? data.caseSource : '' }}

                    </td>
                </tr>

                <tr>
                    <td>
                        事由
                    </td>

                    <td colspan="10">

                    </td>

                </tr>

                <tr>
                    <td colspan="1" rowspan="4">
                        <div class="col-center">
                            <span>当</span>
                            <span>事</span>
                            <span>人</span>
                            <span>基</span>
                            <span>本</span>
                            <span>情</span>
                            <span>况</span>
                        </div>
                    </td>

                    <td rowspan="2" colspan="1">
                        公民
                    </td>

                    <td colspan="1">
                        姓名
                    </td>
                    <td colspan="1">

                    </td>

                    <td colspan="1">
                        性别
                    </td>
                    <td colspan="1">

                    </td>

                    <td colspan="1">
                        年龄
                    </td>
                    <td colspan="1">

                    </td>

                    <td colspan="1">
                        身份证号
                    </td>
                    <td colspan="2">
                        440825200208030751
                    </td>

                </tr>

                <tr>
                    <td>住址</td>
                    <td colspan="5"></td>
                    <td>联系电话</td>
                    <td colspan="2">

                    </td>
                </tr>

                <tr>
                    <td rowspan="2">
                        <div class="col-center">
                            <span>法人</span>
                            <span>或者</span>
                            <span>其他</span>
                            <span>组织</span>
                        </div>
                    </td>

                    <td>
                        名称
                    </td>
                    <td colspan="5"></td>
                    <td>法定代表人</td>
                    <td colspan="2">

                    </td>
                </tr>

                <tr>
                    <td>住址</td>
                    <td colspan="5"></td>
                    <td>联系电话</td>
                    <td colspan="2">

                    </td>
                </tr>

                <tr>
                    <td rowspan="3">
                        <div class="col-center">
                            <span>事件</span>
                            <span>基本</span>
                            <span>情况</span>
                        </div>
                    </td>
                    <td colspan="10" rowspan="3">

                    </td>
                </tr>

                <tr></tr>
                <tr></tr>

                <tr>
                    <td rowspan="3">
                        <div class="col-center">
                            <span>事</span>
                            <span>件</span>
                            <span>依</span>
                            <span>据</span>
                        </div>
                    </td>
                    <td colspan="4" rowspan="3">

                    </td>

                    <td rowspan="3">
                        <div class="col-center">
                            <span>受案</span>
                            <span>机构</span>
                            <span>意见</span>
                        </div>
                    </td>

                    <td colspan="5" rowspan="3">

                        <p style="width: 80%;margin: 14px auto;text-align: left;">
                            <span>签名：</span>
                            <span>签名</span>
                        </p>
                        <p style="width: 80%;margin: 14px auto;text-align: left;">
                            <span>时间：</span>
                        </p>

                    </td>

                </tr>
                <tr></tr>
                <tr></tr>

                <tr>
                    <td rowspan="4">
                        <div class="col-center">
                            <span>负责人</span>
                            <span>审批意</span>
                            <span>见</span>
                        </div>
                    </td>

                    <td colspan="10">

                    </td>
                </tr>

                <tr></tr>
                <tr></tr>
                <tr></tr>

                <tr>
                    <td>备注</td>
                    <td colspan="10">

                    </td>
                </tr>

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
                id: 'print-sjspb',
                popTitle: '公路赔偿事件审批表', // 打印配置页上方标题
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
    mounted() {
        // console.log(this.data);
    },
}
</script>

<style lang="scss" scoped>
.sjspb-com {
    width: 100%;

    #print-sjspb {

        table {
            // margin: 20px auto;

            td {
                width: 8.33%;
                height: 55px;
                text-align: center;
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
    #print-sjspb {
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
            // margin: 20px auto;

            td {
                width: 8.33%;
                height: 55px;
                text-align: center;
                padding: 8px;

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
</style>