<!-- 路网巡查分析 -->
<template>
  <div class="app-container">

    <div class="params">

      <el-form :inline="true" :model="formInline">
        <el-row>

          <el-col :span="5">
            <el-form-item label-width="100px" label="公司类型" prop="orgType" v-if="isPower">
              <el-select @change="selectOrgType" v-model="formInline.orgType" clearable placeholder="选择公司">
                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="5">
            <!-- <el-form-item :label="roles == 'admin' ? '所属公司' : '所属中队'"> -->
              <el-form-item label="所属公司" >
              <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="14">

            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-col>

          <!-- <el-form-item label="">
              <el-radio v-model="radio" label="1">按年</el-radio>
              <el-radio v-model="radio" label="2">按月</el-radio>
            </el-form-item>

            <el-form-item label="年" v-show="radio == 1">
              <el-date-picker v-model="formInline.year" value-format="yyyy" type="year" placeholder="选择年">
              </el-date-picker>
            </el-form-item>

            <el-form-item label="月" v-show="radio == 2">
              <el-date-picker v-model="formInline.month" value-format="MM" type="month" placeholder="选择月">
              </el-date-picker>
            </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="getData">查询</el-button>
          </el-form-item> -->

        </el-row>
      </el-form>
    </div>

    <div class="icon_list">
      <div class="icon_item" v-for="(item, idx) in iconlist" :key="idx">
        <div class="ball" :style="{ backgroundColor: item.color }"></div>
        <div class="text">{{ roles == 'admin' ? item.title : item.title2 }}</div>
        <div class="number" :style="{ color: item.color }">{{ item.number|formatNum }}</div>
        <div class="img-div" :style="{ 'backgroundImage': `url(${item.bg})` }"></div>
      </div>
    </div>

    <!-- 表格数据 -->
    <div class="my-vxe-grid">
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
         :loading="table.loading" :columns="columns" :data="table.datas">
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
import { getDeptList,getDeptListByUser } from '@/api/common.js'
import { getGsCountList, getIconlist } from '@/api/roadSecurity/index.js'
import ParamsCard from '@/components/ParamsCard';

export default {
  components: { ParamsCard },
  data() {
    return {
      isPower:false,
      roles: '', //admin公司角色 
      formInline: {
        orgType: '',//公司类型id
        timeType: 'MONTH',
        companyId: '', //公司id
        orgId: '', //中队id
        // year: moment(new Date()).format("YYYY"),
        // month: moment(new Date()).format('MM')
      },
      //公司类型数据 
      companyTypeList: null,
      // 单选框绑定数据
      radio: '1',
      iconlist: [
        {
          bg: require('../../../assets/icons/analysis1.png'),
          title: '本月总巡查任务数',
          title2: '本月总巡查任务数',
          number: 0,
          color: '#8B7ACB'
        },
        {
          bg: require('../../../assets/icons/analysis2.png'),
          title: '本月已完成任务数',
          title2: '本月已完成任务数',
          number: 0,
          color: '#FF473E'
        },
        {
          bg: require('../../../assets/icons/analysis3.png'),
          title: '本月已完成巡查里程数',
          title2: '本月已完成巡查里程数',
          number: 0,
          color: '#1EC6B9'
        },
        {
          bg: require('../../../assets/icons/analysis4.png'),
          title: '本月未完成巡检任务路段数',
          title2: '本月未完成巡检任务路段数',
          number: 0,
          color: '#6399F3'
        },
        {
          bg: require('../../../assets/icons/analysis5.png'),
          title: '本月未完成巡检任务公司数',
          title2: '本月未完成巡检任务中队数',
          number: 0,
          color: '#B47D92'
        },
      ],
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
          title: "巡查公司",
          field: "companyDesc",
          align: "center"
        },
        {
          title: "巡查中队",
          field: "orgDesc",
          align: "center"
        },
        {
          title: "路段名称",
          field: "patrolRoadName",
          align: "center"
        },
        {
          title: "巡查任务数",
          field: "xxRwNum",
          align: "center"
        },
        {
          title: "已完成",
          field: "ywcNum",
          align: "center"
        },
        {
          title: "巡查完成里程",
          field: "ywcXcLcNum",
          align: "center"
        }
      ],
      depList: [],
      analysisData: {}
    }
  },
  created() {
    this.roles = this.$store.getters.roles[0]
  },
  mounted() {
    this.getDptData()
    this.getData()
    this.$store.getters.userInfo.roles.map((item) =>{
            if(item.roleKey == 'jtld' || item.admin){
                this.isPower = true
            }
        })
        if(!this.isPower){
            getDeptListByUser().then(
                res=>{
                    this.depList = res.data
                }
            )
        }
  },
  computed: {

    // 当前是按本月查询 还是本年查询
    // queryType() {
    //   let str = this.formInline.timeType == 'MONTH' ? '(本月)' : '(本年)'
    //   if (this.formInline.timeType == 'CUSTOM') str = ''
    //   console.log(str);
    //   return str
    // }

  },

  methods: {
    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null
      const { data } = await getDeptList({ parentId: v, status: 0 });
      this.depList = data;
    },

    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = []
      }
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 })
      this.companyTypeList = res.data
    },
    // 传的值是筛选数据 只做筛选
    async getData(propsObj) {
      this.table.loading = true
      const param = { ...this.formInline }
      if (propsObj && propsObj.timeType == 'CUSTOM') {
        param.timeType = propsObj.timeType
        param.startTime = propsObj.startTime
        param.endTime = propsObj.endTime
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType
      }
      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType

      if (this.roles != 'admin') {
        param.orgId = param.companyId
        delete param.companyId
      }
      const res = await getGsCountList(param)
      let { data } = await getIconlist(param)
      // console.log(data);
      // console.log(res);
      // this.table.datas = res.tableDataInfo?.rows
      this.table.datas = res.data
      this.table.page.total = res.total
      this.$set(this.iconlist[0], 'number', data.zxcRwNum)
      this.$set(this.iconlist[1], 'number', data.ywcRwNum)
      this.$set(this.iconlist[2], 'number', data.ywcXcLcNum>0 ? data.ywcXcLcNum: 0)
      this.$set(this.iconlist[3], 'number', data.wwcXjLdNum)
      this.$set(this.iconlist[4], 'number', data.wwcXjRwGsNum)
      // console.log(this.iconlist);
      this.table.loading = false
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #eef2f6;

  .my-vxe-grid {
    padding: 15px;
    background-color: #fff;
  }
}

.icon_list {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  font-family: Microsoft YaHei;
  color: #666666;
  margin-top: 25px;

  .icon_item {
    width: 323px;
    height: 128px;
    border-radius: 3px;
    // background-image: url('../../../assets/icons/icbg_01.png');
    background-color: #fff;

    padding: 16px;
    box-sizing: border-box;
    margin-right: 20px;
    position: relative;
    overflow: hidden;

    &:last-child {
      margin-right: 0;
    }

    .img-div {
      width: 98px;
      height: 128px;
      background-size: 100% 100%;
      background-repeat: no-repeat;
      position: absolute;
      right: 0;
      top: 0;
    }

    .ball {
      width: 18px;
      height: 18px;
      position: absolute;
      left: 0;
      top: 13%;
      border-radius: 50%;
      transform: translateX(-50%);
    }

    .text {
      font-size: 16px;
    }

    .number {
      margin-top: 16px;
      font-size: 34px;
    }


  }
}

.params {
  background-color: #fff;
  padding: 15px;
  height: 65px;
  box-sizing: border-box;


  .el-radio {
    margin-right: 10px;
  }
}
</style>