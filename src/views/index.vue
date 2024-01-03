<template>
    <div class="homepage">

        <div class="params">

            <ParamsCard @parentQueryFn="filterQueryFn"></ParamsCard>
        </div>

        <div class="content">


            <div class="home home_left">
                <div class="card">
                    <HomeCard :title="'清障救援情况统计'" :imgIndex="1" :leftNum="qzinfo.rescueNum"
                        :rightTopNum="qzinfo.totalMileage > 0 ? qzinfo.totalMileage : 0"
                        :rightBottomNum="qzinfo.totalAmount"
                        :iconBgColor="['#8FDC86', '#D7F9D3', '#FA766B', '#FAC1BC']">
                    </HomeCard>

                    <div class="ranking" style="margin-top: 10px">
                        <div id="qzjyEcharts" style="height: 240px; width: 100%"></div>
                        <!-- <ul>
                        <li class="title">
                            公司排名
                        </li>
                        <li>中部公司 <span>+2</span></li>
                        <li>太原公司 <span>+1</span></li>
                        <li>太旧高速 <span>+2</span></li>
                        <li>大同公司 <span>+1</span></li>
                        <li>运城公司 <span>+1</span></li>

                    </ul>

                    <ul>
                        <li class="title">
                            路段排名
                        </li>
                        <li>京昆高速 <span>+2</span></li>
                        <li>青银高速 <span>+1</span></li>
                        <li>京昆高速 <span>+2</span></li>
                        <li>青银高速 <span>+2</span></li>
                        <li>京昆高速 <span>+2</span></li>

                    </ul>

                    <ul>
                        <li class="title">
                            时间段排名
                        </li>
                        <li>7:00 <span>+2</span></li>
                        <li>8:00 <span>+1</span></li>
                        <li>17:00 <span>+1</span></li>
                    </ul> -->

                    </div>
                </div>

                <div class="card">
                    <HomeCard :iconBgColor="['#94BCE5', '#D6EAFE', '#CCA4A4', '#FFE0E0']"
                        :itemTitle="['完成次数', '已完成里程数', '', '%']" :title="'路网巡查情况统计'" :imgIndex="3"
                        :leftNum="qzinfo.patrolNum" :rightTopNum="qzinfo.ywcXcLcNum > 0 ? qzinfo.ywcXcLcNum : 0"
                        :rightBottomNum="qzinfo.hbXcLcNum">
                    </HomeCard>

                    <div class="progress-bars">
                        <div class="current-bar">
                            <el-progress :color="'#8BD9CC'" :width="89" :stroke-width="10" type="circle"
                                v-if="qzinfo.ywcRwNum" :percentage="qzinfo.ywcRwNum * 1"> 100 ? 100
                                :qzinfo.ywcRwNum*1"></el-progress>
                            <p>已完成任务数</p>

                        </div>
                        <div class="current-bar">
                            <el-progress :width="89" :stroke-width="10" type="circle" v-if="qzinfo.ywcXjLdNum"
                                :percentage="qzinfo.ywcXjLdNum * 1 > 100 ? 100 : qzinfo.ywcXjLdNum * 1"></el-progress>
                            <p>已完成路段数</p>

                        </div>
                        <div class="current-bar" v-show="qzinfo.ywcXjRwGsNum">
                            <el-progress :color="'#CFA2CF'" :width="89" :stroke-width="10" type="circle"
                                v-if="qzinfo.ywcXjLdNum"
                                :percentage="qzinfo.ywcXjRwGsNum * 1 > 100 ? 100 : qzinfo.ywcXjRwGsNum * 1"></el-progress>
                            <p>已完成公司数</p>

                        </div>
                    </div>

                </div>


            </div>


            <div class="home home_middle" style="margin: 0 15px;position: relative;width: 38%">
                <div class="car-tip">
                    <div style="color:red; margin-bottom: 10px;">在线清障车辆：{{clearNum||0}}</div>
                    <div style="color:green;">在线巡查车辆：{{ roadNum||0 }}</div>
                </div>
                <div class="btn_x" @click="toLaneRouteMap()">
                    查看进行中工单
                </div>
                <baidu-map class="map" style="width: 100%; height: 100%" :zoom="8" :min-zoom='7.5'
                    :scroll-wheel-zoom="true" :double-click-zoom="false" center="太原">
                    <bm-boundary name="山西省" :strokeWeight="2" strokeColor="#0036FF" fillColor="#D9E5FB"
                        :fillOpacity="0.5"></bm-boundary>
                    <bm-marker v-for="(item, index) in pList" :position="item" :icon="{ url: item.imgUrl, size: { width: 27, height: 28 } }" :key="index"
                        @click="handlePoint(item)"></bm-marker>

                    <bm-info-window :offset="{ width: 0, height: -28 }" :position="positionx" :show="show">
                        <div class="overlay_xx">
                            <div
                                style="text-align:left;padding:0 12px;height:24px;line-height:24px;background:#FF6000;color:#fff">
                                【{{
                                info.title }}】{{ info.vehcli }}
                            </div>
                            <div style="padding:0 12px;text-align:left;margin-top:4px"><i
                                    class='el-icon-caret-right'></i>任务类型：{{
                                info.typeName }}</div>
                            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>时间：{{
                                info.time
                                }}
                            </div>
                            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>速度：{{
                                info.speed
                                }}km/h</div>
                            <!-- <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>实时里程：0km</div> -->
                            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>位置：{{
                                info.location || info.patrolRoadName
                                }}</div>
                            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>流程节点：{{
                                info.statusName }}
                            </div>
                            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type
                                ==
                                1 ?
                                '巡查' :
                                '清障' }}人员：{{ info.usrName }}</div>
                            <div style="padding:0 12px;text-align:left;"><i class='el-icon-caret-right'></i>{{ info.type
                                ==
                                1 ?
                                '巡查' :
                                '清障' }}开始时间：{{ info.startTime }}
                            </div>
                            <div style="padding:0 12px 4px;text-align:left;">
                                <img src="@/assets/shipin.png" @click="handleSP(info)"
                                    style="width:20px;height:20px;margin: 10px 10px 0;cursor: pointer;" alt="">
                                <img @click="toLaneRouteMap(info)" src="@/assets/guiji.png"
                                    style="width:20px;height:20px;cursor: pointer;" alt="">
                            </div>
                        </div>
                    </bm-info-window>

                </baidu-map>
            </div>



            <div class="home home_right">
                <div class="card">

                    <HomeCard :title="'赔补偿情况统计'" :itemTitle="['次', '路赔偿总金额', '已收总金额']" :imgIndex="2"
                        :leftNum="pbcData.totalCount" :rightTopNum="pbcData.totalAmount"
                        :rightBottomNum="pbcData.receivedAmount" :type="1"
                        :iconBgColor="['#3EB9FF', '#C0E8FF', '#9F8EE0', '#E2DAFE']">
                    </HomeCard>

                    <div class="ranking" style="margin-top: 10px">
                        <div id="pbcEcharts" style="height: 240px; width: 100%"></div>
                        <!-- <ul>
                        <li class="title">
                            公司排名
                        </li>
                        <li>中部公司 <span>+2</span></li>
                        <li>太原公司 <span>+1</span></li>
                        <li>太旧高速 <span>+2</span></li>
                        <li>大同公司 <span>+1</span></li>
                        <li>运城公司 <span>+1</span></li>

                    </ul>

                    <ul>
                        <li class="title">
                            路段排名
                        </li>
                        <li>京昆高速 <span>+2</span></li>
                        <li>青银高速 <span>+1</span></li>
                        <li>京昆高速 <span>+2</span></li>
                        <li>青银高速 <span>+2</span></li>
                        <li>京昆高速 <span>+2</span></li>

                    </ul>

                    <ul>
                        <li class="title">
                            时间段排名
                        </li>
                        <li>7:00 <span>+2</span></li>
                        <li>8:00 <span>+1</span></li>
                        <li>17:00 <span>+1</span></li>
                    </ul> -->

                    </div>

                </div>

                <div class="card">

                    <HomeCard :title="'涉路施工情况统计'" :itemTitle="['次', '涉路施工赔补偿总金额', '','%']" :imgIndex="4"
                        :leftNum="slsgData.totalCount" :rightTopNum="slsgData.totalAmount"
                        :rightBottomNum="slsgData.monthCountRatio"
                        :iconBgColor="['#74D2EF', '#AFECFF', '#C798AA', '#FFD7E6']" :type="1">
                    </HomeCard>

                    <div ref="slsgChart" style="height: 150px; margin-top: 20px; width: 100%;"></div>

                </div>
            </div>

            <template v-if="isVideoPreview">
                <video-preview :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
            </template>
        </div>

    </div>
