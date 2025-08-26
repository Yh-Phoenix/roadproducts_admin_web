<template>
  <div class="log-journal">
    <div class="head-item-list">
      <!-- <ItemCard v-if="listItem" :list="listItem"></ItemCard> -->
      <div class="item-left">
        <div class="item_box">
          <img src="@/assets/person.png" class="item-image" />
          <div>
            <p class="item-p">{{ onlineNumber || totalLoginPerson }}</p>
            <span class="item-span">在线人数</span>
          </div>
        </div>

        <div class="item_box">
          <img src="@/assets/person.png" class="item-image" />
          <div>
            <p class="item-p">{{ itemList.dayLoginUserCount }}</p>
            <span class="item-span">当日登录人数</span>
          </div>
        </div>

        <div class="item_box">
          <img src="@/assets/person.png" class="item-image" />
          <div>
            <p class="item-p">{{ itemList.sumLoginUserCount }}</p>
            <span class="item-span">总登录人数</span>
          </div>
        </div>

        <!-- <div id="left-echarts" style="width: 65%;height: 200px;"></div> -->
      </div>
      <div class="item-left item-right">
        <div class="item_box">
          <img src="@/assets/home.png" class="item-image" />
          <div>
            <p class="item-p">{{ itemList.sumLoginCount }}</p>
            <span class="item-span">总登录次数</span>
          </div>
        </div>
        <div class="item_box">
          <img src="@/assets/home.png" class="item-image" />
          <div>
            <p class="item-p">{{ itemList.dayLoginCount }}</p>
            <span class="item-span">当日登录次数</span>
          </div>
        </div>
        <div class="item_box">
          <img src="@/assets/home.png" class="item-image" />
          <div>
            <p class="item-p">{{ itemList.systemRunDays }}</p>
            <span class="item-span">系统运行天数</span>
          </div>
        </div>
        <!-- <div id="right-echarts" style="width: 65%;height: 200px;"></div> -->
      </div>
    </div>
    <div style="margin-top: 16px;">
      <div class="form-container">
        <el-form :inline="true" :model="formInline">
          <el-row>
            <el-col :span="5" v-if="isPower && homePage">
              <el-form-item label-width="100px" label="公司类型" prop="companyType">
                <el-select @change="selectOrgType" v-model="formInline.companyType" clearable placeholder="选择公司类型">
                  <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="5" v-if="homePage">
              <el-form-item label="所属公司">
                <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="companyChange">
                  <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="5" v-if="!homePage">
              <el-form-item label="归属部门">
                <el-cascader v-model="formInline.deptId" popper-class="cascader" ref="cascader" :key="cascaderKey"
                  :options="DWList" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                  expand-trigger="hover"></el-cascader>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="12">
              <ParamsCard @parentQueryFn="filterQueryFn" :Datetimerange="true"></ParamsCard>
            </el-col> -->
          </el-row>
        </el-form>
        <div class='export-btn'>
          <el-button v-if="!homePage" @click="returnHome">返回</el-button>
          <el-button type="primary" @click="exportDoc">导出</el-button>
        </div>
      </div>
      <vxe-grid border highlight-hover-row stripe resizable auto-resize max-height="600" :loading="table.loading"
        :columns="columns" :data="table.datas">
        <template #option="{ row }">
          <span style="color:#1980FF;cursor: pointer;" @click="getDetail(row)">详情</span>
        </template>
        <template #status="{ row }">
          <div v-if="row.status == 0">在线</div>
          <div v-else>离线</div>
        </template>
        <template #total="{ row }">
          <div style="color:#1980FF;cursor: pointer;" @click="getDetail(row)">{{ row.totalPerson }}</div>
        </template>
        <template #dayLoginCount="{ row }">
          {{row.dayLoginUserCount}} / {{row.dayLoginCount}}
        </template>
        <template #sumLoginCount="{ row }">
          {{row.sumLoginUserCount}} / {{row.sumLoginCount}}
        </template>
        
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { deptTreeSelect } from "@/api/system/user";
import { listStat, getStat, getTodayLogin } from "@/api/monitor/logininfor";
import { getDeptList, getDeptListByUser, getDepartmentTree } from '@/api/common.js'
import { getOnlinePerson } from '@/api/home'
import ParamsCard from '@/components/ParamsCard';
import * as echarts from 'echarts';
import { mapState } from "vuex";

