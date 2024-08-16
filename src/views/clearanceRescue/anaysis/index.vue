<template>
  <div class="clearance_anaysis" v-loding="loading">
    <div class="params">
      <el-form :inline="true" :model="formInline" ref="formInline">
        <el-row>
          <el-col :span="21">
            <el-row>
              <el-col :span="3">
                <el-form-item label-width="" label="" prop="companyType" v-if="isPower">
                  <el-select @change="selectOrgType" v-model="formInline.companyType" clearable placeholder="请选择公司类型">
                    <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="3">
                <el-form-item label="" prop="companyId">
                  <el-select v-model="formInline.companyId" clearable placeholder="请选择所属公司">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="3">
                <el-form-item label="" prop="orgId">
                  <el-cascader clearable placeholder="请选择部门名称" v-model="formInline.orgId" popper-class="cascader"
                    ref="cascader" :key="cascaderKey" :options="DWList"
                    :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
                </el-form-item>
              </el-col>



              <el-col :span="14">
                <el-form-item label="统计时间" prop="timeType">
                  <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                  <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                  <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>
                  <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                    format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;"
                    v-model="formInline.createBeginTime" type="datetime" placeholder="开始日期">
                  </el-date-picker>
                  <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                    format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;"
                    v-model="formInline.createEndTime" type="datetime" placeholder="结束日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>

            </el-row>

            <el-row>
              <el-col :span="4">
                <el-form-item label="延后救援" prop="isDelayRescue">
                  <el-radio v-model="formInline.isDelayRescue" label="1">是</el-radio>
                  <el-radio v-model="formInline.isDelayRescue" label="2">否</el-radio>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>

          <el-col :span="3">
            <el-button type="primary" @click="getData">查询</el-button>
            <el-button @click="resetForm('formInline')">重置</el-button>
          </el-col>

        </el-row>

      </el-form>
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="全部" name="all"></el-tab-pane>
        <el-tab-pane label="事故" name="sg"></el-tab-pane>
        <el-tab-pane label="故障" name="gz"></el-tab-pane>
      </el-tabs>
    </div>
    <div class="card">
      <HeaderTitle title="清障救援基本情况" />
      <div class="card_item_list">

        <div class="card_item" v-for="t in 4" :key="t">

          <div class="item_title">
            调度任务
          </div>

          <el-row style="margin-top: 8px;height:calc(100% - 20px);">
            <el-col :span="8" class="item_col">
              <div class="item_label">
                任务总数
              </div>
              <div class="item_label_num">
                <b>100</b> 个
              </div>

            </el-col>

            <el-col :span="8" class="item_col">
              <div class="item_label">
                故障任务数
              </div>
              <div class="item_label_num">
                <b>78</b> 个
              </div>

              <div class="item_label_percentage">
                <span>同比：</span>
                <div class="text_red">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>

              <div class="item_label_percentage">
                <span>环比：</span>
                <div class="text_green">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>


            </el-col>

            <el-col :span="8" class="item_col">
              <div class="item_label">
                事故任务数
              </div>
              <div class="item_label_num">
                <b>100</b> 个
              </div>
              <div class="item_label_percentage">
                <span>同比：</span>
                <div class="text_red">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>

              <div class="item_label_percentage">
                <span>环比：</span>
                <div class="text_green">
                  <span>93.21%</span>
                  <span>↓</span>
                </div>
              </div>
            </el-col>
          </el-row>


        </div>



      </div>
    </div>

    <el-row :gutter="20">
      <el-col :span="16">
        <div class="card">
          <HeaderTitle title="清障救援服务质效情况" />

          <el-row :gutter="24" class="card_item_list">

            <el-col :span="16">
              <div class="card_item">



                <div class="item_title">
                  自主救援
                </div>


                <el-row style="margin-top: 8px;height:calc(100% - 20px);">
                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      十分钟出发率
                    </div>
                    <el-progress style="margin: 5px 8px;" :color="'#195afc'" :stroke-width="7" :width="60" type="circle"
                      :percentage="60"></el-progress>

                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                  </el-col>

                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      40分钟到达率
                    </div>
                    <el-progress style="margin: 5px 8px;" :color="'#16c6c1'" :stroke-width="7" :width="60" type="circle"
                      :percentage="80"></el-progress>

                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>


                  </el-col>

                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      事故任务数
                    </div>
                    <div class="item_label_num">
                      <b>100</b> 个
                    </div>
                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </el-col>

                  <el-col :span="6" class="item_col item_col2">
                    <div class="item_label">
                      事故任务数
                    </div>
                    <div class="item_label_num">
                      <b>100</b> 个
                    </div>
                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </el-col>
                </el-row>


              </div>
            </el-col>

            <el-col :span="8">
              <div class="card_item" style="height: 100%;">

                <div class="item_title">
                  社会救援
                </div>

                <el-row style="margin-top: 8px;height:calc(100% - 20px);">
                  <el-col :span="12" class="item_col item_col2">
                    <div class="item_label">
                      任务总数
                    </div>
                    <div class="item_label_num">
                      <b>100</b> 个
                    </div>
                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </el-col>

                  <el-col :span="12" class="item_col item_col2">
                    <div class="item_label">
                      故障任务数
                    </div>
                    <div class="item_label_num">
                      <b>78</b> 个
                    </div>

                    <div class="item_label_percentage">
                      <span>同比：</span>
                      <div class="text_red">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>

                    <div class="item_label_percentage">
                      <span>环比：</span>
                      <div class="text_green">
                        <span>93.21%</span>
                        <span>↓</span>
                      </div>
                    </div>


                  </el-col>


                </el-row>


              </div>
            </el-col>

          </el-row>




        </div>
      </el-col>

      <el-col :span="8">
        <div class="card">
          <HeaderTitle title="清障救援服务质效情况" />
        </div>
      </el-col>

    </el-row>

  </div>

