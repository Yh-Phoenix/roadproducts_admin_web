<template>
    <div class="homepage">

        <div class="params">
            <el-form :inline="true" :model="formInline">
                <el-row>

                    <el-col :span="5" v-if="isPower">
                        <el-form-item label-width="100px" label="公司类型" prop="companyType">
                            <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                placeholder="选择公司">
                                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="5">
                        <el-form-item label="所属公司">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="14">

                        <ParamsCard @parentQueryFn="filterQueryFn"></ParamsCard>
                    </el-col>

                </el-row>
            </el-form>





        </div>

        <div class="content">


            <div class="home home_left">
                <div class="left-top" v-loading="roadLoading">
                    <HeaderTitle title="路网巡查" />
                    <div class="road-top">
                        <div class="roadTop_one">
                            <p class="roadTop_p">{{ roadData.totalCnt | formatNum }}</p>
                            <span class="roadTop_span">签发任务总次数</span>
                        </div>
                        <div class="roadTop_one roadTop_two">
                            <p class="roadTop_p">{{ roadData.completedCnt | formatNum }}</p>
                            <span class="roadTop_span">已完成次数</span>
                        </div>
                        <div class="roadTop_three">
                            <div style="margin-right: 6px;">
                                <p class="roadTop_p">{{ roadData.completedRate }}%</p>
                                <span class="roadTop_span">完成率</span>
                            </div>
                            <el-progress type="circle" :percentage="roadData.completedRate ? roadData.completedRate * 1 : 0"
                                :show-text=false color="#14C9C9" :stroke-width="7" :width="50"></el-progress>
                        </div>
                    </div>
                    <div class="road-middle" id="road-middle">
                    </div>
                    <div class="road-bottom">
                        <img src="@/assets/alarm.png" alt="">
                        <p class="first-p">完成总里程</p>
                        <p class="second-p">{{ roadData.completedMile | formatNum }}</p>
                        <p class="first-p">公里</p>
                    </div>
                </div>
                <div class="left-bottom" v-loading="clearLoading">
                    <HeaderTitle title="清障救援" />
                    <div class="clear-top">
                        <div class="clearTop_one">
                            <span class="clearTop_span">总次数(次)</span>
                            <p class="clearTop_p">{{ qzData.totalCnt | formatNum }}</p>
                            <!-- <div style="background-color: #FFF6F6;color: #FF2E2E;" class="clearTop-div">同比：{{ qzData.cntYoy }}% <i
                                    class="el-icon-top"></i></div> -->
                            <div class="clearTop-div"></div>
                        </div>
                        <div class="clearTop_one clearTop_two">
                            <span class="clearTop_span">总金额(元)</span>
                            <p class="clearTop_p">{{ qzData.totalAmt | formatNum }}</p>
                            <!-- <div style="background-color: #F7FFF9;color: #1AB74A;" class="clearTop-div">同比：{{qzData.amtYoy}}% <i
                                    class="el-icon-bottom"></i></div> -->
                            <div class="clearTop-div"></div>
                        </div>
                        <div class="clearTop_one clearTop_three">
                            <span class="clearTop_span">平均完成时间</span>
                            <p class="clearTop_p">{{ qzData.avgCompletionTime }}分钟</p>
                            <div class="clearTop-div"></div>
                        </div>
                    </div>
                    <div class="clear-middle">
                        <p class="title-p">服务指标</p>
                        <div class="clearMiddle-div">
                            <div class="rate-div">
                                <p class="rate-p">10分钟出发率</p>
                                <el-progress type="circle"
                                    :percentage="qzData.within10MinutesSetOut ? qzData.within10MinutesSetOut * 1 : 0"
                                    color="#165DFF" :stroke-width="7" :width="60"></el-progress>
                            </div>
                            <div class="rate-div">
                                <p class="rate-p">40分钟到达率</p>
                                <el-progress type="circle"
                                    :percentage="qzData.within30To40MinutesReach ? qzData.within30To40MinutesReach * 1 : 0"
                                    color="#14C9C9" :stroke-width="7" :width="60"></el-progress>
                            </div>
                        </div>
                    </div>
                    <div class="clear-bottom">
                        <p class="title-p">清障救援事故类型占比</p>
                        <div class="bottom-echarts" id="bottom-echarts" style="width: 100%; height: 80%;"></div>
                    </div>
                </div>
            </div>


            <div class="home home_middle" style="margin: 0 15px;position: relative;width: 38%">
                <div class="car-tip">
                    <div class="tip-road">在线巡查车辆：<p class="tip-p">{{ roadNum || 0 }}</p>
                    </div>
                    <div class="tip-road tip-clear">在线清障车辆：<p class="tip-p">{{ clearNum || 0 }}</p>
                    </div>
                </div>
                <div class="btn_x" @click="toLaneRouteMap()">
                    查看进行中工单
                </div>
                <baidu-map class="map" style="width: 100%; height: 93%" :zoom="8" :min-zoom='7.5' :scroll-wheel-zoom="true"
                    :double-click-zoom="false" center="太原">
                    <bm-boundary name="山西省" :strokeWeight="2" strokeColor="#0036FF" fillColor="#D9E5FB"
                        :fillOpacity="0.5"></bm-boundary>
                    <bm-marker v-for="(item, index) in pList" :position="item"
                        :icon="{ url: item.imgUrl, size: { width: 60, height: 40 } }" :key="index"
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
                            <div style="padding:0 12px;text-align:left;" v-if="info.type == 1"><i
                                    class='el-icon-caret-right'></i>时间：{{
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
                <div class="right-top" v-loading="pbcLoading">
                    <HeaderTitle title="路产赔补偿" />
                    <div class="pbc-top">
                        <div class="pbcTop_one">
                            <span class="pbcTop_span">处理总次数(次)</span>
                            <p class="pbcTop_p">{{ newPbcData.totalCnt | formatNum }}</p>
                            <!-- <div style="background-color: #FFF6F6;color: #FF2E2E;" class="pbcTop-div">同比：{{newPbcData.cntYoy}}% <i
                                    class="el-icon-top"></i></div> -->
                            <div class="pbcTop-div"></div>
                        </div>
                        <div class="pbcTop_one pbcTop_two">
                            <span class="pbcTop_span">应收总金额(元)</span>
                            <p class="pbcTop_p">{{ newPbcData.totalAmt | formatNum }}</p>
                            <!-- <div style="background-color: #F7FFF9;color: #1AB74A;" class="pbcTop-div">同比：93.21% <i
                                    class="el-icon-bottom"></i></div> -->
                            <div class="pbcTop-div"></div>
                        </div>
                        <div class="pbcTop_one pbcTop_three">
                            <span class="pbcTop_span">实收总金额(元)</span>
                            <p class="pbcTop_p">{{ newPbcData.receivedAmount | formatNum }}</p>
                            <!-- <div style="background-color: #F7FFF9;color: #1AB74A;" class="pbcTop-div">同比：93.21% <i
                                    class="el-icon-bottom"></i></div> -->
                            <div class="pbcTop-div"></div>
                        </div>
                    </div>
                    <div class="pbc-bottom">
                        <div class="pbc-echarts" id="pbc-echarts" style="width: 100%; height: 100%;"></div>
                        <!-- <div class="pbcBottom-left">
                            
                            <div class="pbc_most">
                                <p class="pbc_p">{{ newPbcData.maxCntCompany||'-' }}</p>
                                <span class="pbc_span">路赔事件最多的公司</span>
                            </div>
                            <div class="pbc_roadMost">
                                <p class="pbc_p">{{ newPbcData.maxAmount ||0}}(元)</p>
                                <span class="pbc_span">最大路赔金额</span>
                            </div>
                        </div>
                        <div class="pbcBottom-right">
                            <div class="pbc_money">
                                <p class="pbc_p">{{ newPbcData.maxCntRoad||'-' }}</p>
                                <span class="pbc_span">路赔事件最多的路段</span>
                            </div>
                            <div class="pbc_mostMoney">
                                <p class="pbc_p">{{ newPbcData.maxAmountCompany||'-' }}</p>
                                <span class="pbc_span">路赔总金额最大的公司</span>
                            </div>
                        </div> -->
                    </div>
                </div>
                <div class="right-middle" v-loading="pbcTableLoading">
                    <HeaderTitle title="路产赔补偿统计排行" />
                    <AnaysisTable :tableHeader="tableHeader" :tableData="tableData" style="margin-top:10px;height:80%" />
                    <div class="pbc_Statistics">
                        <div class="statistics_num" :class="{ 'ispbcNum': isNum }" @click="changePbcTable('num')">总次数</div>
                        <div class="statistics_num statistics_money" :class="{ 'ispbcNum': !isNum }"
                            @click="changePbcTable()">
                            总金额</div>
                    </div>
                </div>
                <div class="right-bottom" v-loading="slsgLoading">
                    <HeaderTitle title="涉路施工" />
                    <div class="road_construction">
                        <div class="roadconstruction_left">
                            <div class="roadconstruction_total">
                                <div class="total_one">
                                    <span class="total_span">总次数(次)</span>
                                    <p class="total_p">{{ slsgData.totalCnt | formatNum }}</p>
                                    <!-- <div style="background-color: #FFF6F6;color: #FF2E2E;" class="total-div">同比：{{slsgData.cntYoy}}% <i
                                            class="el-icon-top"></i></div> -->
                                </div>
                                <!-- <div class="total_one total_two">
                                    <span class="total_span">应收总金额(万元)</span>
                                    <p class="total_p">{{ slsgData.totalAmt | formatNum}}</p>
                                    <div style="background-color: #F7FFF9;color: #1AB74A;" class="total-div">同比：{{slsgData.amtYoy}}% <i
                                            class="el-icon-bottom"></i></div>
                                    <div class="total-div"></div>
                                </div> -->
                            </div>
                            <p class="roadRight_p">项目类型占比</p>
                            <div class='roadRight_left_echarts' id="roadRight_left_echarts"></div>
                            <!-- <div class="roadconstruction_total roadconstruction_most">
                                <div class="total_one">
                                    <span class="total_span">项目类型最多</span>
                                    <p class="total_p">{{ slsgData.maxTypeName }}</p>
                                    <p class="total_p" style="margin:0">{{ slsgData.maxTypeCnt||0 }}起</p>
                                </div>
                                <div class="total_one total_two">
                                    <span class="total_span">涉路施工最多</span>
                                    <p class="total_p">{{ slsgData.maxCntCompany }}</p>
                                    <p class="total_p" style="margin:0">{{ slsgData.maxCnt||0 }}起</p>
                                </div>
                            </div> -->
                        </div>
                        <div class="roadconstruction_right">
                            <div class="total_one total_two">
                                <span class="total_span">应收总金额(万元)</span>
                                <p class="total_p">{{ slsgData.totalAmt | formatNum }}</p>
                                <!-- <div style="background-color: #F7FFF9;color: #1AB74A;" class="total-div">同比：{{slsgData.amtYoy}}% <i
                                            class="el-icon-bottom"></i></div> -->
                            </div>
                            <p class="roadRight_p">许可办理情况</p>
                            <div class='roadRight_echarts' id="roadRight_echarts"></div>
                        </div>
                    </div>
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
import HeaderTitle from '@/components/HeaderTitle'
import {
    getClaim,
    getRoadConstruct,
    getCount,
    getInWorkVehicleList,
    getFindLatestGps,
    setGpsList,
    xcTotal,
    qzTotal,
    lpTotal,
    pbTotal,
    slTotal,
} from "@/api/home.js";
import { getDeptList, getDeptListByUser } from '@/api/common.js'
import { getInfo, reqGetCount } from '@/api/clearanceRescue/index.js'
import { gettReportRoadInfo } from '@/api/roadSecurity/index.js'
import moment from "moment";
import Cookies from "js-cookie";
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import AnaysisTable from '@/components/AnaysisTable'
export default {
    components: { VideoPreview, MyOverlay, HomeCard, ParamsCard, HeaderTitle, AnaysisTable },
    data() {
        return {
            isPower: false,
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                orgId: '', //中队id
            },
            //公司类型数据 
            companyTypeList: null,
            // 部门列表
            depList: [],
            // 查询参数
            params: {},
            clearLoading: false,
            roadLoading: false,
            slsgLoading: false,
            pbcLoading: false,
            pbcTableLoading: false,
            // 赔补偿统计是否是总次数
            isNum: true,
            // 赔补偿统计表头
            tableHeader: ['排名', '公司', '总次数(次)'],
            // 赔补偿统计数据
            tableData: [],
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
            // 清障数据
            qzData: {},
            // 路网数据
            roadData: {},
            // 赔补偿数据
            newPbcData: {},
            // 赔补偿列表数据
            newPbcTableData: {},
            pbcData: {},
            // 涉路施工数据
            slsgData: {},
            latArr: [],
            roadEcharts: null,
            qzjyEcharts: null,
            slsgEcharts: null,
            slsgLeftEcharts: null,
            pbcEcharts: null,
            // 筛选类型
            // timeType: ''
        };
    },
    mounted() {
        // this.getData();
        // this.getCountData();
        this.getinWorkOrderData()
        this.getRoadPie()
        this.getClearPie()
        this.getRoadconstructionPie()
        this.getPbcData()
        this.getPbcTableData()
        // 获取公司类型
        this.getDptData()

        // this.webSocketFn()

        let flag = [100, 101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
        if (flag == -1) {
            this.isPower = true
            return
        }
        getDeptListByUser().then(
            res => {
                this.depList = res.data
            }
        )
    },
    destroyed() {
        clearInterval(this.timer)
    },
    methods: {

        webSocketFn() {
            let token = Cookies.get('Admin-Token')
            // let url = `${process.env.VUE_APP_BASE_API}/ws-connect?Authorization=Bearer ${token}`
            let url = `wss://sxlc.yicheyilu.com:1181/prod-api/ws-connect?Authorization=Bearer ${token}`

            console.log(url);

            let ws = new WebSocket(url);
            console.log(ws);
            ws.onmessage = (evt => {
                if (evt.data) {
                    console.log(evt);
                    console.log(JSON.parse(evt.data));
                }
            })


        },

        async getDptData() {
            const res = await getDeptList({ parentId: 100, status: 0 })
            this.companyTypeList = res.data
        },
        // 赔补偿表格改变
        changePbcTable(e) {
            if (e == 'num') {
                this.isNum = true
                this.tableHeader = ['排名', '公司', '总次数(次)']
                this.getPbcTableData(this.params)
            } else {
                this.isNum = false
                this.tableHeader = ['排名', '公司', '总金额(元)']
                this.getPbcTableData(this.params, 'money')
            }
        },
        // 清障救援数据和事故类型饼图
        async getClearPie(data = {}) {
            this.clearLoading = true
            const res = await qzTotal(data)
            this.qzData = res.data
            let pieData = res.data.typeList.map((item) => {
                item.value = item.data
                return item
            })
            this.qzjyEcharts = echarts.init(document.getElementById('bottom-echarts'));
            this.qzjyEcharts.setOption({
                color: ['#2F7EF5', '#FAC858', '#FA9466', '#14C9C9'],
                legend: {
                    orient: 'vertical',
                    top: '10%',
                    right: '4%',
                    selectedMode: false,
                    icon: 'circle',
                    formatter: (data) => {
                        let res1 = pieData.filter((v) => v.name == data);
                        let p = res1[0] || {}
                        return `${data}    ${p.value}次 (${p.ext1}%)`
                    },
                },
                series: [
                    {
                        type: 'pie',
                        center: ['30%', '50%'],
                        radius: '80%',
                        data: pieData,      
                        label: {
                            show: false,
                        },
                    }
                ]
            })
            this.clearLoading = false
        },
        // 路网巡查数据和饼图
        async getRoadPie(data = {}) {
            this.roadLoading = true
            const res = await xcTotal(data)
            this.roadData = res.data
            this.roadEcharts = echarts.init(document.getElementById('road-middle'));
            this.roadEcharts.setOption({
                color: ['#2F7EF5', '#FA9466'],
                series: [
                    {
                        type: 'pie',
                        center: ['70%', '50%'],
                        radius: ['38%', '52%'],
                        avoidLabelOverlap: false,
                        left: '-55%',
                        emphasis: {
                            label: {
                                show: true,
                                fontSize: 16,
                                fontWeight: 'bold'
                            }
                        },
                        label: {
                            formatter: '{time|{b}}\n\n{time|{c} 次} {time|{d}%}',
                            rich: {
                                time: {
                                    fontSize: 14,
                                    color: '#1D2129',
                                }
                            }
                        },
                        data: [
                            { value: this.roadData.normalCnt, name: '未发现问题巡查次数' },
                            { value: this.roadData.abnormalCnt, name: '发现问题巡查次数' },
                        ]
                    }
                ]
            })
            this.roadLoading = false
        },
        // 路产赔补偿数据
        async getPbcData(data = {}) {
            this.pbcLoading = true
            const res = await lpTotal(data)
            let pieData = res.data.typeRatioList
            if (pieData.length > 0) {
                pieData.forEach((item) => {
                    item.value = item.data
                })
            }
            this.newPbcData = res.data
            this.pbcEcharts = echarts.init(document.getElementById('pbc-echarts'));
            this.pbcEcharts.setOption({
                color: ['#2F7EF5', '#FAC858', '#14C9C9', '#FAC858', '#FA9466', '#FF6C76'],
                legend: {
                    // type: 'scroll', // 设置图例类型为滚动
                    orient: 'vertical',
                    top: '10%',
                    right: '0',
                    icon: 'circle',
                    selectedMode: false,
                    formatter: (data) => {
                        let res1 = pieData.filter((v) => v.name == data);
                        let p = res1[0] || {}
                        return `${data}  ${p.data}次 (${p.ratio}%)`
                    },
                },
                series: [
                    {
                        type: 'pie',
                        center: ['20%', '50%'],
                        radius: '80%',
                        data: pieData,
                        label: {
                            show: false,
                        },
                    }
                ]
            })
            this.pbcLoading = false
        },
        // 赔补偿列表数据
        async getPbcTableData(data = {}, type) {
            this.pbcTableLoading = true
            if (type == 'money') {
                const res = await pbTotal({ ...data, orderByColumn: 'totalMoney' })
                if (res.data.length > 0) {
                    res.data.forEach((item) => {
                        item.name = item.orgName
                        item.value = item.totalMoney
                    })
                    this.tableData = res.data
                }
            } else {
                const res = await pbTotal({ ...data, orderByColumn: 'totalNumber' })
                if (res.data.length > 0) {
                    res.data.forEach((item) => {
                        item.name = item.orgName
                        item.value = item.totalNumber
                    })
                    this.tableData = res.data
                }
            }
            this.pbcTableLoading = false
        },
        // 涉路施工数据和饼图
        async getRoadconstructionPie(data = {}) {
            this.slsgLoading = true
            const res = await slTotal(data)
            this.slsgData = res.data
            let pieData = [
                { value: this.slsgData.processedCnt, name: '已办理' },
                { value: this.slsgData.processingCnt, name: '办理中' },
            ]
            let pieleftData = res.data.typeRatioList
            if (pieleftData.length > 0) {
                pieleftData.forEach((item) => {
                    item.value = item.data
                })
            }
            this.slsgEcharts = echarts.init(document.getElementById('roadRight_echarts'));
            this.slsgEcharts.setOption({
                color: ['#2F7EF5', '#FAC858'],
                legend: {
                    orient: 'vertical',
                    bottom: '4%',
                    right: '20%',
                    selectedMode: false,
                    formatter: (data) => {
                        let res1 = pieData.filter((v) => v.name == data);
                        let p = res1[0] || {}
                        return `${data}   ${p.value}次`
                    },

                },
                series: [
                    {
                        type: 'pie',
                        center: ['70%', '30%'],
                        radius: ['40%', '50%'],
                        avoidLabelOverlap: false,
                        left: '-55%',
                        emphasis: {
                            label: {
                                show: false,
                                fontSize: 16,
                                fontWeight: 'bold'
                            }
                        },
                        label: {
                            show: false,
                        },
                        data: pieData
                    }
                ]
            })
            this.slsgLeftEcharts = echarts.init(document.getElementById('roadRight_left_echarts'));
            this.slsgLeftEcharts.setOption({
                color: ['#2F7EF5', '#FAC858', '#14C9C9', '#FAC858', '#FA9466', '#FF6C76'],
                legend: {
                    // orient: 'vertical',
                    bottom: '4%',
                    right: '20%',
                    selectedMode: false,
                    formatter: (data) => {
                        return data
                    },

                },
                series: [
                    {
                        type: 'pie',
                        center: ['70%', '30%'],
                        radius: ['40%', '50%'],
                        avoidLabelOverlap: false,
                        left: '-55%',
                        emphasis: {
                            label: {
                                show: false,
                                fontSize: 16,
                                fontWeight: 'bold'
                            }
                        },
                        label: {
                            show: false,
                        },
                        data: pieleftData
                    }
                ]
            })
            this.slsgLoading = false
        },
        // 条件筛选查询
        filterQueryFn(propsObj) {
            if(propsObj.startTime){
                propsObj.beginTime = propsObj.startTime+' 00:00:00'
                propsObj.endTime = propsObj.endTime+' 23:59:59'
            }
            propsObj.companyType = this.formInline.companyType == 102 ? 2 : this.formInline.companyType == 101 ? 1 : '';
            propsObj = { ...this.formInline, ...propsObj }
            this.params = propsObj
            // this.getData(propsObj);
            // this.getCountData(propsObj);
            this.getRoadPie(propsObj)
            this.getClearPie(propsObj)
            this.getRoadconstructionPie(propsObj)
            this.getPbcData(propsObj)
            this.getPbcTableData(propsObj)
        },
        // 公司类型选择方法
        async selectOrgType(v) {
            this.formInline.companyId = null
            const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
            this.depList = data;
        },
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
            this.pList.forEach(e => {
                if (e.type == 1) {
                    e.imgUrl = require('@/assets/roadCar.png');
                }
                if (e.type == 2) {
                    e.imgUrl = require('@/assets/clearCar.png');
                }
            })
            // this.setGpsListData(arr)
        },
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
        },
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
        height: 812px;
        width: 30%;
        // background-color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex-shrink: 0;

        .left-top {
            height: 49%;
            background-color: #fff;

            .road-top {

                padding: 20px 20px 0 20px;
                display: flex;
                justify-content: space-between;

                .roadTop_p {
                    margin: 0;
                    font-weight: 700;
                    color: #222222;
                    height: 29px;
                }

                .roadTop_span {
                    font-weight: 400;
                    color: #666666;
                    font-size: 16px;
                }

                .roadTop_one {
                    width: 32%;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                }

                .roadTop_two {
                    position: relative;

                    &::before {
                        content: '';
                        position: absolute;
                        left: 0;
                        width: 1px;
                        height: 50%;
                        background-color: #D8D8D8;
                    }

                    &::after {
                        content: '';
                        position: absolute;
                        right: 0;
                        width: 1px;
                        height: 50%;
                        background-color: #D8D8D8;
                    }
                }

                .roadTop_three {
                    display: flex;
                    align-items: center;
                }
            }

            .road-middle {
                width: 86%;
                height: 41%;
                background: #F9F9F9;
                box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.1);
                border-radius: 6px 6px 6px 6px;
                opacity: 1;
                margin: 20px auto;
                position: relative;

                &::before {
                    content: "";
                    position: absolute;
                    top: -15px;
                    left: 53%;
                    transform: translateX(-50%);
                    border-bottom: 20px solid #F9F9F9;
                    border-left: 20px solid transparent;
                    border-right: 20px solid transparent;
                }
            }

            .road-bottom {
                width: 86%;
                height: 20%;
                background: #EAFAF8;
                border-radius: 4px 4px 4px 4px;
                opacity: 1;
                margin: 0 auto;
                display: flex;
                align-items: center;
                padding: 0 40px;

                .first-p {
                    margin: 0 14px;
                    font-weight: 400;
                    color: #666666;
                    font-size: 16px;
                }

                .second-p {
                    margin: 0;
                    font-weight: 700;
                    color: #222222;
                }
            }
        }

        .left-bottom {
            height: 49%;
            background-color: #fff;

            .clear-top {
                padding: 10px 20px 0 20px;
                display: flex;
                justify-content: space-between;

                .clearTop_one {
                    width: 33%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;

                    .clearTop_p {
                        font-size: 20px;
                        font-weight: 700;
                        color: #222222;
                        margin: 12px 0;
                    }

                    .clearTop_span {
                        font-weight: 400;
                        color: #666666;
                        font-size: 16px;
                    }

                    .clearTop-div {
                        border-radius: 255px 255px 255px 255px;
                        opacity: 1;
                        width: 104px;
                        height: 28px;
                        font-size: 12px;
                        font-weight: 400;
                        text-align: center;
                        line-height: 28px;
                    }
                }
            }

            .clear-middle {
                width: 86%;
                margin: 10px auto;
                height: 24%;

                .title-p {
                    font-size: 14px;
                    font-weight: 700;
                    color: #222222;
                    margin: 7px 0;
                }

                .clearMiddle-div {
                    height: 70%;
                    margin-top: 7px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;

                    .rate-div {
                        display: flex;
                        align-items: center;
                        height: 90%;
                        width: 48%;
                        background: #F9F9F9;
                        box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.1);
                        border-radius: 4px 4px 4px 4px;
                        opacity: 1;

                        .rate-p {
                            margin: 0 15px;
                            font-size: 16px;
                            font-weight: 400;
                            color: #1D2129;
                        }

                        .el-progress--circle>>>.el-progress__text {
                            font-size: 16px !important;
                        }
                    }
                }
            }

            .clear-bottom {
                width: 86%;
                margin: 0 auto;
                height: 34%;

                .title-p {
                    font-size: 14px;
                    font-weight: 700;
                    color: #222222;
                    margin: 7px 0;
                }
            }
        }
    }

    .home_middle {
        height: 812px;
        padding: 10px;
        background-color: #fff;
    }

    .home {
        .car-tip {
            margin-bottom: 10px;
            display: flex;
            background: #F9F9F9;
            border-radius: 4px 4px 4px 4px;
            opacity: 1;
            width: 100%;
            z-index: 999;
            font-size: 20px;
            font-weight: 900;
            height: 48px;

            .tip-road {
                position: relative;
                width: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                font-weight: 400;
                color: #1AB74A;

                &::before {
                    content: "";
                    width: 8px;
                    height: 8px;
                    background: #1AB74A;
                    opacity: 1;
                    position: absolute;
                    left: 70px;
                    top: 46%;
                    border-radius: 50%;
                }
            }

            .tip-clear {
                color: #E22F2F;

                &::before {
                    background: #E22F2F;
                }

                &::after {
                    content: "";
                    width: 2px;
                    height: 50%;
                    background-color: #D8D8D8;
                    opacity: 1;
                    position: absolute;
                    left: 0;
                }
            }

            .tip-p {
                font-weight: 700;
                font-size: 20px;
                margin: 0;
            }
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
        .right-top {
            height: 32%;
            background-color: #fff;

            .pbc-top {
                width: 92%;
                background: #F3F7FE;
                box-shadow: 0px 0px 6px 0px rgba(47, 126, 245, 0.3);
                border-radius: 6px 6px 6px 6px;
                margin: 10px auto;
                margin-bottom: 0;
                display: flex;
                justify-content: space-between;
                padding: 6px 0;

                .pbcTop_one {
                    width: 33%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;

                    .pbcTop_p {
                        font-size: 20px;
                        font-weight: 700;
                        color: #222222;
                        margin: 6px 0;
                    }

                    .pbcTop_span {
                        font-weight: 400;
                        color: #666666;
                        font-size: 16px;
                    }

                    .pbcTop-div {
                        border-radius: 255px 255px 255px 255px;
                        opacity: 1;
                        width: 104px;
                        height: 28px;
                        font-size: 12px;
                        font-weight: 400;
                        text-align: center;
                        line-height: 28px;
                    }
                }

                .pbcTop_two {
                    position: relative;

                    &::before {
                        content: '';
                        position: absolute;
                        left: 0;
                        width: 1px;
                        height: 35%;
                        background-color: #D8D8D8;
                    }

                    &::after {
                        content: '';
                        position: absolute;
                        right: 0;
                        width: 1px;
                        height: 35%;
                        background-color: #D8D8D8;
                    }
                }
            }

            .pbc-bottom {
                width: 100%;
                display: flex;
                height: 45%;
                margin: 0 auto;

                .pbcBottom-left {
                    width: 50%;
                    padding-left: 40px;
                }

                .pbcBottom-right {
                    width: 50%;
                    padding-left: 40px;
                }

                .pbc_p {
                    margin: 6px 0;
                    font-size: 16px;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 700;
                }

                .pbc_span {
                    font-size: 16px;
                    color: #666666;
                    font-weight: 400;
                }
            }
        }

        .right-middle {
            position: relative;
            height: 25%;
            background-color: #fff;

            .pbc_Statistics {
                position: absolute;
                top: 5px;
                right: 12px;
                width: 124px;
                height: 30px;
                background: #F2F3F8;
                opacity: 1;
                display: flex;
                align-items: center;
                justify-content: center;

                .statistics_num {
                    height: 26px;
                    line-height: 28px;
                    padding: 0 8px;
                    width: 50%;
                    font-size: 14px;
                    font-weight: 500;
                    margin: 2px;
                    cursor: pointer;
                }

                .ispbcNum {
                    background: #FFFFFF;
                    color: #1664FF;
                }
            }
        }

        .right-bottom {
            height: 40%;
            background-color: #fff;

            .road_construction {
                padding: 10px 0;
                width: 92%;
                height: 80%;
                margin: 0 auto;
                display: flex;

                .roadconstruction_left {
                    width: 50%;
                    height: 100%;

                    .roadconstruction_total {
                        display: flex;
                        justify-content: center;
                        align-items: center;

                        .total_one {
                            // width: 45%;
                            display: flex;
                            flex-direction: column;
                            align-items: center;

                            .total_p {
                                font-size: 16px;
                                font-weight: 700;
                                color: #222222;
                                margin: 6px 0;
                            }

                            .total_span {
                                font-weight: 400;
                                color: #666666;
                                font-size: 16px;
                            }

                            .total-div {
                                border-radius: 255px 255px 255px 255px;
                                opacity: 1;
                                width: 104px;
                                height: 28px;
                                font-size: 12px;
                                font-weight: 400;
                                text-align: center;
                                line-height: 28px;
                            }
                        }
                    }

                    .roadRight_left_echarts {
                        height: 80%;
                    }

                    .roadconstruction_most {
                        margin-top: 28px;
                    }

                    .roadRight_p {
                        margin: 0;
                        text-align: center;
                        font-size: 14px;
                        font-weight: 700;
                        color: #222222;
                    }
                }

                .roadconstruction_right {
                    width: 50%;
                    height: 100%;

                    .total_one {
                        display: flex;
                        flex-direction: column;
                        align-items: center;

                        .total_p {
                            font-size: 16px;
                            font-weight: 700;
                            color: #222222;
                            margin: 6px 0;
                        }

                        .total_span {
                            font-weight: 400;
                            color: #666666;
                            font-size: 16px;
                        }

                        .total-div {
                            border-radius: 255px 255px 255px 255px;
                            opacity: 1;
                            width: 104px;
                            height: 28px;
                            font-size: 12px;
                            font-weight: 400;
                            text-align: center;
                            line-height: 28px;
                        }
                    }

                    .roadRight_p {
                        margin: 0;
                        text-align: center;
                        font-size: 14px;
                        font-weight: 700;
                        color: #222222;
                    }

                    .roadRight_echarts {
                        height: 80%;
                    }
                }
            }
        }
    }

    ::v-deep .el-progress__text {
        font-size: 10px !important;
        font-weight: bold !important;
        color: #1D2129 !important;
    }

    ::v-deep .el-form-item {
        margin-bottom: 0;
    }
}
</style>