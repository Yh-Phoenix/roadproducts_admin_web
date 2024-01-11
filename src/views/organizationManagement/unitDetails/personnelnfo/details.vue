<template>
  <div class="">
    <el-dialog title="人员信息" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <div class="radio-group-box" style="text-align: center; margin-bottom: 40px">
        <el-radio-group v-model="radioGroup">
          <!-- <el-radio-button label="form1">人员信息</el-radio-button> -->
          <!-- <el-radio-button label="form2">职称或职业资格</el-radio-button> -->
        </el-radio-group>
      </div>
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        v-if="radioGroup == 'form1'">
        <el-row>
          <el-col :span="9">
            <el-form-item label="用户姓名：" prop="nickName">
              <el-input v-model="ruleForm.nickName" maxlength="30" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="9">
            <el-form-item label="是否为用户：" prop="status">
              <el-select v-model="ruleForm.status" placeholder="请选择" class="width100">
                <el-option label="是" value="0" />
                <el-option label="否" value="2" />
              </el-select>
            </el-form-item>
          </el-col> -->
        </el-row>
        <!-- <el-row v-if="reqUrl == 'add'">
          <el-col :span="9">
            <el-form-item label="用户账号：" prop="userName">
              <el-input v-model="ruleForm.userName" maxlength="30" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item class="password_error" label="用户密码：" prop="password">
              <el-input v-model="ruleForm.password" type="password" maxlength="20" show-password
                placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>

        </el-row> -->
        <el-row>
          <el-col :span="18">
            <el-form-item label="身份证号：" prop="idCard">
              <el-input v-model="ruleForm.idCard" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="9">
            <el-form-item label="年龄：" prop="birthday">
              <el-date-picker v-model="ruleForm.birthday" type="date" placeholder="请选择" value-format="yyyy-MM-dd" />
            </el-form-item>
          </el-col> -->
        </el-row>
        <el-row>
          <el-col :span="18">
            <el-form-item label="电子邮箱：" prop="email">
              <el-input v-model="ruleForm.email" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="9">
            <el-form-item label="性别：" prop="sex">
              <el-select v-model="ruleForm.sex" clearable placeholder="请选择">
                <el-option v-for="item in genderList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select> </el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="联系电话：" prop="phonenumber">
              <el-input v-model="ruleForm.phonenumber" placeholder="请输入" /></el-form-item></el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="所属部门：" prop="orgId">

              <!-- <el-cascader expand-trigger="hover" ref="cascader" :key="cascaderKey" popper-class='org_cascader' clearable
                :options="DWList" @change="handleChange" :placeholder="pleasett"
                :props="{ value: 'id', checkStrictly: true }"></el-cascader> -->

              <el-cascader clearable v-model="ruleForm.orgId" popper-class="org_cascader" ref="cascader" :key="cascaderKey"
                :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                expand-trigger="hover"></el-cascader>

            </el-form-item>


          </el-col>
          <el-col :span="9">
            <el-form-item label="任职状态：" prop="jobStatus">
              <el-select v-model="ruleForm.jobStatus" placeholder="请选择">
                <el-option v-for="item in optionsJobStatus" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select> </el-form-item></el-col>

          <!-- <el-col :span="9">
            <el-form-item label="岗位：" prop="postIds">
              <el-select v-model="ruleForm.postIds" multiple placeholder="请选择岗位">
                <el-option v-for="item in postOptions" :key="item.postId" :label="item.postName"
                  :value="item.postId"></el-option>
              </el-select> </el-form-item></el-col> -->
        </el-row>
        <el-row>
          <!-- <el-col :span="9">
            <el-form-item label="角色" prop="roleIds">
              <el-select v-model="ruleForm.roleIds" multiple placeholder="请选择角色">
                <el-option v-for="item in roleOptions" :key="item.roleId" :label="item.roleName"
                  :value="item.roleId"></el-option>
              </el-select> </el-form-item></el-col> -->



        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="籍贯：" prop="nativePlace">
              <el-input v-model="ruleForm.nativePlace" placeholder="请输入" /></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="进入本企时间：" prop="joinUsTime">
              <el-date-picker v-model="ruleForm.joinUsTime" type="datetime" placeholder="请选择"
                value-format="yyyy-MM-dd HH:mm" /></el-form-item></el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="参加工作时间：" prop="startWorkTime">
              <el-date-picker v-model="ruleForm.startWorkTime" type="datetime" placeholder="请选择"
                value-format="yyyy-MM-dd HH:mm" /></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="政治面貌：" prop="politicalStatus">
              <el-input v-model="ruleForm.politicalStatus" placeholder="请输入" /></el-form-item></el-col>
          <!-- <el-col :span="9">
            <el-form-item label="其他所属部门：" prop="secondDeptId">

              <el-cascader v-model="ruleForm.secondDeptId" popper-class="org_cascader" ref="otherCascader"
                :key="otherCascaderKey" :options="DWList2" @change="otherHandleChange"
                :props="{ value: 'id', checkStrictly: true, emitPath: false, multiple: true }"
                expand-trigger="hover"></el-cascader>
            </el-form-item>
          </el-col> -->

        </el-row>


        <el-row>
          <el-col :span="9">
            <el-form-item label="岗位:" prop="postIds">
              <el-select v-model="ruleForm.postIds" multiple placeholder="请选择岗位">
                <el-option v-for="item in postOptions" :key="item.postId" :label="item.postName" :value="item.postId"
                  :disabled="item.status == 1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="9">
            <el-form-item label="合同：" prop="personContract">
              <el-select v-model="ruleForm.personContract" placeholder="请选择">
                <el-option v-for="item in  dict.type.person_contract" :key="item.value" :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-form-item label="照片：" prop="">
            <upload :filesList="filesList" :objParams="{ atmLimit: 1 }" @returnRes="_returnRes"
              @returnResDel="_returnResDel" />
          </el-form-item>
        </el-row>

        <el-row>
          <el-col :span="20">
            <el-form-item label="备注：" prop="remark">
              <el-input v-model="ruleForm.remark" type="textarea" placeholder="请输入" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item style="margin-top: 40px">
          <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
      <!--  -->
      <div v-if="radioGroup == 'form2'">
        <el-table :data="staffTitleInfosList" border row-key="id"
          :header-cell-style="{ background: '#eef6fa', color: '#000' }">
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button link type="danger" @click="delStaffTitleInfos(scope.$index)">
                删除
              </el-button>
            </template>
          </el-table-column>
          <el-table-column prop="titleDesc" label="职称或职业资格" />
          <el-table-column prop="titleLevelDesc" label="等级">
            <template slot-scope="scope">
              <span>
                {{ getTitleLeve(scope.row.titleLevelId) }}
              </span>
            </template>
          </el-table-column>
          <el-table-column prop="issueDate" label="颁发日期" />
          <el-table-column prop="provePic" label="证明材料">
            <template slot-scope="scope">
              <el-image class="titleLevelImg" :src="scope.row.provePic" :preview-src-list="[scope.row.provePic]"
                fit="cover" />
            </template>
          </el-table-column>
        </el-table>
        <br />
        <el-row>
          <el-button type="primary" plain @click="addTable()" style="width: 100%">添加</el-button>
        </el-row>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { TreeDept } from "@/api/system/dept";
