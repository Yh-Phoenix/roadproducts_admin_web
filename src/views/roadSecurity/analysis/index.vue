<!-- 路网巡查分析 -->
<template>
  <div class="app-container">

    <div class="params">

      <el-form :inline="true" :model="formInline">
        <el-row>

          <el-col :span="5" v-if="isPower">
            <el-form-item label-width="100px" label="公司类型" prop="companyType">
              <el-select @change="selectOrgType" v-model="formInline.companyType" clearable placeholder="选择公司">
                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="5">
            <el-form-item label="所属公司">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="14">

            <ParamsCard @parentQueryFn="getData"></ParamsCard>
          </el-col>

        </el-row>
      </el-form>
    </div>

    <div class="top">

      <div class="top_cards">

        <div class="card" v-for="t in  topCardData " :key="t.id">
          <HeaderTitle :title="t.title"></HeaderTitle>

          <div class="card_content">
            <div class="left_text" :style="{ flex: t.title == '巡查里程数'?'1':'0 0 65%' }">
              <div class="text" v-for="(l, i) in t.leftText" :key="i" v-show="i == 1 || t.title != '巡查里程数'" @click="enterQuery(l.label)">
                <p>{{ Number(l.num) && Number(l.num) < 0 ? 0 : l.num }} <span>{{ l.unit }}</span></p>
                <p>{{ l.label }}</p>
              </div>
            </div>

            <div class="right_annular" v-if="t.title != '巡查里程数'">

              <div class="progress_div">


                <el-progress :color="t.progressColor" :stroke-width="10" :width="112" type="circle"
                  :percentage="t.progressVal >= 0 ? (t.progressVal < 100 ? t.progressVal : 100) : 0" :show-text="false">
                </el-progress>
                <div class="progress_text">
                  <span>{{ t.progressVal >= 0 ? (t.progressVal < 100 ? t.progressVal : 100) : 0 }}%</span>
                      <span>{{ t.progressLabel }}</span>
                </div>
              </div>

              <!-- <div class="proportion">
        <p class="y_proportion">
          年同比:{{ t.yearTb }}%
          <svg style="transform: rotate(-90deg);" t="1704794263757" class="icon" viewBox="0 0 1025 1024"
            version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12760" width="12" height="12">
            <path
              d="M516.22268 160.461856l418.045361 347.315464-418.045361 348.371134zM89.731959 376.874227h426.490721V633.402062H89.731959z"
              fill="#FF2E2E" p-id="12761"></path>
          </svg>
        </p>
        <p class="m_proportion">
          月环比:{{ t.monthHb }}%
          <svg style="transform: rotate(90deg);" t="1704794263757" class="icon" viewBox="0 0 1025 1024"
            version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12760" width="12" height="12">
            <path
              d="M516.22268 160.461856l418.045361 347.315464-418.045361 348.371134zM89.731959 376.874227h426.490721V633.402062H89.731959z"
              fill="#1AB74A" p-id="12761"></path>
          </svg>
        </p>
      </div> -->

            </div>
          </div>

        </div>
      </div>
    </div>
    <!-- 表格数据 -->
    <div class="my-vxe-grid">
        <div style="width: 100%; height: 60px;">
          <el-button type="primary" style="float:right" @click="exportTable">导出</el-button>
        </div>
      <vxe-grid ref="xTable" @sort-change="handleTableChange" highlight-hover-row stripe resizable auto-resize max-height="720"
        @page-change="handlePageChange" :loading="table.loading" :columns="columns" :data="table.datas" :footer-method="footerMethod1" :show-footer="true" >
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import moment from 'moment';
import { getDeptList, getDeptListByUser } from '@/api/common.js'
import { getStatTotal, getStatList } from '@/api/roadSecurity/index.js'
import ParamsCard from '@/components/ParamsCard';
import HeaderTitle from '@/components/HeaderTitle';

