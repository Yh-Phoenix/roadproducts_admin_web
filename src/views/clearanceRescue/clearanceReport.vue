<!-- 清障救援服务上报 -->
<template>
  <div class="app-container">


    <div class="bg-div" >


      <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="140px"
        style="background-color: #fff; margin-bottom: 15px;">
        <div class="header">基础数据</div>
        <!-- <el-form-item label="单位名称" prop="companyDesc">
        <el-input
          class="w_w"
          v-model="ruleForm.companyDesc"
          disabled
        ></el-input>
      </el-form-item>
      <el-form-item label="部门名称" prop="orgDesc">
        <el-input class="w_w" v-model="ruleForm.orgDesc" disabled></el-input>
      </el-form-item> -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="报警电话" prop="policePhone">
              <el-input v-model="ruleForm.policePhone" :maxlength="11" placeholder="请输入报警电话" clearable
                style="width:217px" />
            </el-form-item>
          </el-col>
          <!-- <el-form-item label="所属公司" prop="companyId">
        <el-select v-model="ruleForm.companyId" clearable placeholder="请选择运营公司">
          <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
        </el-select>
      </el-form-item> -->
          <!-- <el-form-item label="信息来源" prop="sourceId"> -->
          <el-col :span="8">
            <el-form-item label="信息来源">
              <el-select v-model="ruleForm.sourceId" clearable placeholder="请选择信息来源">
                <el-option v-for="item in xxlyList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
              <!-- <el-input v-model="ruleForm.sourceId" placeholder="请输入" clearable /> -->
            </el-form-item>
          </el-col>

          <!-- <br /> -->
          <el-col :span="8">
            <el-form-item label="来电时间" prop="incomingCallDate">
              <el-date-picker v-model="ruleForm.incomingCallDate" type="datetime" format="yyyy-MM-dd HH:mm"
                placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

        </el-row>
        </el-form>
        
        <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="140px"
        style="background-color: #fff; margin-bottom: 15px;">
        <div class="header">被救援车辆信息</div>
        <el-row>

          <el-col :span="8">
          <el-form-item label="清障路段" prop="sectionId">
            <el-select v-model="ruleForm.sectionId" @change="changesgld" placeholder="请选择">
              <el-option v-for="item in lxList" :key="item.id" :label="item.roadDesc" :value="item.id"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="路线方向" prop="direction">
            <el-select v-model="ruleForm.direction" placeholder="请选择">
              <el-option v-for="(item, index) in ldfx" :key="index" :label="item.value" :value="item.key"></el-option>
            </el-select>
            <!-- <el-input v-model="ruleForm.direction" placeholder="请输入路线方向" clearable /> -->
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="位置">
            <div style="display: flex">
              <el-input placeholder="公里" v-model="ruleForm.locationKm" style="width: 120px">
                <template slot="prepend">{{ ruleForm.rampCode }}K</template>
              </el-input>
              <el-input placeholder="米" v-model="ruleForm.locationM" style="width: 100px">
                <template slot="prepend">+</template>
              </el-input>
            </div>
          </el-form-item>
        </el-col>


        </el-row>
        <!--      <el-form-item label="清障服务费">-->
        <!--        <el-input-number-->
        <!--          v-model="ruleForm.qzfwf"-->
        <!--          :precision="2"-->
        <!--          placeholder="请输入清障服务费"-->
        <!--          clearable-->
        <!--        />元-->
        <!--      </el-form-item>-->
        <el-row>

        <div v-for="(item, index) in ruleForm.rescueVehicleList" :key="index">
          <el-col :span="8">
          <el-form-item label="客户姓名">
            <el-input @focus="setRescueVehicleListI($event, index)" v-model="item.rescuedName" placeholder="请输入客户姓名"
              clearable />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="车牌号码">
            <el-input @focus="setRescueVehicleListI($event, index)" v-model="item.rescuedWreckerNumber"
              placeholder="请输入车号码" clearable />
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="车辆类型">
            <el-select @focus="setRescueVehicleListI($event, index)" v-model="item.vehicleType" clearable
              placeholder="请选择车辆类型">
              <el-option v-for="item in item.cxList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="清障类型">
            <el-select v-model="item.qzLx" @focus="setRescueVehicleListI($event, index)" clearable placeholder="请选择清障类型">
              <el-option v-for="item in item.sglxList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
          <el-button type="primary" @click.prevent="addVehicle()">+增加</el-button>
          <el-button v-if="index != 0" type="danger" @click.prevent="removeVehicle(item)">删除</el-button>
        </el-col>

        </div>
        <!--      <el-form-item label="品牌">-->
        <!--        <el-input v-model="ruleForm.brand" placeholder="请输入品牌" clearable />-->
        <!--      </el-form-item>-->
       

        <!-- <br />
          < <el-form-item label="信息来源" prop="sourceId"> -->
        <el-col :span="8">
          <el-form-item label="信息来源">
            <el-select v-model="ruleForm.sourceId" clearable placeholder="请选择信息来源">
              <el-option v-for="item in xxlyList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
            <!-- <el-input v-model="ruleForm.sourceId" placeholder="请输入" clearable /> -->
          </el-form-item>
        </el-col>

        <el-col :span="8">
            <el-form-item label="来电时间" prop="incomingCallDate">
              <el-date-picker v-model="ruleForm.incomingCallDate" type="datetime" format="yyyy-MM-dd HH:mm"
                placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

      </el-row>

        <el-row>
          <!-- <br /> -->
      




        <el-col :span="12">
        <el-form-item label="事件描述">
          <el-input v-model="ruleForm.note" type="textarea" :rows="4" placeholder="请输入" style="width: 400px" clearable />
        </el-form-item>
      </el-col>
    </el-row>


      </el-form>


      <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="140px"
        style="background-color: #fff; margin: 15px 0;">
        <div class="header">被救援车辆信息</div>

        <el-row>
          <el-col :span="8">
            <el-form-item label="清障路段" prop="sectionId">
              <el-select v-model="ruleForm.sectionId" @change="changesgld" placeholder="请选择">
                <el-option v-for="item in lxList" :key="item.id" :label="item.roadDesc" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="路线方向" prop="direction">
              <el-select v-model="ruleForm.direction" placeholder="请选择">
                <el-option v-for="(item, index) in ldfx" :key="index" :label="item.value" :value="item.key"></el-option>
              </el-select>
              <!-- <el-input v-model="ruleForm.direction" placeholder="请输入路线方向" clearable /> -->
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="位置">

              <div style="display: flex">
                <el-input placeholder="公里" v-model="ruleForm.locationKm" style="width: 120px">
                  <template slot="prepend">{{ ruleForm.rampCode }}K</template>
                </el-input>
                <el-input placeholder="米" v-model="ruleForm.locationM" style="width: 100px">
                  <template slot="prepend">+</template>
                </el-input>
              </div>

            </el-form-item>
          </el-col>


        </el-row>
        <!--      <el-form-item label="清障服务费">-->
        <!--        <el-input-number-->
        <!--          v-model="ruleForm.qzfwf"-->
        <!--          :precision="2"-->
        <!--          placeholder="请输入清障服务费"-->
        <!--          clearable-->
        <!--        />元-->
        <!--      </el-form-item>-->
        <br />
        <el-row>
          <el-col :span="8">
            <el-form-item label="车牌号">
              <el-input v-model="ruleForm.clearingVehicle" placeholder="请输入车牌号" clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="车型">
              <!-- <el-input
          v-model="ruleForm.vehicleModelid"
          placeholder="请输入"
          clearable
        /> -->
              <el-select v-model="ruleForm.vehicleModelid" clearable placeholder="请选择车型">
                <el-option v-for="item in cxList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="清障救援类型">
              <el-select v-model="ruleForm.sglxId" clearable placeholder="请选择事故类型">
                <el-option v-for="item in sglxList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="客户姓名">
          <el-input v-model="ruleForm.rescuedName" placeholder="请输入客户姓名" clearable />
        </el-form-item>
        <!--      <el-form-item label="品牌">-->
        <!--        <el-input v-model="ruleForm.brand" placeholder="请输入品牌" clearable />-->
        <!--      </el-form-item>-->
        <br />
        <el-form-item label="事件描述">
          <el-input v-model="ruleForm.note" type="textarea" :rows="4" placeholder="请输入" style="width: 400px" clearable />
        </el-form-item>
        <!-- <br />
