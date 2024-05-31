<!-- 路网巡查创建 -->
<template>
  <div class="app-container">

    <div class="basic-information">
      <div class="title">
        基本信息
      </div>
      <el-form :model="ruleForm" :rules="rules" ref="queryForm" :inline="true">
        <!-- <el-form-item label="所属公司" prop="companyId">
        <el-select v-model="ruleForm.companyId" clearable placeholder="请选择">
          <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
        </el-select>
                                                                                              </el-form-item> -->
        <el-row>
          <el-col :span="6">
            <el-form-item label-width="100px" label="单位名称" prop="companyDesc">
              <el-input class="w_w" v-model="ruleForm.companyDesc" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label-width="100px" label="部门名称" prop="orgDesc">
              <!-- <el-input class="w_w" v-model="ruleForm.orgDesc" disabled></el-input> -->
              <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="cascader" :key="cascaderKey"
                :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                expand-trigger="hover"></el-cascader>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label-width="100px" label="签发人" prop="signerId">
              <el-select v-model="ruleForm.signerId" clearable placeholder="请选择">
                <el-option v-for="item in qfldList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label-width="100px" label="签发时间" prop="qfrqTime">
              <el-date-picker v-model="ruleForm.qfrqTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>



    <div class="patrol-information">
      <div class="title">
        巡查任务信息
      </div>
      <el-form :model="ruleForm" :rules="rules" ref="queryForm" :inline="true">
        <!-- <el-form-item label="任务日期" prop="patrolDate">
        <el-date-picker v-model="ruleForm.patrolDate" :picker-options="setDisabled" value-format="yyyy-MM-dd" type="date"  placeholder="选择日期时间">
        </el-date-picker>
                                                                                              </el-form-item> -->


        <!-- <el-form-item label="任务时间" prop="date">
        <el-date-picker v-model="ruleForm.date" type="daterange" range-separator="至" start-placeholder="开始日期"
          end-placeholder="结束日期">
        </el-date-picker>
                                                                                              </el-form-item> -->
        <!-- v-for="(item, index) in ruleForm.roadList" :key="index" -->
        <el-row>
          <el-col :span="6">
            <el-form-item label-width="100px" label="巡查路线" :prop="'roadType'" :rules="{
              required: true,
              message: '不能为空',
              trigger: 'change',
            }">
              <el-select @change="$forceUpdate()" v-model="ruleForm.roadType" multiple placeholder="请选择">
                <el-option v-for="item in lxList" :key="item.id" :label="item.roadDesc" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
            <!-- <el-form-item label="巡查名称" :prop="'roadList.' + index + '.roadType'" :rules="{
            required: true,
            message: '不能为空',
            trigger: 'change',
          }">
            <el-select @focus='setIndex(index)' @change="setLXMC" v-model="item.roadType" clearable placeholder="请选择">
              <el-option v-for="item in deptList" :key="item.id" :label="item.label" :value="item.id"></el-option>
            </el-select>
                                                                                                  </el-form-item> -->
            <!-- <el-form-item label="路线名称" :prop="'roadList.' + index + '.roadId'" :rules="{
            required: true,
            message: '不能为空',
            trigger: 'change',
          }">
            <el-select v-model="item.roadId" clearable placeholder="请选择" @change="setLXMCName">
              <el-option v-for="item in item.lxmcList" :key="item.roadId" :label="item.roadDesc"
                :value="item.roadId"></el-option>
            </el-select>
                                                                                                  </el-form-item> -->
            <!-- <el-form-item v-if="item.roadType == 105" label="开始方向" :prop="'roadList.' + index + '.startDirection'"
            :rules="{
              required: true,
              message: '不能为空',
              trigger: 'change',
            }">
            <el-select v-model="item.startDirection" clearable placeholder="请选择">
              <el-option
                v-for="item in item.lxmcList"
                :key="item.roadId"
                :label="item.startDirection"
                :value="item.startDirection"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item v-if="item.roadType == 105" label="结束方向" :prop="'roadList.' + index + '.endDirection'"
            :rules="{
              required: true,
              message: '不能为空',
              trigger: 'change',
            }">
            <el-select v-model="item.endDirection" clearable placeholder="请选择">
              <el-option
                v-for="item in item.lxmcList"
                :key="item.roadId"
                :label="item.endDirection"
                :value="item.endDirection"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-button
            @click="addNode"
            type="primary"
            icon="el-icon-plus"
            circle
          ></el-button>
          <el-button
            @click="removeNode(item)"
            type="primary"
            icon="el-icon-minus"
            circle
                                                                                                  ></el-button> -->
          </el-col>
          <!-- <el-col :span="4"> 
                                                                                                </el-col> -->

          <el-col :span="6">
            <el-form-item label-width="100px" label="巡查人员" prop="patrolUserId">
              <el-select v-model="ruleForm.patrolUserId" multiple placeholder="请选择">
                <el-option v-for="item in xcbzList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label-width="100px" label="巡查车号" prop="patrolNubId">
              <el-select v-model="ruleForm.patrolNubId" placeholder="请选择">
                <el-option v-for="item in cllist" :key="item.id" :label="item.vehicleNo" :value="item.id"></el-option>
              </el-select>
              <!-- <el-input placeholder="请输入" clearable v-model="ruleForm.patrolNubId">
                                                                                                </el-input> -->
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <!-- :picker-options="setDisabled"：禁止选择之前时间 -->
            <el-form-item label-width="100px" label="巡查日期" prop="patrolDate">
              <el-date-picker :disabled="isModify" v-model="ruleForm.patrolDate" @change="dateChange"
                value-format="yyyy-MM-dd" type="date" placeholder="选择巡查日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>


        <!-- <el-form-item label="巡查班长" prop="leaderId">
        <el-select v-model="ruleForm.leaderId" multiple clearable placeholder="请选择">
          <el-option v-for="item in xcbzList" :key="item.userId" :label="item.nickName" :value="item.userId"></el-option>
        </el-select>
                                                                                              </el-form-item> -->

        <!-- <el-form-item label="巡查司机" prop="driverId">
        <el-select v-model="ruleForm.driverId" multiple clearable placeholder="请选择">
          <el-option v-for="item in xcsjList" :key="item.userId" :label="item.nickName" :value="item.userId"></el-option>
        </el-select>
                                                                                              </el-form-item> -->
        <el-row>
          <el-col :span="6" v-if="this.$route.query.type != 'ZX'">
            <el-form-item label-width="100px" label="签发次数" prop="signNum">
              <el-select :disabled="isModify" @change="setEmpty" v-model="ruleForm.signNum" placeholder="请选择">
                <el-option v-for="item in qfcsList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">

            <el-form-item label-width="100px" v-if="ruleForm.signNum" label="趟次名称" prop="patrolTimesName">
              <el-select :disabled="isModify" @change="setLentQfcs" v-model="ruleForm.patrolTimesName" multiple
                placeholder="请选择">
                <el-option v-for="item in qfcsNameList" :key="item.userId" :label="item.nickName" :value="item.nickName"
                  :disabled="item.disabled"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row v-if="$route.query.type == 'ZX'">
          <el-col :span="14">
            <el-row>
              <el-col :span="20">
                <el-form-item label-width="100px" label="专项巡查内容" prop="structureTypes">
                  <el-checkbox v-model="ruleForm.structureTypes" label="1">隔离网</el-checkbox>
                  <el-checkbox v-model="ruleForm.structureTypes" label="2">桥下空间</el-checkbox>
                  <el-checkbox v-model="ruleForm.structureTypes" label="3">桥梁及周围</el-checkbox>
                  <el-checkbox v-model="ruleForm.structureTypes" label="4">隧道口周围</el-checkbox>
                  <el-checkbox v-model="ruleForm.structureTypes" label="5">涵洞</el-checkbox>
                  <el-checkbox v-model="ruleForm.structureTypes" label="6">控制区</el-checkbox>
                  <el-checkbox v-model="ruleForm.structureTypes" label="7">其他</el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item v-if="ruleForm.structureTypes && ruleForm.structureTypes.includes('7')
                " label="" prop="structureTypeContent">
                  <el-input placeholder="请输入" class="w_w" v-model="ruleForm.structureTypeContent"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-col>
        </el-row>

        <el-row v-if="$route.query.type != 'ZX'">
          <el-col :span="6">
            <!-- :picker-options="setDisabled"：禁止选择之前时间 -->
            <el-form-item label-width="100px" label="开始日期" prop="rwksTime">
              <el-date-picker v-model="ruleForm.rwksTime" value-format="yyyy-MM-dd" type="date" placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label-width="100px" label="结束日期" prop="rwjsTime">
              <el-date-picker v-model="ruleForm.rwjsTime" value-format="yyyy-MM-dd" type="date" placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label-width="100px" label="注意事项" style="width: 100%;">
              <el-input style="width: 640px;" type="textarea" :rows="3" placeholder="请输入内容" clearable
                v-model="ruleForm.inspectionPrecautions">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>


      </el-form>
    </div>

    <div class="btn-group">
      <el-button @click="resetForm('queryForm')">取消</el-button>
      <el-button type="primary" @click="submitForm('queryForm')">提交</el-button>
    </div>

  </div>
