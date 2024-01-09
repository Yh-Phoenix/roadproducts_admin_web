<template>
  <div class="app-container">
    <el-form :model="LoginqueryParams" ref="queryForm" size="small" :inline="true" label-width="68px">
      <el-form-item label="登录地址" prop="ipaddr">
        <el-input
          v-model="LoginqueryParams.ipaddr"
          placeholder="请输入登录地址"
          clearable
          @keyup.enter.native="handleLoginQuery"
        />
      </el-form-item>
      <el-form-item label="用户账号" prop="userName">
        <el-input
          v-model="LoginqueryParams.userName"
          placeholder="请输入用户账号"
          clearable
          @keyup.enter.native="handleLoginQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" size="mini" @click="handleLoginQuery">搜索</el-button>
        <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
      </el-form-item>

    </el-form>
    <el-table
      v-loading="LoginLoading"
      :data="list.slice((LoginpageNum-1)*LoginpageSize,LoginpageNum*LoginpageSize)"
      style="width: 100%;"
    >
      <el-table-column label="序号" type="index" align="center">
        <template slot-scope="scope">
          <span>{{(LoginpageNum - 1) * LoginpageSize + scope.$index + 1}}</span>
        </template>
      </el-table-column>
      <el-table-column label="会话编号" align="center" prop="tokenId" :show-overflow-tooltip="true" />
      <el-table-column label="登录名称" align="center" prop="userName" :show-overflow-tooltip="true" />
      <el-table-column label="部门名称" align="center" prop="deptName" />
      <el-table-column label="主机" align="center" prop="ipaddr" :show-overflow-tooltip="true" />
      <el-table-column label="登录地点" align="center" prop="loginLocation" :show-overflow-tooltip="true" />
      <el-table-column label="浏览器" align="center" prop="browser" />
      <el-table-column label="操作系统" align="center" prop="os" />
      <el-table-column label="登录时间" align="center" prop="loginTime" width="180">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.loginTime) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
        <template slot-scope="scope">
          <el-button
            size="small"
            type="primary"
            icon="el-icon-delete"
            @click="handleForceLogout(scope.row)"
            v-hasPermi="['monitor:online:forceLogout']"
          >强退</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="Logintotal>0" :total="Logintotal" :page.sync="LoginpageNum" :limit.sync="LoginpageSize" />
  </div>
</template>

<script>
import { list, forceLogout } from "@/api/monitor/online";

export default {
  name: "Online",
  data() {
    return {
      // 遮罩层
      LoginLoading: true,
      // 总条数
      Logintotal: 0,
      // 表格数据
      list: [],
      LoginpageNum: 1,
      LoginpageSize: 10,
      // 查询参数
      LoginqueryParams: {
        ipaddr: undefined,
        userName: undefined
      }
    };
  },
  created() {
    this.getLoginList();
  },
  methods: {
    /** 查询登录日志列表 */
    getLoginList() {
      this.LoginLoading = true;
      list(this.LoginqueryParams).then(response => {
        this.list = response.rows;
        this.Logintotal = response.total;
        this.LoginLoading = false;
      });
    },
    /** 搜索按钮操作 */
    handleLoginQuery() {
      this.LoginpageNum = 1;
      this.getLoginList();
    },
    /** 重置按钮操作 */
    resetQuery() {
      this.resetForm("queryForm");
      this.handleLoginQuery();
    },
    /** 强退按钮操作 */
    handleForceLogout(row) {
      this.$modal.confirm('是否确认强退名称为"' + row.userName + '"的用户？').then(function() {
        return forceLogout(row.tokenId);
      }).then(() => {
        this.getLoginList();
        this.$modal.msgSuccess("强退成功");
      }).catch(() => {});
    }
  }
};
</script>

