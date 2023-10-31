<template>
  <div class="log-journal">
    <div class="head-item-list">
      <ItemCard v-if="listItem" :list="listItem"></ItemCard>
    </div>

    <div class="content">
      <div class="left-trre">
        <div class="head-container">
          <el-input
            v-model="deptName"
            placeholder="请输入部门名称"
            clearable
            size="small"
            prefix-icon="el-icon-search"
            style="margin-bottom: 20px"
          />
        </div>
        <div
          class="head-container"
          style="min-height: 94.3vh; background-color: #fff"
        >
          <el-tree
            :data="deptOptions"
            :props="defaultProps"
            :expand-on-click-node="false"
            :filter-node-method="filterNode"
            ref="tree"
            node-key="id"
            highlight-current
            @node-click="handleNodeClick"
          />
        </div>
      </div>

      <div class="rigth-content" v-if="!showDetails">
        <el-form
          :model="queryParams"
          ref="queryForm"
          size="small"
          :inline="true"
          label-width="70px"
        >
          <el-row>
            <el-col :span="5">
              <el-form-item label="登录地址" prop="loginLocation">
                <el-input
                  v-model="queryParams.loginLocation"
                  placeholder="请输入登录地址"
                  clearable
                  style="width: 200px"
                  @keyup.enter.native="handleQuery"
                />
              </el-form-item>
            </el-col>

            <el-col :span="5">
              <el-form-item label="用户账号" prop="userName">
                <el-input
                  v-model="queryParams.userName"
                  placeholder="请输入用户账号"
                  clearable
                  style="width: 200px"
                  @keyup.enter.native="handleQuery"
                />
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="状态" prop="status">
                <el-select
                  v-model="queryParams.status"
                  placeholder="用户状态"
                  clearable
                  style="width: 200px"
                >
                  <el-option
                    v-for="dict in dict.type.sys_normal_disable"
                    :key="dict.value"
                    :label="dict.label"
                    :value="dict.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="5">
              <el-form-item label="登录时间">
                <el-date-picker
                  v-model="loginTime"
                  style="width: 200px"
                  value-format="yyyy-MM-dd"
                  type="daterange"
                  range-separator="-"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                ></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="2">
              <el-button
                type="primary"
                icon="el-icon-search"
                size="mini"
                @click="handleQuery"
                >搜索</el-button
              >
            </el-col>
            <el-col :span="2">
              <el-button icon="el-icon-refresh" size="mini" @click="resetQuery"
                >重置</el-button
              >
            </el-col>
          </el-row>
        </el-form>

        <el-table v-loading="loading" :data="journalList">
          <el-table-column label="用户姓名" align="center" prop="nickname" />
          <el-table-column label="用户账号" align="center" prop="username" />
          <el-table-column
            label="登录总次数"
            align="center"
            prop="loginTotal"
          />
          <el-table-column
            label="最后登录时间"
            align="center"
            prop="lastLogonTime"
          />
          <el-table-column
            label="最后登录地址"
            align="center"
            prop="lastLoginIp"
          />
          <el-table-column
            label="最后登录地点"
            align="center"
            prop="lastLoginLocation"
          />
          <el-table-column label="操作" align="center" prop="userId">
            <template slot-scope="scope">
              <el-button
                size="mini"
                type="success"
                @click="handleDetails(scope.row)"
                >详情</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="rigth-content" v-else>
        <Details ref="details" @changeShowDetails="handleDetails"></Details>
      </div>
    </div>
  </div>
</template>

<script>
import ItemCard from "../components/ItemCard";
import Details from "./details.vue";
import { deptTreeSelect } from "@/api/system/user";
import { listStat ,getStat} from "@/api/monitor/logininfor";

export default {
  components: { ItemCard, Details },
  dicts: ["sys_normal_disable", "sys_user_sex"],
  watch: {
    // 根据名称筛选部门树
    deptName(val) {
      this.$refs.tree.filter(val);
    },

    loginTime(newVal, oldVal) {
      this.queryParams.beginTime = newVal[0];
      this.queryParams.endTime = newVal[1];
    },
  },
  data() {
    return {
      // 顶部统计数据
      listItem: [],

      loading: true,
      // 是否显示详情
      showDetails: false,
      // 日志表格数据
      journalList: [],
      // 部门树选项
      deptOptions: undefined,
      // 部门名称
      deptName: undefined,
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
        loginLocation: undefined,
        status: undefined,
        deptId: undefined,
        beginTime: undefined,
        endTime: undefined,
      },
    };
  },

  mounted() {
    this.getDeptTree();
    this.getJournalList();
  },

  methods: {
    // 多选框选中数据
    // handleSelectionChange(selection) {
    //   this.ids = selection.map((item) => item.userId);
    //   this.single = selection.length != 1;
    //   this.multiple = !selection.length;
    // },

    handleDetails(data) {
      this.showDetails = !this.showDetails;
    },

    async getJournalList() {
      this.loading = true;
      let { rows } = await listStat(this.queryParams);
      this.journalList = rows;
      this.loading = false;
      console.log(rows);

      let {data} = await getStat(this.queryParams)

      this.listItem =[
        {
          label: "登录总人数",
          field:'loginPersonTotal',
          id: 0,
        },
        {
          label: "登录总次数",
          field:'loginTotal',
          id: 1,
        },
        {
          label: "登录成功总次数",
          field:'successTotal',
          id: 2,
        },
        {
          label: "登录失败总次数",
          field:'failTotal',
          id: 3,
        },
      ],
      this.listItem.map(t=>{
         t.val = data[t.field]
      })
      // console.log(data);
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
      this.queryParams= {
        pageNum: 1,
        pageSize: 10,
        userName: undefined,
        loginLocation: undefined,
        status: undefined,
        deptId: undefined,
        beginTime: undefined,
        endTime: undefined,
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.log-journal {
  width: 100%;
  min-height: 100vh;
  padding: 25px;
  background-color: #ecf0f4;

  .content {
    display: flex;
  }
  .left-trre {
    width: 13%;
  }

  .rigth-content {
    width: 85%;
    height: 100vh;
    margin-left: 10px;
    background-color: #fff;
    padding: 15px;
  }
}
</style>