export default {
  components: { ParamsCard, HeaderTitle, },
  data() {
    return {
      footerMethod:[],
      param:{},
      isPower: false,
      roles: '', //admin公司角色 
      formInline: {
        companyType: '',//公司类型id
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
          title: "巡查情况",
          align: "center",
          children: [
            { title: "公司名称",field: "companyDesc", align: "center"},
            { field: 'zxcRwNum', title: '总任务数', align: "center", sortable: true },
            { field: 'ywcRwNum', title: '已完成任务数', align: "center", sortable: true },
            { field: 'wwcRwNum', title: '未完成任务数', align: "center", sortable: true },
            { field: 'completionCntRate', title: '完成率', align: "center", sortable: true },
            { field: 'ywcXcLcNum', title: '总巡查里程数', align: "center", sortable: true },
          ]
        },

        // {
        //   title: "巡查里程数",
        //   align: "center",
        //   children: [
        //     // { field: 'zxcLcNum', title: '总巡查里程数', align: "center", sortable: true },
        //     // { field: 'wwcXcLcNum', title: '未完成巡查里程数', align: "center", sortable: true },
        //     // { field: 'completionMileRate', title: '完成率', align: "center", sortable: true },
        //   ]
        // },

      ],
      depList: [],
      analysisData: {},

      topCardData: [
        {
          id: 0,
          title: '巡查任务数',
          progressVal: 0,
          progressLabel: '完成率',
          progressColor: '#165dff',
          yearTb: 0,
          monthHb: 0,
          leftText: [
            {
              num: '0',
              unit: '次',
              label: '总巡查任务数'
            },
            {
              num: '0',
              unit: '次',
              label: '已完成任务数'
            },
            {
              num: '0',
              unit: '次',
              label: '未完成任务数'
            },
          ]

        },

        {
          id: 1,
          title: '巡查里程数',
          progressVal: 0,
          progressLabel: '完成率',
          progressColor: '#fa9466',
          yearTb: 0,
          monthHb: 0,
          leftText: [
            {
              num: '0',
              unit: 'km',
              label: '总巡查里程数'
            },
            {
              num: '0',
              unit: 'km',
              label: '总巡查里程数'
            },
            {
              num: '0',
              unit: 'km',
              label: '未完成巡查里程数'
            },
          ]

        },

      ],
    }
  },
  created() {
    // this.roles = this.$store.getters.roles[0]
  },
  mounted() {
    this.getDptData()
    this.getData()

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
        // 获取一个月有多少天 返回的就是最后一天
        getMonthDay(year, month) {
        // console.log(new Date(year, month , 0));
        let days = new Date(year, month, 0).getDate()
        return days
        },

        // 计算开始时间和结束时间 用于跳转页面
        getBusinessTime() {
            let startTime = undefined
            let endTime = undefined
            let Y = moment(new Date).format('yyyy')
            let M = moment(new Date).format('MM')

            // 判断本月、本年、自定义时间
            switch (this.param.timeType) {
                case 'MONTH':
                    startTime = `${Y}-${M}-01 00:00:00`
                    endTime = `${Y}-${M}-${this.getMonthDay(Y, M)} 00:00:00`
                    break;
                case 'YEAR':
                    startTime = `${Y}-01-01 00:00:00`
                    endTime = `${Y}-12-31 00:00:00`
                    break;
                case 'CUSTOM':
                    startTime = this.param.startTime
                    endTime = this.param.endTime
                    break;
                default:
                    break;
            }
            return { startTime, endTime }
        },
    // 跳转路网巡查列表
    enterQuery(name){
      let { startTime, endTime } = this.getBusinessTime()
      if(name=='总巡查任务数'){
        this.$router.push({path:`/roadSecurity/roadSecurityQuery`,query:{...this.param,anaysis:1,startTime,endTime}})
      }else if(name =='已完成任务数'){
        this.$router.push({path:`/roadSecurity/roadSecurityQuery`,query:{...this.param,anaysis:1,startTime,endTime,isComplete:1}})
      }else if(name =='未完成任务数'){
        this.$router.push({path:`/roadSecurity/roadSecurityQuery`,query:{...this.param,anaysis:1,startTime,endTime,isComplete:0}})
      }else{
        return
      }
    },
    // 导出列表数据
    exportTable(){
      this.download('/roadProducts/tReportRoadInfo/statListExport', {...this.param}, `巡查情况_${new Date().getTime()}.xlsx`)
    },
    //筛选排序设置
    handleTableChange({ field, order }) {
      // console.log(field);
      // console.log(order);
    },

    // 公司类型选择方法
    async selectOrgType(v) {
      this.formInline.companyId = null
      const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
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
        param.startTime = propsObj.startTime+' 00:00:00'
        param.endTime = propsObj.endTime+' 23:59:59'
      } else if (propsObj && propsObj.timeType != 'CUSTOM') {
        param.timeType = propsObj.timeType
      }
      param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

      this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
      this.param = param
      // 统计
      let res = await getStatTotal(param)
      let statClaimSummary = res.data

      // 总次数
      this.topCardData[0].leftText[0].num = statClaimSummary.zxcRwNum
      // 已完成任务数
      this.topCardData[0].leftText[1].num = statClaimSummary.ywcRwNum
      // 未完成任务数
      this.topCardData[0].leftText[2].num = statClaimSummary.wwcRwNum

      // 次数完成率
      this.topCardData[0].progressVal = statClaimSummary.completionCntRate ? Number(statClaimSummary.completionCntRate) : ''

      // 总巡查里程数
      this.topCardData[1].leftText[0].num = statClaimSummary.zxcLcNum
      // 已完成巡查里程数
      this.topCardData[1].leftText[1].num = statClaimSummary.ywcXcLcNum
      // 未完成巡查里程数
      this.topCardData[1].leftText[2].num = statClaimSummary.wwcXcLcNum
      // 里程完成率
      this.topCardData[1].progressVal = statClaimSummary.completionMileRate ? Number(statClaimSummary.completionMileRate) : ''


      // 列表查询
      let res2 = await getStatList(param)
      const totalRow = res2.data.find(item => item.companyDesc == '总计');
      const filteredData = res2.data.filter(item => item.companyDesc != '总计');
      this.table.datas = filteredData
      this.footerMethod = [[totalRow.companyDesc,totalRow.zxcRwNum,totalRow.ywcRwNum,totalRow.wwcRwNum,totalRow.completionCntRate,totalRow.ywcXcLcNum]]
      this.table.loading = false
    },
    footerMethod1(){
      return this.footerMethod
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
  min-height: 100vh;

  .my-vxe-grid {
    padding: 15px;
    background-color: #fff;
  }

  .top {
    width: 100%;
    padding: 5px 0 15px;
    box-sizing: border-box;
    overflow: hidden;
    font-size: 16px;
    color: #000;

    .top_cards {
      display: flex;

      .card {
        flex: 1;
        // height: 178px;
        background-color: #fff;
        border-radius: 0px 0px 0px 0px;

        &:first-child {
          margin-right: 15px;
        }

        .card_content {
          display: flex;
          margin: 15px 0;
          align-items: center;

          .left_text {
            flex: 0 0 65%;
            display: flex;
            height: 112px;


            .text {
              flex: 1;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;

              p {
                font-size: 22px;
                font-family: Source Han Sans, Source Han Sans;
                font-weight: 700;
                color: #222222;
                line-height: 22px;
                -webkit-background-clip: text;
                text-align: center;
                margin: 3px 0 8px;


                span {
                  // width: 16px;
                  // height: 23px;
                  font-size: 16px;
                  font-family: Source Han Sans, Source Han Sans;
                  font-weight: 400;
                  color: #B5B5B5;
                  line-height: 16px;
                  -webkit-background-clip: text;
                }

                &:last-child {
                  font-size: 16px;
                  margin: 0px;

                }
              }
            }
          }

          .right_annular {
            flex: 0 0 35%;
            display: flex;

            .progress_div {
              position: relative;
              width: 112px;
              height: 112px;

              .progress_text {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                display: flex;
                flex-direction: column;
                align-items: center;

                span {
                  font-weight: bold;

                  &:first-child {
                    font-size: 20px;
                  }
                }
              }
            }

            .proportion {

              margin: 0 8px;

              .m_proportion,
              .y_proportion {
                display: flex;
                align-items: center;
                justify-content: space-between;
                height: 28px;
                border-radius: 255px 255px 255px 255px;
                opacity: 1;
                font-size: 12px;
                padding: 3px 8px;
                box-sizing: border-box;

                svg {
                  margin-left: 3px;
                }
              }

              .y_proportion {
                color: #FF2E2E;
                background: #FFF6F6;
              }

              .m_proportion {
                color: #1AB74A;
                background: #F7FFF9;

              }

            }

          }
        }
      }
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