<!-- 涉路施工管理/涉路施工上报 -->
<template>
  <div class="app-container">

    <div class="prompt">
      <svg t="1690529824462" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
        p-id="3539" width="22" height="22">
        <path
          d="M512 64C264.8 64 64 264.8 64 512s200.8 448 448 448 448-200.8 448-448S759.2 64 512 64z m32 704h-64v-64h64v64z m-64-128V256h64v384h-64z"
          p-id="3540" fill="#FFAE00"></path>
      </svg>
      注意：全部选项都必填
    </div>

    <div class="com_details">
      <div class="title">基础数据</div>
      <!-- <el-divider></el-divider> -->
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">

        <el-row style="display: flex;justify-content: space-around;">
          <el-col :span="6">
            <el-form-item label="项目名称：" prop="projectName">
              <el-input v-model="ruleForm.projectName" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="建设单位：" prop="buildOrgName">
              <el-input v-model="ruleForm.buildOrgName" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="施工地点：" prop="place">
              <el-input v-model="ruleForm.place" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row style="display: flex;justify-content: space-around;margin-top: 15px;">
          <el-col :span="6">
            <el-form-item label="所属公司：" prop="companyName">
              <el-input v-model="ruleForm.companyName" placeholder="请输入"></el-input>
            <!-- <el-select v-model="ruleForm.companyId" clearable placeholder="请选择">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
                                        </el-select> -->
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="施工单位：" prop="constructOrgName">
              <el-input v-model="ruleForm.constructOrgName" placeholder="请输入"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="项目类型：" prop="type">

              <el-select v-model="ruleForm.type" clearable placeholder="请选择">
                <el-option v-for="item in roadList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>

            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item label-width="226px" label="监管部门：" prop="regulatoryDeptId">
              <el-cascader v-model="ruleForm.regulatoryDeptId" :show-all-levels="false"  clearable popper-class="cascader"
                ref="cascader" :options="deptList" @change="handleChange"  :props="{ value: 'id',emitPath:false }"></el-cascader>
            </el-form-item>
          </el-col>


          <el-col :span="16" style="display: flex;justify-content: flex-end;">
            <el-input style="width: 318.5px;margin-right: 125px;" v-show="ruleForm.type == 6" v-model="ruleForm.typeDesc"
              placeholder="请输入具体类型："></el-input>
          </el-col>

        </el-row>
      <!-- <el-form-item label="验收日期" prop="acceptanceTime">
          <el-date-picker v-model="ruleForm.acceptanceTime" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd"
            placeholder="选择日期时间">
          </el-date-picker>
                                      </el-form-item> -->

      <!-- <el-form-item label="施工日期" prop="date">
          <el-date-picker v-model="ruleForm.date" type="daterange" range-separator="至" start-placeholder="开始日期"
            end-placeholder="结束日期">
          </el-date-picker>
                                      </el-form-item> -->

        <el-divider></el-divider>

      </el-form>
    </div>

    <div class="btn-group">
      <!-- <el-button @click="goBack('ruleForm')" v-if="edit">返回</el-button> -->
      <el-button @click="goBack('ruleForm')">返回</el-button>
      <el-button type="primary" @click="submitForm('ruleForm')">保存</el-button>
    </div>
  </div>
</template>

<script>
import moment from "moment";
import { saveRoadConstruct, getRoadInfo } from "@/api/roadRelatedConstuction/index.js";
import { getDeptList, getDictList } from "@/api/common.js";
import { TreeDept } from "@/api/system/dept";

