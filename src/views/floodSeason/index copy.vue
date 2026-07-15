<template>
  <div class="app-container">
    <!-- <el-form :inline="true" v-if="searchVisible" class="query-form m-b-10" ref="searchForm" :model="searchForm" @keyup.enter="refreshList()" @submit.prevent>
    
      <el-form-item>
        <el-button type="primary" @click="refreshList()" icon="search">查询</el-button>
        <el-button type="default" @click="resetSearch()" icon="refresh-right">重置</el-button>
      </el-form-item>
    </el-form> -->
    <!-- ${moment(new Date()).format(
		'YYYY-MM-DD'
    )} -->




    <div class="jp-table">
      <vxe-toolbar ref="patrolPushToolbar" :refresh="{query: refreshList}" export print custom>
        <template #buttons>
          <el-button type="primary" icon="plus" @click="add()">新建</el-button>
          <el-button type="warning" icon="edit-filled" @click="edit()" v-show="$refs.patrolPushTable && $refs.patrolPushTable.getCheckboxRecords().length === 1"
            plain>修改</el-button>
          <el-button type="danger" icon="del-filled" @click="del()" v-show="$refs.patrolPushTable && $refs.patrolPushTable.getCheckboxRecords().length > 0"
            plain>删除</el-button>
        </template>
        <template #tools>
          <vxe-button type="text" :title="
		    searchVisible ? '收起检索' : '展开检索'
		  " icon="vxe-icon-search" class="tool-btn" @click="searchVisible = !searchVisible"></vxe-button>
        </template>
      </vxe-toolbar>
      <div class="jp-table-body">
        <vxe-table border="inner" auto-resize resizable height="600px" :loading="loading" size="small" ref="patrolPushTable" show-header-overflow show-overflow
          highlight-hover-row :menu-config="{}" :print-config="{}" :import-config="{
    importMethod: importMethod,
    types: ['csv', 'xls', 'xlsx'],
    remote: true,
  }" :export-config="{
    remote: true,
    filename: `汛期巡查推送数据`,
    sheetName: '汛期巡查推送数据',
    exportMethod: exportMethod,
    types: ['xlsx'],
    modes: ['current', 'selected', 'all'],
  }" @sort-change="sortChangeHandle" :sort-config="{remote:true}" :data="dataList" :checkbox-config="{}">
          <vxe-column type="seq" width="40"></vxe-column>
          <vxe-column type="checkbox" width="40px"></vxe-column>
          <vxe-column field="companyName" sortable title="单位名称">
          </vxe-column>

          <vxe-column field="officeName" sortable title="站区名称">
          </vxe-column>
          <vxe-column field="startTime" sortable title="开始日期">
          </vxe-column>
          <vxe-column field="endTime" sortable title="结束日期">
          </vxe-column>
          <vxe-column fixed="right" align="center" width="200" title="操作">
            <template #default="{ row }">
              <el-button type="primary" text icon="view-filled" @click="view(row.id)">查看</el-button>
              <el-button type="primary" text icon="edit-filled" @click="edit(row.id)">修改</el-button>
              <el-button type="danger" text icon="del-filled" @click="del(row.id)">删除</el-button>
            </template>
          </vxe-column>
        </vxe-table>
        <vxe-pager background size="small" :current-page="tablePage.currentPage" :page-size="tablePage.pageSize" :total="tablePage.total"
          :page-sizes="[10, 20, 100, 1000, {label: '全量数据', value: 1000000}]" :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
          @page-change="currentChangeHandle">
        </vxe-pager>
      </div>
    </div>
    <!-- 弹窗, 新增 / 修改 -->
    <PatrolPushForm ref="patrolPushForm" @refreshDataList="refreshList"></PatrolPushForm>
  </div>
</template>

