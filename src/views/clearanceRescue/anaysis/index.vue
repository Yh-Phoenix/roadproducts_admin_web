<!-- 清障救援分析 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" :model="formInline">
        <el-row>
          <el-col :span="5">
            <el-form-item label-width="100px" label="公司类型" prop="companyType" v-if="isPower">
              <el-select @change="selectOrgType" v-model="formInline.companyType" clearable placeholder="选择公司">
                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="所属公司" prop="companyId">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 筛选组件 -->
          <el-col :span="14">
            <el-form-item label="">
              <ParamsCard @parentQueryFn="getData"></ParamsCard>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="topItem_list">
      <TopItem :info="info" :formInline="formInline" :query ='query'/>
    </div>
    <div class="content">
      <CenterContent :info="info" :query ='query'/>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { getDeptList, getDeptListByUser } from "@/api/common.js";
import { statAnalysis } from '@/api/clearanceRescue/index.js'
import ParamsCard from '@/components/ParamsCard';
import TopItem from './components/TopItem.vue'
import CenterContent from './components/CenterContent.vue'


export default {
  components: {
    ParamsCard,
    TopItem,
    CenterContent
  },
  data() {
    return {
      // 子组件查询参数
      query:{},
      info: {},
      isPower: false,
      formInline: {
        companyType: '',// 公司类型:
        companyId: "",
        date: moment(new Date()).format('YYYY'),
        month: moment(new Date()).format('MM'),
        timeType: 'MONTH'
      },
      depList: [],
      //公司类型数据 
      companyTypeList: null,

    };
  },
  mounted() {
    this.getDptData();
    this.getData();

    // this.$store.getters.userInfo.roles.map((item) => {
    //   if (item.roleKey == 'jtld' || item.admin) {
    //     this.isPower = true
    //   }
    // })
    let flag = [100, 101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
    if (flag == -1) {
      this.isPower = true
      return
    }

    getDeptListByUser().then(
      res => {
        this.depList = res.data
      }
    )

  },

  methods: {
    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null
      const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
      this.depList = data;
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.companyTypeList = res.data;
    },
    onSubmit() {
      this.getData();
    },
    // 传的值是筛选类型 只做筛选
    async getData(propsObj) {
      console.log(propsObj);
      let obj = {};
      obj.companyId = this.formInline.companyId;
      // 还贷-2 经营-1
      obj.companyType = this.formInline.companyType == 102 ? 2 : this.formInline.companyType == 101 ? 1 : '';
      // 时间类型(默认查月)
      obj.timeType = 'MONTH'

      // 自定义就都传
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        obj.timeType = propsObj.timeType
        obj.startTime = propsObj.startTime+' 00:00:00'
        obj.endTime = propsObj.endTime+' 23:59:59'
        this.formInline.startTime = propsObj.startTime
        this.formInline.endTime = propsObj.endTime
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        obj.timeType = propsObj.timeType
      }
      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
      const res = await statAnalysis(obj)
      this.info = res.data
      this.query = obj
    },
  },
};
</script>

<style lang="scss" scoped>
.params {
  background-color: #fff;
  padding: 20px 15px 0;

  .el-radio {
    margin-right: 10px;
  }
}

.app-container {
  background-color: #f0f2f5;

  // min-height: 100vh;
  .topItem_list {
    margin: 20px 0;
  }
}
</style>