import { getDeptList, getSystemDeptList, getDictList, getSystemDeptLists, getPostList, noFilterDepartmentList } from "@/api/common.js";
import { listUserAdd, listUserInfo, addEmployee, geteMployeeInfo } from "@/api/organizationManagement.js";
import upload from "@/components/upload/upload";
import { getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
const checkIdcard = (s) => {
  const _IDRe18 =
    /^([1-6][1-9]|50)\d{4}(18|19|20)\d{2}((0[1-9])|10|11|12)(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/;
  const _IDre15 =
    /^([1-6][1-9]|50)\d{4}\d{2}((0[1-9])|10|11|12)(([0-2][1-9])|10|20|30|31)\d{3}$/;
  if (_IDRe18.test(s) || _IDre15.test(s)) {
    return true;
  } else {
    return false;
  }
};

const checkMobile = (s) => {
  let isPhone = /^[0-9]*[1-9][0-9]*$/;
  var length = s.length;
  // /^(((13[0-9]{1})|(17[0-9]{1})|(15[0-9]{1})|(18[0-9]{1})|(14[0-9]{1})|)+\d{8})$/.test(s)
  if (length == 11 && isPhone) {
    return true;
  } else {
    return false;
  }
};
// 手机号校验
const validatePhone = (rule, value, callback) => {
  if (!value) {
    callback(new Error("手机号不能为空！"));
  } else if (!checkMobile(value)) {
    // 使用正则表达式进行验证手机号码
    callback(new Error("手机号不正确！"));
  } else {
    callback();
  }
};

export default {
  components: { upload },
  dicts: ['person_contract'],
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
        this.ruleForm.companyId = newName.deptId;
        this.ruleForm.companyDesc = newName.deptName;
        this.cascaderKey = 0
        this.otherCascaderKey = 0

        this.initData(newName);


      },
      immediate: true,
    },
  },
  data() {
    // 身份证校验
    const validateIdCard = (rule, value, callback) => {
      if (!value) {
        callback(new Error("身份证号不能为空！"));
      } else if (!checkIdcard(value)) {
        // 使用正则表达式进行验证手机号码
        callback(new Error("身份证号不正确！"));
      } else {
        // this.ruleForm.age = this.getAge(value);
        callback();
      }
    };
    return {
      otherCascaderKey: 0,
      cascaderKey: 0,
      pleasett: '请选择',
      isShowLoading: false,
      isShow: this.show,
      reqUrl: "add",
      radioGroup: "form1",
      DWList: [],
      DWList2: [],
      postOptions: [],
      roleOptions: [],
      ruleForm: {
        secondDeptId: '',
        userType: "01",
        avatar: "",
        idCard: "",
        orgId: "",
        jobStatus: "",
        deptId: "",
        deptName: "",
        nickName: "",
        orgDesc: "",
        politicalStatus: "",
        startWorkTime: "",
        joinUsTime: "",
        nativePlace: "",
        userName: "",
        phonenumber: "",
        roleIds: "",
        postIds: "",
        age: "",
        birthday: "",
        sex: "",
        password: "",
        companyId: "",
        companyDesc: "",
        email: "",
        status: "",
        roadCode: "",
        roadDesc: "",
        technicalLevel: "",
        remark: "",
        personContract: ''
      },
      // -------------
      postList: [],
      filesList: [],
      imgsList: [],
      staffTitleInfosList: [],
      genderList: [
        { deptId: "0", deptName: "男" },
        { deptId: "1", deptName: "女" },
      ],
      optionsJobStatus: [
        { label: "在职", value: "1" },
        { label: "离职", value: "2" },
      ],
      rules: {
        postIds: [{ required: true, message: "请选择", trigger: "change" }],
        personContract: [{ required: true, message: "请选择", trigger: "change" }],

        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        roleIds: [{ required: true, message: "请选择", trigger: "change" }],
        nickName: [{ required: true, message: "请输入", trigger: "blur" }],
        sex: [{ required: true, message: "请输入", trigger: "blur" }],
        age: [{ required: true, message: "请输入", trigger: "blur" }],
        phonenumber: [
          {
            message: "请输入联系电话",
            required: true,
            trigger: "blur",
          },
          {
            validator: validatePhone,
            trigger: "blur",
          },
        ],
        idCard: [
          {
            required: true,
            message: "请输入身份证号",
            trigger: "blur",
          },
          {
            validator: validateIdCard,
            trigger: "blur",
          },
        ],

        password: [
          {
            required: true,
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/,
            message: '密码包括字母大小写（区分大小写）、数字、符号，最少8位数！',
            trigger: 'change'
          }
        ],

        // email: [
        //   { required: true, message: "请输入邮箱地址", trigger: "blur" },
        //   {
        //     type: "email",
        //     message: "请输入正确的邮箱地址",
        //     trigger: ["blur", "change"],
        //   },
        // ],
      },
    };
  },
  created() {
    // this.getData();
    // console.log(this.dict.type.person_contract);
  },
  methods: {

    async getNoFilterDepartmentList(id) {
      let { data } = await noFilterDepartmentList(id || this.ruleForm.companyId)
      this.DWList2 = data
    },

    // 所属部门级联选择器
    handleChange(id) {
      if (!id) {
        this.ruleForm.orgId = ''
        return
      }
      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }
    },


    // 其他所属部门级联选择器
    otherHandleChange(id) {
      // console.log(this.ruleForm);
      // if (this.$refs.otherCascader) {
      //   this.$refs.otherCascader.dropDownVisible = false
      // }
    },

    // 根据身份证获取年龄
    getAge(identityCard) {
      var len = (identityCard + "").length;
      if (len === 0) {
        return "";
      } else {
        if (len !== 15 && len !== 18) {
          // 身份证号码只能为15位或18位其它不合法
          return "";
        }
      }
      var strBirthday = "";
      if (len === 18) {
        // 处理18位的身份证号码从号码中得到生日和性别代码
        strBirthday =
          identityCard.substr(6, 4) +
          "/" +
          identityCard.substr(10, 2) +
          "/" +
          identityCard.substr(12, 2);
      }
      if (len === 15) {
        strBirthday =
          "19" +
          identityCard.substr(6, 2) +
          "/" +
          identityCard.substr(8, 2) +
          "/" +
          identityCard.substr(10, 2);
      }
      // 时间字符串里，必须是“/”
      var birthDate = new Date(strBirthday);
      var nowDateTime = new Date();
      var age = nowDateTime.getFullYear() - birthDate.getFullYear();
      // 再考虑月、天的因素;.getMonth()获取的是从0开始的，这里进行比较，不需要加1
      if (
        nowDateTime.getMonth() < birthDate.getMonth() ||
        (nowDateTime.getMonth() == birthDate.getMonth() &&
          nowDateTime.getDate() < birthDate.getDate())
      ) {
        age--;
      }
      return age;
    },
    getTitleLeve(e) {
      return "";
    },
    delStaffTitleInfos(e) { },
    addTable() { },
    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList.push(obj);
    },
    _returnResDel(items) {
      this.imgsList = [];
    },
    async initData(crow) {
      // console.log(crow)
      // const res1 = await getSystemDeptLists({
      //   parentId: "",
      //   ancestors: crow.deptId,
      //   status: 0,
      //   type: "101",
      // });

      const res1 = await TreeDept(crow.deptId)

      // console.log(res1);
      this.cascaderKey++

      // const res1 = await getDeptList({ parentId: crow.deptId, status: 0 });
      this.DWList = res1.data;

      this.getNoFilterDepartmentList(crow.deptId)
      // console.log(this.DWList);


    },
    submitForm(formName) {
      // for (let i = 0; i < this.DWList.length; i++) {
      //       if (this.ruleForm.orgId == this.DWList[i].deptId) {
      //         this.ruleForm.orgDesc = this.DWList[i].deptName;
      //         break;
      //       }
      //     }
      // console.log(this.ruleForm.orgDesc)
      // return;
      let mod = this.reqUrl == "add" ? "post" : "put";

      if (this.imgsList.length != 0)
        this.ruleForm.avatar = this.imgsList[0].fileUrl;
      this.$refs[formName].validate((valid) => {
        if (valid) {
          for (let i = 0; i < this.DWList.length; i++) {
            if (this.ruleForm.orgId == this.DWList[i].deptId) {
              this.ruleForm.orgDesc = this.DWList[i].deptName;
              break;
            }
          }

          this.ruleForm.deptId = this.ruleForm.orgId;
          this.ruleForm.deptName = this.ruleForm.orgDesc;
          // console.log(this.ruleForm);

          if (this.isShowLoading) return;
          this.isShowLoading = true;


          let param = {
            ...this.ruleForm
          }


          param.secondDeptId = this.ruleForm.secondDeptId ? this.ruleForm.secondDeptId.join(',') : ''
          // console.log(param);

          // console.log(this.ruleForm.secondDeptId);
          // return

          getPublicKey().then(res => {
            const encryptor = new JSEncrypt();
            encryptor.setPublicKey(res.data); // 设置公钥
            param.password = encryptor.encrypt(param.password);//加密

            addEmployee(param, mod).then((res) => {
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

          })



        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    resetForm(formName) {
      // this.ruleForm.orgId = null;
      this.pleasett = '请选择'
      this.filesList = [];
      this.imgsList = [];
      this.$refs.cascader.checkedValue = []
      this.$refs[formName].resetFields();

      for (const key in this.ruleForm) {
        this.ruleForm[key] = undefined
      }
      // console.log(this.ruleForm);
    },
    setUrl(v) {
      this.reqUrl = v;
      console.log(v);
    },
    async getUser() {
      const res = await listUserInfo();
      // this.postOptions = res.posts;
      this.roleOptions = res.roles;

      const { rows } = await getPostList()
      // console.log(rows);
      this.postOptions = rows
    },
    change(e) {
      this.$forceUpdate();
    },
    async getInfo(id) {
      this.isShow = true;
   
      const res = await geteMployeeInfo({ id });
      this.ruleForm = res.data;
      this.ruleForm.orgId = res.data.deptId;
      this.ruleForm.postIds = res.data.postIds;
      this.ruleForm.roleIds = res.data.roleIds;
      this.ruleForm.sex = res.data.sex == 1 || res.data.sex == 0 ? String(res.data.sex) : '';
      // this.pleasett = this.ruleForm.dept.deptName
      this.ruleForm.secondDeptId = res.data.secondDeptId ? String(res.data.secondDeptId).split(',').map(t => Number(t)) : []

      // console.log(this.ruleForm.secondDeptId);

      // this.$refs.cascader.checkedValue = [this.ruleForm.orgId]

      // console.log(res);

      const { rows } = await getPostList()
      this.postOptions = res?.posts?.length > 0 ? res.posts : rows;
      // console.log(this.postOptions);

      this.roleOptions = res.roles;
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
      if (!ig.avatar) { return }
      obj.name = ig.avatar;
      obj.url = process.env.VUE_APP_BASE_API + ig.avatar;
      obj.response.data.name = ig.avatar;
      obj.response.data.url = process.env.VUE_APP_BASE_API + ig.avatar;
      row.fileUrl = ig.avatar;
      ls.push(obj);
      this.imgsList.push(row);
      this.filesList = ls;
    },
  },
};
</script>

<style>
.org_cascader .el-cascader-panel .el-radio {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.org_cascader .el-cascader-panel .el-radio__input {
  visibility: hidden;
}

.org_cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}
</style>


<style scoped lang="scss">
// ::v-deep.org_cascader ::v-deep.el-radio__inner {
//   top: -18px;
//   left: -19px;
//   border-radius: 0;
//   border: 0;
//   width: 170px;
//   height: 34px;
//   background-color: transparent;
//   cursor: pointer;
//   box-sizing: border-box;
//   position: absolute;
// }

// ::v-deep.org_cascader ::v-deep.el-radio__input.is-checked .el-radio__inner {
//   background: transparent;
// }


.demo-ruleForm {
  max-height: 700px;
  overflow-y: auto;

  ::v-deep.el-input__inner::placeholder {
    color: rgba(0, 0, 0) !important;
  }
}
</style>
