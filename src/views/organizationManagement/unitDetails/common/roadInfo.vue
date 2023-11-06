<template>
  <div class="r_pages">
    <el-form ref="ruleForm" label-width="120px" :inline="true" :model="formInline">

      <el-form-item label="" prop="" v-if="type">
        <el-button @click="setIsShow">返回</el-button>
      </el-form-item>

      <el-form-item label="公司名称:" prop="" v-if="type">
        {{ currentData.companyDesc }}
      </el-form-item>

      <el-form-item label="展示层级：">
        <el-checkbox label="保障中队" disabled checked />
        <el-checkbox v-model="formInline.checked2" label="路段" />
      </el-form-item>



      <!-- <el-form-item label="部门名称：" prop="orgId">
        <el-select
          v-model="formInline.orgId"
          @change="setGetList"
          clearable
          placeholder="请选择"
        >
          <el-option
            v-for="item in DWList"
            :key="item.deptId"
            :label="item.deptName"
            :value="item.deptId"
          ></el-option>
        </el-select>
      </el-form-item> -->

      <el-form-item label="部门名称" prop="orgId">
        <el-cascader :key="cascaderKey" :options="DWList" @change="setGetList" :props="{ value: 'id' }" ></el-cascader>
      </el-form-item>



      <el-form-item v-if="formInline.orgId" label="路线名称：" prop="roadId">
        <el-select @change="setGetLX" v-model="formInline.roadId" clearable placeholder="请选择">
          <el-option v-for="item in XLList" :key="item.roadCode" :label="item.roadDesc"
            :value="item.roadCode"></el-option>
        </el-select>
      </el-form-item>

    </el-form>
    <div>
      <div class="table-box">
        <el-table v-if="!type||type==1" :data="midInfoData" border row-key="id" :header-cell-style="{ background: '#eef6fa', color: '#000' }"
          :span-method="objectSpanMethod">
          <el-table-column label="基本信息" align="center">
            <el-table-column prop="orgName" label="路产保护中队" />
            <el-table-column prop="roadDesc" label="路段名称" v-if="formInline.checked2" />
          </el-table-column>
          <el-table-column label="情况概览" align="center">
            <el-table-column prop="allRoadDistance" label="路段总长(km)" />
            <el-table-column prop="mainRoadDistance" label="主线路段里程(km)" />
            <el-table-column prop="rampLineDistance" label="匝道、连接线里程(km)" />
            <el-table-column prop="bridgeDistance" label="桥梁里程(km)" />
            <el-table-column prop="tunnelDistance" label="隧道里程(km)" />
            <el-table-column prop="bridgeTunnelRadio" label="桥隧占比" />
          </el-table-column>
        </el-table>
      </div>

      <el-table v-if="!type||type==2" :data="midInfoData2" border row-key="id" :header-cell-style="{ background: '#eef6fa', color: '#000' }"
        :span-method="objectSpanMethod">
        <el-table-column label="基本信息" align="center">
          <el-table-column prop="orgName" label="路产保护中队" show-overflow-tooltip />
          <el-table-column prop="roadDesc" label="路段名称" v-if="formInline.checked2" />
        </el-table-column>
        <el-table-column label="路段情况" align="center">
          <el-table-column prop="managerRoadCount" label="主线路段数" show-overflow-tooltip />
          <el-table-column prop="htCount" label="互通数" show-overflow-tooltip />
          <el-table-column prop="rampCount" label="匝道数" show-overflow-tooltip />
          <el-table-column prop="lineCount" label="连接线数" show-overflow-tooltip />
        </el-table-column>
        <el-table-column label="桥梁情况" align="center">
          <el-table-column prop="mainBridgeCount" label="主线桥(座)" show-overflow-tooltip />
          <el-table-column prop="rampBridgeCount" label="匝道桥(座)" show-overflow-tooltip />
          <el-table-column prop="rampBridgeDcCount" label="匝道桥(渡槽)" show-overflow-tooltip />
          <el-table-column prop="dayBridgeCount" label="天桥(座)" show-overflow-tooltip />
          <el-table-column prop="sumBridge" label="桥梁合计(座)" show-overflow-tooltip />
        </el-table-column>
        <el-table-column label="涵洞情况" align="center">
          <el-table-column prop="mainLineCulvertCount" label="主线涵洞(座)" show-overflow-tooltip />
          <el-table-column prop="rampCulvertCount" label="匝道涵洞(座)" show-overflow-tooltip />
          <el-table-column prop="sumCulvert" label="涵洞合计(座)" show-overflow-tooltip />
        </el-table-column>
        <el-table-column label="隧道情况" align="center">
          <el-table-column prop="tunnelCount" label="隧道(座)" show-overflow-tooltip />
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<script >
import { getDeptList, getDictList } from "@/api/common.js";
import { reqRoadSituationCount } from "@/api/organizationManagement";
import { reqUnMainLinkInfoList } from "@/api/propertyInfo";
import { TreeDept } from "@/api/system/dept";