</template>

<script>
import HeaderTitle from '@/components/HeaderTitle'
import { getDeptList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
import { statAnalysis, trendAnalysis } from "@/api/clearanceRescue/anaysis.js";

export default {
  components: { HeaderTitle },
  data() {
    return {
      loading:false,
      depList: [],
      DWList: [],
      cascaderKey: 0,
      //公司类型数据 
      companyTypeList: [],
      formInline: {
        isDelayRescue: '2',
        timeType:'MONTH'
      },
      isPower: false,
      // 清障救援基本情况
      basicInformationList: [
        {
          id: 'dd',
          title: '调度任务',
        }
      ],
      activeName: 'all',
    };
  },

  mounted() {

    this.getData()


    // 判断是否是中队账号
    let flag = [100, 101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
    if (flag == -1) {
      this.getDptData();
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
    handleClick(tab, e) {
      // this.activeName = tab.name
    },
    // 重置筛选条件
    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.formInline.createBeginTime = ''
      this.formInline.createEndTime = ''
      this.formInline.statDateStr = null
      this.getData()
    },

    // 公司选择
    async companyChange(e) {
      if (!e) {
        this.formInline.companyId = undefined
        this.formInline.orgId = undefined
        this.DWList = []
        return
      }
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
    },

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

    async getData() {
      this.loading = true
      let params = this.formInline
      let data = await statAnalysis(params)
      console.log(data);
      this.loading = false

    },
  },
};
</script>

<style lang="scss" scoped>
.clearance_anaysis {
  padding: 15px;
  background-color: #f8f8f8;
  min-height: 100vh;


  .params {
    padding: 15px 15px 0;
    background-color: #fff;
  }

  .card {
    background-color: #fff;
    margin-top: 15px;


    .card_item_list {
      padding: 15px;
      // height: 170px;
      box-sizing: border-box;
      font-size: 14px;
      display: flex;

      .card_item {
        flex: 1;
        margin-right: 15px;
        padding: 15px;
        // height: 140px;
        box-sizing: border-box;
        border-radius: 4px 4px 4px 4px;
        border: 1px solid #E4E4E4;

        &:last-child {
          margin-right: 0;
        }

        .item_col {
          padding: 0 10px;
          height: 100%;

          &:nth-child(2) {
            border-left: 1px solid #E4E4E4;
            border-right: 1px solid #E4E4E4;
          }

          &.item_col2:nth-child(2) {
            border: none
          }

          .item_label_percentage {
            display: flex;

            .text_red {
              color: #FF2E2E;
              font-size: 14px;
            }

            .text_green {
              color: #1AB74A;
              font-size: 14px;
            }
          }
        }

        .item_title {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 700;
          font-size: 14px;
          color: #333333;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }

        .item_label {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 14px;
          color: #222222;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }

        .item_label_num {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 14px;
          color: #999999;
          line-height: 20px;
          text-align: left;
          font-style: normal;
          text-transform: none;

          b {
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 700;
            font-size: 20px;
            color: #222222;
            line-height: 29px;
            text-align: left;
            font-style: normal;
            text-transform: none;
          }
        }

        .item_label_percentage {
          font-family: Source Han Sans, Source Han Sans;
          font-weight: 400;
          font-size: 12px;
          color: #999999;
          line-height: 17px;
          text-align: left;
          font-style: normal;
          text-transform: none;
        }
      }
    }
  }

}
</style>