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
        <el-cascader clearable v-model="formInline.deptId" popper-class="cascader" ref="cascader" :key="cascaderKey"
          :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
          expand-trigger="hover"></el-cascader>
      </el-form-item>

      <!-- <el-form-item label="岗位" prop="postIds">
        <el-select v-model="formInline.postIds" clearable placeholder="请选择">
          <el-option v-for="item in postList" :key="item.deptId" :label="item.postName" :value="item.postId"></el-option>
        </el-select>
      </el-form-item> -->

      <el-form-item label="姓名" prop="nickName">
        <el-input v-model="formInline.nickName" placeholder="请输入" style="width: 100%" />
      </el-form-item>
      <el-form-item label="手机号码" prop="nickName">
        <el-input v-model="formInline.phonenumber" placeholder="请输入" style="width: 100%" />
      </el-form-item>

      <el-form-item label="任职状态" prop="status">
        <el-select v-model="formInline.jobStatus" clearable placeholder="请选择" style="width: 100%">
          <el-option v-for="item in workStatus" :key="item.status" :label="item.label" :value="item.status"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="合同性质" prop="status">
        <el-select v-model="formInline.personContract" clearable placeholder="请选择" style="width: 100%">
          <el-option v-for="item in htStatus" :key="item.status" :label="item.label" :value="item.status"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="性别" prop="status">
        <el-select v-model="formInline.sex" clearable placeholder="请选择">
          <el-option v-for="item in sexStatus" :key="item.status" :label="item.label" :value="item.status"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="岗位:" prop="postIds">
              <el-select v-model="formInline.postIds" multiple placeholder="请选择岗位">
                <el-option v-for="item in postOptions" :key="item.postId" :label="item.postName" :value="item.postId"
                 ></el-option>
              </el-select>
            </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">搜索</el-button>
        <el-button @click="resetForm('ruleForm')">重置</el-button>
        <el-button v-if="$route.query.orgId" @click="$router.go(-1)">返回</el-button>

      </el-form-item>
    </el-form>
    <br />
    <el-button @click="setAdd" type="primary">新增</el-button>
    <div style="margin-top:40px">

      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas" class="mytable-scrollbar">


        <!-- <template #status="{ row }">


          <span v-if="!isSwitch">{{ row.status == 0 ? '是' : row.status == 1 ? '否' : '-' }}</span>

          <el-switch v-else v-model="row.status" active-value="0" inactive-value="1"
            @change="handleStatusChange(row)"></el-switch>


        </template> -->
        <template #sex="{ row }">
          {{ row.sex == 0 ? '男' : row.sex == 1 ? '女' : '-' }}
        </template>
        <template #jobStatus="{ row }">
          {{ row.jobStatus == 1 ? '在职' : row.jobStatus == 2 ? '离职' : '-' }}
        </template>

        <template #option="{ row }">
          <el-button type="text" @click="handleEdit(row)">修改</el-button>
          <el-button type="text" @click="handleDel(row)" style=" margin-right: 5px;">删除</el-button>

          <!-- <el-dropdown @command="(command) => handleCommand(command, row)" v-hasPermi="['system:user:resetPwd']">
            <el-button type="text">更多</el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="handleResetPwd" icon="el-icon-key"
                v-hasPermi="['system:user:resetPwd']">重置密码</el-dropdown-item>
              
            </el-dropdown-menu>
          </el-dropdown> -->
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" :search="crow" @notice="_notice" :show.sync="isShowAdd"></details-dialog>

    <user-dialog :search="crow" @notice="_notice" :show.sync="isShowUser"></user-dialog>

  </div>
</template>
<script >
import { getDeptList, getDictList, getPostList, getDepartmentTree } from "@/api/common.js";
import { reqUserDel, geteMployeePage, delEmployee } from "@/api/organizationManagement.js";
import { listUser, resetUserPwd, changeUserStatus } from "@/api/system/user.js";
import { TreeDept } from "@/api/system/dept";

import { getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";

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
    changeCompanyName: {
      type: Function,
    },
    isChoice: {}

  },
  watch: {
    currentData: {
      handler(newName, oldName) {
        this.crow = newName;
        this.formInline.companyId = newName.deptId;
        // console.log(newName);
        // console.log(this.$store.getters.userInfo);
        // 如果当前账号不是admin或者集团领导就不让选公司
        if (!this.isChoice) {
          // 公司id
          this.formInline.companyId = newName.deptId;
        } else {
          this.formInline.deptId = this.$store.getters.userInfo.dept.deptId
          this.formInline.companyId = this.$store.getters.userInfo.companyId
        }

        // 如果是通过机构信息点击进来 就用传过来的部门id
        if (this.$route.query.orgId) {
          this.formInline.deptId = Number(this.$route.query.orgId)
        }

        this.isFilter = false
        this.cascaderKey = 0
        // console.log(this.formInline.deptId);
        this.getData();
        this.initData();
      },
      immediate: true,
    },

  },
  data() {
    return {
      // 是否有权限修改用户状态
      isSwitch: false,
      statusList: [
        {
          label: '是',
          status: 0
        },
        {
          label: '否',
          status: 1
        }
      ],
      workStatus:[
        {
          label: '在职',
          status: 1
        },
        {
          label: '离职',
          status: 2
        },
      ],
      htStatus:[
        {
          label: '编制',
          status: 1
        },
        {
          label: '劳务',
          status: 2
        },
      ],
      sexStatus:[
        {
          label: '男',
          status: 0
        },
        {
          label: '女',
          status: 1
        },
      ],
      postOptions: [],
      cascaderKey: 0,
      isShowAdd: false,
      isShowUser: false,
      formInline: {
        companyId: '',
        deptId: "",
        // phonenumber: "",
        nickName: "",
        // postDesc: "",
        // postIds: '',
        isFilter: false
      },
      form: {
        deptId: "",
      },
      crow: {},
      DWList: [],
      postList: [],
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
          title: "序号",
          type: "seq",
          align: "center",
        },
        {
          title: "公司名称",
          field: "companyName",
          align: "center",
        },
        // {
        //   title: "用户编号",
        //   field: "userId",
        //   align: "center",
        // },
        {
          title: "部门名称",
          field: "dept.deptName",
          align: "center",
        },
        {
          title: "岗位",
          field:"postNames",
          align: "center",
        },
        {
          title: "用户姓名",
          field: "nickName",
          align: "center",
        },
        {
          title: "手机号码",
          field: "phonenumber",
          align: "center",
        },
        {
          title: "进入本企时间",
          field: "joinUsTime",
          align: "center",
        },
        {
          title: "任职状态",
          field: "jobStatus",
          slots: { default: "jobStatus" },
          align: "center",
        },

        {
          title: "合同性质",
          field: "personContractDesc",
          align: "center",
        },

        // {
        //   title: "是否为用户",
        //   field: "status",
        //   slots: { default: "status" },
        //   align: "center",
        // },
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

    // setInterval(function () {
    //   document.querySelectorAll('.el-cascader-node__label').forEach(el => {
    //     el.onclick = function () {
    //       if (this.previousElementSibling) this.previousElementSibling.click()
    //     }
    //   })
    // }, 1000)
    if (this.$store.getters.userInfo.admin) {
      this.isSwitch = true
      return
    }
    this.$store.getters.permissions.map(t => {
      if (t == 'system:user:edit') {
        this.isSwitch = true
      }
    })

  },
  methods: {
    async getUser() {
      const { rows } = await getPostList()
      // console.log(rows);
      this.postOptions = rows
    },
    // 用户状态修改
    handleStatusChange(row) {
      let text = row.status === "0" ? "启用" : "停用";
      this.$modal.confirm('确认要"' + text + '""' + row.userName + '"用户吗？').then(function () {
        return changeUserStatus(row.userId, row.status);
      }).then(() => {
        this.$modal.msgSuccess(text + "成功");
      }).catch(function () {
        row.status = row.status === "0" ? "1" : "0";
      });
    },

    // 更多操作触发
    handleCommand(command, row) {
      switch (command) {
        case "handleResetPwd":
          this.handleResetPwd(row);
          break;
        case "handleAuthRole":
          this.handleAuthRole(row);
          break;
        default:
          break;
      }
    },

    /** 重置密码按钮操作 */
    handleResetPwd(row) {
      this.$prompt('请输入"' + row.userName + '"的新密码', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        closeOnClickModal: false,
        inputPattern: /^.{8,20}$/,
        inputErrorMessage: "用户密码长度必须介于 8 和 20 之间"
      }).then(({ value }) => {

        getPublicKey().then(res => {
          const encryptor = new JSEncrypt();
          encryptor.setPublicKey(res.data); // 设置公钥
          let encryptPwd = encryptor.encrypt(value);

          resetUserPwd(row.userId, encryptPwd).then(response => {
            this.$modal.msgSuccess("修改成功，新密码是：" + value);
          });
        })

      }).catch(() => { });
    },

    _notice() {
      this.getData();
    },
    // 级联选择器
    handleChange(id) {
      if (!id) {
        this.formInline.deptId = ''
        return
      }
      // console.log(id[id.length - 1]);
      // this.formInline.deptId = id[id.length - 1]
      this.formInline.isFilter = true
      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }

    },
    handleDel(row) {
      this.$confirm(`确定删除该用户吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          delEmployee(row.id)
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
      this.$refs.details.getInfo(row.id);
      this.$refs.details.setUrl("edit");
    },
    submitForm() {
      // if (!this.form.deptId) this.formInline.deptId = this.crow.deptId;
      // else this.formInline.deptId = this.form.deptId;

      this.getData();
    },
    async initData() {
      // const res1 = await getDeptList({ parentId: this.crow.deptId, status: 0 });
      // const res1 = await TreeDept(this.crow.deptId)
      const res1 = await getDepartmentTree({ ancestors: this.crow.deptId, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;

    },
    resetForm(formName) {
      this.formInline.deptId = undefined;
      if (!this.isChoice) {
        this.formInline.companyId = undefined;
        this.$emit('changeCompanyName');
      }
      this.$refs.cascader.checkedValue = ''
      this.$refs[formName].resetFields();
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      this.table.loading = true;
      // console.log(this.formInline);
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      // console.log(param);

      // if (param.postIds) {
      //   param.isFilter = true
      // }

      const res = await geteMployeePage(param);
      this.table.datas = res.rows;
      this.getUser()
      // console.log(this.table.datas);
      // this.table.datas.map((item, i) => {
      //   item.index = i + 1
      // })
      // console.log(this.table.datas);
      this.table.page.total = res.total;
      this.table.loading = false;

      this.formInline.isFilter = false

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

<style scoped lang="scss">
.cascader {}

// ::v-deep.el-cascader-panel .el-cascader-menu .el-cascader-menu__wrap .el-scrollbar__view .el-radio {
//   width: 100% !important;
//   height: 100% !important;
//   z-index: 10;
//   position: absolute;
//   top: 10px;
//   right: 10px;
// }

// ::v-deep.el-cascader-panel .el-radio__input {
//   visibility: hidden;
// }

// ::v-deep.el-cascader-panel .el-cascader-node__postfix {
//   top: 10px;
// }

.r_pages {
  padding: 20px;
}

</style>