>>>>>>> bb86f04 (修改UI)
      <div class="header">派发信息</div>
      <el-form-item label="清障车牌号" prop="wreckerNumberId">
        <el-select v-model="ruleForm.wreckerNumberId" placeholder="请选择">
          <el-option
            v-for="(item, index) in cllist"
            :key="index"
            :label="item.vehicleNo"
            :value="item.id"
          ></el-option>
        </el-select>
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
      </el-form-item> -->
        <br />

      </el-form>


      <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="140px"
        style="background-color: #fff; margin: 15px 0;">

        <div v-if="!$route.query.id">

          <div class="header">派发信息</div>



          <div v-for="(item, index) in ruleForm.rescueList" :key="index" class="r__wrap">
            <el-row>
              <el-col :span="8">
                <el-form-item class="" el-form-item label="单位名称" prop="company">

                  <el-input class="w_w change-input-w" v-model="item.company" :disabled="index == 0" v-if="index == 0">
                  </el-input>


                  <el-select style="width: 217px" @focus="setRescueListI($event, index)" @change="setItemCompany" v-else
                    v-model="item.companyId" clearable placeholder="请选择">

                    <el-option v-for="item in item.depList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="8">
                <el-form-item class="change-input-w" label="部门名称" prop="orgDesc">
                  <el-input class="w_w" v-model="item.orgDesc" :disabled="index == 0" v-if="index == 0"></el-input>
                  <el-select @focus="setRescueListI($event, index)" @change="setItemOrg" v-else v-model="item.orgId"
                    clearable placeholder="请选择">
                    <el-option v-for="item in item.orgList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              
              <el-col :span="8">
                <el-form-item label="清障车牌号" :prop="'rescueList.' + index + '.wreckerNumberId'" :rules="{
                  required: true,
                  message: '清障车牌号不能为空',
                  trigger: 'change',
                }">
                  <el-select @focus="setRescueListI($event, index)" @change="setItemWreckerNumber"
                    v-model="item.wreckerNumberId" :placeholder="'请选择'">
                    <el-option v-for="(item, index) in item.cllist" :key="index" :label="item.vehicleNo"
                      :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

            </el-row>


            <el-col :span="8">
              <el-form-item label="清障司机" :prop="'rescueList.' + index + '.driverId'" :rules="{
                required: true,
                message: '清障司机不能为空',
                trigger: 'change',
              }">
                <el-select @focus="setRescueListI($event, index)" @change="setItemDriver" v-model="item.driverId"
                  clearable placeholder="请选择清障司机">
                  <el-option v-for="item in item.qzsjList" :key="item.userId" :label="item.nickName"
                    :value="item.userId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">

              <el-form-item label="清障人员" :prop="'rescueList.' + index + '._personnelIds'" :rules="{
                required: true,
                message: '清障人员不能为空',
                trigger: 'change',
              }">
                <el-select @focus="setRescueListI($event, index)" @change="setItemPersonnel" v-model="item._personnelIds"
                  multiple clearable placeholder="请选择清障人员">
                  <el-option v-for="item in item.qzryList" :key="item.userId" :label="item.nickName"
                    :value="item.userId"></el-option>
                </el-select>
                <el-button v-if="ruleForm.coordinate == 1" type="primary" @click.prevent="addDomain(index)">添加</el-button>
                <el-button v-if="ruleForm.coordinate == 1 && index != 0" type="danger"
                  @click.prevent="removeDomain(item)">删除</el-button>
              </el-form-item>
            </el-col>

          </div>

          <el-col :span="8">
            <el-form-item label="是否需要单位配合">
              <el-select @change="setCoordinate" v-model="ruleForm.coordinate" placeholder="请选择">
                <el-option v-for="item in coordinateLs" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

        </div>

        <br />
        <el-form-item label="注意事项">
          <el-input v-model="ruleForm.record" placeholder="请输入注意事项" clearable />
        </el-form-item>
        <!-- <el-form-item label="被救援人" prop="rescuedName">
        <el-input v-model="ruleForm.rescuedName" placeholder="请输入清障车牌号" clearable />
      </el-form-item>-->
        <br />
        <el-form-item style="margin-left: 40px; margin-top: 20px">
          <el-button @click="resetForm('queryForm')">取消</el-button>
          <el-button type="primary" @click="submitForm('queryForm')">{{
            $route.query.id ? "提交审核" : "提交并发单"
          }}</el-button>
        </el-form-item>



      </el-form>


    </div>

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
  getSystemDeptLists,
  reqRoadProductsList,
} from "@/api/common.js";
import { addClearanceRescue, getInfo } from "@/api/clearanceRescue/index.js";
export default {
  data() {
    return {
      rescueVehicleList_i: 0,
      rescueList_i: 0,
      cllist: [],
      ldfx: [],
      lxList: [],
      depList: [],
      xxlyList: [],
      cxList: [],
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
        //
        coordinate: "2",
        rescueList: [
          {
            orgId: "",
            orgDesc: "",
            companyId: "",
            company: "",
            wreckerNumberId: "",
            wreckerNumber: "",
            driverId: "",
            driver: "",
            personnelIds: "",
            _personnelIds: "",
            personnel: "",
            depList: [],
            orgList: [],
            cllist: [],
            qzsjList: [],
            qzryList: [],
          },
        ],
        rescueVehicleList: [
          {
            rescuedName: "",
            qzLx: "",
            vehicleType: "",
            rescuedWreckerNumber: "",
            cxList: [],
            sglxList: [],
          }
        ]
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
      coordinateLs: [
        {
          value: "1",
          label: "是",
        },
        {
          value: "2",
          label: "否",
        },
      ],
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

    console.log(this.ruleForm);
  },
  methods: {
    setCoordinate(e) {
      console.log(e);
      if (e == 1) this.initData();
      else this.ruleForm.rescueList = [this.ruleForm.rescueList[0]];
    },
    initData() {
      this.addDomain(1);
    },
    setRescueListI(e, i) {
      // console.log(e, i);
      this.rescueList_i = i;
    },
    setRescueVehicleListI(e, i) {
      this.rescueVehicleList_i = i;
    },
    async setItemCompany(e) {
      //       console.log(this.$refs.companyId[0].$el
      // .dataset.index)

      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.company = param.depList.filter(
        (e) => e.deptId == param.companyId
      )[0]?.deptName;
      const res1 = await getSystemDeptLists({
        parentId: "",
        ancestors: e,
        status: 0,
        type: "101",
      });
      this.ruleForm.rescueList[this.rescueList_i].orgList = res1?.data;
    },
    async setItemOrg(e) {

      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.orgDesc = param.orgList.filter(
        (e) => e.deptId == param.orgId
      )[0]?.deptName;
      const res1 = await reqRoadProductsList({ orgId: e, isFilter: 2 });
      this.ruleForm.rescueList[this.rescueList_i].cllist = res1?.rows;
    },
    async setItemWreckerNumber(e) {
      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.wreckerNumber = param.cllist.filter(
        (e) => e.id == param.wreckerNumberId
      )[0]?.vehicleNo;

      const res1 = await getUserList({
        orgId: "",
        roleKey: "qzjy",
        isFilter: 2,
        deptId: this.ruleForm.rescueList[this.rescueList_i].orgId,
      });
      console.log(res1);
      this.ruleForm.rescueList[this.rescueList_i].qzsjList = res1?.rows;
      this.ruleForm.rescueList[this.rescueList_i].qzryList = res1?.rows;
    },
    async setItemDriver(e) {

      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.driver = param.qzsjList.filter(
        (e) => e.userId == param.driverId
      )[0]?.nickName;
    },
    async setItemPersonnel(e) {
      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.personnel = param.qzryList
        .filter((e) => param._personnelIds.includes(e.userId))
        .map((v) => v.nickName)
        .join(",");

      param.personnelIds = param._personnelIds.join(",");

      console.log(param);
    },
    async addVehicle() {
      this.rescueVehicleList_i = this.ruleForm.rescueVehicleList.length;
      this.ruleForm.rescueVehicleList.push({
        rescuedName: "",
        qzLx: "",
        vehicleType: "",
        rescuedWreckerNumber: "",
        cxList: [],
        sglxList: [],
      });

      const res11 = await getDictList({ dictType: "qzjy_bjyc_type" });
      this.ruleForm.rescueVehicleList[this.rescueVehicleList_i].cxList = res11.rows;

      const res2 = await getDictList({ dictType: "qzjy_qzlx" });
      this.ruleForm.rescueVehicleList[this.rescueVehicleList_i].sglxList = res2.rows;

    },
    async addDomain(index) {

      this.rescueList_i = this.ruleForm.rescueList.length;

      this.ruleForm.rescueList.push({
        orgId: "",
        orgDesc: "",
        companyId: "",
        company: "",
        wreckerNumberId: "",
        wreckerNumber: "",
        driverId: "",
        driver: "",
        personnelIds: "",
        _personnelIds: "",
        personnel: "",
        depList: [],
        orgList: [],
        cllist: [],
        qzsjList: [],
        qzryList: [],
      });

      const res1 = await getSystemDeptLists({
        parentId: "",
        ancestors: 100,
        status: 0,
        type: 1,
      });
      console.log(this.ruleForm.rescueList);
      console.log(this.rescueList_i)
      this.ruleForm.rescueList[this.rescueList_i].depList = res1?.data;
    },
    removeDomain(item) {
      var index = this.ruleForm.rescueList.indexOf(item);
      if (index !== -1) {
        this.ruleForm.rescueList.splice(index, 1);
      }
    },
    removeVehicle(item) {
      var index = this.ruleForm.rescueVehicleList.indexOf(item);
      if (index !== -1) {
        this.ruleForm.rescueVehicleList.splice(index, 1);
      }
    },
    async gettVehicleInfoList() {
      const user = this.$store.getters.userInfo;
      // const res = await gettVehicleInfo({ orgId: user.deptId })
      const res = await gettVehicleInfo({ vehicleClass: "2" });
      this.cllist = res.rows;
      this.ruleForm.rescueList[0].cllist = res.rows;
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

      // --
      this.ruleForm.rescueList[0].companyId = user.companyId;
      this.ruleForm.rescueList[0].company = user.companyName;
      this.ruleForm.rescueList[0].orgId = user.dept.deptId;
      this.ruleForm.rescueList[0].orgDesc = user.dept.deptName;
    },
    async getCdList() {
      const user = this.$store.getters.userInfo;
      // { dictType: 'qzjy_xxly' }
      const res1 = await getDictList({ dictType: "qzjy_xxly" });
      this.xxlyList = res1.rows;
      const res11 = await getDictList({ dictType: "qzjy_bjyc_type" });
      this.cxList = res11.rows;
      this.ruleForm.rescueVehicleList[0].cxList = res11.rows;
      // { dictType: 'qzjy_sglx' }
      const res2 = await getDictList({ dictType: "qzjy_qzlx" });
      this.sglxList = res2.rows;
      this.ruleForm.rescueVehicleList[0].sglxList = res2.rows;
      // { roleKey: 'qzsj' }
      const res3 = await getUserList({
        orgId: user.dept.deptId,
        roleKey: "qzjy",
      });
      this.qzsjList = res3.rows;
      this.ruleForm.rescueList[0].qzsjList = res3.rows;
      // { roleKey: 'qzry' }
      const res4 = await getUserList({
        orgId: user.dept.deptId,
        roleKey: "qzjy",
      });
      this.qzryList = res4.rows;
      this.ruleForm.rescueList[0].qzryList = res4.rows;
    },
    submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          const param = { ...this.ruleForm };

          param.incomingCallDate = moment(param.incomingCallDate).format(
            "YYYY-MM-DD hh:mm:ss"
          );

          param.section = this.lxList.filter(
            (e) => e.id == param.sectionId
          )[0]?.roadDesc;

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
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  min-width: 108px;
  max-width: 150px;
  height: 32px;
  background: #FDEAE3;
  border-radius: 4px;
  border-bottom-right-radius: 30px;
  text-align: center;
  line-height: 32px;
  padding-right: 20px;
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 3px;
    height: 14px;
    background: #FF7800;
    border-radius: 1px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);

  }

}

.change-input-w ::v-deep input {
  width: 217px;
}

.r__wrap+.r__wrap {
  border-top: 2px solid #eee;
  padding-top: 20px;
}
</style>
