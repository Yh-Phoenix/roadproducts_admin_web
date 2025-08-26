<template>
    <div class="road-overview" style="padding: 25px;">
        <div class="card-cont">
            <div class="total-company">
                <vxe-grid border :header-cell-style="{ background: '#eef6fa', color: '#000' }" highlight-hover-row
                    auto-resize max-height="600" :loading="table.loading" :columns="columns" :data="table.datas">
                </vxe-grid>
            </div>

            <div class="table-box" v-if="!isShow">
                <div class="query-list" style="padding: 20px">
                    <el-select v-model="companyType" clearable placeholder="请选择公司类型">
                        <el-option v-for="item in companyTypeList" :key="item.dictValue" :label="item.dictLabel"
                            :value="item.dictValue"></el-option>
                    </el-select>

                    <el-button style="margin-left: 10px" type="primary" @click="onSubmit(0)">查询</el-button>
                </div>

                <el-table :data="tableData" border :loading="loading" row-key="companyId"
                    :header-cell-style="{ background: '#eef6fa' }">
                    <el-table-column label="路产里程情况概览" align="center">
                        <el-table-column prop="companyDesc" label="公司名称">

                            <template slot-scope="scope">

                                <span v-if="scope.row.companyDesc != '总计'" @click="clickCells(1, scope.row)"
                                    style="color: #1890ff;cursor: pointer;">{{ scope.row.companyDesc
                                    }}</span>
                                <span v-else>{{ scope.row.companyDesc }}</span>

                            </template>
                        </el-table-column>
                        <el-table-column prop="allRoadDistance" label="路段总长（km）" />
                        <el-table-column prop="mainRoadDistance" label="主线路段里程（km）" />
                        <el-table-column prop="rampLinkDistance" label="匝道、连接线里程（km）" />
                        <el-table-column prop="bridgeLength" label="桥梁里程（km）" />
                        <el-table-column prop="tunnelLength" label="隧道里程（km）" />
                        <el-table-column prop="bridgeTunnelPercent" label="桥隧占比" />
                    </el-table-column>
                </el-table>


            </div>


            <div class="table-box" v-else>
                <roadInfo :currentData="currentData" ref="roadInfo" @changeIsShow="clickCells" :type="1"></roadInfo>
            </div>



            <div class="table-box" v-if="!isShow2">

                <div class="query-list" style="padding: 20px">
                    <el-select v-model="companyType2" clearable placeholder="请选择公司类型">
                        <el-option v-for="item in companyTypeList" :key="item.dictValue" :label="item.dictLabel"
                            :value="item.dictValue"></el-option>
                    </el-select>

                    <el-button style="margin-left: 10px" type="primary" @click="onSubmit(1)">查询</el-button>
                </div>
                <el-table :data="tableData2" border :loading="loading" row-key="companyId"
                    :header-cell-style="{ background: '#eef6fa' }" style="margin-top: 30px">
                    <el-table-column label="路产数量情况概览" align="center">
                        <!-- <el-table-column prop="companyDesc" label="单位名称" /> -->

                        <el-table-column prop="companyDesc" label="公司名称">

                            <template slot-scope="scope">

                                <span v-if="scope.row.companyDesc != '总计'" @click="clickCells(2, scope.row)"
                                    style="color: #1890ff;cursor: pointer;">{{ scope.row.companyDesc
                                    }}</span>

                                <span v-else>{{ scope.row.companyDesc }}</span>

                            </template>


                        </el-table-column>

                        <el-table-column label="路段情况" align="center">
                            <el-table-column prop="mainRoadCnt" label="主线路段数" />
                            <el-table-column prop="interFlowCnt" label="互通数" />
                            <el-table-column prop="rampCnt" label="匝道数" />
                            <el-table-column prop="linkCnt" label="连接线数" />
                        </el-table-column>
                        <el-table-column label="桥梁情况" align="center">
                            <el-table-column prop="mainBridgeCnt" label="主线桥(座）" />
                            <el-table-column prop="rampBridgeCnt" label="匝道桥(座）" />
                            <el-table-column prop="flumeBridgeCnt" label="匝道桥(渡槽）" />
                            <el-table-column prop="overlineBridgeCnt" label="天桥(座）" />
                            <el-table-column prop="bridgeCnt" label="桥梁合计(座）" />
                        </el-table-column>
                        <el-table-column label="涵洞情况" align="center">
                            <el-table-column prop="mainCulvertCnt" label="主线涵洞(座）" />
                            <el-table-column prop="rampCulvertCnt" label="匝道涵洞(座）" />
                            <el-table-column prop="culvertCnt" label="涵洞合计(座）" />
                        </el-table-column>
                        <el-table-column label="隧道情况" align="center">
                            <el-table-column prop="tunnelCnt" label="隧道(座）" />
                        </el-table-column>
                    </el-table-column>
                </el-table>

            </div>

            <div class="table-box" v-else>

                <roadInfo :currentData="currentData2" ref="roadInfo" @changeIsShow="clickCells" :type="2"></roadInfo>
            </div>
        </div>
    </div>