</template>
<script>
    import MyOverlay from '@/components/MyOverlay/index.vue'
    import pieChartOption from "./echartsComponents/pieChartOne";
    import czllChartOption from "./echartsComponents/pieChartTwo";
    import sglxChartOption from "./echartsComponents/pieChartTwo";
    import qzjyChartOption from "./echartsComponents/pieChartTwo";
    import HomeCard from '@/components/HomeCard'
    import ParamsCard from '@/components/ParamsCard';
    import { getClaimTotalInfo } from '@/api/compensation/anaysis'
    import * as echarts from 'echarts';
    import {
        getClaim,
        getRoadConstruct,
        getCount,
        getInWorkVehicleList,
        getFindLatestGps,
        setGpsList
    } from "@/api/home.js";
    import { getInfo, reqGetCount } from '@/api/clearanceRescue/index.js'
    import { gettReportRoadInfo } from '@/api/roadSecurity/index.js'
    import moment from "moment";
    const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
    export default {
        components: { VideoPreview, MyOverlay, HomeCard, ParamsCard },
        data() {
            return {
                // 清障车辆数量
                clearNum: 0,
                // 路网车辆数量
                roadNum: 0,
                info: {},
                isVideoPreview: false,
                timer: null,
                positionx: {},
                videoMap: {},
                show: false,
                pList: [],
                qzinfo: {},
                pbcData: {},
                slsgData: {},
                latArr: [],
                qzjyEcharts: null,
                pbcEcharts: null,
                // 筛选类型
                // timeType: ''
            };
        },
        mounted() {
            this.getData();
            this.getRoadConstructData();
            this.getCountData();
            this.getinWorkOrderData()
            // this.timer = setInterval(() => {
            //   this.getinWorkOrderData()
            // }, 10000)
            this.initPbc({ timeType: 'MONTH' })
        },
        destroyed() {
            clearInterval(this.timer)
        },
        methods: {


            // 条件筛选查询
            filterQueryFn(propsObj) {
                this.getData(propsObj);
                this.getRoadConstructData(propsObj);
                this.getCountData(propsObj);
                this.initPbc(propsObj)
                // this.getinWorkOrderData(propsObj)
            },

            // parentQueryFn(i){console.log(i);},
            async getinWorkOrderData(propsObj) {
                // 自定义就都传
                let obj = {}
                if (propsObj && propsObj.timeType == 'CUSTOM') {
                    obj.timeType = propsObj.timeType
                    obj.startTime = propsObj.startTime
                    obj.endTime = propsObj.endTime
                } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                    obj.timeType = propsObj.timeType || 'MONTH'
                }

                const res = await getInWorkVehicleList(obj)
                this.clearNum = 0
                this.roadNum = 0
                let arr = []
                res.data.forEach(e => {
                    if (e.type == '1' && e.status == '1') {
                        this.roadNum++
                    } else if (e.type == '2' && e.status == '1') {
                        this.clearNum++
                    }
                    if (e.inWorkVehicleList?.length > 0) {
                        e.lat = e.inWorkVehicleList[0].latitude
                        e.lng = e.inWorkVehicleList[0].longitude
                        e.vehicleIndexCode = e.inWorkVehicleList[0].vehicleIndexCode
                    }
                    const obj = {
                        status: e.status,
                        vehicleIndexCode: e.vehicleIndexCode,
                        longitude: e.lng,
                        latitude: e.lat,
                        vehicleNum: e.vehicleNum,
                        relationId: e.id,
                        type: e.type,
                    }
                    arr.push(obj)
                })
                this.pList = res.data.filter(t => t.status == 1)
                this.pList.forEach(e=>{
                    if (e.type == 1) {
                        e.imgUrl = require('@/assets/green.png');
                    }
                    if(e.type==2){
                        e.imgUrl = require('@/assets/red.png');
                    }
                })
                // this.setGpsListData(arr)
            },
            // async setGpsListData(data) {
            //     await setGpsList(JSON.stringify(data)) 
            // },
            handleSP(v) {
                console.log(v);
                this.videoMap = v;
                this.isVideoPreview = true
            },
            toLaneRouteMap(data) {
                // 点击查看进行中工单按钮进去的
                if (!data) {
                    this.$router.push({
                        path: "/roadSecurity/laneRouteMap",
                    })
                    return
                }
                let vehicleIndexCode = ''
                let lat = ''
                let lng = ''
                this.pList.map(t => {
                    if (t.id == data.id) {
                        vehicleIndexCode = t.inWorkVehicleList?.[0].vehicleIndexCode
                        lat = t.lat
                        lng = t.lng
                    }
                })

                this.$router.push({
                    path: "/roadSecurity/laneRouteMap",
                    query: {
                        type: this.info.type,
                        id: this.info.id,
                        status: true,
                        // 传过去给轨迹页面 用来做显示框数据
                        vehicleIndexCode,
                        lat,
                        lng
                    },


                })

            },
            async handlePoint(data) {
                console.log(data);
                this.show = false
                let res = ''
                let info = {}
                if (data.type == 1) {
                    res = await gettReportRoadInfo(data.id)
                    info.title = res.data.companyDesc + res.data.orgDesc
                    info.vehcli = res.data.patrolNub
                    info.typeName = '路网巡查'
                    info.type = data.type
                    info.statusName = res.data.statusName
                    info.usrName = res.data.patrolUserName
                    info.startTime = res.data.yksTime
                    info.startTime = res.data.yksTime
                    // console.log(res.data.childList[0]);
                    info.location = res.data?.patrolRoadName
                    info.time = [res.data.yzpTime, res.data.yksTime, res.data.xczTime, res.data.jsTime, res.data.rwjsTime][res.data.status]
                } else {
                    res = await getInfo(data.id)
                    info.title = res.data.company + res.data.orgDesc
                    info.vehcli = res.data.wreckerNumber
                    info.typeName = '清障救援'
                    info.type = data.type
                    info.statusName = res.data.statusName
                    info.usrName = res.data.personnel
                    info.startTime = res.data.yksTime
                    info.location = res.data?.nodeList[0]?.locationName
                    info.time = [res.data.ypdTime, res.data.yksTime, res.data.zyzTime, res.data.yjsTime][res.data.status]
                }
                const res2 = await getFindLatestGps(data?.inWorkVehicleList[0]?.vehicleIndexCode)
                info.id = data.id
                info.speed = res2.data[0]?.speed
                this.info = info
                setTimeout(() => {
                    this.positionx = { lat: data.lat, lng: data.lng }
                    this.show = true
                }, 0)
            },
            // 传的值是筛选数据 只做筛选
            async getData(propsObj) {
                // 自定义就都传
                let obj = {}
                if (propsObj && propsObj.timeType == 'CUSTOM') {
                    obj.timeType = propsObj.timeType
                    obj.startTime = propsObj.startTime
                    obj.endTime = propsObj.endTime
                } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                    obj.timeType = propsObj.timeType || 'MONTH'
                }

                const res = await getClaim(obj);
                this.pbcData = res.data;
                // console.log(this.pbcData);
                let arr = res.data.statOrgList.map((e) => {
                    return {
                        value: e.claimCnt,
                        name: e.orgDesc,
                    };
                });
                let total = 0;
                total = arr.reduce((t, c) => {
                    return t + c.value;
                }, 0);
                // czllChartOption.init(this.$refs["pbcChart"]);
                // czllChartOption.show(arr, "", total);
            },
            async getRoadConstructData(propsObj) {

                let obj = {}
                if (propsObj && propsObj.timeType == 'CUSTOM') {
                    obj.timeType = propsObj.timeType
                    obj.startTime = propsObj.startTime
                    obj.endTime = propsObj.endTime
                } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                    obj.timeType = propsObj.timeType || 'MONTH'
                }

                const res = await getRoadConstruct(obj);
                this.slsgData = res.data;
                let arr = res.data.statTypeList.map((e) => {
                    return {
                        value: e.totalCount,
                        name: e.type,
                    };
                });

                let total = 0;
                total = arr.reduce((t, c) => {
                    return t + c.value;
                }, 0);
                sglxChartOption.init(this.$refs["slsgChart"]);
                sglxChartOption.show(arr, 2, total);
            },
            // 传的值是筛选数据 只做筛选
            async getCountData(propsObj) {

                // 自定义就都传
                let obj = {}
                if (propsObj && propsObj.timeType == 'CUSTOM') {
                    obj.timeType = propsObj.timeType
                    obj.startTime = propsObj.startTime
                    obj.endTime = propsObj.endTime
                } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                    obj.timeType = propsObj.timeType || 'MONTH'
                }


                const res = await getCount(obj);
                this.qzinfo = res.data;
                // console.log(res.data);
                // pieChartOption.init(this.$refs["rws"]);
                // pieChartOption.show({
                //     num: res.data.ywcRwNum ? res.data.ywcRwNum : 0,
                //     color: "#3ED2B9",
                // });
                // pieChartOption.init(this.$refs["lds"]);
                // pieChartOption.show({
                //     num: res.data.ywcXjLdNum ? res.data.ywcRwNum : 0,
                //     color: "#0099FF",
                // });
                // pieChartOption.init(this.$refs["bms"]);
                // pieChartOption.show({
                //     num: res.data.ywcXjRwGsNum ? res.data.ywcXjRwGsNum : 0,
                //     color: "#CC66CC",
                // });
                let arr = res.data.companyGsGdRatioList.map((e) => {
                    return {
                        value: e.totalCount,
                        name: e.company,
                    };
                });
                let total = 0;
                total = arr.reduce((t, c) => {
                    return t + c.value;
                }, 0);
                // qzjyChartOption.init(this.$refs["qzjyChart"]);
                // qzjyChartOption.show(arr, 2, total);
                this.initQzjy()
            },
            //   初始化清障救援echarts图
            async initQzjy() {
                // console.log(this.qzinfo.qzStatTimePeriod);
                let data = this.qzinfo.qzStatTimePeriod.map(t => { return { value: t.data, name: t.name } })
                // const res = await reqGetCount(obj)
                this.qzjyEcharts = echarts.init(document.getElementById('qzjyEcharts'));
                this.qzjyEcharts.setOption({
                    tooltip: {
                        trigger: 'item'
                    },
                    legend: {
                        right: '20px',
                        top: '70px',
                        // left: 'center'
                        orient: 'vertical',
                        icon: 'circle',
                    },
                    color: ['#00A2FF', '#32C5E9', '#FFDB5C', '#FF9F7F', '#00A2FF'],
                    series: [
                        {
                            type: 'pie',
                            center: ['58%', '55%'],
                            radius: ['40%', '55%'],
                            avoidLabelOverlap: false,
                            left: '-55%',
                            // label: {
                            //     show: false,
                            //     position: 'center'
                            // },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: 16,
                                    fontWeight: 'bold'
                                }
                            },
                            // labelLine: {
                            //     show: false
                            // },
                            data: data
                        }
                    ]
                })
            },
            //     初始化配补偿情况echarts图
            async initPbc(data) {
                // const res = await getClaimTotalInfo({ year: moment(new Date()).format('YYYY') })

                // const res = await getClaimTotalInfo({ timeType: 'MONTH' })
                let right = '40px'
                const res = await getClaim(data)
                // console.log(res);
                if (res.data.statOrgList.length > 9) {
                    right = '-38px'
                }
                let res1 = []
                // let res1 = [
                //     {
                //         name:"测试公司14",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司13",
                //         value:50000
                //     },

                //     {
                //         name:"测试公司12",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司11",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司10",
                //         value:50000
                //     },

                //     {
                //         name:"测试公司9",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司8",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司7",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司6",
                //         value:50000
                //     },

                //     {
                //         name:"测试公司5",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司4",
                //         value:50000
                //     },

                //          {
                //         name:"测试公司3",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司2",
                //         value:50000
                //     },
                //     {
                //         name:"测试公司1",
                //         value:50000
                //     },


                // ]
                res.data.statOrgList.map((item) => {
                    res1.push({
                        name: item.orgDesc,
                        value: item.claimAmount
                    })
                })
                this.pbcEcharts = echarts.init(document.getElementById('pbcEcharts'));
                this.pbcEcharts.setOption({
                    tooltip: {
                        trigger: 'item'
                    },
                    legend: {
                        type: 'scroll',
                        right: '20px',
                        top: '70px',
                        // left: 'center'
                        orient: 'vertical',
                        icon: 'circle',
                        textStyle: {
                            rich: {
                                one: {
                                    width: 70,
                                    color: '#444444',
                                    // fontWeight: 'bolder'
                                },
                                two: {
                                    width: 20,
                                    color: '#666666',
                                    fontSize: 12
                                }
                            },
                        },
                        formatter: (name) => {
                            let value = null
                            res1.map((item) => {
                                if (item.name == name) value = item.value
                            })
                            return `{one|${name}}{two|${value}}`
                        }
                    },
                    color: ['#00A2FF', '#32C5E9', '#FFDB5C', '#FF9F7F', '#00A2FF', '#3ECD5A', '#09BAF8', '#19E7C5', '#D4F00F', '#F0850F', '#04F587', '#2883CA'],
                    series: [
                        {
                            type: 'pie',
                            center: ['58%', '55%'],
                            radius: ['40%', '55%'],
                            avoidLabelOverlap: false,
                            left: '-59%',
                            // label: {
                            //     show: false,
                            //     position: 'center'
                            // },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: 16,
                                    fontWeight: 'bold'
                                }
                            },
                            // labelLine: {
                            //     show: false
                            // },
                            data: res1
                        }
                    ]
                })
            }
        },
    };