</template>
<script>
import {
  reqRoadTypeTreeList,
  reqMainRoadInfoList,
  getRoadList,
  reqPatrolTimesNameList,
} from "@/api/organizationManagement.js";
import {
  getDeptList,
  getUserList,
  gettVehicleInfo,
  getMainRoadInfoList,
  getDepartmentTree
} from "@/api/common.js";
import {
  addReportInfo,
  editReportInfo,
  gettReportRoadInfo,
} from "@/api/roadSecurity/index.js";
import moment from "moment";
export default {
  data() {
    return {
      // 用来做防抖
      debounce: false,
      // 是否是修改页面
      isModify: false,
      edit: false,
      roadIndex: 0,
      lxList: [],
      cllist: [],
      depList: [],
      // 部门列表
      DWList: [],
      cascaderKey: 0,
      qfldList: [],
      xcbzList: [],
      xcsjList: [],
      deptList: [],
      ldList: [],
      qfcsNameList: [],
      qfcsList: [
        {
          userId: 1,
          nickName: 1,
        },
        {
          userId: 2,
          nickName: 2,
        },
        {
          userId: 3,
          nickName: 3,
        },
        {
          userId: 4,
          nickName: 4,
        },
      ],
      tcList: [
        {
          userId: 1,
          nickName: 1,
        },
        {
          userId: 2,
          nickName: 2,
        },
        {
          userId: 3,
          nickName: 3,
        },
        {
          userId: 4,
          nickName: 4,
        },
        {
          userId: 5,
          nickName: 5,
        },
        {
          userId: 6,
          nickName: 6,
        },
      ],
      ruleForm: {
        companyId: null,
        qfrqTime: null,
        patrolTimes: 1,
        signNum: null,
        patrolTimesName: [],
        patrolUserId: null,
        inspectionPrecautions: null,
        patrolDate: null,
        rwjsTime: null,
        rwksTime: null,
        patrolDate: null,
        date: [],
        signerId: null,
        driverId: [],
        leaderId: [],
        patrolRoad: null,
        patrolNubId: null,
        structureTypes: []
        // roadList: [
        //   {
        //     relationId: "",
        //     roadType: "",
        //     roadTypeName: "",
        //     roadId: "",
        //     roadDesc: "",
        //     startDirection: "",
        //     endDirection: "",
        //     lxmcList: [],
        //   },
        // ],
      },
      setDisabled: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7; // 可选历史天、可选当前天、不可选未来天
          // return time.getTime() > Date.now() - 8.64e7;  // 可选历史天、不可选当前天、不可选未来天
          // return time.getTime() < Date.now() - 8.64e7;  // 不可选历史天、可选当前天、可选未来天
          // return time.getTime() < Date.now(); // 不可选历史天、不可选当前天、可选未来天
        },
      },
      rules: {
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        rwksTime: [{ required: true, message: "请选择", trigger: "change" }],
        rwjsTime: [{ required: true, message: "请选择", trigger: "change" }],
        qfrqTime: [{ required: true, message: "请选择", trigger: "change" }],
        patrolDate: [{ required: true, message: "请选择", trigger: "change" }],
        date: [{ required: true, message: "请选择日期", trigger: "blur" }],
        signerId: [{ required: true, message: "请选择", trigger: "change" }],
        driverId: [{ required: true, message: "请选择", trigger: "change" }],
        leaderId: [{ required: true, message: "请选择", trigger: "change" }],
        roadType: [{ required: true, message: "请选择", trigger: "change" }],
        patrolUserId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        // patrolRoad: [{ required: true, message: "请输入", trigger: "blur" }],
        patrolNubId: [{ required: true, message: "请选择", trigger: "change" }],
        structureTypes: [{ required: true, message: "请选择", trigger: "change" }],
        inspectionPrecautions: [{ required: true, message: "请输入", trigger: "blur" },],
        structureTypeContent: [{ required: true, message: "请输入", trigger: "blur" }],
      },
    };
  },
  created() {

    // 巡查司机获取
    // this.getxcsjData();
    this.getList();
    this.getPatrolTimesNameList();
    // this.getRoadListData()
    if (this.$route.query?.id) {
      this.edit = true;
      this.getEditData(this.$route.query?.id);
      return
    }
    this.getMainRoadInfoData();
    this.gettVehicleInfoList();
    this.getqfldData();
    this.getxcbzData();
    // 获取公司和部门
    this.getDptData();

    this.ruleForm.patrolType = 0

    // 专项巡查新增
    if (this.$route.query.type == 'ZX') {
      // 设置巡查趟次次数
      this.ruleForm.signNum = 1
      // 设置巡查日期
      this.ruleForm.patrolDate = moment(new Date()).format('YYYY-MM-DD')
      // 巡查开始时间和结束时间
      this.ruleForm.rwksTime = moment(new Date()).format('YYYY-MM-DD')
      this.ruleForm.rwjsTime = moment(new Date()).format('YYYY-MM-DD')
      // 巡查类型 0-常规巡查、1-机动巡查、2-专项巡查
      this.ruleForm.patrolType = 2
      // 禁止趟次名称选择
      this.isModify = true

    }

  },
  methods: {

    //部门 级联选择器
    handleChange(id) {
      if (this.$refs.cascader) {
        this.ruleForm.orgDesc = this.$refs.cascader.getCheckedNodes()[0]?.label
        this.$refs.cascader.dropDownVisible = false

        this.ruleForm.signerId = ''
        this.ruleForm.roadType = ''
        this.ruleForm.patrolUserId = ''
        this.ruleForm.patrolNubId = ''

        // 巡查路线
        this.getMainRoadInfoData(id)
        // 巡查车号
        this.gettVehicleInfoList(id)
        // 签发人列表
        this.getqfldData(id)
        // 巡查人员列表
        this.getxcbzData(id)
      }
    },


    dateChange(e) {
      if (e && !this.$route.query.id) {

        let currentTime = moment(new Date()).format('YYYY-MM-DD')
        let selectTime = moment(e).format('YYYY-MM-DD')
        this.ruleForm.signNum = ''
        currentTime == selectTime ? this.getPatrolTimesNameList() : this.getPatrolTimesNameList(e)

      }

    },

    //防点击
    __debounce() {
      if (this.debounce) {
        return
      }
      this.submitForm('queryForm')
    },

    detectionLentQfcs(e) {
      if (this.isModify) {
        return
      }
      let b = false;
      if (this.ruleForm.signNum != this.ruleForm.patrolTimesName.length) {
        this.$notify({
          title: '警告',
          message: `当前签发次数为${this.ruleForm.signNum},巡查趟次名称请选择满${this.ruleForm.signNum}个`,
          type: 'warning'
        });
        b = true;
      };
      return b;
    },
    setLentQfcs(e) {
      if (this.isModify) {
        return
      }
      if (this.ruleForm.signNum < e.length) {
        this.$notify({
          title: '警告',
          message: `当前签发次数为${this.ruleForm.signNum},巡查趟次名称只能选择${this.ruleForm.signNum}个`,
          type: 'warning'
        });
        this.ruleForm.patrolTimesName.pop();
      }
    },
    // 处理能选的趟次和不能选的趟次
    setQfcsNameList(ls) {
      const o = [
        {
          userId: 1,
          nickName: "第1趟次",
        },
        {
          userId: 2,
          nickName: "第2趟次",
        },
        {
          userId: 3,
          nickName: "第3趟次",
        },
        {
          userId: 4,
          nickName: "第4趟次",
        },
        {
          userId: 5,
          nickName: "第5趟次",
        },
        {
          userId: 6,
          nickName: "第6趟次",
        },
        {
          userId: 7,
          nickName: "第7趟次",
        },
      ];
      o.forEach((item) => {
        ls.forEach((row) => {
          if (item.nickName == row) {
            item.disabled = true;
          }
        });
      });
      this.qfcsNameList = o;

      if (this.$route.query.type == 'ZX') {
        // 过滤掉不可选的趟次 默认选择过滤后的第一项
        this.ruleForm.patrolTimesName = this.qfcsNameList.filter(t => !t.disabled).length > 0 ? [this.qfcsNameList.filter(t => !t.disabled)[0].nickName] : [this.qfcsNameList[0].nickName]
      }

    },
    async getPatrolTimesNameList(date = '') {
      // const user = this.$store.getters.userInfo;
      const { data } = await reqPatrolTimesNameList({ date });
      const ls = data || [];
      this.setQfcsNameList(ls);
    },
    // 巡查路线
    async getMainRoadInfoData(id) {
      const user = this.$store.getters.userInfo;
      // const res = await getMainRoadInfoList({ orgId: user.dept.deptId });
      const res = await getMainRoadInfoList({ orgId: id || user.dept.deptId })
      this.lxList = res.rows;
    },
    // 巡查车号
    async gettVehicleInfoList(orgId) {
      const user = this.$store.getters.userInfo;
      // const res = await gettVehicleInfo({ orgId: user.dept.deptId });
      const res = await gettVehicleInfo({ vehicleClass: "1", orgId: orgId || user.dept.deptId })
      this.cllist = res.rows.filter(t => t.dutyStatus != 1);
    },
    async getRoadListData() {
      const user = this.$store.getters.userInfo;
      const res = await getRoadList({ orgId: user.deptId });
      this.ldList = res.data;
    },
    async setLXMC(id) {
      const user = this.$store.getters.userInfo;
      // this.ruleForm.roadList[this.roadIndex].roadId = '';
      // this.ruleForm.roadList[this.roadIndex].startDirection = '';
      // this.ruleForm.roadList[this.roadIndex].endDirection = '';
      // const res = await reqMainRoadInfoList({ roadType: id, orgId: user.deptId });
      // this.ruleForm.roadList[this.roadIndex].lxmcList = res;
      // for (let i = 0; i < this.deptList.length; i++) {
      //   if (this.deptList[i].id == id) {
      //     this.ruleForm.roadList[this.roadIndex].roadTypeName = this.deptList[i].label;
      //     break;
      //   }
      // };
    },
    setLXMCName(id) {
      // let ls = this.ruleForm.roadList[this.roadIndex].lxmcList;
      // for (let i = 0; i < ls.length; i++) {
      //   if (ls[i].roadId == id) {
      //     this.ruleForm.roadList[this.roadIndex].roadDesc = ls[i].roadDesc;
      //     break;
      //   }
      // };
    },
    setIndex(i) {
      this.roadIndex = i;
    },
    addNode() {
      // this.ruleForm.roadList.push({
      //   relationId: "",
      //   roadType: "",
      //   roadTypeName: "",
      //   roadId: "",
      //   roadDesc: "",
      //   startDirection: "",
      //   endDirection: "",
      //   lxmcList: [],
      // });
    },
    removeNode(item) {
      // if (this.ruleForm.roadList.length == 1) return;
      // var index = this.ruleForm.roadList.indexOf(item);
      // if (index !== -1) {
      //   this.ruleForm.roadList.splice(index, 1);
      // }
    },
    getList() {
      this.loading = true;
      reqRoadTypeTreeList({}).then((res) => {
        this.deptList = res.data[0].children;
      });
    },
    // 获取数据回显
    async getEditData(id) {
      this.isModify = true
      const res = await gettReportRoadInfo(id);

      // 巡查路线
      this.getMainRoadInfoData(res.data.orgId)
      // 巡查车号
      this.gettVehicleInfoList(res.data.orgId)
      // 签发人列表
      this.getqfldData(res.data.orgId)
      // 巡查人员列表
      this.getxcbzData(res.data.orgId)
      // 获取公司和部门
      this.getDptData(res.data.companyId);

      // console.log(res.data);
      // const ls = res.data.info.roadList;
      // for (let i = 0; i < ls.length; i++) {
      //   ls[i].lxmcList = await reqMainRoadInfoList({ roadType: ls[i].roadType });
      // };
      if (res.data.patrolTimesName) {
        res.data.patrolTimesName = res.data.patrolTimesName.split(",");
        let o = this.qfcsNameList;
        let ls = res.data.patrolTimesName;
        o.forEach((item) => {
          ls.forEach((row) => {
            if (item.nickName == row) {
              item.disabled = false;
            }
          });
        });
        this.qfcsNameList = o;
      }
      // 
      if (res.data.patrolUserId) {
        res.data.patrolUserId = res.data.patrolUserId.split(",");
        for (let i = 0; i < res.data.patrolUserId.length; i++) {
          res.data.patrolUserId[i] = Number(res.data.patrolUserId[i]);
        }
      }

      if (res.data.leaderId) {
        res.data.leaderId = res.data.leaderId.split(",");
        for (let i = 0; i < res.data.leaderId.length; i++) {
          res.data.leaderId[i] = Number(res.data.leaderId[i]);
        }
      }
      if (res.data.driverId) {
        res.data.driverId = res.data.driverId.split(",");
        for (let i = 0; i < res.data.driverId.length; i++) {
          res.data.driverId[i] = Number(res.data.driverId[i]);
        }
      }
      setTimeout(() => {
        this.ruleForm = { ...res.data };
        console.log(this.ruleForm.roadList);
        this.ruleForm.roadType = this.ruleForm.roadList.map((e) => e.roadId);
        // this.ruleForm.date = [res.data.info.rwksTime, res.data.info.rwjsTime];
        this.ruleForm.signerId = Number(this.ruleForm.signerId);
      }, 500);
    },
    async getDptData(id) {
      const user = this.$store.getters.userInfo;

      // 获取公司列表
      // const res = await getDeptList({ parentId: 100, status: 0 });
      // this.depList = res.data;
      // 获取部门列表
      const res1 = await getDepartmentTree({ ancestors: id || user.companyId, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;

      // 通过修改进来的就不取当前账号的默认公司和部门
      if (this.$route.query.id) {
        return
      }

      this.ruleForm.companyId = user.companyId;
      this.ruleForm.companyDesc = user.companyName;
      // this.ruleForm.companyDesc = res.data.filter(
      //   (e) => e.deptId == user.companyId
      // )[0].deptName;
      this.ruleForm.orgId = user.dept.deptId;
      this.ruleForm.orgDesc = user.dept.deptName;
    },

    // 签发人列表
    async getqfldData(id) {
      const res = await getUserList({
        pageNum: 1,
        pageSize: 100,
        secondDeptId: id || this.$store.getters.userInfo.dept.deptId,
        isFilter: false

        // roleKey: "qfld",
      });
      this.qfldList = res.rows;
    },
    // 巡查人员列表
    async getxcbzData(id) {
      const user = this.$store.getters.userInfo;
      const res = await getUserList({
        pageNum: 1,
        pageSize: 100,
        // roleKey: "lwxc",
        roleKeyStr: "lwxc,xcbz",
        deptId: id || user.dept.deptId,
      });
      this.xcbzList = res.rows.filter(t => t.workStatus != 1);
    },
    // 巡查司机列表
    async getxcsjData() {
      const res = await getUserList({
        pageNum: 1,
        pageSize: 100,
      });
      this.xcsjList = res.rows.filter(t => t.workStatus != 1);
    },
    setEmpty() {
      this.ruleForm.patrolTimesName = [];
    },
    submitForm(formName) {
      this.debounce = true

      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          let bool = this.detectionLentQfcs();
          if (bool) return
          // 
          const param = { ...this.ruleForm };
          param.roadList = this.lxList.filter((e) =>
            param.roadType.includes(e.id)
          );
          param.roadList = param.roadList.map(t => {
            t.roadId = t.id
            return t
          })
          // param.leader = this.xcbzList.filter(e => e.userId == param.leaderId)[0]?.nickName
          // param.driver = this.xcsjList.filter(e => e.userId == param.driverId)[0]?.nickName
          // let leaderName = [];
          // this.xcbzList.forEach((item) => {
          //   param.leaderId.forEach((item2) => {
          //     if (item.userId == item2) {
          //       leaderName.push(item.nickName);
          //     }
          //   });
          // });
          // param.leader = leaderName.join(",");
          let patrolUserName = [];
          this.xcbzList.forEach((item) => {
            param.patrolUserId.forEach((item2) => {
              if (item.userId == item2) {
                patrolUserName.push(item.nickName);
              }
            });
          });
          param.patrolUserName = patrolUserName.join(",");
          // let driverName = [];
          // this.xcbzList.forEach((item) => {
          //   param.driverId.forEach((item2) => {
          //     if (item.userId == item2) {
          //       driverName.push(item.nickName);
          //     }
          //   });
          // });
          // param.driver = driverName.join(",");
          // param.companyDesc = this.depList.filter(
          //   (e) => e.deptId == param.companyId
          // )[0]?.deptName;
          param.signer = this.qfldList.filter(
            (e) => e.userId == param.signerId
          )[0]?.nickName;
          param.patrolNub = this.cllist.filter(
            (e) => e.id == param.patrolNubId
          )[0]?.vehicleNo;
          // param.rwksTime = moment(param.date[0]).format("YYYY-MM-DD");
          // param.rwjsTime = moment(param.date[1]).format("YYYY-MM-DD");
          // param.leaderId = param.driverId.join(",");
          // param.driverId = param.driverId.join(",");
          param.patrolUserId = param.patrolUserId.join(",");
          param.patrolTimesName = param.patrolTimesName.join(",");

          if (this.$route.query.type=='ZX') {
            // 构建物集合
            param.structureTypes = param.structureTypes.join(",");
          }else {
            delete param.structureTypes
          }

          delete param.roadType
          delete param.date

          setTimeout(() => {
            this.debounce = false
          }, 1000);
          let res = "";
          if (this.edit) {
            res = await editReportInfo(param);
          } else {
            res = await addReportInfo(param);
          }
          if (res.code == 200) {
            this.$message.success(
              this.edit ? "巡查任务编辑成功!" : "巡查任务创建成功!"
            );
            // this.$router.push({
            //   path:"roadSecurityList"
            // })
            this.resetForm("queryForm");
          }
        } else {
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      // if (this.edit) {
      this.$router.go(-1);
      // }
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



<style lang="scss" scoped>
.w_w.el-input.el-input--medium.is-disabled ::v-deep input {
  width: 217px;
}

.app-container {
  background-color: #ecf0f4;

  .basic-information,
  .patrol-information {
    background-color: #fff;
    margin-bottom: 25px;

    .title {
      width: 108px;
      height: 32px;
      line-height: 32px;
      background: #FDEAE3;
      border-radius: 4px;
      text-align: center;
      border-bottom-right-radius: 999px;
      margin-bottom: 15px;
      position: relative;

      &::after {
        display: block;
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 40%;
        background-color: #FF7800;
      }
    }
  }

  .patrol-information {
    .title {
      width: 156px;
    }
  }

  .btn-group {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>