export default {
  dicts: ["sys_normal_disable", "sys_user_sex"],
  components: { ParamsCard },
  watch: {},
  data() {
    return {
      DWList: [],
      homePage: true,
      isPower: false,
      //公司类型数据 
      companyTypeList: null,
      // 部门列表
      depList: [],
      loadingShow: false,
      // 总登录人数
      totalLoginPerson: null,
      // 总登录次数
      totalLoginNum: null,
      activeName: 'first',
      // 顶部统计数据
      listItem: [],
      cascaderKey: 0,
      // 搜索参数
      formInline: {
        companyType: null,
        companyId: null,
        deptId: null,
        timeType: 'MONTH',
        startTime: null,
        endTime: null,
        ancestors: null
      },
      deptMentList: [],
      // 表格配置
      table: {
        loading: false,
        datas: [],
      },
      columns: [
        { type: 'seq', width: 70, title: "序号", align: "center", },
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        {
          title: "公司账号人数",
          // field: "totalPerson",
          slots: { default: "total" },
          align: "center",
        },
        {
          title: "当前在线人数",
          field: "loginPerson",
          align: "center",
          sortable: true
        },
        // {
        //   title: "当日累计登录人数/当日累计登录次数",
        //   field: "dayLoginCount",
        //   slots: { default: "dayLoginCount" },
        //   align: "center",
        // },
        // {
        //   title: "总累计登录人数/总累计登录次数",
        //   slots: { default: "sumLoginCount" },
        //   field: "sumLoginCount",
        //   align: "center",
        // },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      itemList: {
        onlineUserCount: 0,
        dayLoginUserCount: 0,
        sumLoginUserCount: 0,
        sumLoginCount: 0,
        dayLoginCount: 0,
        systemRunDays: 0,
      },
    };
  },
  computed: {
    // 在线人数
    ...mapState('settings', {
      onlineNumber: state => state.onlineNumber
    })
  },
  mounted() {
    this.getJournalList();
    // this.getLineData()
    this.getDptData()
    this.getOnlinePerson()
    let flag = [101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
    if (flag == -1) {
      this.isPower = true
      return
    }
  },

  methods: {

    // 公司选择
    async companyChange(e) {
      if (!e) {
        this.formInline.companyId = undefined
        this.formInline.deptId = undefined
        return
      }
    },
    // 返回
    returnHome() {
      this.homePage = true


      this.columns = [
        { type: 'seq', width: 70, title: "序号", align: "center", },
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        {
          title: "公司账号人数",
          // field: "totalPerson",
          slots: { default: "total" },
          align: "center",
        },
        {
          title: "当前在线人数",
          field: "loginPerson",
          align: "center",
          sortable: true
        },
        // {
        //   title: "当日累计登录人数/当日累计登录次数",
        //   field: "dayLoginCount",
        //   slots: { default: "dayLoginCount" },
        //   align: "center",
        // },
        // {
        //   title: "总累计登录人数/总累计登录次数",
        //   slots: { default: "sumLoginCount" },
        //   field: "sumLoginCount",
        //   align: "center",
        // },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],

        // this.formInline.deptId =null
        this.formInline.companyId = null
      this.formInline.ancestors = null
      this.formInline.deptId = null
      this.getOnlinePerson()
    },
    async getDetail(row) {
      this.homePage = false
      this.formInline.companyType = null
      this.formInline.companyId = row.companyId
      this.formInline.ancestors = row.companyId
      const res1 = await getDepartmentTree({ ancestors: row.companyId, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
      this.columns = [{ type: 'seq', width: 50, title: "序号", align: "center", },
      {
        title: "用户账号",
        field: "accountNumber",
        align: "center",
      },
      {
        title: "用户姓名",
        field: "userName",
        align: "center",
      },

      {
        title: "公司名称",
        field: "companyName",
        align: "center",
      },
      {
        title: "部门名称",
        field: "deptName",
        align: "center",
      },
      {
        title: "手机号码",
        field: "phone",
        align: "center",
      },
      {
        title: "最后登录时间",
        field: "lastLoginTime",
        align: "center",
      },
      {
        title: "状态",
        slots: { default: "status" },
        align: "center",
      },
      ]
      this.getOnlinePerson()
    },
    // 导出
    exportDoc() {
      this.download('/monitor/logininfor/statDeptLoginCntExport', {
        ...this.formInline
      }, `统计部门登录次数.xlsx`)
    },
    // 获取列表数据
    async getOnlinePerson() {
      this.table.loading = true
      const res = await getOnlinePerson({ ...this.formInline })
      this.table.datas = res.data
      this.table.loading = false
    },
    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null
      const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
      this.depList = data;
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 })
      this.companyTypeList = res.data
    },
    // 条件筛选查询
    filterQueryFn(propsObj) {
      console.log(propsObj);
      this.formInline.timeType = propsObj.timeType
      this.formInline.startTime = propsObj.startTime
      this.formInline.endTime = propsObj.endTime
      this.getOnlinePerson()
    },
    // 获取折线图数据
    async getLineData() {
      let x = []
      // 总登录人数Y轴数据
      let y1 = []
      // 总登录次数Y轴数据
      let y2 = []
      await getTodayLogin().then(res => {
        res.data.map((item) => {
          x.push(item.name)
          y1.push(item.ext1)
          y2.push(item.data)
        })
      })
      // 左边echart图
      let leftmyChart = echarts.init(document.getElementById('left-echarts'));
      // 指定图表的配置项和数据
      let option = {
        xAxis: {
          data: x,
          show: false
        },
        yAxis: {
          show: false
        },
        series: [
          {
            type: 'line',
            smooth: true,
            data: y1,
            showSymbol: false,
            areaStyle: {
              color: {
                colorStops: [
                  {
                    offset: 0,       // 渐变颜色起始位置
                    color: 'rgba(30, 231, 255, 1)'     // 渐变颜色1
                  },
                  {
                    offset: 0.25,    // 渐变颜色过渡位置1
                    color: 'rgba(36, 154, 255, 1)'  // 渐变颜色2
                  },
                  {
                    offset: 0.5,     // 渐变颜色过渡位置2
                    color: 'rgba(111, 66, 251, 1)'  // 渐变颜色3
                  },
                  {
                    offset: 1,       // 渐变颜色结束位置
                    color: 'rgba(111, 66, 251, 1)'   // 渐变颜色4
                  }
                ]
              },
              opacity: 0.1
            },
            lineStyle: {
              color: {
                colorStops: [
                  {
                    offset: 0,       // 渐变颜色起始位置
                    color: 'rgba(30, 231, 255, 1)'     // 渐变颜色1
                  },
                  {
                    offset: 0.25,    // 渐变颜色过渡位置1
                    color: 'rgba(36, 154, 255, 1)'  // 渐变颜色2
                  },
                  {
                    offset: 0.5,     // 渐变颜色过渡位置2
                    color: 'rgba(111, 66, 251, 1)'  // 渐变颜色3
                  },
                  {
                    offset: 1,       // 渐变颜色结束位置
                    color: 'rgba(111, 66, 251, 1)'   // 渐变颜色4
                  }
                ]
              },
              width: 1 // 折线粗细
            }
          }
        ]
      };
      // 使用刚指定的配置项和数据显示图表。
      leftmyChart.setOption(option);

      // 右边echrts图
      let rightmyChart = echarts.init(document.getElementById('right-echarts'));
      // 指定图表的配置项和数据
      let rightoption = {
        xAxis: {
          data: x,
          show: false
        },
        yAxis: {
          show: false
        },
        series: [
          {
            type: 'line',
            smooth: true,
            data: y2,
            showSymbol: false,
            areaStyle: {
              color: {
                colorStops: [
                  {
                    offset: 0,       // 渐变颜色起始位置
                    color: 'rgba(30, 231, 255, 1)'     // 渐变颜色1
                  },
                  {
                    offset: 0.25,    // 渐变颜色过渡位置1
                    color: 'rgba(36, 154, 255, 1)'  // 渐变颜色2
                  },
                  {
                    offset: 0.5,     // 渐变颜色过渡位置2
                    color: 'rgba(111, 66, 251, 1)'  // 渐变颜色3
                  },
                  {
                    offset: 1,       // 渐变颜色结束位置
                    color: 'rgba(111, 66, 251, 1)'   // 渐变颜色4
                  }
                ]
              },
              opacity: 0.1
            },
            lineStyle: {
              color: {
                colorStops: [
                  {
                    offset: 0,       // 渐变颜色起始位置
                    color: 'rgba(30, 231, 255, 1)'     // 渐变颜色1
                  },
                  {
                    offset: 0.25,    // 渐变颜色过渡位置1
                    color: 'rgba(36, 154, 255, 1)'  // 渐变颜色2
                  },
                  {
                    offset: 0.5,     // 渐变颜色过渡位置2
                    color: 'rgba(111, 66, 251, 1)'  // 渐变颜色3
                  },
                  {
                    offset: 1,       // 渐变颜色结束位置
                    color: 'rgba(111, 66, 251, 1)'   // 渐变颜色4
                  }
                ]
              },
              width: 1 // 折线粗细
            }
          }
        ]
      };
      // 使用刚指定的配置项和数据显示图表。
      rightmyChart.setOption(rightoption);




    },
    // 获取登录人数和次数数据
    async getJournalList() {
      let {data} = await getStat(this.queryParams);
      // this.listItem = [
      //   {
      //     label: "登录总人数",
      //     field: "onlineUserCount",
      //     id: 0,
      //   },
      //   {
      //     label: "登录总次数",
      //     field: "loginTotal",
      //     id: 1,
      //   },
      //   {
      //     label: "登录成功总次数",
      //     field: "successTotal",
      //     id: 2,
      //   },
      //   {
      //     label: "登录失败总次数",
      //     field: "failTotal",
      //     id: 3,
      //   },
      // ];
      // this.listItem.map((t) => {
      //   t.val = data[t.field];
      // });

      for (const key in this.itemList) {
        this.itemList[key] = data[key]
      }


      // 重新设置登录人数
      this.$store.commit('settings/setOnlineNumber', data['onlineUserCount'])
      // this.totalLoginPerson = data['onlineUserCount']

      // this.totalLoginNum = data['loginTotal']
    },

  },
};
</script>

<style lang="scss" scoped>
.head-item-list {
  padding-right: 15px;
  display: flex;
  justify-content: space-between;

  .item-left {
    width: 49%;
    height: 150px;
    background: #FFFFFF;
    border-radius: 4px 4px 4px 4px;
    opacity: 1;
    display: flex;
    // justify-content: center;
    align-items: center;

    .item_box {
      display: flex;
      flex: 1;
    }

    .item-p {
      font-size: 40px;
      font-weight: 700;
      color: #222222;
      margin: 0;
    }

    .item-image {
      margin: 0 30px;
    }

    .item-span {
      font-size: 18px;
      font-weight: 400;
      color: #222222;
    }
  }
}

.log-journal {
  width: 100%;
  min-height: 100vh;
  padding: 25px;
  background-color: #ecf0f4;

  .content {
    display: flex;
    justify-content: space-between;
  }

  .left-trre {
    width: 14%;
  }

  .rigth-content {
    width: 100%;
    min-height: 100vh;
    // background-color: #fff;
    padding: 15px;
  }
}

.el-scrollbar .el-scrollbar__view .el-select-dropdown__item {
  background-color: #fff;
  height: auto;
  max-height: 274px;
  // padding: 0;
  overflow: hidden;
  overflow-y: auto;
}

.el-select-dropdown__item.selected {
  font-weight: normal;
}

ul li>>>.el-tree .el-tree-node__content {
  height: auto;
  padding: 0 20px;
}

.el-tree-node__label {
  font-weight: normal;
}

.el-tree>>>.is-current .el-tree-node__label {
  color: #409EFF;
  font-weight: 700;
}

.el-tree>>>.is-current .el-tree-node__children .el-tree-node__label {
  color: #606266;
  font-weight: normal;
}

.form-container {
  position: relative;

  .export-btn {
    position: absolute;
    right: 14px;
    top: -2px;
  }
}
</style>
<style>
.cascader .el-cascader-panel .el-radio {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
  visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}
</style>