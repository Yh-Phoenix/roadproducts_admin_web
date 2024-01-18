<template>
    <div class="compensation_print">
        <el-button v-print="print" type="primary">打印</el-button>
        <el-button @click="$router.go(-1)">返回</el-button>

        <div id="printWrap">

            <div class="title">
                <h3 style="text-align: center;">集团辖区高速公路路产赔偿情况统计表</h3>
                <span>单位名称：山西交通控股集团有限公司</span>
            </div>


            <table border="1" cellspacing="0px" align="center">

                <tr>
                    <td>序号</td>
                    <td>发生时间</td>
                    <td>路段</td>
                    <td>桩号</td>
                    <td>事件描述</td>
                    <td>应收金额（元）</td>
                    <td>实收金额（元）</td>
                    <td>未收金额（元）</td>
                    <td>未办结具体原因</td>
                    <td>办结情况</td>
                    <td>备注</td>
                </tr>

                <tr v-for="(t, i) in table.datas" :key="i">
                    <td>{{ i + 1 }}</td>
                    <td>{{ t.time }}</td>
                    <td>{{ t.ld }}</td>
                    <td>{{ t.zh }}</td>
                    <td>{{ t.sjms }}</td>
                    <td>{{ t.ysje }}</td>
                    <td>{{ t.ssje }}</td>
                    <td>{{ t.wsje }}</td>
                    <td>{{ t.wbjyy }}</td>
                    <td>{{ t.bjqk }}</td>
                    <td>{{ t.bz }}</td>
                </tr>



            </table>
        </div>

    </div>
</template>

<script>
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

            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: 'left',
                    pageSizes: [10, 20, 50],
                    layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
                        'Total'],
                    perfect: true
                },
                datas: [
                    {
                        time: '2024-01-18',
                        ld: 's45天黎高速同源段',
                        zh: 'K118+300',
                        sjms: '2023年在s45天黎高速同源段发生车祸',
                        ysje: 2380,
                        ssje: 2380,
                        wsje: 0,
                        wbjyy: '执法局休假',
                        bjqk: '办结',
                        bz: '备注'
                    },
                    {
                        time: '2024-01-18',
                        ld: 's45天黎高速同源段',
                        zh: 'K118+300',
                        sjms: '2023年在s45天黎高速同源段发生车祸',
                        ysje: 2380,
                        ssje: 2380,
                        wsje: 0,
                        wbjyy: '执法局休假',
                        bjqk: '办结',
                        bz: '备注'
                    }
                ]
            },

            columns: [
                {
                    type: 'seq',
                    title: "序号",
                    align: "center",
                    width: '50'
                },
                {
                    title: "发生时间",
                    field: "time",
                    align: "center",
                },
                {
                    title: "路段",
                    field: "ld",
                    align: "center",
                },
                {
                    title: "桩号位置",
                    field: "zh",
                    align: "center",
                },
                {
                    title: "事件描述",
                    field: "sjms",
                    align: "center",
                    width: '200'

                },
                {
                    title: "应收金额",
                    field: "ysje",
                    align: "center",
                    width: '70'

                },
                {
                    title: "未收金额",
                    field: "wsje",
                    align: "center",
                    width: '70'

                },
                {
                    title: "未办结具体原因",
                    field: "wbjyy",
                    align: "center",
                },
                {
                    title: "办结情况",
                    field: "bjqk",
                    align: "center",
                },
                {
                    title: "备注",
                    field: "bz",
                    align: "center",
                },
            ],



        };
    },

    mounted() {

    },

    methods: {

    },
};
</script>


<style lang="scss" scoped>
@media print {
    #printWrap {
        // width: 290mm;
        /* A4 纸张宽度 */
        // height: 297mm;
        /* A4 纸张高度 */
        // margin: 0 auto;
        // transform: scale(1) translateY(3%);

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

            size: auto;
            /* auto is the initial value */
            margin: 3mm;
            /* this affects the margin in the printer settings */
        }
    }
}

.compensation_print {
    min-height: 100vh;
    padding: 15px;
    background-color: #ecf0f4;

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