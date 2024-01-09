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
    <!-- tab -->
    <div style="margin: 10px 0; width: 160px;">
      <el-tabs v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="登录日志" name="first"></el-tab-pane>
        <el-tab-pane label="在线用户" name="second"></el-tab-pane>
      </el-tabs>
    </div>
    <!-- 登录日志 -->
    <div class="content" v-show="activeName=='first'" v-loading="loadingShow">
      <div class="rigth-content" v-if="!showDetails">
        <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" label-width="70px">
          <el-row>
              <el-form-item label="归属部门" prop="title">
              <el-select v-model="deptName" placeholder="请选择归属部门" style="width: 200px;">
                <el-option :label="deptName" :value="deptId">
                  <el-tree :data="deptOptions" :props="defaultProps" :expand-on-click-node="false"
            ref="tree" node-key="id" highlight-current @node-click="handleNodeClick" />
                </el-option>
              </el-select>
            </el-form-item>
              <el-form-item label="登录地址" prop="ipaddr">
                <el-input v-model="queryParams.ipaddr" placeholder="请输入登录地址" clearable style="width: 200px"
                  @keyup.enter.native="handleQuery" />
              </el-form-item>
              <el-form-item label="用户账号" prop="userName">
                <el-input v-model="queryParams.userName" placeholder="请输入用户账号" clearable style="width: 200px"
                  @keyup.enter.native="handleQuery" />
              </el-form-item>
              <el-form-item label="状态" prop="status">
                <el-select v-model="queryParams.status" placeholder="用户状态" clearable style="width: 200px">
                  <el-option v-for="dict in dict.type.sys_normal_disable" :key="dict.value" :label="dict.label"
                    :value="dict.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="登录时间">
                <el-date-picker v-model="loginTime" style="width: 200px" value-format="yyyy-MM-dd" type="daterange"
                  range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"></el-date-picker>
              </el-form-item>
              <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
              <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-row>
        </el-form>

        <el-table v-loading="loading" :data="journalList">
          <el-table-column label="用户姓名" align="center" prop="nickname" />
          <el-table-column label="用户账号" align="center" prop="username" />
          <el-table-column label="登录总次数" align="center" prop="loginTotal" />
          <el-table-column label="最后登录时间" align="center" prop="lastLogonTime" />
          <el-table-column label="最后登录地址" align="center" prop="lastLoginIp" />
          <el-table-column label="最后登录地点" align="center" prop="lastLoginLocation" />
          <el-table-column label="操作" align="center" prop="userId">
            <template slot-scope="scope">
              <el-button icon="el-icon-view" size="mini" type="primary" @click="handleDetails(scope.row)">详情</el-button>
            </template>
          </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
          @pagination="getJournalList" />
      </div>

      <div class="rigth-content" v-else>
        <Details ref="details" @changeShowDetails="handleDetails"></Details>
      </div>
    </div>
    <!-- 在线用户 -->
    <Online v-show="activeName=='second'" v-loading="loadingShow"/>
  </div>
</template>

<script>
import ItemCard from "../components/ItemCard";
import Details from "./details.vue";
import { deptTreeSelect } from "@/api/system/user";
import { listStat, getStat,getTodayLogin } from "@/api/monitor/logininfor";
import * as echarts from 'echarts';
import Online from '../online/index.vue'

export default {
  components: { ItemCard, Details,Online },
  dicts: ["sys_normal_disable", "sys_user_sex"],
  watch: {
    // // 根据名称筛选部门树
    // deptName(val) {
    //   this.$refs.tree.filter(val);
    // },

    loginTime(newVal, oldVal) {
      if (!newVal) {
        this.queryParams.startTime = undefined;
        this.queryParams.endTime = undefined;
        return
      }
      this.queryParams.startTime = newVal[0];
      this.queryParams.endTime = newVal[1];
    },
  },
  data() {
    return {
      loadingShow:false,
      // 总登录人数
      totalLoginPerson:null,
      // 总登录次数
      totalLoginNum:null,
      activeName: 'first',
      // 顶部统计数据
      listItem: [],
      // 总条数
      total: 0,
      loading: true,
      // 是否显示详情表格
      showDetails: false,
      // 日志表格数据
      journalList: [],
      // 部门树选项
      deptOptions: undefined,
      // 部门名称
      deptName: undefined,
      // 部门id
      deptId:null,
      // 登录时间
      loginTime: undefined,

      defaultProps: {
        children: "children",
        label: "label",
      },

      // 搜索参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        userName: undefined,
        ipaddr: undefined,
        status: undefined,
        deptId: undefined,
        startTime: undefined,
        endTime: undefined,
      },
    };
  },

  mounted() {
    this.getDeptTree();
    this.getJournalList();
    this.getLineData()
  },

  methods: {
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
    // tab改变
    handleClick(tab, event) {
        this.loadingShow = true
       this.activeName = tab.paneName
       setTimeout(()=>{
        this.loadingShow = false
       },1000)
      },
    // 多选框选中数据
    // handleSelectionChange(selection) {
    //   this.ids = selection.map((item) => item.userId);
    //   this.single = selection.length != 1;
    //   this.multiple = !selection.length;
    // },

    handleDetails(data) {
      // console.log(data);
      this.showDetails = !this.showDetails;
      if (!this.showDetails) {
        return
      }
      this.$nextTick(function () {
        this.$refs.details.popsData = data.username;
        this.$refs.details.getList()

      });
    },

    // 获取表格数据
    async getJournalList() {
      this.loading = true;
      let res = await listStat(this.queryParams);
      this.journalList = res.rows;
      this.total = res.total
      this.loading = false;
      // console.log(rows);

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
      // console.log(data);
      this.totalLoginPerson = data['loginPersonTotal']
      this.totalLoginNum = data['loginTotal']
    },

    /** 查询部门下拉树结构 */
    getDeptTree() {
      deptTreeSelect().then((response) => {
        this.deptOptions = response.data;
        // console.log(response.data);
      });
    },

    // 筛选节点
    filterNode(value, data) {
      if (!value) return true;
      return data.label.indexOf(value) !== -1;
    },

    // 节点单击事件
    handleNodeClick(data) {
      this.deptName = data.label
      this.deptId = data.id
      if (this.showDetails) {
        this.$refs.details.queryParams.deptId = data.id;
        this.$refs.details.getList();
        return;
      }

      this.queryParams.deptId = data.id;
      this.handleQuery();
    },

    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getJournalList();
      // this.getList();
    },

    /** 重置按钮操作 */
    resetQuery() {
      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
        userName: undefined,
        ipaddr: undefined,
        status: undefined,
        deptId: undefined,
        startTime: undefined,
        endTime: undefined,
      };
      this.deptId = null
      this.deptName = null
      this.resetForm("queryForm");
      this.$refs.tree.setCurrentKey(null);
      this.handleQuery();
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
</style>