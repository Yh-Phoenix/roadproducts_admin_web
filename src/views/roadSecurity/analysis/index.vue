<!-- 路网巡查分析 -->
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
                            <el-select v-model="formInline.companyId" clearable placeholder="请所属选择公司">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="3">
                        <el-form-item label="">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择部门">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="14">

                        <ParamsCard @parentQueryFn="getData"></ParamsCard>
                    </el-col>

                </el-row>
                <el-row>
                    <el-col>
                        <span class="order_type">工单类型</span>
                        <el-button type="primary" size="small">全部</el-button>
                        <el-button type="" size="small">常规巡查</el-button>
                        <el-button type="" size="small">专项巡查</el-button>
                        <el-button type="" size="small">机动巡查</el-button>
                        <el-button type="" size="small">调度巡查</el-button>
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
                    <div class="t_l_b_one">
                        <div class="little_title">调度任务信息</div>
                        <div class="dispatch_Order">
                            <div class="d_o_box">
                                <h4 style="margin: 0;">总调度任务数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.ddCount || 0}}</span>个</div>
                                <div class="num_box">同比：<span class="num_compare" style="color:red;">{{baseData.ddCountYOY  || 0}}%<img
                                            src="@/assets/icons/to-top-red.png"
                                            style="width: 16px;height: 16px;" /></span></div>
                                <div class="num_box">环比：<span class="num_compare" style="color:green;">{{baseData.ddCountMOM || 0}}%<img
                                            src="@/assets/icons/to-top-green.png"
                                            style="width: 16px;height: 16px;" /></span></div>
                            </div>
                            <div class="d_o_box">
                                <h4 style="margin: 0;">调度巡查总工单数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.ddXcCount || 0 }}</span>个</div>
                                <div class="num_box">同比：<span class="num_compare" style="color:red;">{{baseData.ddXcCountYOY|| 0}}%<img
                                            src="@/assets/icons/to-top-red.png"
                                            style="width: 16px;height: 16px;" /></span></div>
                                <div class="num_box">环比：<span class="num_compare" style="color:green;">{{baseData.ddXcCountMOM|| 0}}%<img
                                            src="@/assets/icons/to-top-green.png"
                                            style="width: 16px;height: 16px;" /></span></div>
                            </div>  
                        </div>
                        <div class="dispatch_Num">
                            <div class="arrow"></div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">未完结调度巡查工单数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.ddXcWwjCount || 0 }}</span>个</div>
                            </div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">已完结调度巡查工单数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{ baseData.ddXcYwjCount || 0 }}</span>个</div>
                            </div>
                        </div>
                    </div>
                    <div class="t_l_b_one t_l_b_two">
                        <div class="little_title">巡查工单信息</div>
                        <div class="dispatch_Order">
                            <div class="d_o_box" style="width: 40%; padding:10px 8px;">
                                <h4 style="margin: 0;">总巡查任务数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.totalCount || 0}}</span>个</div>
                                <div class="num_box">同比：<span class="num_compare" style="color:red;">{{baseData.totalCountYOY  || 0}}%<img
                                            src="@/assets/icons/to-top-red.png"
                                            style="width: 16px;height: 16px;" /></span></div>
                                <div class="num_box">环比：<span class="num_compare" style="color:green;">{{baseData.totalCountMOM || 0}}%<img
                                            src="@/assets/icons/to-top-green.png"
                                            style="width: 16px;height: 16px;" /></span></div>
                            </div>
                            <div class="d_o_l_box">
                                <h4 style="margin: 0;">完成率</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.completedRate || 0}}</span>%</div>
                            </div>
                            <div class="d_o_l_box">
                                <h4 style="margin: 0;">巡查率</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.patrolRate || 0}}</span>%</div>
                            </div>
                        </div>
                        <div class="dispatch_Num">
                            <div class="arrow"></div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">未开始巡查任务数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.wksCount || 0}}</span>个</div>
                            </div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">已开始巡查任务数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.yksCount || 0}}</span>个</div>
                            </div>
                        </div>
                    </div>
                    <div class="t_l_b_one">
                        <div class="little_title">巡查里程信息</div>
                        <div class="dispatch_Total">
                            <h4 style="margin: 0;">总巡查里程数</h4>
                            <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.totalMileage || 0}}</span>公里</div>
                            <div class="num_box">同比：<span class="num_compare" style="color:red;">{{baseData.totalMileageYOY || 0}}%<img
                                        src="@/assets/icons/to-top-red.png" style="width: 16px;height: 16px;" /></span>
                            </div>
                            <div class="num_box">环比：<span class="num_compare" style="color:green;">{{baseData.totalMileageMOM || 0}}%<img
                                        src="@/assets/icons/to-top-green.png"
                                        style="width: 16px;height: 16px;" /></span></div>
                        </div>
                        <div class="dispatch_Num">
                            <div class="arrow" style="left:20%"></div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">未完成巡查里程数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.wwcMileage || 0}}</span>公里</div>
                            </div>
                            <div class="d_n_order">
                                <h4 style="margin: 0;">已完成巡查里程数</h4>
                                <div class="num_box" style="margin-top: 14px;"><span class="num">{{baseData.ywcMileage || 0}}</span>公里</div>
                            </div>
                        </div>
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
                    <el-radio v-model="radio" label="1">按月</el-radio>
                    <el-radio v-model="radio" label="2">按年</el-radio>
                    <el-date-picker style="width: 100px;margin-right: 10px;" v-model="value3" type="year"
                        placeholder="选择年">
                    </el-date-picker>
                    <el-select v-model="form.region" placeholder="请选择月" style="width: 100px;margin-right: 10px;">
                        <el-option label="区域一" value="shanghai"></el-option>
                        <el-option label="区域二" value="beijing"></el-option>
                    </el-select>
                    <el-button type="primary" size="small">查询</el-button>
                </div>
                <div style="width: 100%;height: 400px;" id="mileage_echart"></div>
            </div>
            <div class="mileage_right">
                <div class="c_header">
                    <HeaderTitle title="各公司路网巡查情况排名"></HeaderTitle>
                    <div class="tabs">
                        <div @click="handleTabs(1)" :class="['tab', qzjytabs == 1 ? 'tab_s' : '']">总次数</div>
                        <div @click="handleTabs(2)" :class="['tab', qzjytabs == 2 ? 'tab_s' : '']">总金额</div>
                    </div>
                </div>
                <AnaysisTable :tableHeader="companyRankHeader" :tableData="companyRank"
                    @enterList="enterCompanyList1" />
            </div>
        </div>
        <el-dialog title="路网巡查基本情况" :visible.sync="dialogShow" width="80%">
            <BaseData />
        </el-dialog>
    </div>
