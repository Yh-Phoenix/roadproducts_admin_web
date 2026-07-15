<!-- 路网巡查分析 (24-08-22新分析页)-->
<template>
    <div class="app-container">

        <div class="params">

            <el-form :inline="true" :model="formInline">
                <el-row>

                    <el-col :span="3" v-if="isPower">
                        <el-form-item label-width="100px" label="" prop="companyType">
                            <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                placeholder="请选择公司类型">
                                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="3">
                        <el-form-item label="">
                            <el-select v-model="formInline.companyId" clearable placeholder="请所属选择公司"
                                @change="selectcompany">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="3">
                        <el-form-item label="">
                            <el-cascader v-model="formInline.deptId" placeholder="请选择部门名称" popper-class="cascader"
                                ref="cascader" :key="cascaderKey" :options="deptmentList"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="14">

                        <ParamsCard @parentQueryFn="getData" :timeType="1"></ParamsCard>
                    </el-col>

                </el-row>
                <el-row>
                    <el-col>
                        <span class="order_type">工单类型</span>
                        <el-button :type="!formInline.patrolType ? 'primary' : ''" size="small"
                            @click="changeDeal('')">全部</el-button>
                        <el-button :type="formInline.patrolType.split(',').includes('0') ? 'primary' : ''" size="small"
                            @click="changeDeal('0')">常规巡查</el-button>
                        <el-button :type="formInline.patrolType.split(',').includes('2') ? 'primary' : ''" size="small"
                            @click="changeDeal('2')">专项巡查</el-button>
                        <el-button :type="formInline.patrolType.split(',').includes('1') ? 'primary' : ''" size="small"
                            @click="changeDeal('1')">机动巡查</el-button>
                        <el-button :type="formInline.patrolType.split(',').includes('3') ? 'primary' : ''" size="small"
                            @click="changeDeal('3')">调度巡查</el-button>
                    </el-col>
                </el-row>
            </el-form>
        </div>
        <div class="top">
            <!-- 路网巡查基本情况 -->
            <div class="top_left">
                <div class="c_header">
                    <HeaderTitle title="路网巡查基本情况"></HeaderTitle>
                    <span class="c_h_look" @click="lookBaseData">查看详情</span>
                </div>
                <div class="t_l_box">
                    <div class="t_l_b_one t_l_b_two">
                        <div class="little_title">调度任务信息</div>
                        <div class="dispatch_Order">
                            <div class="d_o_box">
                                <h4 style="margin: 0;">总调度任务数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.ddCount ||
                0 }}</span>个</div>
                                <div class="num_box">同比：<span class="num_compare"
                                        :style="{ color: baseData.ddCountYOY > 0 ? 'red' : 'green' }">{{ baseData.ddCountYOY
                || 0 }}%
                                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                            v-if="baseData.ddCountYOY > 0" />
                                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                            v-else />
                                    </span></div>
                                <div class="num_box">环比：<span class="num_compare"
                                        :style="{ color: baseData.ddCountMOM > 0 ? 'red' : 'green' }">{{ baseData.ddCountMOM
                || 0 }}%
                                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                            v-if="baseData.ddCountMOM > 0" />
                                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                            v-else />
                                    </span></div>
                            </div>
                            <div class="d_o_box">
                                <h4 style="margin: 0;">调度巡查总工单数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.ddXcCount
                || 0 }}</span>个</div>
                                <div class="num_box">同比：<span class="num_compare"
                                        :style="{ color: baseData.ddXcCountYOY > 0 ? 'red' : 'green' }">{{ baseData.ddXcCountYOY ||
                0 }}%
                                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                            v-if="baseData.ddXcCountYOY > 0" />
                                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                            v-else />
                                    </span></div>
                                <div class="num_box">环比：<span class="num_compare"
                                        :style="{ color: baseData.ddXcCountMOM > 0 ? 'red' : 'green' }">{{ baseData.ddXcCountMOM ||
                0 }}%
                                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                            v-if="baseData.ddXcCountMOM > 0" />
                                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                            v-else />

                                    </span></div>
                            </div>
                        </div>
                        <div class="dispatch_Num">
                            <div class="arrow"></div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">未完结调度巡查工单数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{
                baseData.ddXcWwjCount || 0 }}</span>个</div>
                            </div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">已完结调度巡查工单数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{
                baseData.ddXcYwjCount || 0 }}</span>个</div>
                            </div>
                        </div>
                    </div>
                    <div class="t_l_b_one t_l_b_two">
                        <div class="little_title">巡查工单信息</div>
                        <div class="dispatch_Order">
                            <div class="d_o_box" style="width: 48%; padding:10px 5px;">
                                <h4 style="margin: 0;">总巡查任务数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.totalCount
                || 0 }}</span>个</div>
                                <div class="num_box">同比：<span class="num_compare"
                                        :style="{ color: baseData.totalCountYOY > 0 ? 'red' : 'green' }">{{ baseData.totalCountYOY
                || 0 }}%
                                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                            v-if="baseData.totalCountYOY > 0" />
                                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                            v-else />

                                    </span></div>
                                <div class="num_box">环比：<span class="num_compare"
                                        :style="{ color: baseData.totalCountMOM > 0 ? 'red' : 'green' }">{{ baseData.totalCountMOM
                || 0 }}%
                                        <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                            v-if="baseData.totalCountMOM > 0" />
                                        <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                            v-else />

                                    </span></div>
                            </div>
                            <!-- <div class="d_o_l_box">
                                <h4 style="margin: 0;">完成率</h4>
                                <div class="num_box" style="margin-top: 14px;"><span
                                        class="num">{{ baseData.completedRate || 0 }}</span>%</div>
                            </div> -->
                            <div class="d_o_l_box" style="width: 48%; padding:10px 5px;">
                                <h4 style="margin: 0;">巡查率</h4>
                                <div class="num_box" style="margin-top: 14px;">
                                    <span class="num" v-if="!formInline.patrolType">{{ baseData.patrolRate
                                    || 0 }}</span>
                                    <span class="num" v-else>-</span>
                %</div>
                            </div>
                        </div>
                        <div class="dispatch_Num">
                            <div class="arrow"></div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">未开始巡查数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.newWksCount ||
                0 }}</span>个</div>
                            </div>
                            <!-- <div class="d_n_order">
                                <h4 style="margin: 0;">已开始巡查任务数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.yksCount ||
                0 }}</span>个</div>
                            </div> -->

                               <div class="d_n_order">
                                <h4 style="margin: 0;">进行中巡查数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.jxzCount || 0 }}</span>个</div>
                            </div>

                               <div class="d_n_order">
                                <h4 style="margin: 0;">已完结巡查数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.ywjCount ||  0 }}</span>个</div>
                            </div>
                        </div>
                    </div>
                    <div class="t_l_b_one">
                        <div class="little_title">巡查里程信息</div>
                        <div class="dispatch_Total">
                            <!-- 总巡查里程数  -->
                            <h4 style="margin: 0;">已完成巡查里程数</h4>
                           <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.totalMileage ||
                0 }}</span>公里</div>
                                           <div class="num_box">同比：<span class="num_compare"
                                    :style="{ color: baseData.ywcMileageYOY > 0 ? 'red' : 'green' }">{{ baseData.ywcMileageYOY
                || 0 }}%
                                    <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                        v-if="baseData.ywcMileageYOY > 0" />
                                    <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                        v-else />

                                </span>
                            </div>
                            <div class="num_box">环比：<span class="num_compare"
                                    :style="{ color: baseData.ywcMileageMOM > 0 ? 'red' : 'green' }">{{baseData.ywcMileageMOM
                                    || 0}}%
                                    <img src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;"
                                        v-if="baseData.ywcMileageMOM > 0" />
                                    <img src="@/assets/icons/to-top-green.png" style="width: 16px;height: 16px;"
                                        v-else />

                                </span></div>
                        </div>
                         <!--<div class="dispatch_Num">
                            <div class="arrow" style="left:20%"></div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">未完成巡查里程数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.wwcMileage
                                        || 0}}</span>公里</div>
                            </div> 
                           <div class="d_n_order">
                                <h4 style="margin: 0;">已完成巡查里程数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.ywcMileage
                                        || 0}}</span>公里</div>
                            </div> 

                              <div class="d_n_order">
                           
                            </div>


                        </div>-->
                    </div>
                </div>
            </div>
            <!-- 路网巡查各类型占比 -->
            <div class="top_right">
                <HeaderTitle title="路网巡查发现问题情况明细"></HeaderTitle>
                <div id="sunEcharts"></div>
            </div>
        </div>

        <div class="mileage" style="margin-top: 16px;">
            <div class="mileage_left">
                <HeaderTitle title="路网巡查工单分析"></HeaderTitle>
                <!-- 统计时间 -->
                <div class="daytime">
                    <div style="height: 100%;margin-right: 16px;">统计时间</div>
                    <el-radio v-model="orderParams.timeType" label="MONTH">按月</el-radio>
                    <el-radio v-model="orderParams.timeType" label="YEAR">按年</el-radio>
                    <el-date-picker style="width: 100px;margin-right: 10px;" v-model="year" type="year"
                        placeholder="选择年" value-format="yyyy">
                    </el-date-picker>
                    <el-select v-model="month" placeholder="请选择月" style="width: 100px;margin-right: 10px;"
                        v-if="orderParams.timeType =='MONTH'">
                        <el-option v-for="(item,index) in monthList" :key="item.value" :label="item.label"
                            :value="item.value"></el-option>
                    </el-select>
                    <el-button type="primary" size="small" @click="barSearch">查询</el-button>
                </div>
                <div style="width: 100%;height: 400px;" id="mileage_echart"></div>
            </div>
            <div class="mileage_right">
                <div class="c_header">
                    <HeaderTitle :title="titleName"></HeaderTitle>
                    <div class="tabs_box">
                        <div class="tabs">
                            <div @click="handleTabs(1)" :class="['tab', lwxctabs == 1 ? 'tab_s' : '']">巡查率</div>
                            <!-- <div @click="handleTabs(2)" :class="['tab', lwxctabs == 2 ? 'tab_s' : '']">完成率</div> -->
                        </div>
                        <!-- <div class="tabs_s" @click="enterDetail">
                            <div>详情</div>
                        </div> -->
                    </div>
                </div>
                <!-- <AnaysisTable :tableHeader="companyRankHeader" :tableData="companyRank"
                    @enterList="enterCompanyList1" /> -->
                    <AnaysisTable :tableHeader="companyRankHeader" :tableData="companyRank"  :timeParam="params"
                    />
            </div>
        </div>
        <el-dialog title="路网巡查基本情况" :visible.sync="dialogShow" width="80%">
            <BaseData />
        </el-dialog>
        <!-- <el-dialog title="路网巡查排名详情" :visible.sync="partolRateDialogShow" width="80%">
            <PartolRate />
        </el-dialog> -->
    </div>
