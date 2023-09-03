<template>
  <div class="r_pages">
    <el-form
      :inline="true"
      ref="ruleForm"
      :model="formInline"
      class="demo-form-inline"
    >
      <el-form-item label="单位名称：" prop="companyId">
        <el-select
          v-model="formInline.companyId"
          clearable
          @change="changeCompany"
          placeholder="请选择"
        >
          <el-option
            v-for="item in depList"
            :key="item.deptId"
            :label="item.deptName"
            :value="item.deptId"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
    <div>
      <el-radio-group v-model="radioGroup" @input="setGoPage">
        <el-radio-button label="companyInfo">运营公司概况</el-radio-button>
        <el-radio-button label="roadInfo">路产情况</el-radio-button>
        <el-radio-button label="personnelnfo">人员情况</el-radio-button>
        <el-radio-button label="vehicleInfo">车辆设备情况</el-radio-button>
      </el-radio-group>
    </div>
    <el-empty description="暂无数据" v-if="!formInline.companyId" />
    <div v-if="formInline.companyId">
      <companyInfo
        v-if="radioGroup == 'companyInfo'"
        :currentData="companyData"
      ></companyInfo>
      <roadInfo
        v-if="radioGroup == 'roadInfo'"
        :currentData="companyData"
      ></roadInfo>
      <personnelnfo
        v-if="radioGroup == 'personnelnfo'"
        :currentData="companyData"
      ></personnelnfo>
      <vehicleInfo
        v-if="radioGroup == 'vehicleInfo'"
        :currentData="companyData"
      ></vehicleInfo>
    </div>
  </div>
</template>
<script >
import { getDeptList,getDeptListByUser, getDictList } from "@/api/common.js";

// import {
//   orgGetAllRoadInfo,
//   orgGetAllRoadSourceInfos,
//   getVehicleTotalInfos
// } from '@/api/organizationManagement'
const companyInfo = () => import("./common/companyInfo");
const roadInfo = () => import("./common/roadInfo");
const personnelnfo = () => import("./personnelnfo/index");
const vehicleInfo = () => import("./vehicleInfo/index");
export default {
  components: { companyInfo,roadInfo,personnelnfo,vehicleInfo },
  name: "unitDetailsList",
  data() {
    return {
      radioGroup: "companyInfo",
      formInline: {
        companyId: "",
      },
      companyData: {},
      depList: [],
    };
  },

  created() {
    this.initData();
    // this.getData();
  },
  methods: {

    setGoPage(e){
      // console.log(e)
      // if(e == 'personnelnfo') {
      //   this.$router.push({
      //   path: '/system/user',
      //   query: {
      //   }
      // })
      // }
    },
    async initData() {
      const res2 = await getDeptListByUser();
      console.log(res2);
      this.depList = res2.data;
    },
    changeCompany(e) {
      let arr = this.depList.filter((item) => {
        return item.deptId == e;
      });
      this.companyData = arr[0];
    },
  },
};
</script>
<style scoped lang="scss">
.r_pages {
  padding: 20px;
}
</style>
