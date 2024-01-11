<template>
    <div class="c_content">
        <div class="c_left">
            <div class="top_item">
                <div class="tl_con">
                    <HeaderTitle title="清障救援补录次数" />
                    <div class="lc_item">
                        <div class="cs">
                            总次数
                        </div>
                        <div class="number">
                            0 <span>次</span>
                        </div>
                        <!-- <div class="hb">
                         <span :class="[item.topHB > 0 ? 'red' : 'green']">环比：{{ item.topHB }}% <img
                                :src="item.topHB > 0 ? require('@/assets/icons/to-top-red.png') : require('@/assets/icons/to-top-green.png')"
                                style="height: 12px;width: 12px;" alt="">
                        </span>
                    </div> -->
                    </div>
                    <AnaysisTable style="height:260px" :tableHeader="tableHeader" :tableData="tableData" />
                </div>
                <div class="tl_con">
                    <HeaderTitle title="清障救援类型占比" />
                    <div class="tl_content">
                        <div class="left">
                            <div ref="pbcChart" style="height: 196px; width: 100%"></div>
                        </div>
                        <div class="chart_data">
                            <div class="chart_data_item" v-for="(c, i) in pieData" :key="i">
                                <div class="top">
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
                <div ref="tjChart" style="margin-top:10px;height: 300px; width: 100%"></div>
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
            <AnaysisTable style="height:645px" :tableHeader="companyRankHeader" :tableData="companyRank" />
        </div>
    </div>
</template>
<script>
    import HeaderTitle from '@/components/HeaderTitle'
    import AnaysisTable from '@/components/AnaysisTable'
    import tChartOption from "@/views/echartsComponents/lineBarChart";
    import pieChartOption from "./pieChart";
    export default {
        props: {
            info: {
                type: Object,
                default: () => {
                    return {}
                }
            }
        },
        components: {
            HeaderTitle,
            AnaysisTable
        },
        data() {
            return {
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
                    {
                        color: '#14C9C9',
                        bgColor: '#7be390',
                    },
                ],
                qzjytabs: 1, //各公司清障救援情况排名 1总次数 2总金额
                companyRank: [],//各公司清障救援情况排名
                companyRankArr: [],
                companyRankHeader: ['排名', '公司', '总次数'],
                companyList: [],//各公司清障救援情况统计
                tableHeader: ['排名', '公司', '补录次数'],
                tableData: [] //清障救援补录次数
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
                    this.companyRankArr = news.companyRank
                    this.tableData = news.recordingList
                    this.handleTabs(1)
                    tChartOption.init(this.$refs["tjChart"]);
                    tChartOption.show(this.companyList);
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
            }
        },
        methods: {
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
            }
        }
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