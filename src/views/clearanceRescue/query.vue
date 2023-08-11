<!-- 清障服务查询 -->
<template>
  <div class="app-container">
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="清障车牌号" prop="wreckerNumber">
          <el-input v-model="formInline.wreckerNumber" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="所属公司" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- 表格数据 -->
    <div>
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">

        <template #option="{ row }">
          <!-- <el-popover placement="right" trigger="click">
            <el-row > 
              <div style="font-weight: bold;">请选择回放日期</div>
            </el-row>
            <br />
            <el-row>
              <el-date-picker
                v-model="videoDate"
                type="datetimerange"
                range-separator="至"
                start-placeholder="请选择回放开始日期"
                end-placeholder="请选择回放结束日期"
                value-format="timestamp"
              >
              </el-date-picker>
            </el-row>
            <br />
            <el-row style="text-align: center;">
               <el-button @click="toLaneVideoMap(row)" type="primary">确定</el-button>
            </el-row>
            <el-button slot="reference" type="text">查看回放</el-button>
          </el-popover> -->
          <!-- <el-button type="text" @click="toLaneRouteMap(row)">查看轨迹</el-button> -->
          <el-row>
            <el-col :span="6">
              <el-button type="text" @click="handleDetail(row)">详情</el-button>
            </el-col>
            <el-col :span="6">
              <el-button type="text" @click="handlePrint(row)">打印</el-button>
            </el-col>
            <el-col :span="6">
              <el-button type="text" @click="handleDelete(row)">删除</el-button>
            </el-col>
            <el-col :span="6">
              <el-button type="text" @click="handleFallback(row)">回退</el-button>
            </el-col>

          </el-row>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <template v-if="isVideoPreview">
      <video-preview :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
    </template>
  </div>
</template>

<script>
import { getClearanceRescueQuery, delClearanceRescueList, fallback } from '@/api/clearanceRescue/index.js'
import { getDeptList, getDictList } from '@/api/common.js'
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
export default {
  components: { VideoPreview },
  data() {
    return {
      isVideoPreview: false,
      videoDate: [],
      videoMap: {},
      formInline: {
        companyId: '',
        wreckerNumber: ''
      },
      depList: [],
      stateList: [],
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
          title: "操作",
          slots: { default: 'option' },
          align: "center"
        },
        {
          title: "公司名称",
          field: "company",
          align: "center"
        },
        {
          title: "清障车号",
          field: "wreckerNumber",
          align: "center"
        },
        {
          title: "司机",
          field: "driver",
          align: "center"
        },
        {
          title: "清障人员",
          field: "personnel",
          align: "center"
        },
        {
          title: "清障路段",
          field: "section",
          align: "center"
        },
        {
          title: "被清理车辆",
          field: "rescuedWreckerNumber",
          align: "center"
        },
        {
          title: "清障出车时间",
          field: "yksTime",
          align: "center"
        },
        {
          title: "清障服务费",
          field: "qzfwf",
          align: "center"
        },
        {
          title: "状态",
          field: "statusName",
          align: "center"
        },
      ],
    }
  },
  mounted() {
    this.getDptData()
    this.getData()
    this.getstateList()
  },
  methods: {
    toLaneVideoMap(row) {
      console.log(this.videoDate)
      if (this.videoDate.length != 2) {
        this.$notify({
          title: '警告',
          message: '请选择回放日期！',
          type: 'warning'
        });
        return;
      };
      this.videoMap = {
        vehcli: row.wreckerNumber,
        startTimeStamp: this.videoDate[0] / 1000,
        endTimeStamp: this.videoDate[1] / 1000,
        playTimeStamp: this.videoDate[0] / 1000,
      };
      this.isVideoPreview = true;
    },
    toLaneRouteMap(row) {
      console.log(row)
      this.$router.push({
        path: "/roadSecurity/laneRouteMap",
        query: {
          type: 2,
          id: row.id
        }
      })
    },
    handlePrint(data, type) {
      this.$router.push({
        path: 'print',
        query: {
          id: data.id,
          type
        }
      })
    },
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 })
      this.depList = res.data
    },
    async getstateList() {
      const res = await getDictList({ dictType: 'qzjy_status' })
      this.stateList = res.rows
    },
    handleDetail(data) {
      this.$router.push({
        path: '/clearanceRescue/clearanceDetails',
        query: {
          id: data.id
        }
      })
    },
    // 删除方法
    handleDelete(data) {
      delClearanceRescueList(data.id).then((res) => {
        this.getData()
      })
    },
    // 回退方法
    handleFallback(data) {
      fallback({id:data.id}).then((res) => {
        this.getData()
      })
    },
    toEdit(data) {
      this.$router.push({
        path: '/clearanceRescue/clearanceReport',
        query: {
          id: data.id
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage
      this.table.page.pageSize = pageSize
      this.getData()
    },
    async getData() {
      this.table.loading = true
      const param = { ...this.formInline, pageNum: this.table.page.currentPage, pageSize: this.table.page.pageSize }
      const res = await getClearanceRescueQuery(param)
      this.table.datas = res.rows
      console.log(this.table.datas);
      this.table.page.total = res.total
      this.table.loading = false
    }
  }
}
</script>

<style></style>