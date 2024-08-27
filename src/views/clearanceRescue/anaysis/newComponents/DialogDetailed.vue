<template>
    <div class="dialog_detailed">
        <ParamsCom :hasDelayRescue="false" :handerQuery="queryFn"></ParamsCom>

        <div class="content" v-loading="loading">

            <el-row :gutter="24">
                <el-col :span="3">
                    <div class="title">
                        清障救援形式
                    </div>

                    <div class="type_list">
                        <ul v-for="item in typeList" :key="item.id">
                            <li @click="() => item.isTitle ? activeType = item.id : ''" class="second_title"
                                :class="{ 'active_li': item.id == activeType && item.isTitle }">{{
            item.secondTitle }}</li>
                            <li @click="activeType = t.id" v-for="t in item.children" :key="t.id"
                                :class="{ 'active_li': t.id == activeType }">
                                {{ t.label }}</li>
                        </ul>
                        <!-- <ul>
                            <li class="second_title">自主救援</li>
                            <li>正常清障救援</li>
                            <li>出发空驶</li>
                            <li>正常+空驶小计</li>
                            <li>延后救援</li>
                            <li>总计</li>

                        </ul>
                        <ul>
                            <li class="second_title">社会救援</li>
                            <li>正常清障救援</li>
                            <li>出发空驶</li>
                            <li>总计</li>
                        </ul> -->

                    </div>

                </el-col>

                <el-col :span="21">
                    <div class="title" style="margin-bottom: 10px;">
                        具体明细
                    </div>

                    <vxe-table :span-method="colspanMethod" border height="460" :data="tableData" align="center">
                        <vxe-column title="序号" field="index" width="60"></vxe-column>
                        <vxe-column title="公司名称" field="companyName"></vxe-column>

                        <vxe-colgroup title="调度任务数(个)">
                            <vxe-column field="ddCount" title="任务总数"></vxe-column>
                            <vxe-column field="ddYwjCount" title="已完结任务数"></vxe-column>
                            <vxe-column field="ddWwjCount" title="未完结任务数"></vxe-column>
                        </vxe-colgroup>

                        <vxe-colgroup title="清障救援工单数(个)">
                            <vxe-column field="totalDelayTime" title="工单总数/挂起时长">
                                <template #default="{ row }">
                                    {{ row.totalCount }} / {{ row.totalDelayTime }}
                                </template>
                            </vxe-column>
                            <vxe-column field="completedCount" title="已完结工单数/挂起时长">
                                <template #default="{ row }">
                                    {{ row.completedCount }} / {{ row.completedDelayTime }}
                                </template>
                            </vxe-column>
                            <vxe-column field="notCompletedCount" title="未完结工单数/挂起时长">
                                <template #default="{ row }">
                                    {{ row.notCompletedCount }} / {{ row.notCompletedDelayTime }}
                                </template>
                            </vxe-column>
                            <vxe-column field="completedRate" title="完结率"></vxe-column>
                        </vxe-colgroup>

                        <vxe-colgroup title="清障救援金额(元)">
                            <vxe-column field="totalAmount" title="总金额"></vxe-column>
                            <vxe-column field="receivedAmount" title="已收总金额"></vxe-column>
                            <vxe-column field="notReceivedAmount" title="未收总金额"></vxe-column>
                        </vxe-colgroup>

                        <vxe-colgroup title="清障救援里程(公里)">
                            <vxe-column field="totalMileage" title="清障救援工单里程"></vxe-column>
                            <vxe-column field="trailerMileage" title="清障救援拖行里程"></vxe-column>
                        </vxe-colgroup>
                        <vxe-column field="cz" width="80" title="操作">
                            <template #default="{ row }">
                                <el-button type="text" @click="handleDetail(row)">详情</el-button>
                            </template>
                        </vxe-column>

                    </vxe-table>
                </el-col>
            </el-row>

        </div>
    </div>
</template>

<script>
import ParamsCom from "./paramsCom"
import { basicInfoAnalysis, efficiencyInfo } from "@/api/clearanceRescue/anaysis.js";