</script>
<style lang="scss" scoped>
    .homepage {
        box-sizing: border-box;
        padding: 14px 14px 10px;
        font-family: Microsoft YaHei;
        font-weight: 400;

        height: 90%;
        overflow: auto;
        background-color: #eff3f6;

        .params {
            background-color: #fff;
            padding: 15px;
            margin-bottom: 15px;
        }

        .content {
            display: flex;
            justify-content: space-between;
        }


        .overlay_xx {
            margin: 4px 5px 4px 4px;
            font-size: 14px;
            width: 300px;
            background-color: #FFFFFF;
            color: #000;
            border: 2px solid #FF6000
        }

        .home_left,
        .home_right {
            width: 30%;
            // background-color: #fff;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            flex-shrink: 0;

            .card {
                width: 100%;
                background-color: #fff;
                display: flex;
                flex-direction: column;

                &:first-child {
                    //height: 500px;
                }

                &:nth-child(2) {
                    margin-top: 10px;

                    .progress-bars {
                        display: flex;
                        padding: 15px;
                        justify-content: space-between;
                        padding: 20px;


                        .current-bar {
                            width: 30%;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            font-size: 12px;
                        }
                    }
                }


                .ranking {
                    display: flex;
                    width: 100%;
                    font-size: 14px;
                    color: #333333;
                    font-weight: 600;
                    // padding-right: 25px;
                    box-sizing: border-box;


                    ul {
                        width: 30%;
                        display: flex;
                        flex-direction: column;
                        margin-right: 10px;

                        .title {
                            margin: 10px 0;
                            color: #666666;
                            position: relative;

                            &::after {
                                width: 85px;
                                height: 12px;
                                background: #C7E4FF;
                                display: block;
                                content: '';
                                position: absolute;
                                bottom: 0;
                                left: -8px;
                                opacity: .4;
                            }
                        }

                        li {
                            list-style: none;
                            display: flex;
                            white-space: nowrap;
                            line-height: 28px;

                            span {
                                margin-left: 5px;
                                color: #FF8A00;
                            }
                        }
                    }
                }



            }


        }

        .home_middle {
            padding: 10px;
            background-color: #fff;
        }

        .home {
            .car-tip {
                z-index: 999;
                left: 20px;
                top: 20px;
                position: absolute;
                font-size: 20px;
                font-weight: 900;
            }

            .btn_x {
                z-index: 999;
                position: absolute;
                right: 20px;
                bottom: 20px;
                padding: 6px 10px;
                border-radius: 3px;
                display: flex;
                justify-content: center;
                align-content: center;
                color: #fff;
                font-size: 14px;
                background: linear-gradient(to right, #AE2FE1, #034DFE);
                cursor: pointer;
            }

            .border1 {
                box-sizing: border-box;
                //width: 500px;
                height: 20.5%;
                background: #ffffff;
                border: 1px solid #e4e4e4;
                border-radius: 3px;
                margin-bottom: 16px;
                // padding: 16px 27px;
                color: #444444;

                &:last-child {
                    margin-bottom: 0;
                }

                .title {
                    display: flex;
                    align-items: center;
                    padding: 16px 27px 6px;

                    .line {
                        width: 5px;
                        height: 14px;
                        background: #2e74ee;
                        border-radius: 2px;
                    }

                    .title_name {
                        font-size: 16px;
                        color: #1d6dd9;
                        line-height: 22px;
                        margin-left: 6px;
                    }
                }

                .kilometer {
                    padding: 26px 27px 16px;

                    span {
                        font-size: 36px;
                        margin-right: 6px;
                    }
                }

                .mileageCompleted {
                    padding: 0 27px;
                    font-size: 14px;

                    .right {
                        margin-left: 30px;

                        .percentage {
                            color: #ec4141;
                        }
                    }
                }
            }

            .border2 {
                height: 25%;

                .content {
                    display: flex;
                    justify-content: space-between;

                    .c_left {
                        flex: 1;
                        box-sizing: border-box;
                        height: 120px;
                        display: flex;
                        flex-direction: column;
                        justify-content: space-between;
                        align-items: center;
                        margin-top: 20px;
                        text-align: center;

                        span {
                            font-size: 14px;
                        }

                        .num {
                            margin-top: 10px;

                            span {
                                color: #fd3000;
                                font-size: 30px;
                                margin-right: 8px;
                            }
                        }

                        .banjie {
                            font-size: 14px;
                            color: #222222;
                            margin-bottom: 10px;
                        }
                    }

                    .c_right {
                        text-align: center;
                        border-left: 1px solid #e4e4e4;

                        .money {
                            color: #222222;
                            font-size: 14px;
                            margin-top: 6px;

                            .money_num {
                                color: #ff4800;
                            }
                        }
                    }
                }
            }
        }

        .home_right {
            .pieList {
                display: flex;
                padding: 10px 0;
                text-align: center;
                justify-content: space-around;

                .pie_item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;

                    .text {
                        font-size: 12px;
                        color: #333333;
                        margin-top: 6px;
                    }
                }
            }
        }
    }
</style>