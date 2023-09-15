<template>
  <div class="aaa">
    <div class="allBox">
      <div class="header-box">
        <div class="head-title" :class="activeName == 'first' ? 'active' : null" @click="handleClick('first')">
          路网保障机构情况
        </div>
        <div class="head-title" :class="activeName == 'second' ? 'active' : null" @click="handleClick('second')">
          路产概况
        </div>
        <div class="head-title" :class="activeName == 'thirda' ? 'active' : null" @click="handleClick('thirda')">
          车辆设备情况
        </div>
      </div>
    </div>

    <div class="main-box">



      <div class="card-box" id="first">



        <div class="card-title-box">
          <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
          <div class="card-title-text">
            路网保障机构情况
          </div>

          <div class="card-title-button" @click="swichButton('first')">
            <el-button type="primary" icon="el-icon-caret-top" text v-show="showCont.first">
              收起
            </el-button>
            <el-button type="primary" icon="el-icon-caret-bottom" text v-show="!showCont.first">
              展开
            </el-button>
          </div>
        </div>

        <div class="total-company">
          <vxe-grid border :header-cell-style="{ background: '#eef6fa', color: '#000' }" highlight-hover-row  auto-resize max-height="600" :loading="table.loading" :columns="columns"
            :data="table.datas">

          </vxe-grid>
        </div>

        <div class="query-list" style="padding: 20px;">
          <el-select v-model="companyType" clearable placeholder="请选择公司类型">
            <el-option v-for="item in companyTypeList" :key="item.dictValue" :label="item.dictLabel"
              :value="item.dictValue"></el-option>
          </el-select>

          <el-button style="margin-left: 10px;" type="primary" @click="onSubmit">查询</el-button>

        </div>
        <div class="card-cont" v-show="showCont.first">
          <el-table :data="firstTableData" border :loading="firstLoading" row-key="id"
            :header-cell-style="{ background: '#eef6fa' }">
            <el-table-column prop="companyDesc" label="单位名称" />
            <el-table-column prop="midRoadCount" label="路网保障中队数量" />
            <el-table-column prop="midRoadUserCount" label="路网保障中队工作人员数量" />
            <el-table-column prop="midWreckerCount" label="清障队伍数量" />
            <el-table-column prop="midWreckerUserCount" label="清障人员数量" />
            <el-table-column prop="midWreckerUserCount" label="公司总人数统计" />

          </el-table>
        </div>
      </div>
      <div class="card-box" id="second">
        <div class="card-title-box">
          <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
          <div class="card-title-text">路产概况</div>
          <div class="card-title-button" @click="swichButton('second')">
            <el-button type="primary" icon="el-icon-caret-top" text v-show="showCont.second">
              收起
            </el-button>
            <el-button type="primary" icon="el-icon-caret-bottom" text v-show="!showCont.second">
              展开
            </el-button>
          </div>
        </div>
        <div class="card-cont" v-show="showCont.second">
          <div class="table-box">
            <el-table :data="secondTableData" border :loading="secondLoading" row-key="companyId"
              :header-cell-style="{ background: '#eef6fa' }">
              <el-table-column label="路产里程情况概览" align="center">
                <el-table-column prop="companyDesc" label="单位名称" />
                <el-table-column prop="allRoadDistance" label="路段总长（km）" />
                <el-table-column prop="mainRoadDistance" label="主线路段里程（km）" />
                <el-table-column prop="rampLinkDistance" label="匝道、连接线里程（km）" />
                <el-table-column prop="bridgeLength" label="桥梁里程（km）" />
                <el-table-column prop="tunnelLength" label="隧道里程（km）" />
                <el-table-column prop="bridgeTunnelPercent" label="桥隧占比" />
              </el-table-column>
            </el-table>
          </div>
          <el-table :data="secondTableData" border :loading="secondLoading" row-key="companyId"
            :header-cell-style="{ background: '#eef6fa' }" style="margin-top: 30px;">

            <el-table-column label="路产数量情况概览" align="center">

              <el-table-column prop="companyDesc" label="单位名称" />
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
      </div>
      <div class="card-box" id="thirda">
        <div class="card-title-box">
          <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
          <div class="card-title-text">车辆设备情况</div>
          <div class="card-title-button" @click="swichButton('thirda')">
            <el-button type="primary" icon="el-icon-caret-top" text v-show="showCont.thirda">
              收起
            </el-button>
            <el-button type="primary" icon="el-icon-caret-bottom" text v-show="!showCont.thirda">
              展开
            </el-button>
          </div>
        </div>
        <div class="card-cont" v-show="showCont.thirda">
          <el-table :data="thirdaTableData" border :loading="thirdaLoading" row-key="companyId"
            :header-cell-style="{ background: '#eef6fa', color: '#000' }">

            <el-table-column prop="companyDesc" label="单位名称" />
            <el-table-column label="巡查车辆情况" align="center">
              <el-table-column prop="onLinePatrolVehiclesCnt" label="在用数量(辆)" />
              <el-table-column prop="offLinePatrolVehiclesCnt" label="维修维保数量(辆)" />
              <el-table-column prop="patrolVehiclesCnt" label="巡查车辆总计(辆)" />
            </el-table-column>
            <el-table-column label="清障车辆情况" align="center">
              <el-table-column prop="onLineWreckerVehiclesCnt" label="在用数量(辆)" />
              <el-table-column prop="offLineWreckerVehiclesCnt" label="维修维保数量(辆)" />
              <el-table-column prop="wreckerVehiclesCnt" label="清障车辆总计(辆)" />
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>
<script >
import { getDeptList, getDictList } from "@/api/common.js";

