  <!-- 维护记录 -->
<template>
  <div class="maintainRecordsList">
    <div>
      <el-collapse v-model="activeNames">
        <el-collapse-item title="条件搜索" name="1">
          <el-form
            :inline="true"
            label-width="100px"
            ref="ruleForm"
            :model="formInline"
            class="demo-form-inline"
          >
            <el-form-item label="单位名称：" prop="companyId">
              <el-select
                v-model="formInline.companyId"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in depList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="维护方式：" prop="businessType">
              <el-select v-model="formInline.businessType" placeholder="请选择">
                <el-option
                  :label="item.dictLabel"
                  :value="item.dictValue"
                  v-for="item in WHFSList"
                  :key="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="维护路段：" prop="roadDesc">
              <el-select v-model="formInline.roadDesc" placeholder="请选择">
                <!-- <el-option label="区域一" value="shanghai"></el-option> -->
                <!-- <el-option label="区域二" value="beijing"></el-option> -->
              </el-select>
            </el-form-item>
            <el-form-item label="路产分类：" prop="model">
              <el-select v-model="formInline.model" placeholder="请选择">
                <el-option
                  :label="item.dictLabel"
                  :value="item.dictValue"
                  v-for="item in LCTypeList"
                  :key="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="维护时间：" prop="date">
              <el-date-picker
                v-model="date"
                type="daterange"
                value-format="yyyy-MM-dd HH:mm"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              >
              </el-date-picker>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="onSubmit">查询</el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
          </el-form>
        </el-collapse-item>
      </el-collapse>
      <!-- 表格数据 -->
      <div style="margin-top: 40px">
        <vxe-grid
          highlight-hover-row
          stripe
          resizable
          auto-resize
          max-height="600"
          @page-change="handlePageChange"
          :pager-config="table.page"
          :loading="table.loading"
          :columns="columns"
          :data="table.datas"
        >
          <template v-slot:recordSlot="{ row }">
            {{ row.businessTypeName }}
            【{{ row.roadCode }} {{ row.roadDesc }}】 【{{ row.modelName }}】
            【{{ row.startLineKmLevel
            }}{{ row.endLineMLevel ? "+" + row.endLineMLevel : "" }}】
          </template>
          <template #option="{ row }">
            <el-button type="primary" @click="handleDetail(row)">详情</el-button>
          </template>
        </vxe-grid>
      </div>
    </div>

    <!--  -->
    <el-dialog
      width="30%"
      title="维护记录"
      :visible.sync="innerVisible"
      append-to-body
    >
      <div class="r_rdialog">
        <div class="item">
          <div class="key">维护人：</div>
          <div>{{rowPage.operIp}}</div>
        </div>
        <div class="item">
          <div class="key">所属单位：</div>
          <div>{{rowPage.companyDesc}}</div>
        </div>
        <div class="item">
          <div class="key">维护方式：</div>
          <div>{{rowPage.businessTypeName}}</div>
        </div>
        <div class="item">
          <div class="key">维护时间：</div>
          <div>{{rowPage.operTime}}</div>
        </div>
        <div class="item">
          <div class="key">维护记录：</div>
          <div>{{ rowPage.businessTypeName }}
            【{{ rowPage.roadCode }} {{ rowPage.roadDesc }}】 【{{ rowPage.modelName }}】
            【{{ rowPage.startLineKmLevel
            }}{{ rowPage.endLineMLevel ? "+" + rowPage.endLineMLevel : "" }}】</div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { reqRoadProductsOperLogList } from "@/api/propertyInfo";
import { getDeptList, getDictList } from "@/api/common.js";
export default {
  name: "maintainRecordsList",
  data() {
    return {
      innerVisible: false,
      date: "",
      rowPage: {},
      formInline: {
        companyId: "",
        model: "",
        roadDesc: "",
        businessType: "",
        startOperTime: "",
        endOperTime: "",
      },
      activeNames: ["1"],

      // 表格配置
      table: {
        loading: false,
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
        { title: "编号", type: "seq", align: "center", showOverflow: true },
        {
          title: "维护人",
          field: "operName",
          align: "center",
        },
        {
          title: "所属单位",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "所属部门",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "维护方式",
          field: "businessTypeName",
          align: "center",
        },
        {
          title: "维护时间",
          field: "operTime",
          align: "center",
        },
        {
          title: "维护记录摘要",
          field: "record",
          slots: { default: "recordSlot" },
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      depList: [],
      LCTypeList: [],
      WHFSList: [],
    };
  },

  created() {
    this.initData();
    this.getData();
  },
  methods: {
    async initData() {
      const res = await getDictList({ dictType: "log_model" });
      this.LCTypeList = res.rows;
      const res1 = await getDictList({ dictType: "log_business_type" });
      this.WHFSList = res1.rows;

      const res2 = await getDeptList({ parentId: 10137, status: 0 });
      // console.log(res1.data)
      this.depList = res2.data;
    },
    onSubmit() {
      if (this.date || this.date.length >= 1) {
        this.formInline.startOperTime = this.date[0];
        this.formInline.endOperTime = this.date[1];
      }
      this.getData();
    },
    resetForm(formName) {
      this.date= "";
      this.$refs[formName].resetFields();
    },
    handleDetail(row) {
      this.innerVisible = true;
      this.rowPage = row;
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await reqRoadProductsOperLogList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style rel="stylesheet/scss" lang="scss">
.maintainRecordsList {
  padding: 20px;
}
.r_rdialog {
  width: 100%;
  display: flex;
  // align-items: center;
  justify-content: center;
  flex-direction: column;
  .item{
    display: flex;
    align-items: center;
    padding: 20px 0;
  // justify-content: center;
  .key{
    width: 120px;
    text-align: right;
    margin-right: 20px;
  }
  }
}
</style>
