<!-- 组织机构管理/统计分析 -->
<template>
    <div class="statistical-analysis">

        <div class="params">
            <el-form ref="ruleForm" :model="formInline">
                <el-row>
                    <el-col :span="4">
                        <el-form-item label-width="100px" label="公司名称" prop="companyId">
                            <el-select @change="selectCompany" v-model="formInline.companyId" clearable placeholder="选择公司">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="4">
                        <!-- <el-form-item label-width="100px" label="部门名称" prop="companyId">
                            <el-select :disabled="!company" v-model="department" clearable placeholder="选择部门">
                                <el-option v-for="item in options" :key="item.value" :label="item.label"
                                    :value="item.value"></el-option>
                            </el-select>
                        </el-form-item> -->

                        <el-form-item label-width="100px" label="所属部门：" prop="orgId">
                            <el-cascader :key="cascaderKey" :disabled="!departmentalList" :options="departmentalList"
                                @change="handleChange" :props="{ value: 'id' }"></el-cascader>
                        </el-form-item>


                    </el-col>

                    <el-col :span="6" style="margin-left: 20px;">
                        <el-button type="primary" icon="el-icon-search" @click="getData(formInline)">搜索</el-button>
                        <el-button icon="el-icon-refresh" @click="resetFrom">重置</el-button>
                    </el-col>

                </el-row>
            </el-form>

        </div>

        <div class="card-list" v-show="personnelAgeVO">
            <ChartCard :title="'人员年龄统计'">
                <div id="rynltjEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>
            <ChartCard :title="'人员性别统计'">
                <div id="ryxbtjEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>
            <ChartCard :title="'人员岗位统计'">
                <div id="rygwtjEcharts" ref="rygwtjEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>

            <ChartCard :title="'车辆工作分类统计'">
                <div id="clgzflEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>
            <ChartCard :title="'车辆年限统计'">
                <div id="clnxtjEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>
            <ChartCard :title="'车辆使用状态统计'">
                <div id="clsyztEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>
            <ChartCard :title="'过去7日车辆行驶里程情况(km)'">
                <div id="clxslcEcharts" style="height: 240px; width: 100%"></div>

            </ChartCard>
            <ChartCard :title="'车辆总里程统计'">
                <div id="clzlcEcharts" style="height: 240px; width: 100%"></div>
            </ChartCard>

            <div class="card">

            </div>


        </div>


    </div>
</template>

<script>
import { getDeptList, getDepartmentList } from "@/api/common.js";
import ChartCard from '@/components/ChartCard'
import { getStatisticalData } from '@/api/organizationalStructure'
import * as echarts from 'echarts';