export default {
  components: {},
  props: {
    currentData: {
      type: Object,
      default: () => {
        return {};
      },
    },

    type:{
      type:Number
    }
  },
  watch: {
    currentData: {
      handler(newName, oldName) {
        // console.log(newName);
        this.crow = newName;
        this.cascaderKey = 0
        this.initData();
        this.getData();
      },
      immediate: true,
    },
  },
  name: "unitDetailsList",
  data() {
    return {
      formInline: { checked2: true, orgId: "", roadId: "" },
      crow: {},
      DWList: [],
      XLList: [],
      midInfoData: [],
      midInfoData2: [],
      cascaderKey:0,
    };
  },

  created() { },
  methods: {

    setIsShow(){
      this.$emit('changeIsShow',this.type);
    },


    async initData() {
      this.formInline.orgId = null;
      const res1 = await TreeDept(this.crow.deptId);
      this.cascaderKey++
      this.DWList = res1.data;
    },
    
    setCompanyVOList(tObjz) {

      const tObj = tObjz.companyVOList;

      tObjz.totalStr = "总计";
      tObjz.allRoadDistance = tObjz.totalManagerRoadDistance;
      tObjz.mainRoadDistance = tObjz.totalMainRoadDistance;
      tObjz.rampLineDistance = tObjz.totalRampLineDistance;
      tObjz.bridgeDistance = tObjz.totalBridgeDistance;
      tObjz.tunnelDistance = tObjz.totalTunnelDistance;
      tObjz.bridgeTunnelRadio = tObjz.totalBridgeTunnelRadio;

      for (let i = 0; i < tObj.length; i++) {
        for (let v = 0; v < tObj[i].roadSituationList.length; v++) {
          tObj[i].roadSituationList[v].orgName = tObj[i].orgDesc;
          tObj[i].roadSituationList[v].allRoadDistance = tObj[i].raRoadSituationSumVO
            .sumManagerRoadDistance;
        }

        let obj = {};

        obj.roadSourceInfos = tObj[i].roadSituationList;
        obj.totalStr = "总计";
        obj.allRoadDistance = tObj[i].raRoadSituationSumVO
          .sumManagerRoadDistance;
        obj.mainRoadDistance = tObj[i].raRoadSituationSumVO
          .sumMainRoadDistance;
        obj.rampLineDistance = tObj[i].raRoadSituationSumVO
          .sumRampLineDistance;
        obj.bridgeDistance = tObj[i].raRoadSituationSumVO
          .sumBridgeDistance;
        obj.tunnelDistance = tObj[i].raRoadSituationSumVO
          .sumTunnelDistance;
        obj.bridgeTunnelRadio = tObj[i].raRoadSituationSumVO
          .sumBridgeTunnelRadio;
        obj.midSourceInfo = obj;

        tObj[i].midSourceInfo = obj;
      }

      const { companyVOList, ...other } = tObjz;
      // console.log(other);
      const arr = [];
      const brr = [];
      companyVOList &&
        companyVOList.map((item) => {
          if (item.midSourceInfo) {
            const { roadSourceInfos, ...aOther } = item.midSourceInfo;
            if (roadSourceInfos) {
              roadSourceInfos.map((aItem, aIndex) => {
                const obj = aItem;
                obj.rowSpan = false;
                // 标记合并行
                if (aIndex === 0) {
                  obj.rowSpan = roadSourceInfos.length;
                }
                arr.push(obj);
              });
            }
            aOther.orgName = aOther.totalStr;
            // 标记合并列
            aOther.columnSpan = 2;

            brr.push(arr.length);
            arr.push(aOther);
          }
        });
      other.orgName = other.totalStr;
      // 标记合并列
      other.columnSpan = 2;
      if (companyVOList && companyVOList.length) {
        arr.push(other);
      }
      this.midInfoData = arr;

    },
    setCompanyVOList2(tObjz) {

      const tObj = tObjz.companyVOList;

      tObjz.totalStr = "总计";
      tObjz.allRoadDistance = tObjz.totalManagerRoadDistance;
      tObjz.managerRoadCount = tObjz.totalManagerRoad;
      tObjz.htCount = tObjz.totalHt;
      tObjz.rampCount = tObjz.totalRamp;
      tObjz.lineCount = tObjz.totalLine;
      tObjz.mainBridgeCount = tObjz.totalMainBridge;
      tObjz.rampBridgeCount = tObjz.totalRampBridge;
      tObjz.rampBridgeDcCount = tObjz.totalRampBridgeDc;
      tObjz.dayBridgeCount = tObjz.totalDayBridge;
      tObjz.sumBridge = tObjz.totalBridge;
      tObjz.mainLineCulvertCount = tObjz.totalMainLineCulvert;
      tObjz.rampCulvertCount = tObjz.totalRampCulvert;
      tObjz.sumCulvert = tObjz.totalCulvert;
      tObjz.tunnelCount = tObjz.totalTunnel;

      for (let i = 0; i < tObj.length; i++) {
        for (let v = 0; v < tObj[i].roadCountList.length; v++) {
          tObj[i].roadCountList[v].orgName = tObj[i].orgDesc;
        }

        let obj = {};

        obj.roadSourceInfos = tObj[i].roadCountList;
        obj.totalStr = "总计";
        obj.managerRoadCount = tObj[i].roadCountSumVO
          .sumManagerRoad;
        obj.htCount = tObj[i].roadCountSumVO
          .sumHt;
        obj.rampCount = tObj[i].roadCountSumVO
          .sumRamp;
        obj.lineCount = tObj[i].roadCountSumVO
          .sumLine;
        obj.mainBridgeCount = tObj[i].roadCountSumVO
          .sumMainBridge;
        obj.rampBridgeCount = tObj[i].roadCountSumVO
          .sumRampBridge;
        obj.rampBridgeDcCount = tObj[i].roadCountSumVO
          .sumRampBridgeDc;
        obj.dayBridgeCount = tObj[i].roadCountSumVO
          .sumDayBridge;
        obj.sumBridge = tObj[i].roadCountSumVO
          .sumBridge;
        obj.mainLineCulvertCount = tObj[i].roadCountSumVO
          .sumMainLineCulvert;
        obj.rampCulvertCount = tObj[i].roadCountSumVO
          .sumRampCulvert;
        obj.sumCulvert = tObj[i].roadCountSumVO
          .sumCulvert;
        obj.tunnelCount = tObj[i].roadCountSumVO
          .sumTunnel;
        obj.midSourceInfo = obj;

        tObj[i].midSourceInfo = obj;
      }

      const { companyVOList, ...other } = tObjz;
      // console.log(other);
      const arr = [];
      const brr = [];
      companyVOList &&
        companyVOList.map((item) => {
          if (item.midSourceInfo) {
            const { roadSourceInfos, ...aOther } = item.midSourceInfo;
            if (roadSourceInfos) {
              roadSourceInfos.map((aItem, aIndex) => {
                const obj = aItem;
                obj.rowSpan = false;
                // 标记合并行
                if (aIndex === 0) {
                  obj.rowSpan = roadSourceInfos.length;
                }
                arr.push(obj);
              });
            }
            aOther.orgName = aOther.totalStr;
            // 标记合并列
            aOther.columnSpan = 2;

            brr.push(arr.length);
            arr.push(aOther);
          }
        });
      other.orgName = other.totalStr;
      // 标记合并列
      other.columnSpan = 2;
      if (companyVOList && companyVOList.length) {
        arr.push(other);
      }
      this.midInfoData2 = arr;

    },
    async getData() {
      const res1 = await reqRoadSituationCount({ companyId: this.crow.deptId, ...this.formInline, });
      // console.log(res1);
      const tObjz = res1.data;
      this.setCompanyVOList(tObjz);
      this.setCompanyVOList2(tObjz);
    },

    // 级联选择器
    // handleChange(id) {
    //   this.formInline.deptId = id[id.length - 1]
    // },

    async setGetList(id) {
      this.formInline.orgId = id[id.length - 1]

      const param = {
        ...this.formInline,
        pageNum: 1,
        pageSize: 99,
      };
      // console.log(param);
      const res = await reqUnMainLinkInfoList(param);
      this.XLList = res.rows;
      // console.log(res);
      this.getData();
    },
    async setGetLX(e) {
      this.getData();
    },
    objectSpanMethod({ row, columnIndex }) {
      if (columnIndex === 0 && !row.columnSpan) {
        if (row.rowSpan) {
          return {
            rowspan: row.rowSpan,
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
      if (columnIndex === 0 && !row.rowSpan) {
        if (row.columnSpan) {
          return {
            rowspan: 1,
            colspan: row.columnSpan,
          };
        }
      } else if (columnIndex === 1 && !row.rowSpan) {
        if (row.columnSpan) {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
    },
  },
};
</script>
<style scoped lang="scss">
.r_pages {
  padding: 20px;
}
</style>
