<template>
  <div class="app-container">
    <div class="head-item-list">
      <ItemCard v-if="listItem" :list="listItem"></ItemCard>
    </div>

    <el-row :gutter="20">
      <!--部门数据-->
      <!-- <el-col :span="4" :xs="24">
        <div class="head-container">
          <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" label-width="68px">
            <el-form-item label="归属部门" prop="title">
              <el-select v-model="deptName" placeholder="请选择归属部门" style="width: 180px;">
                <el-option :label="deptName" :value="deptId">
                  <el-tree :data="deptOptions" :props="defaultProps" :expand-on-click-node="false" ref="tree"
                    node-key="id" highlight-current @node-click="handleNodeClick" />
                </el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </div>
      </el-col> -->
      <!--用户数据-->
      <!-- <el-col v-if="!showDetails" :span="20" :xs="24">
        <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" label-width="68px">
          <el-form-item label="系统模块" prop="title">
            <el-input v-model="queryParams.title" placeholder="请输入系统模块" clearable style="width: 160px"
              @keyup.enter.native="handleQuery" />
          </el-form-item>
          <el-form-item label="操作人员" prop="operName">
            <el-input v-model="queryParams.operName" placeholder="请输入操作人员" clearable style="width: 160px"
              @keyup.enter.native="handleQuery" />
          </el-form-item>
          <el-form-item label="类型" prop="businessType">
            <el-select v-model="queryParams.businessType" placeholder="操作类型" clearable style="width: 140px">
              <el-option v-for="dict in dict.type.sys_oper_type" :key="dict.value" :label="dict.label"
                :value="dict.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-select v-model="queryParams.status" placeholder="操作状态" clearable style="width: 160px">
              <el-option v-for="dict in dict.type.sys_common_status" :key="dict.value" :label="dict.label"
                :value="dict.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="操作时间">
            <el-date-picker v-model="dateRange" style="width: 200px" value-format="yyyy-MM-dd HH:mm:ss" type="daterange"
              range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
              :default-time="['00:00:00', '23:59:59']"></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>

        <el-table v-loading="loading" :data="ListData">
          <el-table-column label="操作人员" align="center" prop="nickname" />
          <el-table-column label="操作总次数" align="center" prop="operTotal" :show-overflow-tooltip="true" />
          <el-table-column label="最后操作时间" align="center" prop="lastOperTime" :show-overflow-tooltip="true" />
          <el-table-column label="操作最多的模块" align="center" prop="mostFrequentModule" :show-overflow-tooltip="true" />
          <el-table-column label="操作" align="center" width="160">
            <template slot-scope="scope">
              <el-button size="mini" type="primary" icon="el-icon-view" @click="handleDetails(scope.row)">详情</el-button>
            </template>
          </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
          @pagination="getList" />
      </el-col>

      <el-col v-else :span="20" :xs="24">
        <Details ref="details" @changeShowDetails="handleDetails" />
      </el-col> -->
    </el-row>
    <div>
      <div v-if="!showDetails" :span="20" :xs="24">
        <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" label-width="68px">
          <el-form-item label="归属部门" prop="title">
              <el-select v-model="deptName" placeholder="请选择归属部门" style="width: 180px;">
                <el-option :label="deptName" :value="deptId">
                  <el-tree :data="deptOptions" :props="defaultProps" :expand-on-click-node="false" ref="tree"
                    node-key="id" highlight-current @node-click="handleNodeClick" />
                </el-option>
              </el-select>
            </el-form-item>
          <el-form-item label="系统模块" prop="title">
            <el-input v-model="queryParams.title" placeholder="请输入系统模块" clearable style="width: 160px"
              @keyup.enter.native="handleQuery" />
          </el-form-item>
          <el-form-item label="操作人员" prop="operName">
            <el-input v-model="queryParams.operName" placeholder="请输入操作人员" clearable style="width: 160px"
              @keyup.enter.native="handleQuery" />
          </el-form-item>
          <el-form-item label="类型" prop="businessType">
            <el-select v-model="queryParams.businessType" placeholder="操作类型" clearable style="width: 140px">
              <el-option v-for="dict in dict.type.sys_oper_type" :key="dict.value" :label="dict.label"
                :value="dict.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-select v-model="queryParams.status" placeholder="操作状态" clearable style="width: 160px">
              <el-option v-for="dict in dict.type.sys_common_status" :key="dict.value" :label="dict.label"
                :value="dict.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="操作时间">
            <el-date-picker v-model="dateRange" style="width: 200px" value-format="yyyy-MM-dd HH:mm:ss" type="daterange"
              range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期"
              :default-time="['00:00:00', '23:59:59']"></el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>

        <el-table v-loading="loading" :data="ListData">
          <el-table-column label="操作人员" align="center" prop="nickname" />
          <el-table-column label="操作总次数" align="center" prop="operTotal" :show-overflow-tooltip="true" />
          <el-table-column label="最后操作时间" align="center" prop="lastOperTime" :show-overflow-tooltip="true" />
          <el-table-column label="操作最多的模块" align="center" prop="mostFrequentModule" :show-overflow-tooltip="true" />
          <el-table-column label="操作" align="center" width="160">
            <template slot-scope="scope">
              <el-button size="mini" type="primary" icon="el-icon-view" @click="handleDetails(scope.row)">详情</el-button>
            </template>
          </el-table-column>
        </el-table>

        <pagination v-show="total > 0" :total="total" :page.sync="queryParams.pageNum" :limit.sync="queryParams.pageSize"
          @pagination="getList" />
        </div>

      <div v-else :span="20" :xs="24">
        <Details ref="details" @changeShowDetails="handleDetails" />
      </div>
    </div>
  </div>