export default {
    data() {
        return {
            // 人员年龄统计数据
            personnelAgeVO: '',
            // 人员年龄统计echarts对象
            rynltjEcharts: '1',
            // 人员性别统计数据
            sexRatioVO: '',
            // 人员性别统计echarts对象
            ryxbtjEcharts: '',

            // 车辆工作分类统计数据
            vehicleRatioVOList: '',
            // 车辆工作分类echarts对象
            clgzflEcharts: '',

            // 车辆使用状态统计数据
            vehicleStatusVOList: '',
            clsyztEcharts: '',

            // 车辆总里程统计数据
            vehicleMileageRangeVOList: '',
            clzlcEcharts: '',

            // 人员岗位统计数据
            postRatioVOList: [],
            rygwtjEcharts: '',

            // 车辆年限统计统计数据
            vehicleDateRangeVOList: '',
            clnxtjEcharts: '',

            // 过去7日车辆行驶里程情况数据
            vehicleSevenDayVOList: '',
            clxslcEcharts: '',

            // 部门选择
            department: '',
            // 公司数据
            depList: [],
            // 部门数据
            departmentalList: null,

            // 联级选择器的key
            cascaderKey: 0,
            // 提交的数据
            formInline: {
                orgId: "",
                companyId: ''
            },
        };
    },

    components: { ChartCard },
    created() {
        this.getData().then(() => {
            this.initFn()
        })

        this.getDptData()
    },
    mounted() {

        // this.$nextTick(() => this.initFn())
    },



    methods: {

        // 重置
        resetFrom() {
            this.formInline = {
                orgId: "",
                companyId: ''
            }

            this.departmentalList = []
            this.cascaderKey = 0
        },

        // 部门级联选择器
        handleChange(id) {
            this.formInline.orgId = id[id.length - 1]
            console.log(this.formInline);
        },

        //公司选择方法 
        selectCompany(v) {
            // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
            this.cascaderKey++
            getDepartmentList(v).then(({ data }) => {
                console.log(data);
                this.departmentalList = data
                console.log(this.departmentalList);
            })
        },

        // 获取统计数据
        async getData(obj = {}) {
            let data = await getStatisticalData(obj)
            console.log(data);
            this.personnelAgeVO = data.data.personnelAgeVO
            this.sexRatioVO = data.data.sexRatioVO
            this.vehicleRatioVOList = data.data.vehicleRatioVOList
            this.vehicleStatusVOList = data.data.vehicleStatusVOList
            this.postRatioVOList = data.data.postRatioVOList
            this.vehicleDateRangeVOList = data.data.vehicleDateRangeVOList
            this.vehicleSevenDayVOList = data.data.vehicleSevenDayVOList
            this.vehicleMileageRangeVOList = data.data.vehicleMileageRangeVOList
        },

        // 人员年龄统计echart图
        // async initRynltj() {
        //     this.rynltjEcharts = echarts.init(document.getElementById('rynltjEcharts'));
        //     const picData = [
        //         { value: this.personnelAgeVO.sixteenToTwentyNum, name: this.personnelAgeVO.sixteenToTwentyRange },
        //         { value: this.personnelAgeVO.twentyOneToThirtyNum, name: this.personnelAgeVO.twentyOneToThirtyRange },
        //         { value: this.personnelAgeVO.thirtyOneToFortyNum, name: this.personnelAgeVO.thirtyOneToFortyRange },
        //         { value: this.personnelAgeVO.fortyOneToFiftyNum, name: this.personnelAgeVO.fortyOneToFiftyRange },
        //         { value: this.personnelAgeVO.fiftyOneAndAboveNum, name: this.personnelAgeVO.fiftyOneAndAboveRange },
        //     ]
        //     // 配置项
        //     this.rynltjEcharts.setOption({
        //         tooltip: {
        //             trigger: 'item'
        //         },
        //         legend: {
        //             right: '100px',
        //             top: '70px',
        //             // left: 'center'
        //             orient: 'vertical',
        //             icon: 'circle',
        //         },
        //         color: ['#00A2FF', '#32C5E9', '#FFDB5C', '#FF9F7F', '#00A2FF'],
        //         series: [
        //             {
        //                 type: 'pie',
        //                 radius: ['40%', '55%'],
        //                 avoidLabelOverlap: false,
        //                 left: '-55%',
        //                 label: {
        //                     show: false,
        //                     position: 'center'
        //                 },
        //                 emphasis: {
        //                     label: {
        //                         show: true,
        //                         fontSize: 16,
        //                         fontWeight: 'bold'
        //                     }
        //                 },
        //                 labelLine: {
        //                     show: false
        //                 },
        //                 data: picData
        //             }
        //         ]
        //     })
        // },

        // 人员性别统计echart图
        // async initRyxbtj() {
        //     this.ryxbtjEcharts = echarts.init(document.getElementById('ryxbtjEcharts'));
        //     const picData = [
        //         { value: this.sexRatioVO.maleCount, name: this.sexRatioVO.maleStr + ' ' + this.sexRatioVO.femalePercentage + '%' },
        //         { value: this.sexRatioVO.femaleCount, name: this.sexRatioVO.femaleStr + ' ' + this.sexRatioVO.malePercentage + '%' },
        //         { value: this.sexRatioVO.unknownCount, name: this.sexRatioVO.unknownStr + ' ' + this.sexRatioVO.unknownPercentage + '%' },
        //     ]
        //     // 配置项
        //     this.ryxbtjEcharts.setOption({
        //         tooltip: {
        //             trigger: 'item'
        //         },
        //         legend: {
        //             right: '100px',
        //             top: '70px',
        //             // left: 'center'
        //             orient: 'vertical',
        //             icon: 'circle',
        //         },
        //         color: ['#00A2FF', '#32C5E9', '#FFDB5C', '#FF9F7F', '#00A2FF'],
        //         series: [
        //             {
        //                 type: 'pie',
        //                 radius: ['40%', '55%'],
        //                 avoidLabelOverlap: false,
        //                 left: '-55%',
        //                 label: {
        //                     show: false,
        //                     position: 'center'
        //                 },
        //                 emphasis: {
        //                     label: {
        //                         show: true,
        //                         fontSize: 16,
        //                         fontWeight: 'bold'
        //                     }
        //                 },
        //                 labelLine: {
        //                     show: false
        //                 },
        //                 data: picData
        //             }
        //         ]
        //     })
        // },

        // dom:绑定元素id dataArr:传入的数据 也就是echart需要的[{value:'',name:''}] type:echarts图类型
        // 注意id 和echarts对象名字一样就不需要传echarts对象 如果不一致请传echarts对象 this.$data[dom]就是 如果不一致请传echarts对象
        initEchartFn(dom, dataArr, type, xDataArr) {
            //饼状图(中间空)方法 
            this.$data[dom] = echarts.init(document.getElementById(dom));
            // 配置项
            if (type == 'bar') {
                this.$nextTick(() => {
                    // 绘制图表
                    this.$data[dom].setOption({
                        tooltip: {
                            trigger: 'item'
                        },
                        // color: ['#00A2FF', '#32C5E9', '#FFDB5C', '#FF9F7F', '#00A2FF'],
                        xAxis: {
                            data: xDataArr
                        },
                        yAxis: {

                        },
                        series: [
                            {
                                type: 'bar',
                                data: dataArr,
                            }
                        ]
                    });
                    return false
                });
            } else if (type == 'line') {
                this.$data[dom].setOption({
                    title: {
                        // text: 'Stacked Line'
                    },
                    tooltip: {
                        trigger: 'axis'
                    },
                    legend: {
                        data: ['清障救援车辆', '路网巡查车辆']
                    },
                    grid: {
                        left: '3%',
                        right: '4%',
                        bottom: '3%',
                        containLabel: true
                    },
                    toolbox: {
                        feature: {
                            saveAsImage: {}
                        }
                    },
                    xAxis: {
                        type: 'category',
                        boundaryGap: false,
                        data: xDataArr
                    },
                    yAxis: {
                        type: 'value'
                    },
                    series: [
                        {
                            name: '清障救援车辆',
                            type: 'line',
                            stack: 'Total',
                            data: dataArr[0],
                            lineStyle: {
                                normal: {
                                    color: '#fbca45',
                                    width: 4,
                                    // type: 'dashed'
                                }
                            }
                        },
                        {
                            name: '路网巡查车辆',
                            type: 'line',
                            stack: 'Total',
                            data: dataArr[1],
                            lineStyle: {
                                normal: {
                                    color: '#e596e9',
                                    width: 4,
                                    // type: 'dashed'
                                }
                            }
                        },

                    ]
                });

            } else if (!type) {

                this.$data[dom].setOption({
                    tooltip: {
                        trigger: 'item'
                    },
                    legend: {
                        right: '100px',
                        top: '70px',
                        // left: 'center'
                        orient: 'vertical',
                        icon: 'circle',
                    },
                    color: ['#00A2FF', '#32C5E9', '#FFDB5C', '#FF9F7F', '#00A2FF'],
                    series: [
                        {
                            type: 'pie',
                            radius: ['40%', '55%'],
                            avoidLabelOverlap: false,
                            left: '-55%',
                            label: {
                                show: false,
                                position: 'center'
                            },
                            emphasis: {
                                label: {
                                    show: true,
                                    fontSize: 16,
                                    fontWeight: 'bold'
                                }
                            },
                            labelLine: {
                                show: false
                            },
                            data: dataArr
                        }
                    ],

                })

            }



        },

        initFn() {
            // 人员年龄统计echart图初始化
            this.initEchartFn('rynltjEcharts', [
                { value: this.personnelAgeVO.sixteenToTwentyNum, name: this.personnelAgeVO.sixteenToTwentyRange },
                { value: this.personnelAgeVO.twentyOneToThirtyNum, name: this.personnelAgeVO.twentyOneToThirtyRange },
                { value: this.personnelAgeVO.thirtyOneToFortyNum, name: this.personnelAgeVO.thirtyOneToFortyRange },
                { value: this.personnelAgeVO.fortyOneToFiftyNum, name: this.personnelAgeVO.fortyOneToFiftyRange },
                { value: this.personnelAgeVO.fiftyOneAndAboveNum, name: this.personnelAgeVO.fiftyOneAndAboveRange },
            ])

            // 人员性别统计echart图初始化
            this.initEchartFn('ryxbtjEcharts', [
                { value: this.sexRatioVO.maleCount, name: this.sexRatioVO.maleStr + ' ' + this.sexRatioVO.femalePercentage + '%' },
                { value: this.sexRatioVO.femaleCount, name: this.sexRatioVO.femaleStr + ' ' + this.sexRatioVO.malePercentage + '%' },
                { value: this.sexRatioVO.unknownCount, name: this.sexRatioVO.unknownStr + ' ' + this.sexRatioVO.unknownPercentage + '%' },
            ])

            // 车辆工作分类统计echart图初始化
            let clgzflArr = this.vehicleRatioVOList.map(item => {
                return { value: item.vehicleCount, name: item.vehicleClass + ' ' + item.vehiclePercentage + '%' }
            })
            this.initEchartFn('clgzflEcharts', clgzflArr)

            // 车辆使用状态统计echart图初始化
            let clsyztArr = this.vehicleStatusVOList.map(item => {
                return { value: item.count, name: item.status + ' ' + item.percentage + '%' }
            })
            this.initEchartFn('clsyztEcharts', clsyztArr)

            // 车辆总里程统计echart图初始化
            let clzlcArr = this.vehicleMileageRangeVOList.map(item => {
                return { value: item.vehicleCount, name: item.mileageRange + ' ' + item.percentage + '%' }
            })
            this.initEchartFn('clzlcEcharts', clzlcArr)


            // 过去7日车辆行驶里程情况echart图初始化(折线图)
            let clxslcArr = [
                [], []
            ]
            let clxslcXArr = this.vehicleSevenDayVOList.map(item => {
                clxslcArr[0].push(item.vehicleQzCount)
                clxslcArr[1].push(item.vehicleLwCount)
                return item.dateStr
            })
            this.initEchartFn('clxslcEcharts', clxslcArr, 'line', clxslcXArr)

            // 人员岗位统计echart图初始化(柱状图)
            let rygwXArr = []
            let rygwArr = this.postRatioVOList.map(item => {
                rygwXArr.push(item.postName)
                return item.postCount * 1
            })
            this.initEchartFn('rygwtjEcharts', rygwArr, 'bar', rygwXArr)



            // 车辆年限统计echart图初始化(柱状图)
            let clnxXArr = []
            let clnxArr = this.vehicleDateRangeVOList.map(item => {
                clnxXArr.push(item.dateRange)
                return item.vehicleCount * 1
            })
            this.initEchartFn('clnxtjEcharts', clnxArr, 'bar', clnxXArr)

        },

        async getDptData() {
            // console.log(deptId);
            const { data } = await getDeptList({ parentId: 100, status: 0 });
            this.depList = data;
            console.log(data);
        },
    },
}
</script>

<style lang="scss" scoped>
.statistical-analysis {
    min-height: 1036px;
    background-color: #ecf0f4;
    padding: 15px;

    .params {
        height: 65px;
        box-sizing: border-box;
        background-color: #fff;
        padding: 15px 0 0px;
    }

    .card-list {
        width: 100%;
        min-height: 100vh;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        margin-top: 25px;

        .card {
            width: 32.7%;
        }
    }
}
</style>