export default {
    components: { ParamsCom },
    watch: {
        activeType: {
            handler(n, o) {
                if (n == o) {
                    return
                }

                switch (n) {
                    case 'all':
                        this.formInline.rescueType = undefined
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = undefined
                        break;
                    case 'zz_zc':
                        // 自主救援-正常
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 0
                        this.formInline.isAbnormal = 0
                        break;
                    case 'zz_cfks':
                        // 自主救援-出发空驶
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = 1
                        break;
                    case 'zz_zcxj':
                        // 自主救援-正常+空驶小计
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 0
                        this.formInline.isAbnormal = 1
                        break;
                    case 'zz_yhjy':
                        // 自主救援-延后救援
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = 1
                        this.formInline.isAbnormal = undefined
                        break;
                    case 'zz_zj':
                        // 自主救援-总计
                        this.formInline.rescueType = 1
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = undefined
                        break;
                    case 'sh_zc':
                        // 社会救援-正常
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = 0
                        break;
                    case 'sh_cfks':
                        // 社会救援-出发空驶
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = 1
                        break;
                    case 'sh_zj':
                        // 社会救援-总计
                        this.formInline.rescueType = 2
                        this.formInline.isDelayedRescue = undefined
                        this.formInline.isAbnormal = undefined
                        break;
                    default:
                        break;
                }

                this.getBasicInfoAnalysis()

            },
            deep: true,
            immediate: true,

        },
    },
    data() {
        return {
            loading: false,
            // 左边类型选择
            typeList: [
                {
                    secondTitle: '合计',
                    id: 'all',
                    // 用来判断是否是标题 区分 合计、自主救援和社会救援
                    isTitle: true,
                    children: []
                },
                {
                    secondTitle: '自主救援',
                    id: 'zz',

                    children: [
                        {
                            label: '正常清障救援',
                            id: 'zz_zc',
                        },
                        {
                            label: '出发空驶',
                            id: 'zz_cfks',
                        },
                        {
                            label: '正常+空驶小计',
                            id: 'zz_zcxj',
                        },
                        {
                            label: '延后救援',
                            id: 'zz_yhjy',
                        },
                        {
                            label: '总计',
                            id: 'zz_zj',
                        },
                    ]
                },
                {
                    secondTitle: '社会救援',
                    id: 'sh',
                    children: [
                        {
                            label: '正常清障救援',
                            id: 'sh_zc',
                        },
                        {
                            label: '出发空驶',
                            id: 'sh_cfks',
                        },
                        {
                            label: '总计',
                            id: 'sh_zj',
                        },
                    ]
                },
            ],
            activeType: 'all',
            formInline: {},
            tableData: []
        };
    },

    mounted() {

    },

    methods: {

        colspanMethod({ row, column, $rowIndex }) {
            if (column.property === 'index') {
                // 判断当前行的 'companyName' 是否是 '总计' 或 '小计'
                if (row.companyName === '总计' || row.companyName === '小计') {
                    // 计算合并后的列数
                    // console.log(column);
                    // for (let i = column.$index + 1; i < column.$table.columns.length; i++) {
                    //     if (column.$table.columns[i].property === 'index') {
                    //         colspan++;
                    //     } else {
                    //         break;
                    //     }
                    // }
                    return { rowspan: 1, colspan: 2 };
                }
            }

            // 默认配置
            return {};
        },



        handleDetail() { },
        queryFn() { },
        async getBasicInfoAnalysis() {
            this.loading = true
            let parmas = { ...this.formInline }
            let { data } = await basicInfoAnalysis(parmas)
            this.tableData = data.map((t, i) => {
                t.index = i + 1
                return t
            })
            console.log(this.tableData);
            this.loading = false

        }
    },
};
</script>

<style lang="scss" scoped>
.dialog_detailed {


    .content {

        .title {
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 700;
            font-size: 14px;
            color: #333333;
            line-height: 22px;
            text-align: left;
            font-style: normal;
            text-transform: none;
            padding-left: 8px;
            position: relative;

            &::before {
                display: inline-block;
                content: '';
                position: absolute;
                left: 0;
                top: 0;
                transform: translateY(20%);
                width: 4px;
                height: 14px;
                background: #2F7EF5;
                border-radius: 25px 25px 25px 25px;
            }
        }

        .type_list {
            ul {
                list-style: none;
                margin: 6px 0;
                padding: 0;
                background-color: #F6F7F8;


                li {
                    list-style: none;
                    cursor: pointer;
                    padding: 15px 10px 10px 25px;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 400;
                    font-size: 14px;
                    color: #999999;
                    text-align: left;
                    font-style: normal;
                    text-transform: none;

                    &.second_title {
                        padding-left: 10px;
                        font-family: Source Han Sans, Source Han Sans;
                        font-weight: 400;
                        font-size: 14px;
                        color: #333333;
                        text-align: left;
                        font-style: normal;
                        text-transform: none;

                    }


                    &.active_li {
                        color: #2F7EF5;
                        background: #E4EEFF;
                        box-shadow: 0px 2px 4px 0px rgba(47, 126, 245, 0.3);
                        border-radius: 2px 2px 2px 2px;
                    }

                }
            }
        }

    }

}
</style>