</template>

<script>
import moment from 'moment';
import { getDeptList, getDeptListByUser, getDepartmentList } from '@/api/common.js'
import { statAnalysis, trendAnalysis } from '@/api/roadSecurity/anaysis.js'
import ParamsCard from '@/components/ParamsCard/indexCopy.vue';
import HeaderTitle from '@/components/HeaderTitle';
import * as echarts from 'echarts'
import AnaysisTable from '@/components/AnaysisTable'
import BaseData from './components/baseData'
import PartolRate from './components/partolRate'
export default {
    components: { ParamsCard, HeaderTitle, AnaysisTable, BaseData, PartolRate },
    data() {
        return {
            params:{},
            titleName:'各公司路网巡查情况排名',
            partolRateDialogShow: false,
            baseData: {},//路网巡查基本情况
            lwxctabs: 1,
            form: {
                region: null
            },
            cascaderKey: 1,
            dialogShow: false,
            companyRankHeader: ['排名', '公司', '巡查率(%)','详情'],
            companyRank: [],
            colorArr: ['#2F7EF5', '#14C9C9', '#FAC858', '#FA9466'],
            param: {},
            isPower: false,
            roles: '', //admin公司角色 
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                deptId: '', //中队id
                patrolType: ''
            },
            orderParams: {
                timeType: 'MONTH',
                statDateStr: null
            },//工单分析时间查询参数
            year: null,
            month: null,
            monthList: [
                {
                    label: '一月',
                    value: '01'
                },
                {
                    label: '二月',
                    value: '02'
                },
                {
                    label: '三月',
                    value: '03'
                },
                {
                    label: '四月',
                    value: '04'
                },
                {
                    label: '五月',
                    value: '05'
                },
                {
                    label: '六月',
                    value: '06'
                },
                {
                    label: '七月',
                    value: '07'
                },
                {
                    label: '八月',
                    value: '08'
                },
                {
                    label: '九月',
                    value: '09'
                },
                {
                    label: '十月',
                    value: '10'
                },
                {
                    label: '十一月',
                    value: '11'
                },
                {
                    label: '十二月',
                    value: '12'
                }
            ],
            //公司类型数据 
            companyTypeList: null,
            // 单选框绑定数据
            radio: '1',
            depList: [],
            deptmentList: []
        }
    },
    created() {
        // this.roles = this.$store.getters.roles[0]
    },
    mounted() {
        this.getDptData()
        this.getData()
        let flag = [0, 1, 2].indexOf(this.$store.getters.userInfo.dept.type)
        if (flag != -1) {
            this.isPower = true
            return
        }
        getDeptListByUser().then(
            res => {
                this.depList = res.data
            }
        )
    },
    computed: {},

    methods: {
        enterDetail() {
            this.partolRateDialogShow = true
        },
        // 处理方式
        changeDeal(e) {
            if (!e) {                                                                                       
                this.formInline.patrolType = ''
            } else {
                !this.formInline.patrolType ? this.formInline.patrolType = e : this.formInline.patrolType.split(',').includes(e) ? this.formInline.patrolType = this.formInline.patrolType.split(',').filter(i => i != e).join(',') : this.formInline.patrolType = this.formInline.patrolType + ',' + e
            }
        },
        // 公司改变
        async selectcompany(e) {
            const res = await getDepartmentList(e)
            this.deptmentList = res.data
        },
        //工单分析单独查询
        async barSearch() {
            if (this.orderParams.timeType == 'MONTH' && this.month && !this.year) this.orderParams.statDateStr = moment(new Date()).format('yyyy') + '-' + this.month
            if (this.orderParams.timeType == 'MONTH' && this.month && this.year) this.orderParams.statDateStr = this.year + '-' + this.month
            if (this.orderParams.timeType == 'YEAR' && this.year) this.orderParams.statDateStr = this.year
            console.log(this.formInline);
            let companyType = this.formInline.companyType == 101 ? 1 : this.formInline.companyType == 102? 2:null
            const barRes = await trendAnalysis({ ...this.formInline,companyType, ...this.orderParams })
            this.drawBarEcharts(barRes.data)
        },
        // 排名情况tab页切换
        handleTabs(e) {
            if (e == this.lwxctabs) return
            this.lwxctabs = e
            switch (e) {
                case 1:
                    this.companyRank.forEach((item) => {
                        item.value = item.patrolRate
                    })
                    this.formInline.companyId?this.companyRankHeader = ['排名', '中队', '巡查率(%)','详情']:this.companyRankHeader = ['排名', '公司', '巡查率(%)','详情']
                    break;
                case 2:
                    this.companyRank.forEach((item) => {
                        item.value = item.completedRate
                    })
                    this.formInline.companyId?this.companyRankHeader = ['排名', '中队', '完成率(%)']:this.companyRankHeader = ['排名', '公司', '完成率(%)']
                default:
                    break;
            }
            this.companyRank.sort((a, b) => b.value - a.value)
        },
        // 基本情况弹窗
        lookBaseData() {
            this.dialogShow = true
        },
        // 路网巡查发现问题情况明细
        drawSunEcharts(data) {
            let overOrderArr = [
                {
                    name: '未完结工单',
                    value: data.notCompletedCount
                },
                {
                    name: '已完结工单',
                    value: data.completedCount
                }
            ]
            let positionOrderArr = [
                {
                    name: '发现问题工单',
                    value: data.abnormalCount
                },
                {
                    name: '未发现问题工单',
                    value: data.normalCount
                }
            ]
            let chartDom = document.getElementById('sunEcharts');
            let myChart = echarts.init(chartDom);
            let option = {
                tooltip: {
                    formatter: '{b}: {c} ({d}%)'
                },
                grid: {
                    containLabel: true
                },
                legend: {
                    data: [
                        '未完结工单',
                        '已完结工单',
                        '发现问题工单',
                        '未发现问题工单'
                    ],
                    bottom: 0,
                },
                series: [
                    {
                        type: 'pie',
                        selectedMode: 'single',
                        radius: [0, '50%'],
                        center: ['50%', '46%'],
                        label: {
                            show: true,
                            position: 'inner',
                            fontSize: 10,
                            formatter: '{b}: \n{c}个 {d}%',
                            color: '#fff',
                            overflow: 'break' // 允许标签换行显示
                        },
                        labelLine: {
                            show: false
                        },
                        data: overOrderArr,
                        color: ['#FA9466', '#14C9C9'] // 按顺序设置颜色
                    },
                    {
                        type: 'pie',
                        radius: ['60%', '70%'],
                        center: ['50%', '46%'],
                        labelLine: {
                            length: 15
                        },
                        label: {
                            show: true,
                            fontSize: 12,
                            formatter: '{b}: \n{c}个 {d}%',
                            color: '#333333'
                        },
                        data: positionOrderArr,
                        color: ['#FAC858', '#2F7EF5'] // 按顺序设置颜色
                    }
                ]
            };
            option && myChart.setOption(option);
        },
        // 柱状图
        drawBarEcharts(data) {
            let barX = []
            let barCg = []
            let barZx = []
            let barJd = []
            let barDd = []
            if (data && data.length > 0) {
                data.map((item) => {
                    barX.push(item.name)
                    barCg.push(item.cgCount)
                    barZx.push(item.zxCount)
                    barJd.push(item.jdCount)
                    barDd.push(item.ddCount)
                })
            }
            let chartDom = document.getElementById('mileage_echart');
            let myChart = echarts.init(chartDom);
            const rawData = [barCg, barZx, barJd, barDd];
            const grid = {
                left: 100,
                right: 100,
                top: 60,
                bottom: 50
            };
            const series = [
                '常规工单数',
                '专项工单数',
                '机动工单数',
                '调度工单数',
            ].map((name, sid) => {
                return {
                    name,
                    type: 'bar',
                    stack: 'total',
                    barWidth: '20%',
                    itemStyle: {
                        color: this.colorArr[sid] // 设置柱子的颜色
                    },
                    data: rawData[sid]
                };
            });
            let option = {
                legend: {
                    selectedMode: false
                },
                tooltip: {
                    formatter: '{a}: {c}'
                },
                grid,
                yAxis: {
                    type: 'value'
                },
                xAxis: {
                    type: 'category',
                    data: barX
                },
                series
            };

            option && myChart.setOption(option);
        },
        // 公司类型选择方法
        async selectOrgType(v) {
            this.formInline.companyId = null
            const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
            this.depList = data;
        },
        async getDptData() {
            const res = await getDeptList({ parentId: 100, status: 0 })
            this.companyTypeList = res.data
        },
        // 传的值是筛选数据 只做筛选
        async getData(propsObj) {
            console.log(propsObj,'@@@')
            let flag = [100, 101, 102, 103,104,105,106,107,108,109].indexOf(this.$store.getters.userInfo.dept.type)
            
            const param = { ...this.formInline }
            this.params = param   
              
            if(param.companyId || flag!=-1){
                let name = this.depList.find(i=>i.deptId == param.companyId)?.deptName || this.$store.getters.userInfo.companyName
                this.titleName = `${name}路网巡查情况排名`
                this.companyRankHeader = ['排名', '中队', '巡查率(%)','详情']
            }else{
                this.titleName = '各公司路网巡查情况排名'
                this.companyRankHeader = ['排名', '公司', '巡查率(%)','详情']
            }
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.beginTime = propsObj.startTime 
                param.endTime = propsObj.endTime
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.statDateStr = propsObj.statDateStr
            }
             if(propsObj && propsObj.timeType == 'YEAR'&&propsObj.halfYear){
                param.halfYear = propsObj.halfYear
            }
            param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';
            
            this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
            const res = await statAnalysis(param)
            const { basicInfo, issues, companyRankings } = res.data
            this.baseData = basicInfo
            this.drawSunEcharts(issues)
            companyRankings.forEach((item) => {
                item.name = item.companyName
                item.value = item.patrolRate
            })

            companyRankings.sort((a, b) => b.value - a.value)
            this.companyRank = companyRankings
            const barRes = await trendAnalysis({ ...param, ...this.orderParams })
            this.drawBarEcharts(barRes.data)
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage
            this.table.page.pageSize = pageSize
            this.getData()
        },
    }
}
</script>