</template>

<script>
import moment from 'moment';
import { getDeptList, getDeptListByUser } from '@/api/common.js'
import { statAnalysis } from '@/api/roadSecurity/anaysis.js'
import ParamsCard from '@/components/ParamsCard';
import HeaderTitle from '@/components/HeaderTitle';
import * as echarts from 'echarts'
import AnaysisTable from '@/components/AnaysisTable'
import BaseData from './components/baseData'
export default {
    components: { ParamsCard, HeaderTitle, AnaysisTable, BaseData },
    data() {
        return {
            baseData:{},//路网巡查基本情况
            form: {
                region: null
            },
            dialogShow: false,
            companyRankHeader: ['排名', '公司', '巡查率(%)'],
            colorArr: ['#2F7EF5', '#14C9C9', '#FAC858', '#FA9466'],
            param: {},
            isPower: false,
            roles: '', //admin公司角色 
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                orgId: '', //中队id
            },
            //公司类型数据 
            companyTypeList: null,
            // 单选框绑定数据
            radio: '1',
            depList: [],

        }
    },
    created() {
        // this.roles = this.$store.getters.roles[0]
    },
    mounted() {
        this.getDptData()
        this.getData()
        this.drawBarEcharts()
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
    computed: {},

    methods: {
        // 基本情况弹窗
        lookBaseData() {
            this.dialogShow = true
        },
        // 路网巡查发现问题情况明细
        drawSunEcharts(data) {
            let overOrderArr = [
                { 
                    name:'未完结工单',
                    value:data.notCompletedCount
                },
                {
                    name:'已完结工单',
                    value:data.completedCount
                }
            ]
            let positionOrderArr = [
                {
                    name:'发现问题工单',
                    value:data.abnormalCount
                },
                {
                    name:'未发现问题工单',
                    value:data.normalCount
                }
            ]
            let chartDom = document.getElementById('sunEcharts');
            let myChart = echarts.init(chartDom);
            let option = {
                tooltip: {
                    trigger: 'item',
                    formatter: '{a} <br/>{b}: {c} ({d}%)'
                },
                legend: {
                    data: [
                        '未完结工单',
                        '已完结工单',
                        '发现问题工单',
                        '未发现问题工单'
                    ],
                    bottom:0,
                },
                series: [
                    {
                        type: 'pie',
                        selectedMode: 'single',
                        radius: [0, '50%'],
                        center:['50%','40%'],
                        label: {
                            show:false,
                            position: 'inner',
                            fontSize: 14
                        },
                        labelLine: {
                            show: false
                        },
                        data: overOrderArr,
                        color: ['#FA9466','#14C9C9' ] // 按顺序设置颜色
                    },
                    {
                        type: 'pie',
                        radius: ['60%', '70%'],
                        center:['50%','40%'],
                        labelLine: {
                            length: 30
                        },
                        data:positionOrderArr,
                        color: ['#FAC858', '#2F7EF5'] // 按顺序设置颜色
                    }
                ]
            };
            option && myChart.setOption(option);
        },
        // 柱状图
        drawBarEcharts() {
            let chartDom = document.getElementById('mileage_echart');
            let myChart = echarts.init(chartDom);
            const rawData = [
                [100, 302, 301, 334, 390, 330, 320],
                [320, 132, 101, 134, 90, 230, 210],
                [220, 182, 191, 234, 290, 330, 310],
                [150, 212, 201, 154, 190, 330, 410],
            ];
            const totalData = [];
            for (let i = 0; i < rawData[0].length; ++i) {
                let sum = 0;
                for (let j = 0; j < rawData.length; ++j) {
                    sum += rawData[j][i];
                }
                totalData.push(sum);
            }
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
                    data: rawData[sid].map((d, did) =>
                        totalData[did] <= 0 ? 0 : d / totalData[did]
                    )
                };
            });
            let option = {
                legend: {
                    selectedMode: false
                },
                grid,
                yAxis: {
                    type: 'value'
                },
                xAxis: {
                    type: 'category',
                    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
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
            const param = { ...this.formInline }
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.startTime = propsObj.startTime + ' 00:00:00'
                param.endTime = propsObj.endTime + ' 23:59:59'
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                param.timeType = propsObj.timeType
            }
            param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

            this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
            this.param = param
            const res = await statAnalysis({timeType:'YEAR',statDateStr:'2024'})
            console.log(res,'@@@');
            const {basicInfo,issues,companyRankings} = res.data
            this.baseData = basicInfo
            this.drawSunEcharts(issues)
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
                            padding: 10px 16px;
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
                        justify-content: space-evenly;
                        padding: 10px 8px;
                        margin-top: 18px;
                        width: 100%;
                        height: 78px;
                        border-radius: 4px 4px 4px 4px;
                        border: 1px solid #E4E4E4;
                        background-color: #fff;
                        z-index:100;
                        .arrow{
                            display: inline-block;
                            content: "";
                            position: absolute;
                            top: -8px; /* 箭头位置 */
                            left: 80%; 
                            width: 16px;
                            height: 16px;
                            transform: rotate(45deg);
                            background-color: #fff;
                            border:1px solid #E4E4E4;
                            border-right: 1px solid transparent;
                            border-bottom: 1px solid transparent;
                            z-index: 0;
                            }
                    }

                    .dispatch_Total {
                        padding: 10px 16px;
                        margin-top: 16px;
                        width: 100%;
                        height: 130px;
                        border-radius: 4px 4px 4px 4px;
                        border: 1px solid #E4E4E4;
                    }
                }

                .t_l_b_two {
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

    .tabs {
        width: 124px;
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