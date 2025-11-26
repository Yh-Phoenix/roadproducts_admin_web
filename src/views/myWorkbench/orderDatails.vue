<template>
    <div class="order_datails" v-loading="loading">
        <div class="model_card">
            <div class="title">
                基本信息
            </div>

            <div class="base">

                <div class="order_base_info">
                    <div class="top_base">
                        <div class="order_num"> 调度任务编号：{{ detailInfo.orderId }}</div>
                        <div class="order_state" style="margin-left: 8px;">
                            <el-tag :color="statusColorArr[detailInfo.status]"
                                style="line-height: 28px; border: none;border-radius: 255px;" effect="dark">{{
        setStatusName(detailInfo.status)
    }}</el-tag>
                        </div>
                    </div>


                    <div class="info_item_list">
                        <div class="info_item ">
                            信息来源：{{ detailInfo.sourceTypeDesc }}
                        </div>
                        <div class="info_item ">
                            部门名称：{{ detailInfo.orgName }}
                        </div>

                        <div class="info_item ">
                            创建时间：{{ detailInfo.createTime }}
                        </div>

                    </div>

                    <div class="info_item_list">
                        <div class="info_item" style="display: flex;align-items: center;">
                            事件类型： <div class="order_type" :class="`order_type_${detailInfo.orderType}`"></div>
                        </div>



                        <!-- <div class="info_item ">
                            事件描述：{{ detailInfo.eventDesc }}
                        </div> -->

                        <div class="info_item " v-if="detailInfo.sourceType == 2">
                            报警人：{{ detailInfo.callerName }}-{{ detailInfo.callerPhone }}
                        </div>
                        <div class="info_item " v-else>
                            报警人：{{ detailInfo.callerName }}-{{ detailInfo.callerPhone }}
                        </div>

                        <div class="info_item ">
                            位置信息：{{ detailInfo.roadName }}-{{ detailInfo.roadLocationTypeDesc }} -{{
        detailInfo.roadDirection }}-K{{ detailInfo.stakeK }}+{{ detailInfo.stakeM }}

                        </div>


                    </div>

                    <div class="info_item_list">

                        <div class="info_item ">
                            事件描述：{{ detailInfo.eventDesc }}
                        </div>

                    </div>


                </div>


                <div class="base_info_datail">
                    <div class="datail_item">
                        <div class="title" style="background-color: #fff;">
                            值班信息
                        </div>

                        <el-row style="padding: 0 25px 15px;" v-for="(t, i) in detailInfo.dutyInfoList" :key="i">
                            <el-col :span="12">
                                公司名称：<span style="color: #000;">{{ t.companyName }}</span>
                            </el-col>
                            <el-col :span="12">
                                值班部门：<span style="color: #000;"> {{ t.deptName }} </span>
                            </el-col>

                            <el-col :span="24" style="margin-top: 8px;">
                                <el-row>
                                    <el-col :span="12">
                                        值班人员：<span style="color: #000;">{{ t.dutyUserName }}</span>
                                    </el-col>
                                    <el-col :span="12">
                                        联系电话：<span style="color: #000;">{{ t.dutyUserPhone }}</span>
                                    </el-col>
                                </el-row>
                            </el-col>
                        </el-row>

                    </div>

                    <div class="datail_item">
                        <div class="title" style="background-color: #fff;">
                            被救援信息
                        </div>

                        <el-row style="padding: 0 25px 15px;width: 90%;"
                            v-for="(t, i) in detailInfo.rescuedVehicleList">
                            <el-col :span="10">
                                被救援人员#{{ i + 1 }}：<span style="color: #000;">{{ t.rescuedName }}-{{ t.rescuedPhone
                                    }}</span>
                            </el-col>
                            <el-col :span="7">
                                车牌号：<span
                                    style="background: #F2F2FD;padding: 2px 9px;border-radius: 2px 2px 2px 2px;color: #2F7EF5;display: inline-block;">{{
        t.rescuedWreckerNumber }}</span>
                            </el-col>
                            <el-col :span="7">
                                车型：<span style="color: #000;">{{ t.vehicleTypeName }}</span>
                            </el-col>

                            <el-col :span="24" style="margin-top: 8px;">
                                <el-row>
                                    <el-col :span="10">
                                        所需救援资源：<span style="color: #000;">{{ t.rescueRequirements }}</span>
                                    </el-col>
                                    <el-col :span="7">
                                        负载：<span style="color: #000;">{{ t.isLoad ? '有' : '无' }}</span>
                                    </el-col>
                                    <el-col :span="7">
                                        倒货：<span style="color: #000;">{{ t.isPourGoods ? '有' : '无' }}</span>
                                    </el-col>
                                </el-row>
                            </el-col>
                        </el-row>
                    </div>

                </div>
            </div>


        </div>

        <!-- 父订单详情页 -->
        <div class="model_card" v-if="$route.query.isParentId">
            <div class="title">
                调度巡查工单
            </div>

            <div v-for="(t, index) in detailInfo.childList" :key="index">

                <el-row style="padding: 10px 20px 20px;" v-if="t.patrolCount == -1">
                    <div>
                        {{ t.patrolNotAddTime }} {{ t.orgName }} 该调度任务无需派发调度巡查工单- {{ t.patrolNotAddReason }}

                    </div>
                </el-row>
            </div>

            <el-row style="padding: 10px 20px;">
                <el-table v-if="!loading" border stripe :data="detailInfo.patrolList">
                    <el-table-column type="index" width="70" label="序号" align="center" />
                    <el-table-column label="公司" prop="companyDesc" align="center" />
                    <el-table-column label="部门" prop="orgDesc" align="center" />
                    <el-table-column width="120" label="巡查车" prop="patrolNub" align="center" />
                    <el-table-column width="120" label="巡查人员" prop="patrolUserName" align="center" />
                    <el-table-column width="120" label="路产损坏" prop="isRoadLoss" align="center">
                        <template slot-scope="scope">
                            <span @click="toListView(scope.row.childList[0].nodeList, 'lp')"
                                style="color: #2F7EF5;cursor: pointer;" v-if="(scope.row.childList && scope.row.childList[0] && scope.row.childList[0].nodeList &&
        scope.row.childList[0].nodeList.length > 0 &&
        scope.row.childList[0].nodeList.find(t => t.roadClaimId))">
                                有
                            </span>
                            <span v-else>无</span>
                        </template>
                    </el-table-column>
                    <el-table-column width="140" label="恢复通行时间(分钟)" prop="resumptionTraffic" align="center" />
                    <el-table-column width="140" label="本次巡查里程(公里)" prop="endMileage" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.endMileage - scope.row.startMileage > 0 ? scope.row.endMileage -
        scope.row.startMileage : 0 }}
                        </template>
                    </el-table-column>
                    <el-table-column width="120" label="工单状态" prop="statusName" align="center">
                        <template slot-scope="scope">
                            <el-tag :color="statusColorArr2[scope.row.status]"
                                style="line-height: 28px; border: none;border-radius: 255px;" effect="dark">{{
        scope.row.statusName
    }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column width="120" label="是否增派" prop="" align="center">
                        <template slot-scope="scope">
                            <img v-if="scope.row.isAdditional" src="~@/assets/order_list_images/zengpai.png" alt="">
                            <span v-else>无</span>
                        </template>
                    </el-table-column>
                    <el-table-column width="150" label="签发时间" prop="qfrqTime" align="center" />
                    <el-table-column width="120" label="操作" prop="time" align="center">
                        <template slot-scope="scope">
                            <el-button type="text" @click="toDetailView(scope.row.id, 1)">详情</el-button>
                            <el-button type="text" @click="toListView(scope.row.id, 'xc')">跳转</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-row>

        </div>

        <!--订单详情页 -->
        <div class="model_card" v-else>
            <div class="title">
                调度巡查工单
            </div>

            <el-row style="padding: 10px 20px;" v-if="detailInfo.patrolCount != -1">
                <el-table v-if="!loading" border stripe :data="detailInfo.patrolList">
                    <el-table-column type="index" width="70" label="序号" align="center" />
                    <el-table-column label="公司" prop="companyDesc" align="center" />
                    <el-table-column label="部门" prop="orgDesc" align="center" />
                    <el-table-column width="120" label="巡查车" prop="patrolNub" align="center" />
                    <el-table-column width="120" label="巡查人员" prop="patrolUserName" align="center" />
                    <el-table-column width="120" label="路产损坏" prop="isRoadLoss" align="center">
                        <template slot-scope="scope">
                            <span @click="toListView(scope.row.childList[0].nodeList, 'lp')"
                                style="color: #2F7EF5;cursor: pointer;" v-if="(scope.row.childList && scope.row.childList[0] && scope.row.childList[0].nodeList &&
        scope.row.childList[0].nodeList.length > 0 &&
        scope.row.childList[0].nodeList.find(t => t.roadClaimId))">
                                有
                            </span>
                            <span v-else>无</span>
                        </template>
                    </el-table-column>
                    <el-table-column width="140" label="恢复通行时间(分钟)" prop="resumptionTraffic" align="center" />
                    <el-table-column width="140" label="本次巡查里程(公里)" prop="endMileage" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.endMileage - scope.row.startMileage > 0 ? scope.row.endMileage -
        scope.row.startMileage : 0 }}
                        </template>
                    </el-table-column>
                    <el-table-column width="120" label="工单状态" prop="statusName" align="center">
                        <template slot-scope="scope">
                            <el-tag :color="statusColorArr2[scope.row.status]"
                                style="line-height: 28px; border: none;border-radius: 255px;" effect="dark">{{
        scope.row.statusName
    }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column width="120" label="是否增派" prop="" align="center">
                        <template slot-scope="scope">
                            <img v-if="scope.row.isAdditional" src="~@/assets/order_list_images/zengpai.png" alt="">
                            <span v-else>无</span>
                        </template>
                    </el-table-column>
                    <el-table-column width="150" label="签发时间" prop="qfrqTime" align="center" />
                    <el-table-column width="120" label="操作" prop="time" align="center">
                        <template slot-scope="scope">
                            <el-button type="text" @click="toDetailView(scope.row.id, 1)">详情</el-button>
                            <el-button type="text" @click="toListView(scope.row.id, 'xc')">跳转</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-row>

            <el-row style="padding: 10px 20px 20px;" v-else>
                <div>
                    {{ detailInfo.patrolNotAddTime }} {{ detailInfo.orgName }} 该调度任务无需派发调度巡查工单- {{
        detailInfo.patrolNotAddReason
    }}
                </div>
            </el-row>



        </div>

        <div class="model_card">
            <div class="title">
                清障救援工单
            </div>

            <el-row style="padding: 10px 20px;" v-if="detailInfo.clearanceCount != -1">
                <el-table v-if="!loading" border stripe :data="detailInfo.clearanceList">
                    <el-table-column type="index" width="60" label="序号" align="center" />
                    <el-table-column label="公司" prop="company" align="center" />
                    <el-table-column label="部门" prop="orgDesc" align="center" />
                    <el-table-column width="120" label="清障车" prop="wreckerNumber" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.rescueType == 2 ? '-' : scope.row.wreckerNumber }}
                        </template>
                    </el-table-column>
                    <el-table-column width="120" label="清障人员" prop="personnel" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.rescueType == 2 ? '-' : scope.row.personnel }}
                        </template>
                    </el-table-column>


                    <el-table-column width="120" label="联络人" prop="deptContactName" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.rescueType == 2 ? scope.row.deptContactName : '-' }}
                        </template>
                    </el-table-column>

                    <el-table-column width="120" label="救援形式" prop="rescueTypeDesc" align="center" />

                    <el-table-column width="140" label="拖行里程(公里)" prop="" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.rescueCostList && scope.row.rescueCostList && scope.row.rescueCostList[0] &&
        scope.row.rescueCostList[0].trailerMileage }}
                        </template>

                    </el-table-column>
                    <el-table-column width="140" label="清障应收金额(元)" prop="" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.rescueCostList && scope.row.rescueCostList && scope.row.rescueCostList[0] &&
        scope.row.rescueCostList[0].totalCost }}
                        </template>
                    </el-table-column>
                    <el-table-column width="140" label="清障实收金额(元)" prop="" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.rescueCostList && scope.row.rescueCostList && scope.row.rescueCostList[0] &&
        scope.row.rescueCostList[0].isChargeFees == 1 ? scope.row.rescueCostList[0].totalCost : 0 }}

                        </template>
                    </el-table-column>
                    <el-table-column width="120" label="工单状态" prop="statusName" align="center">
                        <template slot-scope="scope">
                            <el-tag :color="statusColorArr3[scope.row.status]"
                                style="line-height: 28px; border: none;border-radius: 255px;" effect="dark">{{
                                scope.row.statusName
                                }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column width="80" label="是否增派" prop="" align="center">
                        <template slot-scope="scope">
                            <img v-if="scope.row.isAdditional" src="~@/assets/order_list_images/zengpai.png" alt="">
                            <span v-else>无</span>
                        </template> </el-table-column>
                    <el-table-column width="150" label="签发时间" prop="schedulingTaskTime" align="center" />
                    <el-table-column width="120" label="操作" prop="time" align="center">
                        <template slot-scope="scope">
                            <el-button type="text" @click="toDetailView(scope.row.id)">详情</el-button>
                            <el-button type="text" @click="toListView(scope.row.id, 'qz')">跳转</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-row>

            <el-row style="padding: 10px 20px 20px;font-size: 18px; " v-else>
                <div
                    style="margin: 0 auto;text-align: center;width: 80%;display: flex;flex-direction: column;justify-content: flex-start;">
                    <p>该订单无需派发</p>
                    <p>原因：{{ detailInfo.delayedReasonDesc }}</p>
                </div>
            </el-row>

        </div>

        <div class="model_card">
            <div style="display: flex;justify-content: center;align-items: center;padding: 20px 0;">
                <el-button style="background-color: #f2f3f5;" @click="$router.go(-1)">关闭</el-button>
                <el-button  @click="enterXc(detailInfo.parentId)" type="primary"  v-if="detailInfo.sourceType == 2">巡查工单</el-button>
            </div>
        </div>

    </div>
</template>

<script>
import { getOrderDatails, getByParentId} from './api/index'
import {returnXcFormOrder} from '@/api/roadSecurity'
export default {

    data() {
        return {
            loading: false,
            detailInfo: {},
            statusColorArr: ['#FFC656', '#e78b0f', '#337efc', '#33b589', '#f02526', '#c8c8c8'],
            // 巡查状态颜色
            statusColorArr2: ['#FFC656', '#2F7EF5', '#2F7EF5', '#E78911', '#33B388', '#EE2626', '#D0D0D0'],
            // 清障状态颜色
            statusColorArr3: ['#FFC656', '#2F7EF5', '#2F7EF5', '#2F7EF5', '#2F7EF5', '#E78911', '#33B388', '#EE2626', '#D0D0D0', '#FF0A1D'],

        };
    },

    mounted() {
        this.getData()
    },

    methods: {
        async enterXc(id){    
            const {data} =  await returnXcFormOrder(id)
            data.patrolType == 1?this.$router.push(`/roadSecurity/roadSecurityDetails?orderId=${id}`):this.$router.push(`/roadSecurity/roadSecurityDetails?orderId=${id}`)
        },
        // 巡查表格点击跳详情页  type-1:跳转巡查 type-0:跳转清障
        toDetailView(id, type) {
            let path = type ? "/roadSecurity/detailsPatrol" : '/clearanceRescue/clearanceDetails'
            this.$router.push({
                path: path,
                query: {
                    id,
                    type: type ? 'info' : undefined
                },
            });
        },

        // 跳清障、巡查、路赔列表页
        toListView(id, type) {
            // let path = type ? "/roadSecurity/roadSecurityQuery" : '/clearanceRescue/query'
            let path = ''
            let query = {
                id
            }
            switch (type) {
                case 'xc':
                    path = "/roadSecurity/roadSecurityQuery"
                    break;
                case 'qz':
                    path = "/clearanceRescue/query"
                    break;
                case 'lp':
                    path = "/compensationManagement/list"
                    let ids = id.filter(t => t.roadClaimId !== null).map(t => t.roadClaimId).join(',')
                    query = {
                        businessIdList: ids
                    }
                    break;
                default:
                    break;
            }
            this.$router.push({
                path: path,
                query
            });
        },

        // 状态名
        setStatusName(index) {
            let arr = ['等待派发', '执行中', '已完结', '退单确认', '已退单',]
            return arr[index - 1]
        },
        async getData() {
            this.loading = true
            let { data } = this.$route.query.isParentId ? await getByParentId(this.$route.query.id) : await getOrderDatails(this.$route.query.id)
            this.detailInfo = data

            // console.log(data.rescuedVehicleList);
            this.loading = false

        },
    },
};
</script>

<style lang="scss" scoped>
.order_datails {
    width: 100%;
    min-height: calc(100vh - 80px);
    padding: 15px 25px;
    background-color: #ebeff3;
    font-size: 14px;

    .title {
        font-size: 14px;
        font-weight: bold;
        margin-bottom: 10px;
        min-width: 108px;
        max-width: 150px;
        height: 32px;
        background: #E1F1FF;
        border-radius: 4px;
        border-bottom-right-radius: 30px;
        line-height: 32px;
        padding-left: 8px;
        padding-right: 20px;
        position: relative;

        &::before {
            display: block;
            content: '';
            width: 3px;
            height: 14px;
            background: #349DFF;
            border-radius: 1px;
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
        }
    }

    .model_card {
        background-color: #fff;
        margin-bottom: 25px;

        .base {
            padding-left: 25px;
            padding-bottom: 25px;

            .order_base_info {
                padding-bottom: 10px;
                border-bottom: 1px solid #d8d8d8;
                color: #666666;

                .top_base {
                    display: flex;
                    align-items: center;
                    font-size: 16px;


                    .order_num {
                        font-weight: 800;
                        color: #000;
                    }
                }

                .info_item_list {
                    display: flex;
                    align-items: center;
                    margin: 8px;

                    .info_item {
                        // border-right: 1px solid #676767;
                        padding-right: 20px;
                        margin-right: 20px;
                        position: relative;

                        .order_type {
                            width: 42px;
                            height: 20px;
                            background-size: 100% 100%;
                            background-repeat: no-repeat;
                            margin: 0 auto;

                            &.order_type_1 {
                                background-image: url("~@/assets/order_list_images/order_type1.png");
                            }

                            &.order_type_2 {
                                background-image: url("~@/assets/order_list_images/orderType2.png");
                            }
                        }

                        &::after {
                            position: absolute;
                            content: '';
                            display: inline-block;
                            right: 0;
                            top: 55%;
                            height: 60%;
                            width: 1px;
                            transform: translateY(-50%);
                            background-color: #676767;

                        }


                        &:last-child {
                            &::after {
                                width: 0;
                            }
                        }
                    }
                }


            }

            .base_info_datail {
                display: flex;
                color: #666666;

                .datail_item {
                    flex: 1;
                }
            }
        }
    }

}
</style>