<!-- 清障救援服务上报 -->
<template>
  <div class="app-container">
    <el-form
      :model="ruleForm"
      ref="queryForm"
      :rules="rules"
      :inline="true"
      label-width="140px"
    >
      <div class="header">基础数据</div>
      <el-form-item label="单位名称" prop="companyDesc">
        <el-input
          class="w_w"
          v-model="ruleForm.companyDesc"
          disabled
        ></el-input>
      </el-form-item>
      <el-form-item label="部门名称" prop="orgDesc">
        <el-input class="w_w" v-model="ruleForm.orgDesc" disabled></el-input>
      </el-form-item>
      <el-form-item label="报警电话" prop="policePhone">
        <el-input
          v-model="ruleForm.policePhone"
          :maxlength="11"
          placeholder="请输入报警电话"
          clearable
        />
      </el-form-item>
      <!-- <el-form-item label="所属公司" prop="companyId">
        <el-select v-model="ruleForm.companyId" clearable placeholder="请选择运营公司">
          <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
        </el-select>
      </el-form-item> -->
      <!-- <el-form-item label="信息来源" prop="sourceId"> -->
      <el-form-item label="信息来源">
        <!-- <el-select v-model="ruleForm.sourceId" clearable placeholder="请选择信息来源">
          <el-option v-for="item in xxlyList" :key="item.dictValue" :label="item.dictLabel"
            :value="item.dictValue"></el-option>
        </el-select> -->
        <el-input v-model="ruleForm.sourceId" placeholder="请输入" clearable />
      </el-form-item>
      <br />
      <el-form-item label="来电时间" prop="incomingCallDate">
        <el-date-picker
          v-model="ruleForm.incomingCallDate"
          type="datetime"
          format="yyyy-MM-dd HH:mm"
          placeholder="选择日期时间"
        >
        </el-date-picker>
      </el-form-item>
      <br />
      <div class="header">被救援车辆信息</div>
      <el-form-item label="清障路段" prop="sectionId">
        <el-select
          v-model="ruleForm.sectionId"
          @change="changesgld"
          placeholder="请选择"
        >
          <el-option
            v-for="item in lxList"
            :key="item.id"
            :label="item.roadDesc"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="路线方向" prop="direction">
        <el-select v-model="ruleForm.direction" placeholder="请选择">
          <el-option
            v-for="(item, index) in ldfx"
            :key="index"
            :label="item.value"
            :value="item.key"
          ></el-option>
        </el-select>
        <!-- <el-input v-model="ruleForm.direction" placeholder="请输入路线方向" clearable /> -->
      </el-form-item>
      <el-form-item label="位置">
        <div style="display: flex;">
          <el-input placeholder="公里" v-model="ruleForm.locationKm" style="width: 180px;">
            <template slot="prepend">{{ ruleForm.rampCode }}K</template>
          </el-input>
          <el-input placeholder="米" v-model="ruleForm.locationM" style="width: 120px;">
            <template slot="prepend">+</template>
          </el-input>
        </div>
      </el-form-item>
<!--      <el-form-item label="清障服务费">-->
<!--        <el-input-number-->
<!--          v-model="ruleForm.qzfwf"-->
<!--          :precision="2"-->
<!--          placeholder="请输入清障服务费"-->
<!--          clearable-->
<!--        />元-->
<!--      </el-form-item>-->
      <br />
      <el-form-item label="车牌号">
        <el-input
          v-model="ruleForm.rescuedWreckerNumber"
          placeholder="请输入车牌号"
          clearable
        />
      </el-form-item>
      <el-form-item label="车型">
        <el-input
          v-model="ruleForm.vehicleModelid"
          placeholder="请输入"
          clearable
        />
      </el-form-item>
      <el-form-item label="清障救援类型">
        <el-select
          v-model="ruleForm.sglxId"
          clearable
          placeholder="请选择事故类型"
        >
          <el-option
            v-for="item in sglxList"
            :key="item.dictValue"
            :label="item.dictLabel"
            :value="item.dictValue"
          ></el-option>
        </el-select>
      </el-form-item>
      <br />
      <el-form-item label="客户姓名">
        <el-input
          v-model="ruleForm.rescuedName"
          placeholder="请输入客户姓名"
          clearable
        />
      </el-form-item>