<script>
import PatrolPushForm from './PatrolPushForm'
import patrolPushService from '@/api/floodSeason/index'
export default {
  data() {
    return {
      searchVisible: true,
      searchForm: {
      },
      dataList: [],
      table: {
        loading: true,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: "left",
          pageSizes: [10, 20, 50],
          layouts: [
            "Sizes",
            "PrevJump",
            "PrevPage",
            "Number",
            "NextPage",
            "NextJump",
            "FullJump",
            "Total",
          ],
          perfect: true,
        },
        datas: [],
      },
      columns: [
        { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        {
          title: "中队名称",
          field: "orgName",
          align: "center",
        },
        {
          title: "工单编号",
          field: "workOrderNumber",
          align: "center",
        },
        {
          title: "作业开始时间",
          field: "zyStartTime",
          align: "center",
        },
        {
          title: "作业结束时间",
          field: "zyEndTime",
          align: "center",
        },
        {
          title: "作业时间",
          field: "zyTime",
          align: "center",
        },
        {
          title: "操作",
          align: "center",
          slots: { default: 'handle' },
        },
      ],
      loading: false
    }
  },
  components: {
    PatrolPushForm
  },
  created() {
    this.refreshList()
  },
  mounted() {
    this.$nextTick(() => {
      // 将表格和工具栏进行关联
      const $table = this.$refs.patrolPushTable
      const $toolbar = this.$refs.patrolPushToolbar
      $table.connect($toolbar)
    })
  },
  activated() {

  },
  methods: {
    // 获取数据列表
    refreshList() {
      this.loading = true
      patrolPushService.list({
        'current': this.tablePage.currentPage,
        'size': this.tablePage.pageSize,
        'orders': this.tablePage.orders,
        ...this.searchForm
      }).then((data) => {
        console.log(data)
        this.dataList = data.records
        this.tablePage.total = data.total
        this.loading = false
      })
    },
    // 当前页
    currentChangeHandle({ currentPage, pageSize }) {
      this.tablePage.currentPage = currentPage
      this.tablePage.pageSize = pageSize
      this.refreshList()
    },
    // 排序
    sortChangeHandle(obj) {
      this.tablePage.orders = [];
      if (obj.order != null) {
        this.tablePage.orders = [{ column: obj.column.sortBy || this.$utils.toLine(obj.property), asc: obj.order === "asc" }];
      } else {
        this.tablePage.orders = [{ column: "a.create_time", asc: false }];
      }
      this.refreshList();
    },
    // 新增
    add() {
      this.$refs.patrolPushForm.init('add', '')
    },
    // 修改
    edit(id) {
      id = id || this.$refs.patrolPushTable.getCheckboxRecords().map(item => {
        return item.id
      })[0]
      this.$refs.patrolPushForm.init('edit', id)
    },
    // 查看
    view(id) {
      this.$refs.patrolPushForm.init('view', id)
    },
    // 删除
    del(id) {
      let ids = id || this.$refs.patrolPushTable.getCheckboxRecords().map(item => {
        return item.id
      }).join(',')
      this.$confirm(`确定删除所选项吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.loading = true
        patrolPushService.deleteDailyInspection(ids).then((data) => {
          this.$message.success(data)
          this.refreshList()
          this.loading = false
        })
      })
    },
    // 下载模板
    downloadTpl() {
      this.loading = true
      patrolPushService
        .exportTemplate()
        .then((data) => {
          // 将二进制流文件写入excel表，以下为重要步骤
          this.$utils.downloadExcel(data, "汛期巡查推送导入模板");
          this.loading = false
        })
        .catch(function (err) {
          this.loading = false
          if (err.response) {
            console.log(err.response);
          }
        });
    },
    // 自定义服务端导入
    importMethod({ file }) {
      // 处理表单
      const formBody = new FormData();
      formBody.append("file", file);
      this.loading = true
      patrolPushService.importExcel(formBody).then((result) => {
        this.$message.success({
          dangerouslyUseHTMLString: true,
          message: result,
        });
        this.refreshList();
      });
    },
    // 自定义服务端导出
    exportMethod({ options }) {
      // 传给服务端的参数
      const params = {
        current: this.tablePage.currentPage,
        size: this.tablePage.pageSize,
        orders: this.tablePage.orders,
        ...this.searchForm,
        filename: options.filename,
        sheetName: options.sheetName,
        isHeader: options.isHeader,
        original: options.original,
        mode: options.mode,
        selectIds:
          options.mode === "selected"
            ? options.data.map((item) => item.id)
            : [],
        exportFields: options.columns.map(
          (column) => column.property && column.property.split(".")[0]
        ),
      };
      this.loading = true;
      return patrolPushService
        .exportExcel(params)
        .then((data) => {
          // 将二进制流文件写入excel表，以下为重要步骤
          this.$utils.downloadExcel(data, options.filename);
          this.loading = false;
        })
        .catch(function (err) {
          if (err.response) {
            console.log(err.response);
          }
        });
    },
    resetSearch() {
      this.$refs.searchForm.resetFields()
      this.refreshList()
    }
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #fff;
  min-height: 100vh;
  box-sizing: border-box;
}
</style>