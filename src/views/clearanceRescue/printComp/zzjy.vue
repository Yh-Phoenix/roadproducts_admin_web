<template>
    <div class="zzjy_view">
        <el-button v-print="print" type="primary">打印</el-button>
        <el-button @click="$router.go(-1)">返回</el-button>

        <div id="printWrap" v-if="!loadding">
            <div class="content_info">
                <div class="title">
                    清障救援记录
                </div>
                <div class="secondary_title">
                    <div class="title_item">
                        <span class="font_bold">值班负责人:</span> {{ detailInfo.singLssue }}
                    </div>
                    <div class="title_item">
                        <!-- 拿的出车时间 -->
                        {{ clearanceDate }}
                    </div>
                    <div class="title_item">
                        <span style="font-weight: bold;">NO:</span> {{ businessNo }}
                    </div>
                </div>

                <table border="1" cellspacing="0px" align="center">
                    <tr>
                        <td class="font_bold">清障车号</td>
                        <td>{{ detailInfo.wreckerNumber }}</td>
                        <td class="font_bold">司机</td>
                        <td>{{ detailInfo.driver }}</td>
                        <td class="font_bold">清障员</td>
                        <td>{{ detailInfo.personnel }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">出车时间</td>
                        <td colspan="2">{{ departureDate }}</td>
                        <td class="font_bold">出车里程指数</td>
                        <td colspan="2">{{ detailInfo.departureMileage }}</td>
                    </tr>
                    <tr>
                        <td class="font_bold">收车时间</td>
                        <td colspan="2">{{ collectionDate }}</td>
                        <td class="font_bold">收车里程指数</td>
                        <td colspan="2">{{ detailInfo.collectionMileage }}</td>
                    </tr>
                    <tr>
                        <td class="font_bold">通行费</td>
                        <td colspan="2">{{ detailInfo.tollFee }}</td>
                        <td class="font_bold">事故/故障</td>
                        <td colspan="2">{{ detailInfo.clearanceTypeDesc }}</td>
                    </tr>

                    <tr>
                        <td colspan="6" class="font_bold">被 救 援 车 辆</td>
                    </tr>

                    <tr>
                        <td class="font_bold">车号</td>
                        <td>
                            <p style="margin:0;" v-for="t in detailInfo.rescueVehicleList" :key="t.id">
                                {{ t.rescuedWreckerNumber }}</p>
                        </td>
                        <td class="font_bold">方向</td>
                        <td>{{ detailInfo.direction }}</td>
                        <td class="font_bold">车型</td>
                        <td>
                            <p style="margin:0;" v-for="t in detailInfo.rescueVehicleList" :key="t.id + '2'">
                                {{ t.vehicleTypeName }}</p>
                        </td>
                    </tr>

                    <tr>
                        <td class="font_bold">救援对象</td>
                        <td colspan="2">
                            {{ detailInfo.rescueVehicleList && detailInfo.rescueVehicleList.length > 0 &&
            detailInfo.rescueVehicleList.map(t => t.rescuedName).join(',')
                            }}
                        </td>
                        <td class="font_bold">联系电话</td>
                        <td colspan="2">
                            <p style="margin:0;" v-for="t in detailInfo.rescueVehicleList" :key="t.id + '20'">
                                {{ t.rescuedPhone }}</p>
                        </td>
                    </tr>
                    <tr>
                        <td class="font_bold">托运起点</td>
                        <td colspan="2">{{ consignmentStart }}</td>
                        <td class="font_bold">托运终点</td>
                        <td colspan="2">{{ detailInfo.rescueVehicleList && detailInfo.rescueVehicleList[0]
            && detailInfo.rescueVehicleList[0].consignmentLocation }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">
                            <div class="col_text">
                                <span>清</span>
                                <span>障</span>
                                <span>救</span>
                                <span>援</span>
                                <span>记</span>
                                <span>录</span>

                            </div>
                        </td>

                        <td colspan="5">
                            <div class="col_text">

                                <span>天气：晴</span>
                                <span>基价：10公里以内350元，超出10元/公里</span>
                                <span>拖运：14公里</span>
                                <span>超出基价费用：4×10=40元</span>
                                <span>夜晚上浮20%：78元</span>
                                <span>总计：468元</span>

                            </div>
                        </td>

                    </tr>


                    <tr>
                        <td class="font_bold">
                            <div class="col_text col_text2">
                                <span>作</span>
                                <span>业</span>
                                <span>前</span>
                                <span>照</span>
                                <span>片</span>
                            </div>
                        </td>

                        <td colspan="2">

                        </td>

                        <td class="font_bold ">
                            <div class="col_text col_text2">
                                <span>作</span>
                                <span>业</span>
                                <span>前</span>
                                <span>照</span>
                                <span>片</span>
                            </div>
                        </td>

                        <td colspan="2">

                        </td>


                    </tr>


                    <tr>
                        <td class="font_bold">
                            <div class="col_text col_text2">
                                <span>到</span>
                                <span>达</span>
                                <span>目</span>
                                <span>的</span>
                                <span>地</span>
                                <span>照</span>
                                <span>片</span>
                            </div>
                        </td>

                        <td colspan="2">

                        </td>

                        <td class="font_bold ">
                            <div class="col_text col_text2">
                                <span>票</span>
                                <span>据</span>
                                <span>照</span>
                                <span>片</span>
                            </div>
                        </td>

                        <td colspan="2">

                        </td>


                    </tr>



                </table>

            </div>
        </div>

    </div>
</template>

<script>
import moment from 'moment';

export default {
    props: {
        dataInfo: {
            type: Object,
            default: {}
        }
    },
    watch: {
        dataInfo: {
            handler(newVal) {
                this.detailInfo = JSON.parse(JSON.stringify(newVal))
            },
            deep: true
        }
    },
    data() {
        return {
            detailInfo: {},
            print: {
                id: "printWrap",
                popTitle: "", // 打印配置页上方标题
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
            loadding: false
        };
    },

    computed: {
        // 结束时间
        collectionDate() {
            return moment(this.detailInfo.collectionDate).format('hh 时 mm 分')
        },
        // 出车时间
        departureDate() {
            return moment(this.detailInfo.departureDate).format('hh 时 mm 分')
        },

        // 清障时间  拿的是出车时间
        clearanceDate() {
            return moment(this.detailInfo.departureDate).format('YYYY 年 MM 月 DD 日')
        },

        // 编号查询
        businessNo() {
            // 去掉工单id的XC  然后再用正则匹配字母可得到 公司缩写
            let abbreviation = this.detailInfo?.workNumber?.substring(2).match(/[a-zA-Z]+/g);
            //  时间
            let time = moment(this.detailInfo.createTime).format('YYMMDD')
            // 第几个工单  用时间去切割开  例："XCSTCS102892024061301".split('20240613') 得到 ['XCSTCS10289', '01']
            let num = this.detailInfo?.workNumber?.split(moment(this.detailInfo.createTime).format('YYYYMMDD'))[1]
            let No = abbreviation + '-' + this.detailInfo.orgId + '-' + time + num
            return No
        },

        // 托运起点：【路段编码+事故路段+桩号】
        consignmentStart() {
            let str = ''

            if (!this.loadding) {
                // 桩号位置类型 1-默认、2-起止桩号、3-无桩号
                let locationDesc = this.detailInfo?.locationType == 1 ? 'k' + this.detailInfo?.locationKm + '+' + this.detailInfo?.locationM + 'm' : this.detailInfo?.locationType == 2 ? 'k' + this.detailInfo?.startLocationKm + '+' + this.detailInfo?.startLocationM + 'm' + '--k' + this.detailInfo?.endLocationKm + '+' + this.detailInfo?.endLocationM + 'm' : this.detailInfo?.mileageDesc
                str = this.detailInfo?.section + locationDesc

            }

            return str
        },


    },

    mounted() {
        this.loadding = true
        this.detailInfo = JSON.parse(JSON.stringify(this.dataInfo))
        this.loadding = false

        console.log(this.detailInfo);
    },

    methods: {

    },
};
</script>


<style lang="scss" scoped>
.zzjy_view {
    #printWrap {
        .content_info {
            width: 800px;
            margin: 0 auto;
            font-size: 16px;

            .font_bold {
                font-weight: bold;
            }

            table {
                width: 100%;

                tr {
                    width: 100%;

                    td {
                        text-align: center;
                        border: 1px solid #000;
                        box-sizing: border-box;
                        padding: 8px 5px;

                        &:not([colspan]) {
                            width: 16.66%;

                        }




                        &.text_left {
                            text-align: left;
                        }

                        .col_text {
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;

                            span {
                                line-height: 4;
                            }

                            &.col_text2 {
                                span {
                                    line-height: 1.5;
                                }
                            }
                        }
                    }
                }
            }


            .title {
                text-align: center;
                font-weight: bold;
                font-size: 18px;

            }

            .secondary_title {
                display: flex;
                margin-top: 30px;
                padding: 0 8px;

                .title_item {
                    flex: 1;

                    &:first-child {
                        text-align: left;
                    }

                    &:nth-child(2) {
                        text-align: center;
                    }

                    &:last-child {
                        text-align: right;
                    }
                }
            }


        }
    }

}

@media print {
    #printWrap {
        width: 210mm;
        /* A4 纸张宽度 */
        height: 297mm;
        /* A4 纸张高度 */
        margin: 0 auto;
        transform: scale(1);

        .no-print {
            display: none;
        }

        @page {
            size: auto A4 landscape;
            /* auto is the initial value */
            margin: 3mm;
            /* this affects the margin in the printer settings */
        }


        .content_info {
            width: 780px;
            margin: 0 auto;
            font-size: 16px;

            .font_bold {
                font-weight: bold;
            }

            table {
                width: 100%;

                tr {
                    width: 100%;

                    td {
                        text-align: center;
                        border: 1px solid #000;
                        box-sizing: border-box;
                        padding: 8px 5px;

                        &:not([colspan]) {
                            width: 16.66%;
                        }

                        &.text_left {
                            text-align: left;
                        }

                        .col_text {
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;

                            span {
                                line-height: 4;
                            }
                        }
                    }
                }
            }


            .title {
                text-align: center;
                font-weight: bold;
                font-size: 18px;
            }

            .secondary_title {
                display: flex;
                margin-top: 20px;
                padding: 0 8px;

                .title_item {
                    flex: 1;

                    &:first-child {
                        text-align: left;
                    }

                    &:nth-child(2) {
                        padding-left: 50px;
                    }

                    &:last-child {
                        text-align: right;
                    }
                }
            }


        }
    }
}
</style>