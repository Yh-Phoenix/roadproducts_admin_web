<template>
    <div class="c_content">
        <div class="c_left">
            <div class="top_item">
                <div class="tl_con">
                    <HeaderTitle title="清障救援趋势分析" />
                    <el-cascader v-model="formInline.orgId" popper-class="cascader" ref="orgCascader" :options="options"
                        @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }" clearable
                        expand-trigger="hover"></el-cascader>
                    <div ref="b_l_echarts" style="height: 250px; width: 100%;"></div>
                </div>
                <div class="tl_con">
                    <HeaderTitle title="清障救援类型占比" />
                    <div class="tl_content">
                        <div class="left">
                            <div ref="pbcChart" style="height: 196px; width: 100%"></div>
                        </div>
                        <div class="chart_data">
                            <div class="chart_data_item" v-for="(c, i) in pieData" :key="i">
                                <div class="top" @click="enterQuery(c.name)">
                                    <div class="item_btn" :style="{ '--color': c.color, backgroundColor: c.bgColor }">
                                    </div>
                                    <span>{{ c.name }}</span>
                                    <span>{{ c.value }}次（{{ c.percent }}%）</span>
                                </div>
                                <div class="chart_border" :style="{
                        borderBottomColor: c.color,
                        borderLeftColor: c.color
                    }">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bottom_item">
                <HeaderTitle title="各公司清障救援情况统计" />
                <div ref="tjChart" id="tjChart" style="margin-top:10px;height: 300px; width: 100%"></div>
            </div>
        </div>
        <div class="c_right">
            <div class="c_header">
                <HeaderTitle title="各公司清障救援情况排名" />
                <div class="tabs">
                    <div @click="handleTabs(1)" :class="['tab', qzjytabs == 1 ? 'tab_s' : '']">总次数</div>
                    <div @click="handleTabs(2)" :class="['tab', qzjytabs == 2 ? 'tab_s' : '']">总金额</div>
                </div>
            </div>
            <AnaysisTable style="height:645px" :tableHeader="companyRankHeader" :tableData="companyRank" @enterList="enterCompanyList1"/>
        </div>
        <!-- echarts图表弹窗 -->
        <el-dialog :title="dialogTitle" :visible.sync="dialogVisible" width="70%">
            <div id="clear_Line" style="width: 100%; height: 600px;"></div>
        </el-dialog>
    </div>
</template>

<script>
import HeaderTitle from '@/components/HeaderTitle'
import AnaysisTable from '@/components/AnaysisTable'
import tChartOption from "@/views/echartsComponents/lineBarChart";
import pieChartOption from "./pieChart";
import { getDicts } from '@/api/system/dict/data'
import { deptTreeSelect } from '@/api/system/user'
import { getDepartmentTree, getDeptListByUser,getorgTree } from '@/api/common'
import * as echarts from 'echarts';
import { getStatTypeList,trendAnalysis } from '@/api/clearanceRescue'
import moment from 'moment'