import { reqAllRoadInfo, reqAllRoadSourceInfos, reqVehicleTotalInfos } from "@/api/organizationManagement";
export default {
  name: "overviewList",
  data() {
    return {
      activeName: "first",
      showCont: {
        first: true,
        second: true,
        thirda: true,
      },
      firstTableData: [],
      firstLoading: false,
      secondTableData: [],
      secondLoading: false,
      thirdaTableData: [],
      thirdaLoading: false,
      // 公司类型选中
      companyType: '',
      // 公司类型列表
      companyTypeList: '',

      // 表格配置
      table: {
        loading: false,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: 'left',
          pageSizes: [10, 20, 50],
          layouts: ['Sizes', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'FullJump',
            'Total'],
          perfect: true
        },
        datas: []
      },

      columns: [
        {
          title: "公司类型",
          field: "companyType",
          align: "center"
        },
        {
          title: "路网保障中队数量",
          field: "midRoadCount",
          align: "center"
        },
        {
          title: "路网保障中队工作人员数量",
          field: "midRoadUserCount",
          align: "center"
        },
        {
          title: "清障队伍数量",
          field: "midWreckerCount",
          align: "center"
        },
        {
          title: "清障人员数量",
          field: "midWreckerUserCount",
          align: "center"
        },

      ],

    };
  },


  created() {
    // this.initData();
    this.getData();
  },
  methods: {
    swichButton(tag) {
      this.showCont[tag] = !this.showCont[tag];
    },
    handleClick(tab) {
      this.activeName = tab;
      const a = document.getElementById(tab);
      a.scrollIntoView({ block: "start", bahavior: "smooth" });
    },
    async getData() {
      this.table.loading = true
      const res4 = await reqAllRoadInfo();
      this.firstTableData = res4.data || [];


      this.firstTableData.map(t => {
        if (!t.companyDesc) {
          this.table.datas.push(t)
        }
      })

      this.firstTableData = this.firstTableData.filter(t => {
        return t.companyDesc
      })


     
      this.table.loading = false


      const res5 = await reqAllRoadSourceInfos();
      this.secondTableData = res5.data || [];
      const res6 = await reqVehicleTotalInfos();
      this.thirdaTableData = res6.data || [];

      let { rows } = await getDictList({ dictType: 'company_type' })
      this.companyTypeList = rows
    },

    async onSubmit() {
      const res4 = await reqAllRoadInfo({ companyType: this.companyType });
      this.firstTableData = res4.data || [];
    }
  },
};
</script>
<style scoped lang="scss">
.aaa {
  padding: 0;
}

.header-box {
  padding: 0 20px;
  background-color: #fff;
  display: flex;
  justify-content: flex-start;

  .head-title {
    padding: 10px 0;
    border-bottom: 2px solid transparent;
    margin-right: 20px;
    font-weight: 400;
    cursor: pointer;
  }

  .active {
    color: #1890ff;
    border-bottom: 2px solid #1890ff;
  }
}

.main-box {
  padding: 24px;

  .card-box {
    background-color: #fff;
    margin-bottom: 10px;

    .card-title-box {
      padding: 0 20px;
      height: 52px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      border-bottom: 1px solid #eee;

      .title-icon {
        width: 4px;
        height: 25px;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
      }

      .card-title-text {
        font-size: 16px;
        font-weight: 500;
        color: #000000;
        line-height: 52px;
      }
    }

    .card-cont {
      padding: 22px 20px;

      .table-box {
        margin-bottom: 10px;
      }
    }
  }
}
</style>
