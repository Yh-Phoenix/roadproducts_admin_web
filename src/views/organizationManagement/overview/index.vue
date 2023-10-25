<template>
  <div class="aaa">
    <div class="allBox">
      <div class="header-box">
        <div
          class="head-title"
          :class="activeName == 'first' ? 'active' : null"
          @click="handleClick('first')"
        >
          路网保障机构情况
        </div>
        <div
          class="head-title"
          :class="activeName == 'second' ? 'active' : null"
          @click="handleClick('second')"
        >
          路产概况
        </div>
        <div
          class="head-title"
          :class="activeName == 'thirda' ? 'active' : null"
          @click="handleClick('thirda')"
        >
          车辆设备情况
        </div>
        <!-- <div
          class="head-title"
          :class="activeName == 'fourth' ? 'active' : null"
          @click="handleClick('fourth')"
        >
          人员情况
        </div> -->
      </div>
    </div>

    <div class="main-box">
      <div class="card-box" id="first">
        <div class="card-title-box">
          <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
          <div class="card-title-text">路网保障机构情况</div>

          <div class="card-title-button" @click="swichButton('first')">
            <el-button
              type="primary"
              icon="el-icon-caret-top"
              text
              v-show="showCont.first"
            >
              收起
            </el-button>
            <el-button
              type="primary"
              icon="el-icon-caret-bottom"
              text
              v-show="!showCont.first"
            >
              展开
            </el-button>
          </div>
        </div>

        <div class="card-cont" v-show="showCont.first">
          <div class="total-company">
            <vxe-grid
              border
              :header-cell-style="{ background: '#eef6fa', color: '#000' }"
              highlight-hover-row
              auto-resize
              max-height="600"
              :loading="table.loading"
              :columns="columns"
              :data="table.datas"
            >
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
            <el-select
              v-model="companyType"
              clearable
              placeholder="请选择公司类型"
            >
              <el-option
                v-for="item in companyTypeList"
                :key="item.dictValue"
                :label="item.dictLabel"
                :value="item.dictValue"
              ></el-option>
            </el-select>

            <el-button
              style="margin-left: 10px"
              type="primary"
              @click="onSubmit(1)"
              >查询</el-button
            >
          </div>

          <el-table
            :data="firstTableData"
            border
            :loading="firstLoading"
            row-key="id"
            :header-cell-style="{ background: '#eef6fa' }"
          >
            <el-table-column prop="companyDesc" label="单位名称" />
            <el-table-column prop="midRoadCount" label="路网保障中队数量" />
            <el-table-column
              prop="midRoadUserCount"
              label="路网保障中队工作人员数量"
            />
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

      <div class="card-box" id="second">
        <div class="card-title-box">
          <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
          <div class="card-title-text">路产概况</div>
          <div class="card-title-button" @click="swichButton('second')">
            <el-button
              type="primary"
              icon="el-icon-caret-top"
              text
              v-show="showCont.second"
            >
              收起
            </el-button>
            <el-button
              type="primary"
              icon="el-icon-caret-bottom"
              text
              v-show="!showCont.second"
            >
              展开
            </el-button>
          </div>
        </div>
        <div class="card-cont" v-show="showCont.second">
          <div class="total-company">
            <vxe-grid
              border
              :header-cell-style="{ background: '#eef6fa', color: '#000' }"
              highlight-hover-row
              auto-resize
              max-height="600"
              :loading="table.loading"
              :columns="columns2"
              :data="table.datas2"
            >
            </vxe-grid>
          </div>

          <div class="table-box">
            <div class="query-list" style="padding: 20px">
              <el-select
                v-model="companyType2"
                clearable
                placeholder="请选择公司类型"
              >
                <el-option
                  v-for="item in companyTypeList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>

              <el-button
                style="margin-left: 10px"
                type="primary"
                @click="onSubmit(2)"
                >查询</el-button
              >
            </div>

            <el-table
              :data="secondTableData"
              border
              :loading="secondLoading"
              row-key="companyId"
              :header-cell-style="{ background: '#eef6fa' }"
            >
              <el-table-column label="路产里程情况概览" align="center">
                <el-table-column prop="companyDesc" label="单位名称" />
                <el-table-column
                  prop="allRoadDistance"
                  label="路段总长（km）"
                />
                <el-table-column
                  prop="mainRoadDistance"
                  label="主线路段里程（km）"
                />
                <el-table-column
                  prop="rampLinkDistance"
                  label="匝道、连接线里程（km）"
                />
                <el-table-column prop="bridgeLength" label="桥梁里程（km）" />
                <el-table-column prop="tunnelLength" label="隧道里程（km）" />
                <el-table-column prop="bridgeTunnelPercent" label="桥隧占比" />
              </el-table-column>
            </el-table>
          </div>

          <div class="query-list" style="padding: 20px">
              <el-select
                v-model="companyType4"
                clearable
                placeholder="请选择公司类型"
              >
                <el-option
                  v-for="item in companyTypeList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>

              <el-button
                style="margin-left: 10px"
                type="primary"
                @click="onSubmit(4)"
                >查询</el-button
              >
            </div>
          <el-table
            :data="secondTableData2"
            border
            :loading="secondLoading"
            row-key="companyId"
            :header-cell-style="{ background: '#eef6fa' }"
            style="margin-top: 30px"
          >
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
            <el-button
              type="primary"
              icon="el-icon-caret-top"
              text
              v-show="showCont.thirda"
            >
              收起
            </el-button>
            <el-button
              type="primary"
              icon="el-icon-caret-bottom"
              text
              v-show="!showCont.thirda"
            >
              展开
            </el-button>
          </div>
        </div>
        <div class="card-cont" v-show="showCont.thirda">
          <div class="total-company">
        
            <el-table
              :data="table.datas3"
              border
              :loading="table.loading"
              row-key="companyId"
              :header-cell-style="{ background: '#eef6fa', color: '#000' }"
            >
              <el-table-column
                prop="companyType"
                label="公司类型"
                align="center"
              />
              <el-table-column label="巡查车辆情况" align="center">
                <el-table-column
                  prop="onLinePatrolVehiclesCnt"
                  label="在用数量(辆)"
                  align="center"
                />
                <el-table-column
                  prop="offLinePatrolVehiclesCnt"
                  label="维修维保数量(辆)"
                  align="center"
                />
                <el-table-column
                  prop="xcDeactivateCount"
                  label="停用数量(辆)"
                  align="center"
                />
                <el-table-column
                  prop="patrolVehiclesCnt"
                  label="巡查车辆总计(辆)"
                  align="center"
                />
              </el-table-column>
              <el-table-column label="清障车辆情况" align="center">
                <el-table-column
                  prop="onLineWreckerVehiclesCnt"
                  label="在用数量(辆)"
                  align="center"
                />
                <el-table-column
                  prop="offLineWreckerVehiclesCnt"
                  label="维修维保数量(辆)"
                  align="center"
                />
                <el-table-column
                  prop="qzDeactivateCount"
                  label="停用数量(辆)"
                  align="center"
                />
                <el-table-column
                  prop="wreckerVehiclesCnt"
                  label="清障车辆总计(辆)"
                  align="center"
                />
              </el-table-column>
            </el-table>
          </div>

          <div class="query-list" style="padding: 20px">
              <el-select
                v-model="companyType3"
                clearable
                placeholder="请选择公司类型"
              >
                <el-option
                  v-for="item in companyTypeList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>

              <el-button
                style="margin-left: 10px"
                type="primary"
                @click="onSubmit(3)"
                >查询</el-button
              >
            </div>
          <el-table
            :data="thirdaTableData"
            border
            :loading="thirdaLoading"
            row-key="companyId"
            :header-cell-style="{ background: '#eef6fa', color: '#000' }"
          >
            <el-table-column prop="companyDesc" label="单位名称" />
            <el-table-column label="巡查车辆情况" align="center">
              <el-table-column
                prop="onLinePatrolVehiclesCnt"
                label="在用数量(辆)"
              />
              <el-table-column
                prop="offLinePatrolVehiclesCnt"
                label="维修维保数量(辆)"
              />
              <el-table-column prop="xcDeactivateCount" label="停用数量(辆)" />
              <el-table-column
                prop="patrolVehiclesCnt"
                label="巡查车辆总计(辆)"
              />
            </el-table-column>
            <el-table-column label="清障车辆情况" align="center">
              <el-table-column
                prop="onLineWreckerVehiclesCnt"
                label="在用数量(辆)"
              />
              <el-table-column
                prop="offLineWreckerVehiclesCnt"
                label="维修维保数量(辆)"
              />
              <el-table-column prop="qzDeactivateCount" label="停用数量(辆)" />
              <el-table-column
                prop="wreckerVehiclesCnt"
                label="清障车辆总计(辆)"
              />
            </el-table-column>
          </el-table>
        </div>
      </div>


      <!-- <div class="card-box" id="fourth">
        <div class="card-title-box">
          <img src="@/assets/images/title-icon.png" alt="" class="title-icon" />
          <div class="card-title-text">人员情况</div>

          <div class="card-title-button" @click="swichButton('fourth')">
            <el-button
              type="primary"
              icon="el-icon-caret-top"
              text
              v-show="showCont.fourth"
            >
              收起
            </el-button>
            <el-button
              type="primary"
              icon="el-icon-caret-bottom"
              text
              v-show="!showCont.fourth"
            >
              展开
            </el-button>
          </div>
        </div>

        <div class="card-cont" v-show="showCont.fourth">
          <div class="total-company">
            <vxe-grid
              border
              :header-cell-style="{ background: '#eef6fa', color: '#000' }"
              highlight-hover-row
              auto-resize
              max-height="600"
              :loading="table.loading"
              :columns="columns"
              :data="table.datas"
            >
            </vxe-grid>
          </div>
          <div class="query-list" style="padding: 20px">
            <el-select
              v-model="companyType"
              clearable
              placeholder="请选择公司类型"
            >
              <el-option
                v-for="item in companyTypeList"
                :key="item.dictValue"
                :label="item.dictLabel"
                :value="item.dictValue"
              ></el-option>
            </el-select>

            <el-button
              style="margin-left: 10px"
              type="primary"
              @click="onSubmit(1)"
              >查询</el-button
            >
          </div>

          <el-table
            :data="firstTableData"
            border
            :loading="firstLoading"
            row-key="id"
            :header-cell-style="{ background: '#eef6fa' }"
          >
            <el-table-column prop="companyDesc" label="单位名称" />
            <el-table-column prop="midRoadCount" label="路网保障中队数量" />
            <el-table-column
              prop="midRoadUserCount"
              label="路网保障中队工作人员数量"
            />
            <el-table-column prop="midWreckerCount" label="清障队伍数量" />
            <el-table-column prop="midWreckerUserCount" label="清障人员数量" />
            <el-table-column prop="total" label="路网保障及清障总人数统计" />
          </el-table>
        </div>
      </div> -->

    </div>
  </div>
