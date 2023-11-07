<template>
    <div class="institutional-overview" style="padding: 25px;">
        <div class="card-cont">
            <div class="total-company">
                <vxe-grid border :header-cell-style="{ background: '#eef6fa', color: '#000' }" highlight-hover-row
                    auto-resize max-height="600" :loading="table.loading" :columns="columns" :data="table.datas">
                </vxe-grid>

                <!-- <el-table
            :data="table.datas"
            border
            :loading="table.loading"
            row-key="id"
            :header-cell-style="{ background: '#eef6fa' }"
          >
          <el-table-column prop="" label="公司层级信息" align="center">
            <el-table-column prop="companyType" label="公司名称" align="center"/>
            <el-table-column prop="midRoadCount" label="路网运行保障大队数量" align="center"/>
            <el-table-column prop="midRoadCount" label="总计" align="center"/>
          </el-table-column>

          <el-table-column prop="" label="中队层级信息" align="center">
            <el-table-column prop="midRoadCount" label="清障救援队伍数量" align="center"/>
            <el-table-column prop="midRoadCount" label="路网保障队伍数量" align="center"/>
            <el-table-column prop="midRoadCount" label="总计" align="center"/>
          </el-table-column>

          </el-table> -->

            </div>


            <div class="query-list" style="padding: 20px">
                <el-select v-model="companyType" clearable placeholder="请选择公司类型">
                    <el-option v-for="item in companyTypeList" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue"></el-option>
                </el-select>

                <el-button style="margin-left: 10px" type="primary" @click="onSubmit()">查询</el-button>
            </div>

            <el-table :data="tableData" border :loading="loading" row-key="id"
                :header-cell-style="{ background: '#eef6fa' }">
                <el-table-column prop="companyDesc" label="公司名称" />
                <el-table-column prop="midRoadCount" label="路网保障中队数量" />
                <el-table-column prop="midRoadUserCount" label="路网保障中队工作人员数量" />
                <el-table-column prop="midWreckerCount" label="清障队伍数量" />
                <el-table-column prop="midWreckerUserCount" label="清障人员数量" />
                <el-table-column prop="total" label="路网保障及清障总人数统计" />

                <!-- <el-table-column prop="" label="公司层级信息" align="center">
            <el-table-column prop="companyDesc" label="公司名称" align="center"/>
            <el-table-column prop="midRoadCount" label="路网运行保障大队数量" align="center"/>
            <el-table-column prop="midRoadCount" label="总计" align="center"/>
          </el-table-column>

          <el-table-column prop="" label="中队层级信息" align="center">
            <el-table-column prop="midRoadCount" label="清障救援队伍数量" align="center"/>
            <el-table-column prop="midRoadCount" label="路网保障队伍数量" align="center"/>
            <el-table-column prop="midRoadCount" label="总计" align="center"/>
          </el-table-column> -->

            </el-table>

        </div>

    </div>
</template>


<script>
import {
    reqAllRoadInfo,
} from "@/api/organizationManagement";
import { getDictList } from "@/api/common.js";

export default {
    data() {
        return {
            tableData: [],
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
            // 公司类型列表
            companyTypeList: "",
            columns: [
                {
                    title: "公司类型",
                    field: "companyType",
                    align: "center",
                },
                {
                    title: "路网保障中队数量",
                    field: "midRoadCount",
                    align: "center",
                },
                {
                    title: "路网保障中队工作人员数量",
                    field: "midRoadUserCount",
                    align: "center",
                },
                {
                    title: "清障队伍数量",
                    field: "midWreckerCount",
                    align: "center",
                },
                {
                    title: "清障人员数量",
                    field: "midWreckerUserCount",
                    align: "center",
                },
            ],

        };
    },

    created() {
        this.getData();
    },
    methods: {
        async getData() {
            this.table.loading = true;
            this.loading = true
            const res4 = await reqAllRoadInfo();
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


            // 获取公司列表
            let { rows } = await getDictList({ dictType: "company_type" });
            this.companyTypeList = rows;
        },

        async onSubmit() {
            this.loading = true

            const res4 = await reqAllRoadInfo({ companyType: this.companyType });
            this.tableData = res4.data || [];
            this.tableData = this.tableData.filter((t) => {
                return t.companyDesc;
            });
            this.loading = false

        }
    },
}
</script>