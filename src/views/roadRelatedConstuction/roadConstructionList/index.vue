<!-- 涉路施工查询 -->
<template>
  <div class="app-container">

    <el-tabs v-hasPermi="['roadRelatedConstuction:monthReport']" v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="涉路施工信息" name="sllb"></el-tab-pane>
      <el-tab-pane label="涉路施工月报" name="slyb"></el-tab-pane>
    </el-tabs>

    <div v-show="activeName == 'sllb'">
      <div class="params">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
          <el-form-item label="" prop="companyId">
            <el-select @change="companyChange" v-model="formInline.companyId" clearable placeholder="请选择单位名称">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="" prop="regulatoryDeptId">
            <el-cascader placeholder="请选择监管中队" v-model="formInline.regulatoryDeptId" popper-class="cascader"
              ref="cascader" :key="cascaderKey" :options="DWList"
              :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
          </el-form-item>

          <el-form-item label="" prop="projectName">
            <el-input v-model="formInline.projectName" clearable placeholder="请输入项目名称"></el-input>
          </el-form-item>
          <el-form-item label="" prop="type">
            <el-select v-model="formInline.type" clearable placeholder="请选择项目类型">
              <el-option v-for="item in dict.type.road_construct_type" :key="item.value" :label="item.label"
                :value="item.value"></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="" prop="status">
            <el-select v-model="formInline.status" placeholder="请选择工单状态" clearable>
              <el-option v-for="item in dict.type.road_construct_status" :key="item.value" :label="item.label"
                :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>


          <el-form-item label="创建时间：" prop="establishDate">
            <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
            <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
            <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>

            <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd" format="yyyy-MM-dd" style="width: 150px;margin-right: 8px;"
              v-model="formInline.establishDate[0]" type="date" placeholder="开始日期">
            </el-date-picker>
            <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd" format="yyyy-MM-dd" style="width: 150px;margin-right: 8px;"
              v-model="formInline.establishDate[1]" type="date" placeholder="结束日期">
            </el-date-picker>
          </el-form-item>
          <el-row>
            <el-form-item>
              <el-button v-hasPermi="['roadRelatedConstuction:report']" type="primary"
                @click="$router.push('/roadRelatedConstuction/roadRelatedConstuctionReport')">添加</el-button>
            </el-form-item>
            <el-form-item>
              <el-button v-hasPermi="['roadRelatedConstuction:delete']" type="primary"
                @click="handleDelete(deleteList)">删除</el-button>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleExport">导出</el-button>
            </el-form-item>
          </el-row>

        </el-form>
        <!-- 查询 -->
        <el-form :inline="true" style="width: 200px;text-align: center;">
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
        <!-- <el-row style="margin-bottom: 20px"><el-button @click="toAdd()" type="primary">新增</el-button></el-row> -->
        <vxe-grid @checkbox-change="checkboxChange" @checkbox-all="selectAllCheckboxChange" :cell-style="cellStyle"
          highlight-hover-row stripe border max-height="700" @page-change="handlePageChange" :pager-config="table.page"
          :loading="table.loading" :columns="columns" :data="table.datas" class="mytable-scrollbar">
          <template #status="{ row }">
            <el-tag :color="statusColorArr[row.status]" style="border: none;" effect="dark">{{ row.statusDesc }}</el-tag>
          </template>
          <template #date="{ row }">
            {{ row.constructStartTime }}-{{ row.constructEndTime }}
          </template>
          <template #option="{ row }">
            <el-col :span="6">
              <span v-hasPermi="['roadRelatedConstuction:roadConstructionList:details']" @click="handleDetail(row)"
                class="click-sapn">详情</span>
            </el-col>
            <el-col :span="6" v-if="row.status == 0 || row.status == 1">
              <span v-hasPermi="['roadRelatedConstuction:report']" @click="toEdit(row)" class="click-sapn">修改</span>
            </el-col>
            <el-col :span="12" v-if="row.status == 0 || row.status == 1">
              <span v-hasPermi="['roadRelatedConstuction:projectMaterialReportingList:materialUpload']"
                @click="toMaterialUploadDetails(row)" class="click-sapn">待材料上传</span>
            </el-col>

            <!-- 集团审批 -->
            <el-col :span="6" v-if="row.status == 3">
              <span v-hasPermi="['roadRelatedConstuction:roadConstructionApprovalList']"
                @click="handleDetail(row, 'edit')" class="click-sapn">审核</span>
            </el-col>

            <!-- 子集团审批 -->
            <el-col :span="6" v-if="row.status == 8">
              <span v-hasPermi="['roadRelatedConstuction:roadConstructionApprovalList2']"
                @click="handleDetail(row, 'edit')" class="click-sapn">审核</span>
            </el-col>

            <el-col :span="6" v-if="row.status == 4">
              <span v-hasPermi="['roadRelatedConstuction:fallback']" @click="handleFallback(row)"
                class="click-sapn">回退</span>
            </el-col>
            <el-col :span="12" v-if="row.status == 6">
              <span v-hasPermi="['roadRelatedConstuction:projectMaterialReportingList:licenseUpload']"
                @click="toLicenseUploadDetails(row)" class="click-sapn">待许可上传</span>
            </el-col>
            <el-col :span="6" v-if="row.status == 6">
              <span v-hasPermi="['roadRelatedConstuction:return']" @click="handleReturn(row)" class="click-sapn">撤回</span>
            </el-col>
          </template>

        </vxe-grid>
      </div>
    </div>

    <div v-if="activeName == 'slyb'">
      <MonthReport></MonthReport>
    </div>

  </div>