</template>

<script>
import { deptTreeSelect } from "@/api/system/user";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
import { optList, getStat } from "@/api/monitor/operlog";
import ItemCard from "../components/ItemCard";
import Details from "./details.vue";

export default {
  name: "User",
  dicts: [
    "sys_normal_disable",
    "sys_user_sex",
    "sys_oper_type",
    "sys_common_status",
  ],
  components: { ItemCard, Details },
  data() {
    return {
      // 是否点击部门输入框
      isClickInput: false,
      // 顶部统计数据
      listItem: [],
      // 遮罩层
      loading: true,
      // 显示搜索条件
      // showSearch: true,
      // 是否显示详情表格
      showDetails: false,
      // 部门名称筛选
      deptName: undefined,
      // 部门名称id
      deptId: null,
      // 总条数
      total: 0,
      // 列表数据
      ListData: null,
      // 部门树选项
      deptOptions: undefined,
      // 日期范围
      dateRange: [],
      defaultProps: {
        children: "children",
        label: "label",
      },
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        title: undefined,
        operName: undefined,
        businessType: undefined,
        status: undefined,
        deptId: undefined,
        startTime: undefined,
        endTime: undefined,
      },
    };
  },
  watch: {
    // // 根据名称筛选部门树
    // deptName(val) {
    //   this.$refs.tree.filter(val);
    // },

    // 日期范围选择
    dateRange(newVal, oldVal) {
      if (!newVal) {
        this.queryParams.startTime = undefined;
        this.queryParams.endTime = undefined;
        return;
      }
      this.queryParams.startTime = newVal[0];
      this.queryParams.endTime = newVal[1];
    },
  },
  created() {
    this.getDeptTree();
    this.getList();
  },
  methods: {
    handleDetails(data) {
      this.showDetails = !this.showDetails;
      if (!this.showDetails) {
        return;
      }
      this.$nextTick(() => {
        this.$refs.details.popsData = data.nickname;
        this.$refs.details.getList();
      });
    },
    changeInput() {
      this.isClickInput = true
    },
    // 获取数据
    async getList() {
      this.loading = true;
      let res = await optList(this.queryParams);
      // console.log(res.rows);
      this.ListData = res.rows;
      this.total = res.total;
      this.loading = false;

      let statisticsRes = await getStat(this.queryParams);
      this.listItem = [
        {
          label: "总操作人数",
          field: "operPersonTotal",
          id: 0,
        },
        {
          label: "总操作次数",
          field: "operTotal",
          id: 1,
        },
        {
          label: "总操作成功次数",
          field: "successTotal",
          id: 2,
        },
        {
          label: "总操作失败次数",
          field: "failTotal",
          id: 3,
        },
      ];
      this.listItem.map((t) => {
        t.val = statisticsRes.data[t.field];
      });
      // console.log(statisticsRes);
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
      // this.isClickInput = false
      if (this.showDetails) {
        this.$refs.details.queryParams.deptId = data.id;
        this.$refs.details.getList();
        return;
      }

      this.queryParams.deptId = data.id;
      this.handleQuery();
    },
    // 取消按钮
    cancel() {
      this.open = false;
      this.reset();
    },
    // 表单重置
    reset() {
      this.filesList = [];
      this.imgsList = [];

      this.form = {
        userId: undefined,
        deptId: undefined,
        userName: undefined,
        nickName: undefined,
        password: undefined,
        phonenumber: undefined,
        email: undefined,
        sex: undefined,
        status: "0",
        remark: undefined,
        postIds: [],
        roleIds: [],
        idCard: undefined,
        joinUsTime: undefined,
        startWorkTime: undefined,
        politicalStatus: undefined,
        nativePlace: undefined,
        jobStatus: undefined,
        avatar: undefined,
      };
      this.resetForm("form");
    },
    /** 搜索按钮操作 */
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.dateRange = [];
      this.queryParams = {
        pageNum: 1,
        pageSize: 10,
        title: undefined,
        operName: undefined,
        businessType: undefined,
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
::v-deep.pagination-container {
  height: 50px;
}

::v-deep.pagination-container .el-pagination {
  top: 50%;
  margin: 0 10px;
  transform: translateY(-50%);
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