<style lang="scss" scoped>
.app-container {
    background-color: #eef2f6;
    min-height: 100vh;

    .top {
        display: flex;
        margin-top: 16px;
        height: 360px;

        .top_left {
            width: 65%;
            background: #FFFFFF;

            .t_l_box {
                margin: 14px;
                width: 97%;
                height: 83%;
                display: flex;
                align-items: center;

                .t_l_b_one {
                    flex: 1;
                    height: 292px;
                    background: #FFFFFF;
                    border-radius: 4px 4px 4px 4px;
                    border: 1px solid #E4E4E4;
                    padding: 12px;

                    .dispatch_Order {
                        margin-top: 16px;
                        display: flex;
                        justify-content: space-between;

                        .d_o_box {
                            border-radius: 4px 4px 4px 4px;
                            border: 1px solid #E4E4E4;
                            width: 48%;
                            height: 130px;
                            padding: 10px 12px;
                        }

                        .d_o_l_box {
                            border-radius: 4px 4px 4px 4px;
                            border: 1px solid #E4E4E4;
                            width: 28%;
                            height: 130px;
                            padding: 10px 8px;
                        }
                    }

                    .dispatch_Num {
                        position: relative;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding: 10px 8px;
                        margin-top: 18px;
                        width: 100%;
                        height: 78px;
                        border-radius: 4px 4px 4px 4px;
                        border: 1px solid #E4E4E4;
                        background-color: #fff;
                        z-index: 100;

                        .arrow {
                            display: inline-block;
                            content: "";
                            position: absolute;
                            top: -8px;
                            /* 箭头位置 */
                            left: 80%;
                            width: 16px;
                            height: 16px;
                            transform: rotate(45deg);
                            background-color: #fff;
                            border: 1px solid #E4E4E4;
                            border-right: 1px solid transparent;
                            border-bottom: 1px solid transparent;
                            z-index: 0;
                        }
                    }

                    .dispatch_Total {
                        padding: 10px 16px;
                        margin-top: 56px;
                        width: 100%;
                        height: 130px;
                        border-radius: 4px 4px 4px 4px;
                        // border: 1px solid #E4E4E4;
                    }
                }

                .t_l_b_two {
                    flex: 1.9!important;
                    margin: 0 14px;
                }
            }

            .num_box {
                display: flex;
                align-items: center;
                font-weight: 400;
                font-size: 14px;
                color: #999999;
                margin: 6px 0;

                .num {
                    font-weight: 700;
                    font-size: 20px;
                    color: #222222;
                    margin-right: 6px;
                }

                .num_compare {
                    display: flex;
                    align-items: center;
                }
            }
        }

        .top_right {
            margin-left: 16px;
            flex: 1;
            background: #FFFFFF;

            #sunEcharts {
                width: 94%;
                margin: 15px;
                height: 292px;
            }
        }
    }

    .mileage {
        display: flex;
        height: 482px;

        .mileage_left {
            width: 65%;
            background: #FFFFFF;

            .daytime {
                margin: 0 30px;
                display: flex;
                align-items: center;
                justify-content: flex-end;
                margin-bottom: 12px;
            }
        }

        .mileage_right {
            margin-left: 16px;
            flex: 1;
            background: #FFFFFF;

            .b_table {
                height: calc(482px - 36px - 15px);
            }
        }
    }
}