<!--      <el-form-item label="品牌">-->
<!--        <el-input v-model="ruleForm.brand" placeholder="请输入品牌" clearable />-->
<!--      </el-form-item>-->
      <br />
      <el-form-item label="事件描述">
        <el-input
          v-model="ruleForm.note"
          type="textarea"
          :rows="4"
          placeholder="请输入"
          style="width: 400px"
          clearable
        />
      </el-form-item>
      <br />
      <div class="header">指派人员信息</div>
      <el-form-item label="清障车牌号" prop="wreckerNumberId">
        <el-select v-model="ruleForm.wreckerNumberId" placeholder="请选择">
          <el-option
            v-for="(item, index) in cllist"
            :key="index"
            :label="item.vehicleNo"
            :value="item.id"
          ></el-option>
        </el-select>
        <!-- <el-input v-model="ruleForm.wreckerNumberId" placeholder="请输入清障车牌号" clearable /> -->
      </el-form-item>
      <el-form-item label="清障司机" prop="driverId">
        <el-select
          v-model="ruleForm.driverId"
          clearable
          placeholder="请选择清障司机"
        >
          <el-option
            v-for="item in qzsjList"
            :key="item.userId"
            :label="item.nickName"
            :value="item.userId"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="清障人员" prop="personnelIds">
        <el-select
          v-model="ruleForm.personnelIds"
          multiple
          clearable
          placeholder="请选择清障人员"
        >
          <el-option
            v-for="item in qzryList"
            :key="item.userId"
            :label="item.nickName"
            :value="item.userId"
          ></el-option>
        </el-select>
      </el-form-item>
      <br />
      <el-form-item label="注意事项">
        <el-input
          v-model="ruleForm.record"
          placeholder="请输入注意事项"
          clearable
        />
      </el-form-item>
      <!-- <el-form-item label="被救援人" prop="rescuedName">
        <el-input v-model="ruleForm.rescuedName" placeholder="请输入清障车牌号" clearable />
      </el-form-item>-->
      <br />
      <el-form-item style="margin-left: 40px; margin-top: 20px">
        <el-button @click="resetForm('queryForm')">取消</el-button>
        <el-button type="primary" @click="submitForm('queryForm')"
          >{{ $route.query.id ? '提交审核': '提交并发单' }}</el-button
        >
      </el-form-item>
    </el-form>
  </div>