export default {
    props: {
        info: {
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
        HeaderTitle,
        AnaysisTable
    },
    data() {
        return {
            dialogTitle:'',
            // 所有公司的列表数据
            allCompanyList: [],
            dialogVisible: false,
            pieData: [
                {
                    color: '#FAC858',
                    bgColor: '#FEEFCD',
                }, {
                    color: '#FA9466',
                    bgColor: '#FEDFD2',
                }, {
                    color: '#2F7EF5',
                    bgColor: '#C1D9FD',
                },
                // {
                //     color: '#14C9C9',
                //     bgColor: '#7be390',
                // },
            ],
            qzjytabs: 1, //各公司清障救援情况排名 1总次数 2总金额
            companyRank: [],//各公司清障救援情况排名
            companyRankArr: [],
            companyRankHeader: ['排名', '公司', '总次数'],
            companyList: [],//各公司清障救援情况统计
            tableHeader: ['排名', '公司', '补录次数'],
            tableData: [], //清障救援补录次数
            clearDict: [],//清障救援字典数据
            options: [],//清障救援趋势分析公司数据
            formInline: {
                orgId: null
            }
        }
    },
    watch: {
        info: {
            handler(news) {
                this.companyList = news.companyList.map(e => {
                    return {
                        name: e.name,
                        ext1: e.data,
                        ext2: e.ext1,
                    }
                })
                let that = this
                this.companyRankArr = news.companyRank
                this.tableData = news.recordingList
                this.handleTabs(1)
                const el = document.getElementById('tjChart')
                tChartOption.init(this.$refs["tjChart"]);
                tChartOption.show(this.companyList);
                echarts.getInstanceByDom(el).off('click')
                echarts.getInstanceByDom(el).on('click', function (event) {
                    if (event.event.target.type === 'tspan') {
                        const { text } = event.event.target.style
                        const arr = that.allCompanyList.filter(item => item.deptName == text)
                        that.dialogVisible = true
                        that.getLine(arr[0])
                    }
                })
                let total = 0
                let arr = news.typeList.map((e, index) => {
                    total += Number(e.data)
                    this.pieData[index] = { ...this.pieData[index], name: e.name, value: e.data, percent: e.ext1 }
                    return {
                        name: e.name,
                        value: e.data
                    }
                })
                pieChartOption.init(this.$refs["pbcChart"]);
                pieChartOption.show(arr, total);
            },
            deep: true
        },
        query:{
            handler(n,o){
                if(n.companyId){
                    this.options = []
                    getorgTree({ancestors:n.companyId}).then(res => {
                    this.options = res.data
                    })
                }else{
                    getorgTree().then(res => {
                    this.options = res.data
                    })
                }
            },
            deep:true
        }
    },
    methods: {
           // 获取一个月有多少天 返回的就是最后一天
      getMonthDay(year, month) {
        // console.log(new Date(year, month , 0));
        let days = new Date(year, month, 0).getDate()
        return days
        },

        // 计算开始时间和结束时间 用于跳转页面
        getBusinessTime() {
            let startTime = undefined
            let endTime = undefined
            let Y = moment(new Date).format('yyyy')
            let M = moment(new Date).format('MM')

            // 判断本月、本年、自定义时间
            switch (this.query.timeType) {
                case 'MONTH':
                    startTime = `${Y}-${M}-01 00:00:00`
                    endTime = `${Y}-${M}-${this.getMonthDay(Y, M)} 00:00:00`
                    break;
                case 'YEAR':
                    startTime = `${Y}-01-01 00:00:00`
                    endTime = `${Y}-12-31 00:00:00`
                    break;
                case 'CUSTOM':
                    startTime = this.query.startTime
                    endTime = this.query.endTime
                    break;
                default:
                    break;
            }
            return { startTime, endTime }
        },
        // 清障救援趋势分析选择器改变
        async handleChange(e){
            let arr = []
            arr = this.allCompanyList.filter((item)=>item.deptId == e)
           if(arr.length >0){
            this.getLinePie({companyId:e})
           }else{
            this.getLinePie({deptId:e})
           }
            // this.getLinePie({})
        },
        enterCompanyList1(name){
            let { startTime, endTime } = this.getBusinessTime()
           const arr =  this.allCompanyList.filter(item=>item.deptName == name)
            this.$router.push({path:`/clearanceRescue/query`,query:{...this.query,companyId:arr[0].deptId,anaysis:1,startTime, endTime,status:'6'}})
            // companyId=${arr[0].deptId}
        },
        handleTabs(type) {
            this.qzjytabs = type
            if (type == 1) {
                this.companyRankHeader.splice(2, 1, '总次数')
                this.companyRank = this.companyRankArr.map(e => {
                    return {
                        name: e.name,
                        value: e.data
                    }
                }).sort((a, b) => { return b.value - a.value })
            } else {
                this.companyRankHeader.splice(2, 1, '总金额')
                this.companyRank = this.companyRankArr.map(e => {
                    return {
                        name: e.name,
                        value: e.ext1
                    }
                }).sort((a, b) => { return b.value - a.value })
            }
        },
        // 清障救援趋势分析折线柱状图
        async getLinePie(data={}) {
            let arr = []
            const res = await trendAnalysis(data)
            res.data.map((item)=>{
                arr.push({
                    name:item.name,
                    ext1:item.data,
                    ext2:item.ext1
                })
            })
            tChartOption.init(this.$refs["b_l_echarts"]);
            tChartOption.show(arr);
            tChartOption.edit()
        },
        // 获取清障救援类型字典数据
        async getClearDict() {
            const res = await getDicts('qzjy_qzlx')
            this.clearDict = res.data
        },
        enterQuery(data) {
            let { startTime, endTime } = this.getBusinessTime()
            let arr = this.clearDict.filter(t => t.dictLabel == data)
            if (arr.length == 0) {
                this.$router.push({path:`/clearanceRescue/query`,query:{...this.query,qzlxType:0,anaysis:1,createBeginTime:startTime, createEndTime:endTime,status:'6'}})
                // qzlxType=0
            } else {
                this.$router.push({path:`/clearanceRescue/query`,query:{...this.query,qzlxType:arr[0].dictValue,anaysis:1,createBeginTime:startTime, createEndTime:endTime,status:'6'}})
                // qzlxType=${arr[0].dictValue}
            }
        },
        // 各公司清障情况统计折线图
        async getLine(data) {
            this.dialogTitle = data.deptName + '清障救援情况统计折线图'
            const res = await getStatTypeList({ ...this.query,companyId: data.deptId })
            console.log(res);
            let dataArr = []
            res.data.map(e => {
                dataArr.push({
                    name: e.deptName,
                    ext1: e.count,
                    ext2: e.amount,
                })
            })
            this.$nextTick(() => {
                let chartDom = document.getElementById('clear_Line');
                tChartOption.init(chartDom)
                tChartOption.show(dataArr)
            })
        },
    },
    mounted() {
        this.getLinePie()
        this.getClearDict()
        // 获取清障救趋势公司下拉选择
        // getDeptListByUser().then(
        //     res => {
        //         console.log(res);
        //         this.options  = res.data  
        //     }
        //     )
        // 获取所有公司的数据
        getDeptListByUser().then(
            res => {
                this.allCompanyList = res.data
            }
        )
        getorgTree().then(res => {
            this.options = res.data
        })
    },
}
</script>

<style lang="scss" scoped>
.c_content {
    font-family: Source Han Sans, Source Han Sans;
    display: flex;

    .c_left {
        flex: 2;
        margin-right: 16px;

        .top_item {
            display: flex;

            .tl_con {
                flex: 1;
                height: 340px;
                background: #FFFFFF;
                margin-right: 16px;

                &:last-child {
                    margin-right: 0;
                }

                .lc_item {
                    display: flex;
                    justify-content: center;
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

                    // .hb {
                    //     flex: 1;
                    //     text-align: left;
                    //     font-size: 12px;

                    //     .red {
                    //         display: block;
                    //         width: 104px;
                    //         height: 24px;
                    //         line-height: 24px;
                    //         background: #FFF6F6;
                    //         text-align: center;
                    //         border-radius: 255px 255px 255px 255px;
                    //         color: #FF2E2E;
                    //     }

                    //     .green {
                    //         display: block;
                    //         width: 104px;
                    //         height: 24px;
                    //         line-height: 24px;
                    //         text-align: center;
                    //         background: #F7FFF9;
                    //         color: #1AB74A;
                    //     }
                    // }

                    .number {
                        flex: 1;
                        text-align: left;
                        font-size: 22px;
                        font-weight: 700;
                        color: #222222;
                        margin-left: 50px;

                        span {
                            font-size: 16px;
                            color: #B5B5B5;
                        }
                    }
                }

                .tl_content {
                    display: flex;
                    width: 100%;
                    justify-content: space-between;
                    align-items: center;
                    padding: 40px 50px 50px 20px;
                    box-sizing: border-box;

                    .left {
                        flex: 1;
                    }

                    .chart_data {
                        flex: 1;

                        .chart_data_item {
                            margin-bottom: 15px;

                            &:last-child {
                                margin-bottom: 0;
                            }

                            .top {
                                display: flex;
                                justify-content: space-between;
                                padding: 0 25px 10px;
                                position: relative;

                                .item_btn {
                                    width: 20px;
                                    height: 20px;
                                    position: absolute;
                                    left: 0;
                                    top: -2px;
                                    transform: translateX(-50%);
                                    z-index: 1;

                                    &::after {
                                        display: block;
                                        width: 10px;
                                        height: 10px;
                                        content: "";
                                        position: absolute;
                                        left: 50%;
                                        top: 50%;
                                        transform: translate(-50%, -50%);
                                        background-color: var(--color);
                                        border-radius: 50%;
                                    }
                                }
                            }

                            .chart_border {
                                border: 2px solid transparent;
                                height: 13px;
                                transform: translateY(-13px);
                            }



                        }

                    }
                }


            }
        }

        .bottom_item {
            margin-top: 16px;
            background: #FFFFFF;
            height: 340px;
        }
    }

    .c_right {
        flex: 1;
        height: 696px;
        background: #FFFFFF;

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
        }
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