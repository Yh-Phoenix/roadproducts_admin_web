  <!-- 附属设施列表 -->
<template>
  <div class="r_page">
    <!-- 表格数据 -->
    <div class="information">
      <el-form style="height: 100%;" :inline="true" label-width="100px" ref="ruleForm" :model="formInline"
        class="demo-form-inline">

        <el-form-item style="height: 100%;" label="公司名称：" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="setZDID">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item style="height: 100%;" label="建档部门：" prop="orgId">
          <!-- <el-select @focus="setOrgIsNull" @change="setGetList" v-model="formInline.orgId" clearable placeholder="请选择">
            <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select> -->

          <DeptTree ref="deptTree" :propsId="formInline.companyId" :cascaderKey="deptTreeCascaderKey"  @changeFn="setGetList"></DeptTree>

        </el-form-item>

        <el-form-item style="height: 100%;" label="路线名称：" prop="roadId">
          <el-select @focus="setRoadIsNull" v-model="formInline.roadId" clearable placeholder="请选择">
            <el-option v-for="item in XLList" :key="item.roadCode" :label="item.roadDesc"
              :value="item.roadCode"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item style="height: 100%;">
          <el-button type="primary" @click="onSubmit">查询</el-button>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    <!-- <el-divider></el-divider> -->


    <el-button style="margin: 10px 0;" @click="setAdd" icon="el-icon-plus" type="primary">新增</el-button>
    <!-- <el-divider></el-divider> -->
    <div class="my-grid">

      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="colTitle" :data="table.datas">
        <template #optionSlot="{ row }">
          {{ renText(row.midLineKmLevel, row.midLineMLevel) }}
        </template>
        <template #option="{ row }">
          <div class="btn-group">
            <el-button size="mini" type="primary" @click="handleDetail(row)">详情</el-button>
            <el-button size="mini" type="success" @click="handleEdit(row)">编辑</el-button>
            <el-button size="mini" type="warning" @click="handleDel(row)">删除</el-button>
          </div>

        </template>
      </vxe-grid>
      <!--  -->
      <details-dialog ref="details" :search="formInline" @notice="_notice" :show.sync="isShowAdd"></details-dialog>

    </div>

  </div>
</template>

<script>
import {
  reqRoadAreaFacilitiesList,
  reqRoadAreaFacilitiesDel,
  reqUnMainLinkInfoList,
} from "@/api/propertyInfo";
import { getDeptList, getDictList,getDeptListByUser,getDepartmentList } from "@/api/common.js";
const detailsDialog = () => import("./details");
import DeptTree from '@/components/DeptTree/index.vue';
export default {
  components: { detailsDialog ,DeptTree},
  data() {
    return {
      isShowAdd: false,
      formInline: {
        companyId: "",
        orgId: "",
        roadId: "",
      },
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
      colTitle: [
        {
          title: "设施名称",
          field: "facilityName",
          align: "center",
        },
        {
          title: "公司名称",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "建档部门",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "路线名称",
          field: "roadDesc",
          align: "center",
        },
        {
          title: "路线编码",
          field: "roadCode",
          align: "center",
        },
        {
          title: "中心桩号",
          field: "midLineKmLevel",
          slots: { default: "optionSlot" },
          align: "center",
        },
        {
          title: "建档时间",
          field: "createTime",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      XLList: [],
      DWList: [],
      depList: [],
      deptTreeCascaderKey:0
    };
  },

  created() {
    this.getData();
    this.initData();
  },
  methods: {
    renText(ss, jj) {
      let s = '', j = '';
      if (ss) s = `k${ss}`
      if (jj) j = `+${jj}`
      return s + j;
    },
    async initData() {
      const res2 = await getDeptListByUser();
      this.depList = res2.data;
    },
    async setZDID(e) {
      this.formInline.orgId = null;
      this.formInline.companyId = e;
      this.deptTreeCascaderKey++
      this.XLList = []
      // const res1 = await getDepartmentList(e);
      // this.DWList = res1.data;
      // console.log(this.DWList);
    },
    setOrgIsNull(e) {
      if (this.DWList.length == 0) {
        this.$message({
          message: "请选择单位!",
          type: "warning",
        });
        return;
      }
    },
    onSubmit() {
      this.getData();
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    async setGetList(e) {
      this.formInline.orgId = e
      const param = {
        ...this.formInline,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await reqUnMainLinkInfoList(param);
      // console.log(res.rows);
      this.XLList = res.rows;
    },
    setRoadIsNull(e) {
      if (!this.formInline.orgId) {
        this.$message({
          message: "请选择中队!",
          type: "warning",
        });
        return;
      }
    },
    _notice() {
      this.getData();
    },
    handleDel(row) {
      this.$confirm(`确定删除该条数据吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          reqRoadAreaFacilitiesDel(row.id)
            .then((res) => {
              // console.log({
              //   res: res,
              // });
              if (res.code == 200) {
                this.$message({
                  message: "成功!",
                  type: "success",
                });
                this.getData();
              }
            })
            .catch((err) => {
              console.log(err);
            });
        })
        .catch(() => { });
    },
    setAdd() {
      this.$refs.details.setUrl("add");
      this.$refs.details.setIsShowBtn(true);
      this.isShowAdd = true;
      // setTimeout(() => {
        this.$refs.details.resetForm("ruleForm");
        // this.$refs.details.setRelationId(this.formInline.relationId);
      // }, 500);
    },
    handleEdit(row) {
      this.$refs.details.getInfo(row.id);
      this.$refs.details.setUrl("edit");
      this.$refs.details.setIsShowBtn(true);
    },
    handleDetail(row) {
      this.$refs.details.getInfo(row.id);
      this.$refs.details.setIsShowBtn(false);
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
      const res = await reqRoadAreaFacilitiesList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style scoped  lang="scss">
.r_page {
  height: 1036px;
  padding: 20px;
  background-color: #ebeff3;


  .information {
    background-color: #fff;
    padding: 10px 0 10px;
    height: 54px;
    box-sizing: border-box;
  }

  .my-grid {
    min-height: 836px;
    padding: 15px;
    background-color: #fff;

    .btn-group {
      display: flex;
      flex-wrap: nowrap;
    }
  }

}
</style>