</template>
<script >
import { getDeptList, getDictList } from "@/api/common.js";

import {
  reqAllRoadInfo,
  reqAllRoadSourceInfos,
  reqVehicleTotalInfos,
} from "@/api/organizationManagement";
export default {
  name: "overviewList",
  data() {
    return {
      activeName: "first",
      showCont: {
        first: true,
        second: false,
        thirda: false,
        fourth: false,
      },
      firstTableData: [],
      firstLoading: false,
      secondTableData: [],
      secondLoading: false,
      secondTableData2:[],
      thirdaTableData: [],
      thirdaLoading: false,
      // 公司类型选中
      companyType: "",
      companyType2: "",
      companyType3: "",
      companyType4:'',
      // 公司类型列表
      companyTypeList: "",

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
        datas2: [],
        datas3: [],
      },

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

      columns2: [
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
      a.parentNode.scrollTop = a.offsetTop;
      // a.scrollIntoView({ block: "start", bahavior: "smooth" });
      for (const key in this.showCont) {
        this.showCont[key] = false
      }
      this.showCont[tab] = true
    },
    async getData() {
      this.table.loading = true;
      const res4 = await reqAllRoadInfo();
      this.firstTableData = res4.data || [];

      this.firstTableData.map((t) => {
        if (!t.companyDesc) {
          this.table.datas.push(t);
        }
      });

      this.firstTableData = this.firstTableData.filter((t) => {
        return t.companyDesc;
      });

      this.table.loading = false;

      const res5 = await reqAllRoadSourceInfos();
      this.secondTableData = res5.data || [];

      this.secondTableData.map((t) => {
        if (!t.companyDesc) {
          this.table.datas2.push(t);
        }
      });

      this.secondTableData = this.secondTableData.filter((t) => {
        return t.companyDesc;
      });
      //把路产里程情况概况和路产数量情况概况区分开 
      this.secondTableData2 =  this.secondTableData

      const res6 = await reqVehicleTotalInfos();
      this.thirdaTableData = res6.data || [];

      this.thirdaTableData.map((t) => {
        if (!t.companyDesc) {
          this.table.datas3.push(t);
        }
      });

      this.thirdaTableData = this.thirdaTableData.filter((t) => {
        return t.companyDesc;
      });

      let { rows } = await getDictList({ dictType: "company_type" });
      this.companyTypeList = rows;
    },

    async onSubmit(i) {
      if (i == 1) {
        const res4 = await reqAllRoadInfo({ companyType: this.companyType });
        this.firstTableData = res4.data || [];
        this.firstTableData = this.firstTableData.filter((t) => {
          return t.companyDesc;
        });
      } else if (i == 2) {
        // 路产里程查询
        const res5 = await reqAllRoadSourceInfos({ companyType: this.companyType2 });
        this.secondTableData = res5.data || [];

        this.secondTableData = this.secondTableData.filter((t) => {
          return t.companyDesc;
        });
      } else if(i==3){
        const res6 = await reqVehicleTotalInfos({ companyType: this.companyType3 });
        this.thirdaTableData = res6.data || [];

        this.thirdaTableData = this.thirdaTableData.filter((t) => {
          return t.companyDesc;
        });
      }else {
        // 路产数量查询
        const res5 = await reqAllRoadSourceInfos({ companyType: this.companyType4 });
        this.secondTableData2 = res5.data || [];

        this.secondTableData2 = this.secondTableData2.filter((t) => {
          return t.companyDesc;
        });
      }
    },
  },
};
</script>
<style scoped lang="scss">
.aaa {
  padding: 0;
}

.total-company {
  margin: 15px 0 30px;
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
