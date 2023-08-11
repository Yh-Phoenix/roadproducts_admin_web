<template>
  <div class="app-container">
    <el-dialog
      title="关联用户"
      :visible.sync="isShow"
      :isShow="show"
      @close="[$emit('update:show', false)]"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      width="80%"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="120px"
        class="demo-ruleForm"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="姓名：" prop="staffName">
              <el-input
                v-model="ruleForm.staffName"
                placeholder="请输入"
                disabled
              ></el-input> </el-form-item
          ></el-col>
          <el-col :span="8">
            <el-form-item label="用户账号：" prop="staffName">
              <el-input
                v-model="ruleForm.staffName"
                placeholder="请输入"
                disabled
              ></el-input> </el-form-item
          ></el-col>
          <el-col :span="8">
            <el-form-item>
              <el-button type="primary" @click="submitForm('ruleForm')"
                >搜索</el-button
              >
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!--  -->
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
          <template #option="{ row }">
            <el-button type="text" @click="handleDetail(row)">详情</el-button>
          </template>
        </vxe-grid>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getDeptList, getDictList } from "@/api/common.js";
export default {
  components: {},
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    search: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  watch: {
    show() {
      this.isShow = this.show;
    },
    search: {
      handler(newName, oldName) {
        // console.log(newName);
      },
      immediate: true,
    },
  },
  data() {
    return {
      isShowLoading: false,
      isShow: this.show,
      reqUrl: "add",
      DWList: [],
      ruleForm: {},
      rules: {},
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
        {
          title: "姓名",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "用户账户",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "电话",
          field: "staffName",
          align: "center",
        },
        {
          title: "所属公司",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "所属部门",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "状态",
          field: "gender",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
    };
  },
  created() {
    // this.getData();
    // this.getstateList();
  },
  methods: {
    submitForm(formName) {
      return;
      let mod = this.reqUrl == "add" ? "post" : "put";

      this.$refs[formName].validate((valid) => {
        if (valid) {
          for (let i = 0; i < this.roadList.length; i++) {
            if (this.ruleForm.roadCode == this.roadList[i].roadCode) {
              this.ruleForm.roadDesc = this.roadList[i].roadDesc;
              break;
            }
          }
          if (this.isShowLoading) return;
          this.isShowLoading = true;

          reqRoadAccessoryInfoAdd(this.ruleForm, this.reqUrl, mod)
            .then((res) => {
              console.log({
                res: res,
              });
              if (res.code == 200) {
                this.$message({
                  message: "成功!",
                  type: "success",
                });
                this.$emit("notice");
                this.isShowLoading = false;
                this.resetForm("ruleForm");
                this.isShow = false;
              }
            })
            .catch((err) => {
              console.log(err);
              this.isShowLoading = false;
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    resetForm(formName) {
      this.ruleForm.orgId = undefined;
      this.filesList = [];
      this.imgsList = [];
      this.$refs[formName].resetFields();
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

<style scoped lang="scss">
.demo-ruleForm {
  max-height: 700px;
  overflow-y: auto;
}
</style>
