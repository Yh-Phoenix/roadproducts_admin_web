<template>
    <div class="list">
        <div class="l_item" v-for="(item, index) in list" :key="index">
            <HeaderTitle :title="item.title" />
            <div v-if="item.type == 1" class="l_content">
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
                <div class="gl_item">
                    <span class="totitle">
                        10分钟出发率
                    </span>
                    <el-progress type="circle" style="margin: 4px 0;" :width="64" :stroke-width="8"
                        :percentage="item.within10MinSetOut" color="#165DFF"></el-progress>
                    <!-- <span class="btn" @click="handleGoTo(1)">
                        查看详情
                    </span> -->
                </div>
                <div class="gl_item">
                    <span class="totitle">
                        40分钟到达率
                    </span>
                    <el-progress type="circle" style="margin: 4px 0;" :width="64" :stroke-width="8"
                        :percentage="item.within40MinReach" color="#14C9C9"></el-progress>
                    <!-- <span class="btn" @click="handleGoTo(2)">
                        查看详情
                    </span> -->
                </div>
                <div class="gl_item">
                    <span class="totitle">
                        平均完成时间
                    </span>
                    <span class="wctime">
                        {{ item.avgCompletionTime }}
                    </span>
                    <!-- <span class="btn" style="color: #fff;">
                        1
                    </span> -->
                </div>
            </div>
        </div>
    </div>
</template>
<script>
    import HeaderTitle from '@/components/HeaderTitle'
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
            }
        },
        components: {
            HeaderTitle
        },
        data() {
            return {
                list: []
            }
        },
        watch: {
            info: {
                handler(news) {
                    let arr = [
                        {
                            type: 1,
                            title: '清账救援次数',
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
                            avgCompletionTime: news.avgCompletionTime || 0,
                        }
                    ]
                    this.list = arr
                },
                deep: true
            }
        },
        methods: {
            handleGoTo(type) {
                console.log(this.formInline)
                this.$router.push({
                    path: '/clearanceRescue/query',
                    query: {
                        startTime:this.formInline.startTime,
                        endTime:this.formInline.endTime,
                        timeType:this.formInline.timeType,
                        type
                    }
                })
            }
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