export default {
  data() {
    return {
      // 联级部门列表
      deptList: [],
      depList: [],
      roadList: [],
      edit: false,
      // 表单数据 
      ruleForm: {
        // acceptanceTime: "",
        typeDesc: '',
        companyName: '',
        // 监管部门id
        regulatoryDeptId: '',
        // 监管部门名称
        regulatoryDeptName: ''
      },
      rules: {
        regulatoryDeptId: [{ required: true, message: "请选择", trigger: "change" }],
        constructTime: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        companyName: [{ required: true, message: "请填写", trigger: "change" }],
        projectName: [{ required: true, message: "请填写", trigger: "blur" }],
        buildOrgName: [{ required: true, message: "请填写", trigger: "blur" }],
        place: [{ required: true, message: "请填写", trigger: "blur" }],
        constructOrgName: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        type: [{ required: true, message: "请选择", trigger: "change" }],
        date: [{ required: true, message: "请选择", trigger: "change" }],
        acceptanceTime: [
          { required: true, message: "请选择", trigger: "change" },
        ],
      },
      lsStatus: [
        {
          name: "待完善",
          val: 0,
        },
        {
          name: '待改正',
          val: 1
        },
        {
          name: "未完结",
          val: 2,
        },
        {
          name: "待审核",
          val: 3,
        },
        {
          name: "完结",
          val: 4
        },
        {
          name: "终止",
          val: 5,
        },
        {
          name: "待审核",
          val: 6,
        },
        {
          name: "忽略",
          val: 7,
        },
      ]
    };
  },
  mounted() {
    // console.log(this.$store.state.user.userInfo.companyName);
    // 默认所属公司为当前用户所在的公司
    this.ruleForm.companyName = this.$store.state.user.userInfo.companyName
    this.ruleForm.companyId = this.$store.state.user.userInfo.companyId
    // console.log(this.ruleForm.companyName);

    if (this.$route.query.businessId) {
      // this.ruleForm = JSON.parse(localStorage.getItem("project"));
      // this.ruleForm.companyId = Number(this.ruleForm.companyId);
      // this.ruleForm.type = String(this.ruleForm.type);
      // this.ruleForm.date = [
      //   this.ruleForm.constructStartTime,
      //   this.ruleForm.constructEndTime,
      // ];
      // this.lsStatus.forEach((item) => {
      //   if (item.name == this.ruleForm.status) this.ruleForm.status = item.val
      // });

      this.getInfo()

    }
    // this.getDptData();
    this.getCdList();
    this.edit = this.$route.query.type ? true : false;
  },
  methods: {

    async getInfo() {
      let { data } = await getRoadInfo(this.$route.query.businessId)
      this.ruleForm = data
      this.ruleForm.companyId = Number(this.ruleForm.companyId);
      this.ruleForm.regulatoryDeptId = Number(this.ruleForm.regulatoryDeptId);
      this.ruleForm.type = String(this.ruleForm.type);
      this.ruleForm.date = [
        this.ruleForm.constructStartTime,
        this.ruleForm.constructEndTime,
      ];
      this.lsStatus.forEach((item) => {
        if (item.name == this.ruleForm.status) this.ruleForm.status = item.val
      });
    },

    handleChange(e) {
      // 获取选中的label值
      this.ruleForm.regulatoryDeptName = this.$refs.cascader.getCheckedNodes()[0]?.label
      // console.log(this.ruleForm.orgId);
    },

    async getDptData() {
      const res = await getDeptList({ parentId: 10137, status: 0 });
      this.depList = res.data;
    },
    async getCdList() {
      const res1 = await getDictList({ dictType: "road_construct_type" });
      this.roadList = res1.rows;
      const res2 = await TreeDept(this.ruleForm.companyId)
      this.deptList = res2.data

    },
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          this.ruleForm.constructTime = moment(
            this.ruleForm.constructTime
          ).format("YYYY-MM-DD");

          // 所属公司选中的id转成名称
          // this.ruleForm.companyName = this.depList.filter(
          //   (e) => e.deptId == this.ruleForm.companyId
          // )[0]?.deptName;

          // this.ruleForm.constructStartTime = this.ruleForm.date[0];
          // this.ruleForm.constructEndTime = this.ruleForm.date[1];

          if (this.ruleForm.type == 6 && !this.ruleForm.typeDesc) {
            this.$message({
              message: '请填写具体类型',
              type: 'warning'
            });
          }else if(this.ruleForm.type != 6 ){
            delete this.ruleForm.typeDesc
          }
          

          // this.ruleForm.regulatoryDeptId = this.ruleForm.regulatoryDeptId[this.ruleForm.regulatoryDeptId.length - 1]


          // console.log(this.ruleForm);
          // return
          const res = await saveRoadConstruct({ ...this.ruleForm });
          if (res.code == 200) {
            this.$message.success("数据填报成功");
            this.$router.go(-1);
          }
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    goBack(formName) {
      this.$refs[formName].resetFields();
      // if (this.edit) {
        this.$router.go(-1);
      // }
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #ebeff3;
  min-height: 100vh;

  .prompt {
    background-color: #fff;
    padding: 15px;
    display: flex;
    align-items: center;

    svg {
      margin-right: 3px;
    }
  }

  .com_details {
    margin-top: 15px;
    background-color: #fff;

    .title {
      width: 105px;
      height: 32px;
      line-height: 32px;
      background: #FDEAE3;
      border-radius: 4px;
      text-align: center;
      margin-bottom: 15px;
      border-bottom-right-radius: 999px;
      position: relative;

      &::before {
        display: block;
        content: '';
        width: 3px;
        height: 40%;
        background-color: #FF7800;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
      }

    }

  }

  .btn-group {
    margin-top: 40px;
    text-align: center;
  }

}
</style>
