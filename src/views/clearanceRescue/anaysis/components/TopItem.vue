<template>
    <div class="list">
        <div class="l_item" v-for="(item, index) in list" :key="index">
            <HeaderTitle :title="item.title" />
            <div v-if="item.type == 1" class="l_content" @click="openClearList">
                <div class="lc_item">
                    <div class="cs">
                        总{{ item.name }}
                    </div>
                    <div class="number">
                        {{ item.topNum | formatNum }} <span>{{ item.unit }}</span>
                    </div>
                    <!-- <div class="hb" v-if="item.topHB != 0">
                        <span :class="[item.topHB > 0 ? 'red' : 'green']">环比：{{ item.topHB }}% <img
                                :src="item.topHB > 0 ? require('@/assets/icons/to-top-red.png') : require('@/assets/icons/to-top-green.png')"
                                style="height: 12px;width: 12px;" alt="">
                        </span>
                    </div> -->
                </div>
                <div class="lc_item">
                    <div class="cs">
                        总清障{{ item.name }}
                    </div>
                    <div class="number">
                        {{ item.middleNum | formatNum }} <span>{{ item.unit }}</span>
                    </div>
                    <!-- <div class="hb" v-if="item.middleHB != 0">
                        <span :class="[item.middleHB > 0 ? 'red' : 'green']">环比：{{ item.middleHB }}% <img
                                :src="item.middleHB > 0 ? require('@/assets/icons/to-top-red.png') : require('@/assets/icons/to-top-green.png')"
                                style="height: 12px;width: 12px;" alt=""></span>
                    </div> -->
                </div>
                <div class="lc_item">
                    <div class="cs">
                        总空驶{{ item.name }}
                    </div>
                    <div class="number">
                        {{ item.bottomNum | formatNum }} <span>{{ item.unit }}</span>
                    </div>
                    <!-- <div class="hb" v-if="item.bottomHB != 0">
                        <span :class="[item.bottomHB > 0 ? 'red' : 'green']">环比：{{ item.bottomHB }}% <img
                                :src="item.bottomHB > 0 ? require('@/assets/icons/to-top-red.png') : require('@/assets/icons/to-top-green.png')"
                                style="height: 12px;width: 12px;" alt=""></span>
                    </div> -->
                </div>
            </div>
            <div v-if="item.type == 2" class="l_content gl_content">
                <div class="gl_item" @click="openBar('setOut')">
                    <span class="totitle">
                        10分钟出发率
                    </span>
                    <el-progress type="circle" style="margin: 4px 0;" :width="74" :stroke-width="8"
                        :percentage="item.within10MinSetOut ? Number(item.within10MinSetOut) : 0"
                        color="#165DFF"></el-progress>
                    <!-- <span class="btn" @click="handleGoTo(1)">
                        查看详情
                    </span> -->
                </div>
                <div class="gl_item" @click="openBar('arrive')">
                    <span class="totitle">
                        40分钟到达率
                    </span>
                    <el-progress type="circle" style="margin: 4px 0;" :width="74" :stroke-width="8"
                        :percentage="item.within40MinReach ? Number(item.within40MinReach) : 0"
                        color="#14C9C9"></el-progress>
                    <!-- <span class="btn" @click="handleGoTo(2)">
                        查看详情
                    </span> -->
                </div>
                <div class="gl_item" @click="openLine">
                    <span class="totitle">
                        平均作业时间
                    </span>
                    <!-- <span class="wctime">
                        {{ item.avgCompletionTime }}
                    </span> -->
                    <div class="circle_progress"
                        style="position: relative;margin: 4px 0;font-size: 14px;font-weight: bold;">
                        <el-progress :show-text="false" type="circle" :width="74" :stroke-width="8" :percentage="100"
                            color="#fac858"></el-progress>
                        <span
                            style="width: 100%;text-align: center; position: absolute;left: 50%;top: 50%;transform: translate(-50%,-50%);">{{
                                item.avgJobTime }}分钟</span>

                    </div>

                    <!-- <span class="btn" style="color: #fff;">
                        1
                    </span> -->
                </div>
            </div>
        </div>
        <!-- echarts图表弹窗 -->
        <el-dialog :visible.sync="dialogVisible" width="70%">
            <!-- 表格 -->
            <div v-if="dialogShow == 'form'">
                <vxe-grid ref="table" highlight-hover-row stripe border max-height="600" :loading="table.loading"
                    :columns="columns" :data="table.datas"></vxe-grid>
            </div>
            <!-- 柱状图 -->
            <div  v-if="dialogShow == 'bar'" id="rate_Bar" style="width: 100%; height: 600px;"></div>
            <!-- 平均作业时间折线图 -->
            <div v-if="dialogShow == 'line'" id="average_Line" style="width: 100%; height: 600px;"></div>
        </el-dialog>
    </div>
