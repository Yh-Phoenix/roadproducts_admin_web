<template>
  <div class="r_pages">
    <el-form ref="ruleForm" label-width="120px" :inline="true" :model="formInline">
      <!-- <el-form-item label="部门名称：" prop="deptId">
        <el-select v-model="form.deptId" clearable placeholder="请选择">
          <el-option
            v-for="item in DWList"
            :key="item.deptId"
            :label="item.deptName"
            :value="item.deptId"
          ></el-option>
        </el-select>
      </el-form-item> -->

      <el-form-item label="所属部门：" prop="deptId">
        <el-cascader :key="cascaderKey" :options="DWList" @change="handleChange" :props="{ value: 'id' }"></el-cascader>
      </el-form-item>

      <el-form-item label="岗位" prop="postIds">
        <!-- @change="changeCompany"  -->
        <el-select v-model="formInline.postIds" clearable placeholder="请选择">
          <el-option v-for="item in postList" :key="item.deptId" :label="item.postName"
            :value="item.postId"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="姓名" prop="nickName">
        <el-input v-model="formInline.nickName" placeholder="请输入" style="width: 100%" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">搜索</el-button>
        <el-button @click="resetForm('ruleForm')">重置</el-button>
      </el-form-item>
    </el-form>
    <br />
    <el-button @click="setAdd" type="primary">新增</el-button>
    <div style="margin-top:40px">

      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">

        <!-- <template #index="{ row }">
          {{ row.index }}
        </template> -->

        <template #status="{ row }">
          {{ row.status == 0 ? '是' : row.status == 2 ? '否' : '-' }}
        </template>
        <template #sex="{ row }">
          {{ row.sex == 0 ? '男' : row.sex == 1 ? '女' : '-' }}
        </template>
        <template #jobStatus="{ row }">
          {{ row.jobStatus == 1 ? '在职' : row.jobStatus == 2 ? '离职' : '-' }}
        </template>
        <template #option="{ row }">
          <el-button type="text" @click="handleEdit(row)">修改</el-button>
          <el-button type="text" @click="handleDel(row)">删除</el-button>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" :search="crow" @notice="_notice" :show.sync="isShowAdd"></details-dialog>

    <user-dialog :search="crow" @notice="_notice" :show.sync="isShowUser"></user-dialog>
    <!--  -->

  </div>
</template>
<script >
import { getDeptList, getDictList, getPostList } from "@/api/common.js";
import { reqUserDel } from "@/api/organizationManagement.js";
import { listUser } from "@/api/system/user.js";
import { TreeDept } from "@/api/system/dept";

// import {
//   orgGetAllRoadInfo,
//   orgGetAllRoadSourceInfos,
//   getVehicleTotalInfos
// } from '@/api/organizationManagement'
const detailsDialog = () => import("./details");
const userDialog = () => import("./user");
export default {
  components: { detailsDialog, userDialog },
  props: {
    currentData: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  watch: {
    currentData: {
      handler(newName, oldName) {
        this.crow = newName;
        this.formInline.deptId = newName.deptId;
        this.cascaderKey = 0
        console.log(this.formInline.deptId);
        this.getData();
        this.initData();
      },
      immediate: true,
    },
  },
  data() {
    return {
      cascaderKey: 0,
      isShowAdd: false,
      isShowUser: false,
      formInline: {
        deptId: "",
        // phonenumber: "",
        nickName: "",
        postDesc: "",
        postIds: ''
      },
      form: {
        deptId: "",
      },
      crow: {},
      DWList: [],
      postList:[],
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
        // {
        //   title: "序列号",
        //   field: "index",
        //   slots: { default: "index" },
        //   align: "center",
        // },
        {
          title: "用户编号",
          field: "userId",
          align: "center",
        },
        {
          title: "部门名称",
          field: "dept.deptName",
          align: "center",
        },
        {
          title: "用户昵称",
          field: "nickName",
          align: "center",
        },
        {
          title: "用户账号",
          field: "userName",
          align: "center",
        },
        {
          title: "任职状态",
          field: "jobStatus",
          slots: { default: "jobStatus" },
          align: "center",
        },

        {
          title: "手机号码",
          field: "phonenumber",
          align: "center",
        },
        {
          title: "是否为用户",
          field: "status",
          slots: { default: "status" },
          align: "center",
        },
        // {
        //   title: "籍贯",
        //   field: "nativePlace",
        //   align: "center",
        // },
        // {
        //   title: "政治面貌",
        //   field: "politicalStatus",
        //   align: "center",
        // },
        // {
        //   title: "年龄",
        //   field: "age",
        //   align: "center",
        // },
        {
          title: "性别",
          field: "sex",
          slots: { default: "sex" },
          align: "center",
        },
        {
          title: "备注",
          field: "remark",
          align: "center",
        },
        // {
        //   title: "创建时间",
        //   field: "createTime",
        //   align: "center",
        // },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
    };
  },

  created() {

  },
  methods: {
    _notice() {
      this.getData();
    },
    // 级联选择器
    handleChange(id) {
      console.log( id[id.length - 1]);
      this.formInline.deptId = id[id.length - 1]
    },
    handleDel(row) {
      this.$confirm(`确定删除该用户吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          reqUserDel(row.userId)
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
      this.$refs.details.getUser();
      this.$refs.details.setUrl("add");
      this.isShowAdd = true;
      setTimeout(() => {
        this.$refs.details.resetForm("ruleForm");
      }, 500);
    },

    handleEdit(row) {
      this.$refs.details.getInfo(row.userId);
      this.$refs.details.setUrl("edit");
    },
    submitForm() {
      console.log(this.formInline.deptId);

      // if (!this.form.deptId) this.formInline.deptId = this.crow.deptId;
      // else this.formInline.deptId = this.form.deptId;

      this.getData();
    },
    async initData() {
      // const res1 = await getDeptList({ parentId: this.crow.deptId, status: 0 });
      const res1 = await TreeDept(this.crow.deptId)
      this.cascaderKey++
      this.DWList = res1.data;
      console.log(this.DWList);
      // this.DWList.label = 

      const {rows} = await getPostList()
      this.postList = rows
      console.log(rows);
    },
    resetForm(formName) {
      this.form.deptId = null;
      this.$refs[formName].resetFields();
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      this.table.loading = true;
      console.log(this.formInline);
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await listUser(param);
      this.table.datas = res.rows;
      // this.table.datas.map((item, i) => {
      //   item.index = i + 1
      // })
      console.log(this.table.datas);
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>
<style scoped lang="scss">
.r_pages {
  padding: 20px;
}
</style>
