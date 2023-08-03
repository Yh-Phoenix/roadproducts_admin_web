<!-- 涉路施工上报 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <div class="title">基础数据填报</div>
      <el-divider></el-divider>
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="100px" class="demo-ruleForm">
        <el-form-item label="项目名称" prop="projectName">
          <el-input v-model="ruleForm.projectName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="建设单位" prop="buildOrgName">
          <el-input v-model="ruleForm.buildOrgName" placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="施工日期" prop="constructTime">
          <el-date-picker type="date" placeholder="选择日期" v-model="ruleForm.constructTime"
              style="width: 100%"></el-date-picker>
        </el-form-item>
        <el-form-item label="施工地点" prop="place">
          <el-input v-model="ruleForm.place"  placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="所属公司：" prop="companyId">
          <el-select v-model="ruleForm.companyId" clearable placeholder="请选择">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="施工单位" prop="constructOrgName">
          <el-input v-model="ruleForm.constructOrgName"  placeholder="请输入"></el-input>
        </el-form-item>
        <el-form-item label="项目类型" prop="type">
          <el-select v-model="ruleForm.type" clearable placeholder="请选择">
            <el-option v-for="item in roadList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
          </el-select>
        </el-form-item>
        <el-divider></el-divider>
        <div class="btn">
          <el-button @click="goBack('ruleForm')">返回</el-button>
          <el-button type="primary" @click="submitForm('ruleForm')">保存</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { saveRoadConstruct } from "@/api/roadRelatedConstuction/index.js";
import { getDeptList,getDictList } from "@/api/common.js";
export default {
  data() {
    return {
      depList: [],
      roadList:[],
      edit: false,
      ruleForm: {},
      rules: {
        constructTime: [{ required: true, message: "请选择", trigger: "change" }],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        projectName: [{ required: true, message: "请填写", trigger: "blur" }],
        buildOrgName: [{ required: true, message: "请填写", trigger: "blur" }],
        place: [{ required: true, message: "请填写", trigger: "blur" }],
        constructOrgName: [{ required: true, message: "请填写", trigger: "blur" }],
        type:[{ required: true, message: "请选择", trigger: "change" }],
      },
    };
  },
  mounted() {
    if(this.$route.query.businessId){
      this.ruleForm = JSON.parse(localStorage.getItem('project'))
      this.ruleForm.companyId = Number(this.ruleForm.companyId)
      this.ruleForm.type = String(this.ruleForm.type)
    }
    this.getDptData()
    this.getCdList()
    this.edit = this.$route.query.type ? true : false;
  },
  methods: {
    async getDptData() {
      const res = await getDeptList({ parentId: 100, status: 0 });
      this.depList = res.data;
    },
    async getCdList() {
      const res1 = await getDictList({ dictType: 'road_construct_type' })
      this.roadList = res1.rows
    },
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          this.ruleForm.constructTime = moment(this.ruleForm.constructTime).format('YYYY-MM-DD')
          const res = await saveRoadConstruct({...this.ruleForm});
          if(res.data){
            this.$message.success('数据填报成功')
            this.$router.go(-1)
          }
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    goBack(formName) {
      this.$refs[formName].resetFields();
      this.$router.go(-1);
    },
  },
};
</script>

<style lang="scss" scoped>
.title {
  font-size: 17px;
  font-weight: bold;
}

.btn {
  margin-top: 40px;
  text-align: center;
}
</style>
