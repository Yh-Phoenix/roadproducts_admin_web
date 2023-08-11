<template>
  <div class="app-container">
    <el-dialog
      title="人员信息"
      :visible.sync="isShow"
      :isShow="show"
      @close="[$emit('update:show', false)]"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      width="500px"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="120px"
        class="demo-ruleForm"
      >
        <el-row>
          <el-form-item label="姓名：" prop="staffName">
            <el-input
              v-model="ruleForm.staffName"
              placeholder="请输入"
              disabled
            ></el-input>
          </el-form-item>
        </el-row>
        <el-row>
          <el-form-item label="是否为用户：" prop="staffName">
            <el-input
              v-model="ruleForm.staffName"
              placeholder="请输入"
              disabled
            ></el-input>
          </el-form-item>
        </el-row>
        <el-row>
          <el-form-item label="用户账号：" prop="staffName">
            <el-input
              v-model="ruleForm.staffName"
              placeholder="请输入"
              disabled
            ></el-input>
          </el-form-item>
        </el-row>
        <el-row style="margin-left: 120px">
          <el-button @click="setShowUserList()" icon="el-icon-paperclip">关联用户</el-button>
          <el-button @click="toPages()" icon="el-icon-edit-outline"
            >设置用户</el-button
          >
        </el-row>
        <el-form-item style="margin-top: 40px">
          <el-button type="primary" @click="submitForm('ruleForm')"
            >确定</el-button
          >
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <!--  -->
    <userList :show.sync="isShowUser" />
  </div>
</template>

<script>
import { getDeptList, getDictList } from "@/api/common.js";
const userList = () => import("./userList");
export default {
  components: { userList },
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
      isShowUser: false,
      isShowLoading: false,
      isShow: this.show,
      reqUrl: "add",
      DWList: [],
      ruleForm: {
        relationId: "",
        orgId: "",
        orgDesc: "",
      },

      rules: {
        age: [{ required: true, message: "请输入", trigger: "blur" }],
      },
    };
  },
  created() {
    // this.getData();
    // this.getstateList();
  },
  methods: {
    setShowUserList(){
      this.isShowUser = true;
    },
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
    toPages() {
      this.$router.push({
        path: '/system/user',
        query: {
        }
      })
    },
    setUrl(v) {
      this.reqUrl = v;
      console.log(v)
    },
    async getInfo(id) {
      this.isShow = true;
      const res = await reqRoadAccessoryInfoInfo(id);
      this.ruleForm = res.data;
      console.log(res);
      const ig = res.data,
        ls = [],
        ls2 = [];
      let obj = {
          response: {
            data: {},
          },
        },
        obj2 = {
          response: {
            data: {},
          },
        },
        row = {},
        row2 = {};
      obj.name = ig.installationPic ? ig.installationPic : ig.farPic;
      obj.url = ig.installationPic
        ? process.env.VUE_APP_BASE_API + ig.installationPic
        : process.env.VUE_APP_BASE_API + ig.farPic;

      obj.response.data.name = ig.installationPic
        ? ig.installationPic
        : ig.farPic;
      obj.response.data.url = ig.installationPic
        ? process.env.VUE_APP_BASE_API + ig.installationPic
        : process.env.VUE_APP_BASE_API + ig.farPic;

      row.fileUrl = ig.installationPic ? ig.installationPic : ig.farPic;
      ls.push(obj);
      this.imgsList.push(row);
      this.filesList = ls;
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
