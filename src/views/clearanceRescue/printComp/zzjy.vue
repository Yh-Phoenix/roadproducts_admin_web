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

                <table border="1" cellspacing="0px" align="center"
                    v-for="(item, index) in detailInfo.rescueVehicleList" :key="index">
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
                            {{ item.rescuedWreckerNumber }}
                        </td>
                        <td class="font_bold">方向</td>
                        <td>{{ detailInfo.direction }}</td>
                        <td class="font_bold">车型</td>
                        <td>
                            {{ item.vehicleTypeName }}
                        </td>
                    </tr>

                    <tr>
                        <td class="font_bold">救援对象</td>
                        <td colspan="2">
                            {{ item.rescuedName }}
                        </td>
                        <td class="font_bold">联系电话</td>
                        <td colspan="2">
                            {{ item.rescuedPhone }}
                        </td>
                    </tr>
                    <tr>
                        <td class="font_bold">托运起点</td>
                        <td colspan="2">{{ consignmentStart }}</td>
                        <td class="font_bold">托运终点</td>
                        <td colspan="2">{{ item.consignmentLocation }}</td>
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
                            <div
                                style="display: flex;flex-direction: column; justify-content: space-around; width: 100%;height: 100%;text-align: left;font-size: 14px;line-height: 2;">

                                <span>
                                    <!-- 天气：{{ item.rescueCost && item.rescueCost.weatherTypeName }} -->
                                  费用上浮：{{ currentCostList[index] && currentCostList[index].weatherTypeName? currentCostList[index].weatherTypeName : '' }}

                                </span>

                                <span v-if="currentCostList[index] && currentCostList[index].jycType == 1">
                                    <!-- 基价：10公里以内 {{ currentCostList[index] && currentCostList[index].basePrice }}
                                    元，超出{{ item.towingFee || 10 }}元/公里 -->
                                    基价：{{ currentCostList[index] && currentCostList[index].priceStandards }}
                                </span>
                                <span v-else>
                                    基价：单环节70%；一车多吊60%；两车配合不超180%；二次出动首次30%空驶费，再作业按标准收费。
                                </span>
                                <span>
                                    拖运： {{ currentCostList[index] && currentCostList[index].trailerMileage }} 公里
                                </span>
                                <!-- <span v-if="currentCostList[index] && currentCostList[index].exceedingKm">
                                    超出基价费用： {{ currentCostList[index] && currentCostList[index].exceedingKm }} × {{
            item.towingFee || 10 }}= {{ currentCostList[index].exceedingKm * (item.towingFee ||
            10)
                                    }} 元
                                </span> -->
                                <span v-if="currentCostList[index] && currentCostList[index].exceedingKm">
                                    超出基价费用： {{ currentCostList[index].exceedingKm }} × {{
                                        currentCostList[index].pricePerKilometer || 10
                                    }}= {{ currentCostList[index].exceedingMileageFee }} 元
                                </span>
                                <span> {{ currentCostList[index] && currentCostList[index].weatherType == 4 ?
                                    '积雪天（夜间）上浮20%' :
                                    '夜晚上浮20%' }} ： {{ currentCostList[index] && currentCostList[index].weatherType == 1
                                        ? 0 : currentCostList[index] && currentCostList[index].floatingPrice ?
                                            currentCostList[index].floatingPrice
                                    : '' }} 元</span>
                                <span>其他救援费用：{{ currentCostList[index] && currentCostList[index].otherCost }} 元 </span>
                                <span>总计：{{ currentCostList[index] && currentCostList[index].totalCost }}</span>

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

                            <div
                                style="width: 100%;height: 100%;padding: 15px;display: flex;justify-content: center;align-items: center;">
                                <img :key="img.fileUrl" v-for="img in detailInfo.ddimg"
                                    style="max-width: 200px;max-height: 200px;" :src="imgUrl + img.fileUrl">
                                </img>
                            </div>

                        </td>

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

                        <td colspan="2">

                            <div
                                style="width: 100%;height: 100%;padding: 15px;display: flex;justify-content: center;align-items: center;">
                                <img :key="img.fileUrl" v-for="img in detailInfo.xcimg"
                                    style="max-width: 200px;max-height: 200px;" :src="imgUrl + img.fileUrl">
                                </img>
                            </div>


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

                            <div
                                style="width: 100%;height: 100%;  padding: 15px;display: flex;justify-content: center;align-items: center;">
                                <img :key="img.fileUrl" v-for="img in detailInfo.jsimg"
                                    style="max-width: 200px;max-height: 200px;" :src="imgUrl + img.fileUrl">
                                </img>
                            </div>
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
                            <div v-if="detailInfo.clearanceRescueInvoice && detailInfo.clearanceRescueInvoice.childList && detailInfo.clearanceRescueInvoice.childList[index] && detailInfo.clearanceRescueInvoice.childList[index].picList"
                                style="width: 100%;height: 100%;padding: 15px;display: flex;justify-content: center;align-items: center;">

                                <img :key="img.fileUrl"
                                    v-for="img in detailInfo.clearanceRescueInvoice.childList[index].picList"
                                    style="max-width: 200px;max-height: 200px;" :src="imgUrl + img.fileUrl">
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
import { getCostCount, getCostParams, getCalculateCosts } from '@/api/clearanceRescue/index'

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
            currentCostList: [],
            currentBaseCost: '',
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
            loadding: false
        };
    },

    computed: {
        // 结束时间
        collectionDate() {
            return moment(this.detailInfo.collectionDate).format('HH 时 mm 分')
        },
        // 出车时间
        departureDate() {
            return moment(this.detailInfo.departureDate).format('HH 时 mm 分')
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
            let num = this.detailInfo?.workNumber?.split(moment(this.detailInfo.createTime).format('YYYYMMDD'))[1]? this.detailInfo?.workNumber?.split(moment(this.detailInfo.createTime).format('YYYYMMDD'))[1]:'BD'
            let No = abbreviation + '-' + this.detailInfo.orgId + '-' + time + num
            return No
        },

        // 托运起点：【路段编码+事故路段+桩号】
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

    mounted() {
        new Promise((res, rej) => {
            this.loadding = true
            this.detailInfo = JSON.parse(JSON.stringify(this.dataInfo))
            res()
        }).then(response => {
            if (this.detailInfo.rescueVehicleList && this.detailInfo.rescueVehicleList[0]) {
                this.detailInfo.rescueVehicleList.map(item => {

                    this.detailInfo.rescueCostList?.map(t => {
                            console.log(item.rescuedWreckerNumber == t.carOwnerPlate,item.rescuedWreckerNumber ,t.carOwnerPlate);
                        if (item.rescuedWreckerNumber.indexOf(t.carOwnerPlate) !=-1) {
                            console.log(t, '@@@@@@');
                            getCalculateCosts(t).then(res => {
                                this.currentCostList.push({ ...t, ...res.data, totalCost: t.totalCost }) //由于这个接口计算没有考虑空驶费用为0的 所以还是用rescueCostList的总费用
                            })
                        }
                    })

                })
                // this.getCost(this.detailInfo.rescueVehicleList[0])
            }
            this.loadding = false
        })


    },

    methods: {

        // 获取超出里程的费用
        async obtainCostParams(res) {

            this.detailInfo?.rescueVehicleList?.map(async (t, i) => {
                if (!t.rescueCost) {
                    return
                }
                let { data } = await getCostParams({ jycType: t.rescueCost.jycType, bjycType: t.rescueCost.bjycType })
                // t.towingFee = Number(data.towingFee)
                this.$set(this.detailInfo.rescueVehicleList[i], 'towingFee', Number(data.towingFee))
            })

            console.log(this.detailInfo.rescueVehicleList);
            await res()
        },


        // 从工单详情拿到的基础服务费用是已经加了 夜间浮动上升20%的  所以需要重新拿基础服务费去计算上升20%是多少
        async getCost(cost) {
            if (cost.rescueCost) {
                let { data } = await getCostCount({ jycType: cost.rescueCost.jycType, bjycType: cost.rescueCost.bjycType })
                this.currentBaseCost = data
            }

        }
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