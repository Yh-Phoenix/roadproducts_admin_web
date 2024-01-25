<template>
    <div class="log-journal">
      <div class="head-item-list">
        <!-- <ItemCard v-if="listItem" :list="listItem"></ItemCard> -->
        <div class="item-left">
          <img src="@/assets/person.png" class="item-image" />
          <div>
            <p class="item-p">{{ totalLoginPerson }}</p>
            <span class="item-span">总登录人数</span>
          </div>
          <div id="left-echarts" style="width: 65%;height: 200px;"></div>
        </div>
        <div class="item-left item-right">
          <img src="@/assets/home.png" class="item-image" />
          <div>
            <p class="item-p">{{ totalLoginNum }}</p>
            <span class="item-span">总登录次数</span>
          </div>
          <div id="right-echarts" style="width: 65%;height: 200px;"></div>
        </div>
      </div>
      <!-- 主人数页 -->
      <div style="margin-top: 16px;">
        <div class="form-container">             
            <el-form :inline="true" :model="formInline">
                <el-row>
                    <el-col :span="5" v-if="isPower">
                        <el-form-item label-width="100px" label="公司类型" prop="companyType">
                            <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                placeholder="选择公司">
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
                    <el-col :span="12">
                        <ParamsCard @parentQueryFn="filterQueryFn"></ParamsCard>
                    </el-col>
                </el-row>
            </el-form>
            <el-button  class='export-btn' type="primary" @click="exportDoc">导出</el-button>
        </div>
        <vxe-grid
        highlight-hover-row
        stripe
        resizable
        auto-resize
        max-height="600"
        :loading="table.loading"
        :columns="columns"
        :data="table.datas"
      >
      <template #option="{ row }">
        <span style="color:#1980FF;cursor: pointer;">详情</span>
    </template>
    </vxe-grid>
      </div>
      <!-- 详情人数页 -->
      <div>

      </div>
    </div>
  </template>
  
  <script>
  import { deptTreeSelect } from "@/api/system/user";
  import { listStat, getStat,getTodayLogin } from "@/api/monitor/logininfor";
  import { getDeptList, getDeptListByUser } from '@/api/common.js'
  import {getOnlinePerson} from '@/api/home'
  import ParamsCard from '@/components/ParamsCard';
  import * as echarts from 'echarts';
  
  export default {
    dicts: ["sys_normal_disable", "sys_user_sex"],
    components:{ParamsCard},
    watch: {},
    data() {
      return {
        isPower:false,
        //公司类型数据 
        companyTypeList: null,
        // 部门列表
        depList: [],
        loadingShow:false,
        // 总登录人数
        totalLoginPerson:null,
        // 总登录次数
        totalLoginNum:null,
        activeName: 'first',
        // 顶部统计数据
        listItem: [],
        // 搜索参数
        formInline: {
          pageNum: 1,
          pageSize: 10,
          companyType:null,
          companyId:null
        },
        // 表格配置
        table: {
        loading: false,
        datas: [],
      },
      columns: [
      { type: 'seq', width: 50, title: "序号", align: "center", },
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        {
          title: "公司账号人数",
          field: "totalPerson",
          align: "center",
        },
        {
          title: "登录账号人数",
          field: "loginPerson",
          align: "center",
          sortable: true
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      };
    },
  
    mounted() {
      this.getJournalList();
      this.getLineData()
      this.getDptData()
      this.getOnlinePerson()
      let flag = [101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
        if (flag == -1) {
            this.isPower = true
            return
        }
    },
  
    methods: {
        // 导出
        exportDoc(){
            console.log(111);
        },
        // 获取列表数据
        async getOnlinePerson(){
            this.table.loading = true
            const res = await getOnlinePerson({...this.formInline})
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
        if (propsObj.startTime) {
            propsObj.beginTime = propsObj.startTime + ' 00:00:00'
            propsObj.endTime = propsObj.endTime + ' 23:59:59'
        }
        propsObj.companyType = this.formInline.companyType == 102 ? 2 : this.formInline.companyType == 101 ? 1 : '';
        propsObj = { ...this.formInline, ...propsObj }
        this.params = propsObj
        },
      // 获取折线图数据
     async getLineData(){
      let x = []
      // 总登录人数Y轴数据
      let y1 = []
      // 总登录次数Y轴数据
      let y2 = []
      await getTodayLogin().then(res=>{
          res.data.map((item)=>{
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
              show:false
            },
            yAxis: {
              show:false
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
                    colorStops:[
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
              show:false
            },
            yAxis: {
              show:false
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
                    colorStops:[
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
        let { data } = await getStat(this.queryParams);
  
        this.listItem = [
          {
            label: "登录总人数",
            field: "loginPersonTotal",
            id: 0,
          },
          {
            label: "登录总次数",
            field: "loginTotal",
            id: 1,
          },
          {
            label: "登录成功总次数",
            field: "successTotal",
            id: 2,
          },
          {
            label: "登录失败总次数",
            field: "failTotal",
            id: 3,
          },
        ];
        this.listItem.map((t) => {
          t.val = data[t.field];
        });
        this.totalLoginPerson = data['loginPersonTotal']
        this.totalLoginNum = data['loginTotal']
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
  
      .item-p {
        font-size: 48px;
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
  .form-container{
   position: relative;
   .export-btn{
    position: absolute;
    right: 14px;
    top:-2px;
   }
  }
  </style>