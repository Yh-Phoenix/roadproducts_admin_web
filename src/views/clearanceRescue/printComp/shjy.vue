<template>
    <div class="shjy_view">
        <el-button v-print="print" type="primary">打印</el-button>
        <el-button @click="$router.go(-1)">返回</el-button>
        <div id="printWrap" v-if="!loadding">
            <div class="content_info">
                <div class="title">
                    社会清障救援记录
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

                <table border="1" cellspacing="0px" align="center"
                    v-for="(item, index) in detailInfo.rescueVehicleList " :key="index">
                    <tr>
                        <td class="font_bold">通知人员</td>
                        <td colspan="2">{{ detailInfo.deptContactName }}</td>
                        <td class="font_bold">通知时间</td>
                        <td colspan="2">{{ detailInfo.schedulingTaskTime }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">救援位置</td>
                        <td colspan="2">{{ consignmentStart }}</td>
                        <td class="font_bold">被救援车</td>
                        <td colspan="2">{{ item.rescuedWreckerNumber }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">被救援车型</td>
                        <td>{{ item.vehicleTypeName }}</td>
                        <td class="font_bold">救援对象</td>
                        <td>{{ item.rescuedName }}</td>
                        <td class="font_bold">联系方式</td>
                        <td>{{ item.rescuedPhone }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">
                            <div>社会救援</div>
                            <div>机构名称</div>
                        </td>
                        <td colspan="2">{{ detailInfo.thirdPartyOrgName }}</td>
                        <td class="font_bold">
                            <div>社会救援</div>
                            <div>联系方式</div>
                        </td>
                        <td colspan="2">{{ detailInfo.thirdPartyOrgPhone }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">到达时间</td>
                        <td colspan="2">{{ detailInfo.yddTime }}</td>
                        <!-- <td class="font_bold">完成时间</td>
                        <td colspan="2">{{ detailInfo.yjsTime }}  {{detailInfo.status==6&&!detailInfo.yjsTime?detailInfo.yjsTime:detailInfo.yjsTime}}</td> -->
                         <td class="font_bold">结束时间</td>
                        <td colspan="2">{{ detailInfo.endWorkTime }}  </td>
                    </tr>
                    <tr>
                        <td class="font_bold">托运目的地</td>
                        <td colspan="2">{{ item.consignmentLocation }}</td>
                        <td class="font_bold">托运里程</td>
                        <td colspan="2">{{ item.rescueCost && item.rescueCost.trailerMileage }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">收费标准</td>
                        <td colspan="2">{{ item.rescueCost && item.rescueCost.socialRescueFeeStandard }}</td>
                        <td class="font_bold">收费总额</td>
                        <td colspan="2">{{ item.rescueCost && item.rescueCost.totalCost }}</td>
                    </tr>

                    <tr>
                        <td class="font_bold">备注</td>
                        <td colspan="5">
                            {{ detailInfo.remark }}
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

                        <td colspan="5">

                            <div
                                style="width: 100%;height: 100%;padding: 15px;display: flex;justify-content: center;align-items: center;">
                                <img :key="img.fileUrl" v-for="img in beforeFileList"
                                    style="max-width: 300px;max-height: 200px;" :src="imgUrl + img.fileUrl">
                                </img>
                            </div>

                        </td>



                    </tr>

                    <tr>
                        <td class="font_bold ">
                            <div class="col_text col_text2">
                                <span>作</span>
                                <span>业</span>
                                <span>完</span>
                                <span>成</span>
                                <span>照</span>
                                <span>片</span>
                            </div>
                        </td>

                        <td colspan="5">

                            <div
                                style="width: 100%;height: 100%;padding: 15px;display: flex;justify-content: center;align-items: center;">
                                <img :key="img.fileUrl" v-for="img in afterFileList"
                                    style="max-width: 300px;max-height: 200px;" :src="imgUrl + img.fileUrl">
                                </img>
                            </div>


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
    computed: {

        // 清障时间  拿的是创建时间
        clearanceDate() {
            return moment(this.detailInfo.createTime).format('YYYY 年 MM 月 DD 日')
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

        // 救援位置：【路段编码+事故路段+桩号】
        consignmentStart() {
            let str = ''

            if (!this.loadding) {
                // 桩号位置类型 1-默认、2-起止桩号、3-无桩号
                let locationDesc = this.detailInfo?.locationType == 1 ? 'K' + this.detailInfo?.locationKm + '+' + this.detailInfo?.locationM + 'm' : this.detailInfo?.locationType == 2 ? 'K' + this.detailInfo?.startLocationKm + '+' + this.detailInfo?.startLocationM + 'm' + '--K' + this.detailInfo?.endLocationKm + '+' + this.detailInfo?.endLocationM + 'm' : this.detailInfo?.mileageDesc
                str = this.detailInfo?.section + locationDesc

            }

            return str
        },
    },
    data() {
        return {
            detailInfo: {},
            imgUrl: process.env.VUE_APP_BASE_API,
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
            loadding: false,
            beforeFileList: [],
            afterFileList: []
        };
    },

    mounted() {
        this.loadding = true
        this.detailInfo = JSON.parse(JSON.stringify(this.dataInfo))
        this.loadding = false

        let fileList = this.detailInfo.nodeList.find(t => t.rStatus == 3)

        if (fileList) {
            this.beforeFileList = fileList.fileList.filter(t => t.type == 1 && t.remark == 'before')
            this.afterFileList = fileList.fileList.filter(t => t.type == 1 && t.remark == 'after')
        }

    },

    methods: {

    },
};
</script>


<style lang="scss" scoped>
.shjy_view {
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
                margin-bottom: 100px;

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
                            justify-content: space-around;

                            &.col_text2 {
                                span {
                                    padding: 5px 0;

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
        .content_info {
            width: 800px;
            margin: 0 auto;
            font-size: 16px;

            .font_bold {
                font-weight: bold;
            }

            table {
                width: 100%;
                margin-bottom: 200px;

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
                            justify-content: space-around;

                            &.col_text2 {
                                span {
                                    padding: 5px 0;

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
</style>