</template>
<script>
import moment from "moment";
import {
  getDeptList,
  getDictList,
  getUserList,
  getMainRoadInfoList,
  gettVehicleInfo,
} from "@/api/common.js";
import { addClearanceRescue, getInfo } from "@/api/clearanceRescue/index.js";
export default {
  data() {
    return {
      cllist: [],
      ldfx: [],
      lxList: [],
      depList: [],
      xxlyList: [],
      sglxList: [],
      qzsjList: [],
      qzryList: [],
      ruleForm: {
        companyDesc: "",
        singLssue: "",
        singLssueId: "",
        sourceId: null,
        incomingCallDate: null,
        section: null,
        sectionId: null,
        direction: null,
        qzfwf: null,
        companyId: null,
        company: null,
        policePhone: null,
        rescuedWreckerNumber: null,
        vehicleModelid: null,
        sglxId: null,
        note: null,
        wreckerNumberId: null,
        wreckerNumber: null,
        driverId: null,
        personnelIds: null,
        personnel: null,
        rescuedName: null,
        record: "",
        brand: "",
      },
      rules: {
        policePhone: [
          { required: true, message: "请输入", trigger: "blur" },
          {
            pattern: /^1[3456789]\d{9}$/,
            message: "手机号码格式不正确",
            trigger: "blur",
          },
        ],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        sourceId: [{ required: true, message: "请选择", trigger: "change" }],
        incomingCallDate: [
          { required: true, message: "请选择", trigger: "blur" },
        ],
        sectionId: [{ required: true, message: "请选择", trigger: "change" }],
        direction: [{ required: true, message: "请输入", trigger: "blur" }],
        qzfwf: [{ required: true, message: "请输入", trigger: "blur" }],
        rescuedWreckerNumber: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        vehicleModelid: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        note: [
          {
            required: true,
            message: "请输入",
            trigger: "blur",
          },
        ],
        sglxId: [{ required: true, message: "请选择", trigger: "change" }],
        wreckerNumberId: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        driverId: [{ required: true, message: "请选择", trigger: "change" }],
        personnelIds: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        rescuedName: [{ required: true, message: "请选择", trigger: "blur" }],
        record: [
          {
            required: true,
            message: "请输入",
            trigger: "blur",
          },
        ],
        brand: [
          {
            required: true,
            message: "请输入",
            trigger: "blur",
          },
        ],
      },
    };
  },
  created() {
    const user = this.$store.getters.userInfo;
    this.ruleForm.singLssueId = user.userId;
    this.ruleForm.singLssue = user.userName;
    this.gettVehicleInfoList();
    this.getDptData();
    this.getCdList();
    this.getMainRoadInfoData();
    if (this.$route.query.id) this.getInfo();
  },
  methods: {
    async gettVehicleInfoList() {
      const user = this.$store.getters.userInfo;
      // const res = await gettVehicleInfo({ orgId: user.deptId })
      const res = await gettVehicleInfo({  vehicleClass: "2" });
      this.cllist = res.rows;
    },
    async getMainRoadInfoData() {
      const user = this.$store.getters.userInfo;
      // const res = await getMainRoadInfoList({ orgId: user.dept.deptId })
      const res = await getMainRoadInfoList({ orgId: "" });
      res.rows.forEach((e) => {
        e.ldfxList = [
          {
            key: e.startDirection,
            value: e.startDirection,
          },
          {
            key: e.endDirection,
            value: e.endDirection,
          },
        ];
      });
      this.lxList = res.rows;
      this.ruleForm.sectionId = res.rows[0]?.id;
      this.ldfx = res.rows[0]?.ldfxList;
    },
    // 选择事故路段
    changesgld(value) {
      this.ldfx = this.lxList.filter((e) => e.id == value)[0]?.ldfxList;
    },
    async getInfo() {
      const res = await getInfo(this.$route.query.id);
      let arr = res.data.personnelIds.split(",");
      res.data.personnelIds = arr.map((e) => Number(e));
      res.data.driverId = Number(res.data.driverId);
      res.data.companyId = Number(res.data.companyId);
      // res.data.sourceId = Number(res.data.sourceId);
      this.ruleForm = res.data;
      this.ruleForm.companyDesc = this.ruleForm.company;
    },
    async getDptData() {
      const res = await getDeptList({
        parentId: 100,
        status: 0,
        orgTypeStr: "1,2",
      });
      this.depList = res.data;
      const user = this.$store.getters.userInfo;
      this.ruleForm.companyId = user.companyId;
      this.ruleForm.companyDesc = user.companyName;
      this.ruleForm.orgId = user.dept.deptId;
      this.ruleForm.orgDesc = user.dept.deptName;
    },
    async getCdList() {
      const user = this.$store.getters.userInfo;
      // { dictType: 'qzjy_xxly' }
      const res1 = await getDictList({ dictType: "qzjy_xxly" });
      this.xxlyList = res1.rows;
      // { dictType: 'qzjy_sglx' }
      const res2 = await getDictList({ dictType: "qzjy_sglx" });
      this.sglxList = res2.rows;
      // { roleKey: 'qzsj' }
      const res3 = await getUserList({ orgId: user.dept.deptId,roleKey: "qzjy",pageNum:1 });
      this.qzsjList = res3.rows;
      // { roleKey: 'qzry' }
      const res4 = await getUserList({ orgId: user.dept.deptId,roleKey: "qzjy",pageNum:1 });
      this.qzryList = res4.rows;
    },
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          const param = { ...this.ruleForm };
          param.driver = this.qzsjList.filter(
            (e) => e.userId == param.driverId
          )[0]?.nickName;
          param.company = this.depList.filter(
            (e) => e.deptId == param.companyId
          )[0]?.deptName;
          param.incomingCallDate = moment(param.incomingCallDate).format(
            "YYYY-MM-DD hh:mm:ss"
          );
          param.personnel = this.qzryList
            .filter((e) => this.ruleForm.personnelIds.includes(e.userId))
            .map((v) => v.nickName)
            .join(",");
          param.personnelIds = param.personnelIds.join(",");
          param.section = this.lxList.filter(
            (e) => e.id == param.sectionId
          )[0]?.roadDesc;
          param.wreckerNumber = this.cllist.filter(
            (e) => e.id == param.wreckerNumberId
          )[0]?.vehicleNo;
          let url = "add";
          if (this.$route.query.id) {
            url = "edit";
          }
          const res = await addClearanceRescue(param, url);
          if (res.code == 200) {
            this.$message.success("清障服务上报成功!");
            this.$router.push("/clearanceRescue/clearanceList");
            this.resetForm("queryForm");
          }
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      if (this.$route.query.id) {
        this.$router.go(-1);
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.header {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 10px;
}
</style>