</template>

<script>
import { getRoadConstructList, removeWorkOrder, returnRoadConstuction } from "@/api/roadRelatedConstuction/index.js";
import { getDeptList, workOrderFallback, getDepartmentTree } from "@/api/common.js";
import moment from 'moment';
import MonthReport from '../MonthReport/index'

export default {
  components: { MonthReport },
  name: 'RoadConstructionList',
  dicts: ['road_construct_status', 'road_construct_type'],
  watch: {
    'formInline.timeType': {
      handler(n, o) {
        if (n != 'CUSTOM') {
          this.formInline.establishDate = []
        }
      },
      deep: true
    },
    '$route.query': {
      handler(n) {
        if ((!n.statusList && !n.createBy && !n.startTime) || this.$route.name != 'RoadConstructionList') {
          return
        }
        this.formInline.statusList = n.statusList ? n.statusList.split(',') : undefined
        this.formInline.createBy = n.createBy || undefined
        this.formInline.optReturn = n.optReturn || undefined
        this.formInline.establishDate = [moment(n.startTime).format('yyyy-MM-DD'), moment(n.endTime).format('yyyy-MM-DD')]
        this.isMyView = true
        // 如果已经发送请求了 就不需要再发一次
        !this.table.loading && this.getData()

      },
      immediate: true
    }
  },
  data() {
    return {
      activeName: 'sllb',
      statusColorArr: ['#FFC656', '#EE2626', '', '#E78911', '#33B388', '', '', '', '#E78911'],
      // 判断是否是 我的工作 跳过来调查询方法
      isMyView: false,
      // 当前复选框选中数据的id
      deleteList: [],
      // 部门列表
      DWList: [],
      cascaderKey: 0,

      //工单是否回退筛选条件
      optReturnList: [
        {
          label: "否",
          value: 0,
        },
        {
          label: "是",
          value: 1,
        },
      ],

      // 项目类型集合
      projectTypeList: [
        {
          label: '立交枢纽',
          value: 1
        },
        {
          label: '电力上跨',
          value: 2
        },
        {
          label: '桥梁上跨',
          value: 3
        },
        {
          label: '道路下穿',
          value: 4
        },
        {
          label: '管道穿越',
          value: 5
        },
      ],

      formInline: {
        timeType: 'MONTH',

        companyId: undefined,
        // 监管中队
        regulatoryDeptId: undefined,
        businessType: undefined,
        statusList: undefined,
        status: undefined,
        optReturn: undefined,
        // 创建日期
        establishDate: [],
        // 项目类型
        type: undefined,
        createBy: undefined,
        optReturn: undefined

      },
      businessTypeList: [],

      depList: [],
      // 表格配置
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
        datas: [{ businessId: "1" }],
      },
      columns: [
        { type: 'checkbox', width: 50, align: "center", fixed: "left", },
        { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", }, ,
        {
          title: "单位名称",
          field: "companyName",
          align: "center",
          fixed: "left",
          width: 200,
        },
        {
          title: "监管中队",
          field: "regulatoryDeptName",
          align: "center",
          fixed: "left",
          width: 200,
        },
        {
          title: "项目类型",
          field: "typeValue",
          align: "center",
          width: 150,
        },
        {
          title: "项目名称",
          field: "projectName",
          align: "center",
          width: 240,
        },
        {
          title: "建设单位",
          field: "buildOrgName",
          align: "center",
          width: 220,
        },
        {
          title: "施工单位",
          field: "constructOrgName",
          align: "center",
          width: 220,
        },
        {
          title: "赔(补)偿收入（万元）",
          field: "totalCost",
          align: "center",
          width: 160,
        },
        {
          title: "填报时间",
          field: "createTime",
          align: "center",
          width: 160,
        },
        // {
        //   title: "施工地点",
        //   field: "place",
        //   align: "center",
        // },
        {
          title: "施工日期",
          // field: "constructStartTime",
          slots: { default: "date" },
          align: "center",
          width: 220,
        },
        {
          title: "状态",
          field: "statusDesc",
          slots: { default: "status" },
          align: "center",
          fixed: "right",
          width: 120,
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
          fixed: "right",
          width: 200
        },
      ],

      // 回退权限
      fallbackAuthority: false
    };
  },
  mounted() {
    // admin或者大队长显示回退按钮
    this.$store.state.user.roles.map(t => {
      if (t == 'admin' || t == 'jtld') {
        this.fallbackAuthority = true
      }
    })

    // 从 我的工作  跳转过来
    // if (this.$route.query.statusList) {
    //   this.formInline.statusList = this.$route.query.statusList
    // }

    this.getDptData();
    this.getData();

  },
  methods: {
    // 导航栏改变
    handleClick(tab, e) {
      this.activeName = tab.name
    },

    handleReturn(e) {
      // console.log(e);
      this.$confirm('此操作将撤回该工单, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        returnRoadConstuction(e.id).then(res => {
          if (res.code == 200) {
            this.$message({
              type: 'success',
              message: '撤回成功!'
            });
            this.getData()
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        });
      });
    },
    cellStyle(data) {
      // console.log(data);
      // console.log(col); 
    },

    // 导出按钮
    handleExport() {
      if (this.formInline.establishDate[1] && !this.formInline.establishDate[0]) {
        this.$message.warning('请选择开始时间')
        return
      }
      if (this.formInline.establishDate[0] && !this.formInline.establishDate[1]) {
        this.$message.warning('请选择结束时间')
        return
      }

      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
        // timeType: this.formInline.establishDate && this.formInline.establishDate.length > 0 ? 'CUSTOM' : undefined,
        startTime: this.formInline.establishDate && this.formInline.establishDate[0] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[0] + ' 00:00:00' : undefined,
        endTime: this.formInline.establishDate && this.formInline.establishDate[1] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[1] + ' 00:00:00' : undefined,
        // statusList: this.formInline.statusList || this.formInline.statusList === '0' ? [this.formInline.statusList] : undefined
      };
      delete param.establishDate

      this.download('/roadProducts/roadConstruct/export', {
        ...param
      }, `涉路施工信息.xlsx`)

    },

    // 材料上传
    toMaterialUploadDetails(data) {
      this.$router.push({
        path: "materialUploadDetails",
        query: {
          id: data.businessId,
        },
      });
    },
    // 许可上传按钮
    toLicenseUploadDetails(data) {
      this.$router.push({
        path: "licenseUploadDetails",
        query: {
          id: data.businessId,
        },
      });
    },


    // 修改按钮操作
    toEdit(data) {
      localStorage.setItem('project', JSON.stringify(data))
      this.$router.push({
        path: "roadRelatedConstuctionReport",
        query: {
          businessId: data.businessId,
          type: true
        },
      });
    },

    // 复选框选中方法
    checkboxChange(e) {
      if (e.checked) {
        this.deleteList.push(e.row.id)
      } else {
        this.deleteList = this.deleteList.filter(item => item != e.row.id)
      }
      // console.log(this.deleteList);
    },
    // 复选框全选方法
    selectAllCheckboxChange(e) {
      if (e.checked) {
        this.deleteList = []
        e.records.map((item) => {
          this.deleteList.push(item.id)
        })
      } else {
        this.deleteList = []
      }
    },

    //删除按钮操作
    handleDelete(ids) {
      if (ids.length == 0) {
        this.$message({
          message: '未选中要删除的数据',
          type: 'warning'
        });
        return
      }

      //  ids = ids.map(t=>t).join(',')
      this.$confirm(`此操作将删除工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写删除原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "删除原因不能为空";
              }
            },
          })
            .then(({ value }) => {

              removeWorkOrder({ ids: ids, reason: value, }).then((res) => {
                this.getData();
                this.$message({
                  message: "已删除",
                  type: "success",
                });
              });
            })
        })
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

    // 回退方法
    handleFallback(data) {

      this.$confirm(`此操作将回退${data.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写回退原因?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValidator: (value) => {
              if (!value) {
                return '回退原因不能为空'
              }
            }
          }).then(({ value }) => {
            workOrderFallback({ businessId: data.businessId, returnReason: value, businessType: 'SL', rId: data.id }).then((res) => {
              this.getData()
              this.$message({
                message: '已回退',
                type: 'success'
              });
            })

          }).catch(() => {

          });


        })
        .catch(() => { });


    },

    async getDptData() {
      const res = await getDeptList({ parentId: '', status: 0, type: 1 });
      this.depList = res.data;
    },
    handleDetail(data, type) {
      this.$router.push({
        path: 'roadConstructionDetails',
        query: {
          id: data.businessId,
          type
        }
      })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.formInline.timeType = "MONTH"
      this.table.page.currentPage = 1;
      this.table.page.pageSize = 10;
      this.getData()
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      if (!this.isMyView) {
        this.formInline.statusList = undefined
      }
      if (this.formInline.status || this.formInline.status == '0') {
        this.formInline.statusList = [this.formInline.status]
      }
      if (this.formInline.establishDate[1] && !this.formInline.establishDate[0]) {
        this.$message.warning('请选择开始时间')
        return
      }
      if (this.formInline.establishDate[0] && !this.formInline.establishDate[1]) {
        this.$message.warning('请选择结束时间')
        return
      }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
        // timeType: this.formInline.establishDate && this.formInline.establishDate.length > 0 ? 'CUSTOM' : undefined,
        startTime: this.formInline.establishDate && this.formInline.establishDate[0] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[0] + ' 00:00:00' : undefined,
        endTime: this.formInline.establishDate && this.formInline.establishDate[1] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[1] + ' 00:00:00' : undefined,
        // statusList: this.formInline.statusList || this.formInline.statusList === '0' ? [this.formInline.statusList] : undefined
      };

   


      delete param.establishDate

      this.table.loading = true;
      const res = await getRoadConstructList(param);
      this.table.page.total = res.total;
      this.table.loading = false;
      this.table.datas = res.rows
      this.isMyView = false
    },
  },
};
</script>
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
<style lang="scss" scoped>
.params {
  display: flex;
}

.app-container {
  background-color: #fff;

  .click-sapn {
    color: #3783F5;
    cursor: pointer;
  }
}
</style>