.params {
    background-color: #fff;
    padding: 15px;
    height: 120px;
    box-sizing: border-box;

    .order_type {
        margin-right: 13px;
        font-weight: 400;
        font-size: 14px;
        color: #333333;
    }

    .el-radio {
        margin-right: 10px;
    }
}

.little_title {
    width: 94px;
    text-align: center;
    font-weight: 700;
    font-size: 14px;
    color: #333333;
    position: relative;

    &::before {
        position: absolute;
        left: 0;
        content: '';
        width: 3px;
        height: 14px;
        top: 50%;
        transform: translate(-50%, -50%);
        background-color: #2F7EF5;
    }
}

.c_header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 15px;
    margin-right: 16px;
    .tabs_box{
        display: flex;
        align-items: center;
        .tabs_s{
            margin-left: 20px;
            background-color: #1664FF;
            height: 30px;
            line-height: 30px;
            width: 50px;
            text-align: center; 
            color: #fff;
            border-radius: 4px;
            cursor: pointer;
        }
    }
    .tabs {
        width: 150px;
        height: 30px;
        background: #F2F3F8;
        display: flex;
        display: flex;
        align-items: center;

        .tab {
            text-align: center;
            flex: 1;
            font-size: 14px;
            color: #4E5969;
            cursor: pointer;
        }

        .tab_s {
            margin: 0 2px;
            height: 26px;
            line-height: 26px;
            text-align: center;
            background: #FFFFFF;
            font-weight: 600;
            color: #1664FF;
        }
    }

    .c_h_look {
        font-weight: 400;
        font-size: 14px;
        color: #2F7EF5;
        cursor: pointer;
    }
}
</style>
<style>
.cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}
</style>