</template>
<script>
import HeaderTitle from '@/components/HeaderTitle'
import * as echarts from 'echarts';
import {clearRescuePosition,getAverageTime} from '@/api/clearanceRescue'
import { getDeptListByUser } from "@/api/common.js";
export default {
    props: {
        info: {
            type: Object,
            default: () => {
                return {}
            }
        },
        formInline: {
            type: Object,
            default: () => {
                return {}
            }
        },
        query:{
            type: Object,
            default: () => {
                return {}
            }
        },
    },
    components: {
        HeaderTitle
    },
    data() {
        return {
            // 所有公司的数据
            allCompanyList:[],
            // 判断弹窗展示的数据
            dialogShow: null,
            list: [],
            dialogVisible: false,
            // 表格配置
            table: {
                loading: true,
                page: {
                    total: 0,
                    perfect: true,
                },
                datas: [],
            },
            columns: [{
                title: '清障救援情况',
                align: 'center',
                children: [
                    {
                        title: '公司名称',
                        field: 'companyName',
                        align: 'center'
                    },
                    {
                        title: '清障救援次数',
                        align: 'center',
                        children: [
                            {
                                title: '总次数',
                                field: 'totalCnt',
                                align: 'center'
                            },
                            {
                                title: '总清障次数',
                                align: 'center',
                                field: 'normalCnt'
                            },
                            {
                                title: '总空驶次数',
                                align: 'center',
                                field: 'abnormalCnt'
                            },
                        ]
                    },
                    {
                        title: '清障救援金额',
                        align: 'center',
                        children: [
                            {
                                title: '总金额',
                                align: 'center',
                                field: 'totalAmt'
                            },
                            {
                                title: '总清障金额',
                                align: 'center',
                                field: 'normalAmt'
                            },
                            {
                                title: '总空驶金额',
                                align: 'center',
                                field: 'abnormalAmt'
                            },
                        ]
                    },
                    {
                        title: '清障救援作业里程',
                        align: 'center',
                        children: [
                            {
                                title: '总里程',
                                align: 'center',
                                field: 'totalMile'
                            },
                            {
                                title: '总清障里程',
                                align: 'center',
                                field: 'normalMile'
                            },
                            {
                                title: '总空驶里程',
                                align: 'center',
                                field: 'abnormalMile'
                            },
                        ]
                    },
                ]
            }],
        }
    },
    watch: {
        info: {
            handler(news) {
                let arr = [
                    {
                        type: 1,
                        title: '清障救援次数',
                        unit: '次',
                        name: '次数',
                        topNum: news.totalCnt || 0,
                        middleNum: news.normalCnt || 0,
                        bottomNum: news.abnormalCnt || 0,
                        topHB: news.totalCntMOM || 0,
                        middleHB: news.normalCntMOM || 0,
                        bottomHB: news.abnormalCntMOM || 0,
                    },
                    {
                        type: 1,
                        title: '清障救援金额',
                        unit: '元',
                        name: '金额',
                        topNum: news.totalAmt || 0,
                        middleNum: news.normalAmt || 0,
                        bottomNum: news.abnormalAmt || 0,
                        topHB: news.totalAmtMOM || 0,
                        middleHB: news.normalAmtMOM || 0,
                        bottomHB: news.abnormalAmtMOM || 0,
                    },
                    {
                        type: 1,
                        title: '清障救援作业里程',
                        unit: 'km',
                        name: '里程',
                        topNum: news.totalMile || 0,
                        middleNum: news.normalMile || 0,
                        bottomNum: news.abnormalMile || 0,
                        topHB: news.totalMileMOM || 0,
                        middleHB: news.normalMileMOM || 0,
                        bottomHB: news.abnormalMileMOM || 0,
                    },
                    {
                        type: 2,
                        title: '清障救援服务效率概览',
                        within10MinSetOut: news.within10MinSetOut || 0,
                        within40MinReach: news.within40MinReach || 0,
                        avgJobTime: news.avgJobTime || 0,
                    }
                ]
                this.list = arr
            },
            deep: true
        }
    },
    methods: {
        async openClearList() {
            this.dialogShow = 'form'
            this.dialogVisible = true
            this.table.loading = true
            await clearRescuePosition({...this.query}).then(res=>{
                this.table.datas = res.data
            })
            this.table.loading =false
        },
        async openBar(value) {
            let that = this
            let res = null
            let arrx = []
            let arry = []
            let barName = ''
            let searchParams = {}
            if(value =='arrive'){
                res = await getAverageTime({...this.query,isArrivalRate:true})
                searchParams = {...this.query,isArrivalRate:true}
                barName = '到达率'
            }else if(value =='setOut'){
                res = await getAverageTime({...this.query,isDepartureRate:true})
                barName = '出发率'
                searchParams = {...this.query,isDepartureRate:true}
            }
            res.data.map((item)=>{
                arrx.push(item.name)
                arry.push(item.data)
            })
            this.dialogShow = 'bar'
            this.dialogVisible = true
            this.$nextTick(()=>{
                const chartDom = document.getElementById('rate_Bar');
                 let myChart = echarts.init(chartDom);
                let option = {
                    xAxis: {
                        type: 'category',
                        data:arrx,
                        axisLabel: {
                        rotate: 40,  
                        },
                    triggerEvent: true  // 注意这里
                    },
                    yAxis: {
                        type: 'value',
                        
                    },
                    
                    legend: {},
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                        type: 'shadow'
                        }
                    },
                    series: [
                        {
                            name:barName,
                            data: arry,
                            type: 'bar',
                            barWidth: 20 // 设置柱状图的宽度为 20
                        }
                    ]
                };
                myChart.setOption(option);
                myChart.off('click')
                myChart.on('click',async function(event){
                    if(event.componentType == "xAxis" && !that.query?.companyId){
                        let arrxChildren = []
                        let arryChildren = []
                        let arr = that.allCompanyList.filter(item=>item.deptName == event.value)
                        const resChildren = await getAverageTime({...searchParams,companyId:arr[0].deptId})
                        resChildren.data.map((item)=>{
                        arrxChildren.push(item.name)
                        arryChildren.push(item.data)
                        })
                        option.xAxis.data = arrxChildren
                        option.series[0].data = arryChildren
                        myChart.setOption(option);
                    }

                })
                })

        },
        async openLine(){
            let that = this
            let arrx = []
            let arry = []
            this.dialogShow = 'line'
            this.dialogVisible = true
            const res = await getAverageTime({...this.query,isAvgOperationTime:true})
            res.data.map((item)=>{
                arrx.push(item.name)
                arry.push(item.data)
            })
            this.$nextTick(()=>{
                const chartDom = document.getElementById('average_Line');
                let myChart1 = echarts.init(chartDom);
                let option = {
                    xAxis: {
                        type: 'category',
                        data:arrx,
                        axisLabel: {
                        rotate: 40,  
                        },
                    triggerEvent: true  // 注意这里
                    },
                    yAxis: {
                        type: 'value'
                    },
                    legend: {},
                    tooltip: {
                        trigger: 'axis',
                        axisPointer: {
                        type: 'shadow'
                        }
                    },
                    series: [
                        {
                        name:'平均作业时间',
                        data: arry,
                        type: 'line'
                        }
                    ]
                    };
                myChart1.setOption(option);
                myChart1.off('click')
                myChart1.on('click',async function(event){
                    if(event.componentType == "xAxis" && !that.query?.companyId){
                        let arrxChildren = []
                        let arryChildren = []
                        let arr = that.allCompanyList.filter(item=>item.deptName == event.value)
                        const resChildren = await getAverageTime({...that.query,isAvgOperationTime:true,companyId:arr[0].deptId})
                        resChildren.data.map((item)=>{
                        arrxChildren.push(item.name)
                        arryChildren.push(item.data)
                        })
                        option.xAxis.data = arrxChildren
                        option.series[0].data = arryChildren
                        myChart1.setOption(option);
                    }

                })
                })
        },

        handleGoTo(type) {
            console.log(this.formInline)
            this.$router.push({
                path: '/clearanceRescue/query',
                query: {
                    startTime: this.formInline.startTime,
                    endTime: this.formInline.endTime,
                    timeType: this.formInline.timeType,
                    type
                }
            })
        }
    },
    mounted(){
    // 获取所有公司的数据
    getDeptListByUser().then(
      res => {
        this.allCompanyList = res.data
      }
    )
    }

}
</script>
<style lang="scss" scoped>
.list {
    font-family: Source Han Sans, Source Han Sans;
    font-weight: 400;
    display: flex;
    align-items: center;

    .l_item {
        flex: 1;
        height: 178px;
        background: #FFFFFF;
        margin-right: 16px;

        &:last-child {
            margin-right: 0;
        }

        .l_content {
            padding: 16px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;

            .lc_item {
                display: flex;
                align-items: center;
                margin-bottom: 10px;

                .cs {
                    flex: 1;
                    font-size: 16px;
                    font-weight: 400;
                    color: #222222;
                    text-align: right;
                    text-align: right;
                }

                .hb {
                    flex: 1;
                    text-align: left;
                    font-size: 12px;

                    .red {
                        display: block;
                        width: 104px;
                        height: 24px;
                        line-height: 24px;
                        background: #FFF6F6;
                        text-align: center;
                        border-radius: 255px 255px 255px 255px;
                        color: #FF2E2E;
                    }

                    .green {
                        display: block;
                        width: 104px;
                        height: 24px;
                        line-height: 24px;
                        text-align: center;
                        background: #F7FFF9;
                        color: #1AB74A;
                    }
                }

                .number {
                    flex: 2;
                    text-align: right;
                    font-size: 22px;
                    font-weight: 700;
                    color: #222222;
                    margin: 0 10px;

                    span {
                        font-size: 16px;
                        color: #B5B5B5;
                    }
                }
            }


        }

        .gl_content {
            flex-direction: row;

            .gl_item {
                ::v-deep .el-progress__text {
                    font-size: 14px !important;
                    font-weight: bold !important;
                    color: #1D2129 !important;
                }

                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                color: #1D2129;

                .btn {
                    cursor: pointer;
                    color: #2F7EF5;
                }

                .wctime {
                    height: 72px;
                    line-height: 72px;
                    font-size: 22px;
                    color: #222222;
                }
            }
        }
    }
}
</style>