</template>


<script>
import {
    reqAllRoadSourceInfos,
} from "@/api/organizationManagement";
import { getDictList } from "@/api/common.js";
import roadInfo from "../organizationManagement/unitDetails/common/roadInfo.vue";

export default {
    components: { roadInfo },
    data() {
        return {
            // 是否展示点击公司后展示的数据
            isShow: false,
            isShow2: false,
            currentData: {},
            currentData2: {},

            tableData: [],
            tableData2: [],

            loading: false,
            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: "left",
                    pageSizes: [10, 20, 50],
                    layouts: [
                        "Sizes",
                        "PrevJump",
                        "PrevPage",
                        "Number",
                        "NextPage",
                        "NextJump",
                        "FullJump",
                        "Total",
                    ],
                    perfect: true,
                },
                datas: [],
            },

            // 公司类型选中
            companyType: "",
            companyType2: '',
            // 公司类型列表
            companyTypeList: "",
            columns: [
                {
                    title: "公司类型",
                    field: "companyType",
                    align: "center",
                },
                {
                    title: "路段总长（km）",
                    field: "allRoadDistance",
                    align: "center",
                },
                {
                    title: "主线路段里程（km）",
                    field: "mainRoadDistance",
                    align: "center",
                },
                {
                    title: "匝道、连接线里程（km）",
                    field: "rampLinkDistance",
                    align: "center",
                },
                {
                    title: "桥梁里程（km）",
                    field: "bridgeLength",
                    align: "center",
                },
                {
                    title: "隧道里程（km）",
                    field: "tunnelLength",
                    align: "center",
                },
            ],

        };
    },
    created() {
        this.getData();
    },
    methods: {

        clickCells(type = 1, row) {
            if (type == 1) {
                this.isShow = !this.isShow
                if (row) this.currentData = { ...row, deptId: row.companyId };
            } else if (type == 2) {
                this.isShow2 = !this.isShow2
                if (row) this.currentData2 = { ...row, deptId: row.companyId };
            }

        },

        async getData() {
            this.table.loading = true;
            this.loading = true
            const res4 = await reqAllRoadSourceInfos();
            this.tableData = res4.data || [];

            this.tableData.map((t) => {
                if (!t.companyDesc) {
                    this.table.datas.push(t);
                }
            });
            this.tableData = this.tableData.filter((t) => {
                return t.companyDesc;
            });

            this.table.loading = false;
            this.loading = false

            //把路产里程情况概况和路产数量情况概况区分开 
            this.tableData2 = this.tableData

            // 获取公司列表
            let { rows } = await getDictList({ dictType: "company_type" });
            this.companyTypeList = rows;
        },

        async onSubmit(i) {
            this.loading = true

            if (i == 0) {
                const res4 = await reqAllRoadSourceInfos({ companyType: this.companyType });
                this.tableData = res4.data || [];
                this.tableData = this.tableData.filter((t) => {
                    return t.companyDesc;
                });
            } else if (i == 1) {
                const res4 = await reqAllRoadSourceInfos({ companyType: this.companyType2 });
                this.tableData2 = res4.data || [];
                this.tableData2 = this.tableData2.filter((t) => {
                    return t.companyDesc;
                });
            }

            this.loading = false


        }
    },
}
</script>