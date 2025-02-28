<template>
  <div class="app-container">
    <el-dialog title="车辆信息" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="9">
            <el-form-item label="车辆分类：" prop="vehicleClass">
              <el-select v-model="ruleForm.vehicleClass" clearable placeholder="请选择" @change="vehicleClassChange">
                <el-option v-for="item in CLFLList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="车牌号码：" prop="vehicleNo">
              <el-input v-model="ruleForm.vehicleNo" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="所属部门：" prop="orgId">
              <!-- <el-select
                v-model="ruleForm.orgId"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in DWList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select> -->
              <el-cascader popper-class="cascader" style="color: #000;" ref="cascader" @change="handleChange"
                :options="DWList" :props="{ value: 'id', checkStrictly: true }" :placeholder="pleasett"
                :show-all-levels="false" expand-trigger="hover"></el-cascader>
            </el-form-item></el-col>
          <!-- <el-col :span="9">
            <el-form-item label="购置/调拨日期：" prop="purchaseDate">
              <el-date-picker
                class="width100"
                v-model="ruleForm.purchaseDate"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm"
                placeholder="请选择"
              /> </el-form-item
          ></el-col> -->
          <el-col :span="9">
            <el-form-item label="购置/调拨日期：" prop="purchaseDate">
              <el-date-picker class="width100" v-model="ruleForm.purchaseDate" value-format="yyyy-MM-dd"
                placeholder="请选择" /> </el-form-item></el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="使用状态：" prop="useType">
              <el-select v-model="ruleForm.useType" clearable placeholder="请选择">
                <el-option v-for="item in SYZTList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option> </el-select></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="保险配置：" prop="insuranceInfo">
              <el-input v-model="ruleForm.insuranceInfo" placeholder="请输入" /></el-form-item></el-col>
        </el-row>
        <el-row>
          <!-- <el-col :span="9">
            <el-form-item label="到险日期：" prop="endLineDate">
              <el-date-picker
                v-model="ruleForm.endLineDate"
                type="datetime"
                placeholder="请选择"
                value-format="yyyy-MM-dd HH:mm" /></el-form-item
          ></el-col> -->

          <el-col :span="9">
            <el-form-item label="到险日期：" prop="endLineDate">
              <el-date-picker v-model="ruleForm.endLineDate" placeholder="请选择"
                value-format="yyyy-MM-dd" /></el-form-item></el-col>

          <el-col :span="9">
            <el-form-item label="车辆类型：" prop="vehicleType">
              <el-select @focus="vehicleTypeFocus" v-model="ruleForm.vehicleType" clearable placeholder="请选择">
                <el-option v-show="item.remark == remark || !item.remark" v-for="item in cllxList" :key="item.dictValue"
                  :label="item.dictLabel" :value="item.dictValue"></el-option> </el-select></el-form-item></el-col>
        </el-row>
        <el-row v-if="ruleForm.vehicleClass == 2">
          <el-col :span="9">
            <el-form-item label="车辆品牌：" prop="vehicleBrand">
              <el-input v-model="ruleForm.vehicleBrand" /></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="核定载人：" prop="approvedManned">
              <el-input v-model="ruleForm.approvedManned" /></el-form-item></el-col>
        </el-row>
        <el-row v-if="ruleForm.vehicleClass == 2">
          <el-col :span="9">
            <el-form-item label="大架号码：" prop="frameNumber">
              <el-input v-model="ruleForm.frameNumber" /></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="总质量：" prop="totalMass">
              <el-input v-model="ruleForm.totalMass">
                <template slot="append">KG</template>
              </el-input>
            </el-form-item></el-col>
        </el-row>
        <el-row v-if="ruleForm.vehicleClass == 2">
          <el-col :span="9">
            <el-form-item label="发动机号码：" prop="engineNo">
              <el-input v-model="ruleForm.engineNo" /></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="车身长：" prop="vehicleLength">
              <el-input v-model="ruleForm.vehicleLength">
                <template slot="append">mm</template>
              </el-input>
            </el-form-item></el-col>
        </el-row>
        <el-row v-if="ruleForm.vehicleClass == 2">
          <el-col :span="9">
            <el-form-item label="车身宽：" prop="vehicleWidth">
              <el-input v-model="ruleForm.vehicleWidth" /></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="车身高：" prop="vehicleHeight">
              <el-input v-model="ruleForm.vehicleHeight">
                <template slot="append">mm</template>
              </el-input>
            </el-form-item></el-col>
        </el-row>
        <el-row>
          <el-col :span="9">

            <el-form-item label="能源类型：" prop="energy_type">
              <el-select v-model="ruleForm.energyType" clearable placeholder="请选择">
                <el-option v-for="item in nylxList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option> </el-select></el-form-item></el-col>
          <el-col :span="9">
            <el-form-item label="车辆编号：" prop="vehicleNumber">
              <el-input v-model="ruleForm.vehicleNumber" /> </el-form-item></el-col>

        </el-row>


        <el-row v-if="ruleForm.vehicleClass == 2">
          <el-col :span="9">
            <el-form-item label="车辆电瓶电压：" prop="vehicleBatteryVoltage">
              <el-select v-model="ruleForm.vehicleBatteryVoltage" clearable placeholder="请选择">
                <el-option v-for="item in vehicleBatteryVoltageList" :key="item.id" :label="item.label"
                  :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="原值（元）：" prop="vehiclePrice">
              <el-input v-model="ruleForm.vehiclePrice">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row v-if="ruleForm.vehicleClass == 2">
          <el-col :span="9">
            <el-form-item label="所属清障部门驻地：" prop="deptLocation">
              <el-input v-model="ruleForm.deptLocation">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="车辆停放地：" prop="vehicleParkingArea">
              <el-input v-model="ruleForm.vehicleParkingArea">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="ruleForm.vehicleClass == 2">
          <!-- <el-col :span="9">
            <el-form-item label="现有里程：" prop="publishedMileage">
              <el-input v-model="ruleForm.publishedMileage">
                <template slot="append">KM</template>
              </el-input>
            </el-form-item></el-col> -->
          <el-col :span="9">
            <el-form-item label="轴数：" prop="axesNumber">
              <el-input v-model="ruleForm.axesNumber">

              </el-input>
            </el-form-item></el-col>
        </el-row>



        <el-row v-hasPermi="['organizationManagement:vehicle:positioning']">
          <el-col :span="9">
            <el-form-item label="是否安装定位：" prop="isInstallDevice">
              <el-select v-model="ruleForm.isInstallDevice" clearable placeholder="请选择">
                <el-option v-for="item in DeviceSelect" :key="item.id" :label="item.label" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="是否安装云台：" prop="isInstallCamera">
              <el-select v-model="ruleForm.isInstallCamera" clearable placeholder="请选择">
                <el-option v-for="item in DeviceSelect" :key="item.id" :label="item.label" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>


        <el-row>
          <el-col :span="9">
            <el-form-item label="现有里程：" prop="publishedMileage">
              <el-input v-model="ruleForm.publishedMileage">
                <template slot="append">KM</template>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="设备平台：" prop="devicePlatform">
              <el-select :disabled="!hasDevicePlatform" v-model="ruleForm.devicePlatform" placeholder="请选择设备平台"
                clearable>
                <el-option v-for="dict in dict.type.vehicle_device_platform" :key="dict.value" :label="dict.label"
                  :value="dict.value" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row v-if="ruleForm.devicePlatform == 1 || ruleForm.devicePlatform == 3">
          <el-col :span="9">
            <el-form-item label="车载平台编号：" prop="vehicleIndexCode">
              <el-input v-model="ruleForm.vehicleIndexCode" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-form-item label="照片：" prop="vehiclePic">
            <upload v-model="ruleForm.vehiclePic" :filesList="filesList" :objParams="{ atmLimit: 1 }"
              @returnRes="_returnRes" @returnResDel="_returnResDel" />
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
    </el-dialog>
  </div>
</template>

<script>
import {
  reqTVehicleInfoInfo,
  reqTVehicleInfoAdd,
} from "@/api/organizationManagement";
import {
  getDeptList,
  getDictList,
  getSystemDeptList,
  getSystemDeptLists,
} from "@/api/common.js";
import upload from "@/components/upload/upload";
import { TreeSelfDept } from "@/api/system/dept";

export default {
  dicts: ['vehicle_device_platform'],
  components: { upload },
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
        let user = this.$store.state.user.userInfo
        this.crow = newName;
        console.log(newName);
        this.ruleForm.companyId = newName.deptId || user.companyId;
        this.initData(newName);
      },
      immediate: true,
    },
  },
  data() {
    return {
      pleasett: '请选择',
      // 用来区分车辆类型是哪种
      remark: "",
      isShowLoading: false,
      isShow: this.show,
      reqUrl: "add",
      DWList: [],
      CLFLList: [],
      SYZTList: [],
      cllxList: [],
      depList: [],
      nylxList: [],
      crow: {},
      ruleForm: {
        vehicleIndexCode:'',
        devicePlatform:'',
        isInstallDevice: "2",
        isInstallCamera: "2",
        companyId: "",
        orgId: "",
        orgDesc: "",
        companyDesc: "",
        engineNo: "",
        useType: "",
        vehicleNo: "",
        vehicleClass: "",
        insuranceInfo: "",
        purchaseDate: "",
        frameNumber: "",
        endLineDate: "",
        vehicleBrand: "",
        vehicleType: "",
        energyType: "",
        approvedManned: "",
        technicalLevel: "",
        vehicleWidth: "",
        totalMass: "",
        vehicleHeight: "",
        vehicleLength: "",
        publishedMileage: "",
        vehicleNumber: "",
        remark: "",

        axesNumber: '',
        vehicleBatteryVoltage: '',
        vehiclePrice: '',
        deptLocation: '',
        vehicleParkingArea: '',
      },
      // -------------
      // 设备和云台选择器
      DeviceSelect: [
        {
          label: '否',
          id: "2"
        },
        {
          label: '是',
          id: "1"
        },
      ],
      filesList: [],
      imgsList: [],

      rules: {
        vehicleClass: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        endLineDate: [{ required: true, message: "请选择", trigger: "change" }],
        isInstallDevice: [{ required: true, message: "请选择", trigger: "change" }],
        isInstallCamera: [{ required: true, message: "请选择", trigger: "change" }],
        useType: [{ required: true, message: "请选择", trigger: "change" }],
        vehicleType: [{ required: true, message: "请选择", trigger: "change" }],
        purchaseDate: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        insuranceInfo: [{ required: true, message: "请输入", trigger: "blur" }],
        vehicleNo: [{ required: true, message: "请输入", trigger: "blur" }],
      },

      vehicleBatteryVoltageList: [
        {
          label: '12V',
          id: '12V'
        },
        {
          label: '24V',
          id: '24V'
        }
      ],

      // 是否有设备平台修改权限
      hasDevicePlatform: false,
    };
  },
  created() {
    // this.getData();
  },

  mounted() {

    this.$store.getters.permissions.map(t => {
      if (['*', '*:*:*', 'organizationManagement:vehicle:devicePlatform'].includes(t)) {
        this.hasDevicePlatform = true
      }
    })


  },

  methods: {

    // 级联选择器
    handleChange(id) {
      this.ruleForm.orgId = id[id.length - 1];
      // console.log(this.ruleForm.orgId);
      if (this.$refs.cascader.getCheckedNodes()[0]?.data.label) {
        this.ruleForm.orgDesc = this.$refs.cascader.getCheckedNodes()[0].data.label //获取联级选择器的label值
      }

      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }

      // console.log(this.$refs.cascader);
    },

    vehicleTypeFocus() {
      if (!this.ruleForm.vehicleClass) {
        this.$message({
          message: "请先选择车辆分类",
          type: "warning",
        });
      }
    },

    // 车辆分类下拉事件
    vehicleClassChange(v) {
      // console.log(v);
      this.remark = v == 1 ? "巡查车辆" : "清障车辆";
    },

    async initData(crow) {
      const res = await getDictList({ dictType: "vehicle_class" });
      this.CLFLList = res.rows;
      const res2 = await getDictList({ dictType: "vehicle_use_type" });
      this.SYZTList = res2.rows;
      const res3 = await getDictList({ dictType: "vehicle_type_v1" });
      this.cllxList = res3.rows;
      const res4 = await getDictList({ dictType: "energy_type" });
      this.nylxList = res4.rows;
      // const res1 = await getDeptList({
      //   parentId: "",
      //   ancestors: crow.deptId,
      //   status: 0,
      //   type: "101",
      // });
      // console.log(this.crow.deptId);
      const res1 = await TreeSelfDept(crow.deptId || this.crow.deptId);
      this.DWList = res1.data;
      // console.log(this.DWList);
      const res5 = await getDeptList({ parentId: 100, status: 0 });
      this.depList = res5.data;
    },
    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList.push(obj);

      if (this.imgsList.length != 0)
        this.ruleForm.vehiclePic = this.imgsList[0].fileUrl;


      // console.log(this.ruleForm.vehiclePic);


    },

    _returnResDel(items) {
      this.filesList = []
      this.imgsList = [];
      this.ruleForm.vehiclePic = ''
    },
    submitForm(formName) {
      let mod = this.reqUrl == "add" ? "post" : "put";


      // this.ruleForm.orgId && this.handleChange(this.ruleForm.orgId);

      if (this.ruleForm.orgId) {
        // this.ruleForm.orgId = this.ruleForm.orgId[0] || this.ruleForm.orgId;
        if (this.$refs.cascader.getCheckedNodes()[0]?.data.label) {
          this.ruleForm.orgDesc = this.$refs.cascader.getCheckedNodes()[0].data.label //获取联级选择器的label值
        }
      }



      for (let i = 0; i < this.depList.length; i++) {
        if (this.depList[i].deptId == this.ruleForm.companyId) {
          this.ruleForm.companyDesc = this.depList[i].deptName;
          break;
        }
      }
      // for (let i = 0; i < this.DWList.length; i++) {
      //   if (this.DWList[i].deptId == this.ruleForm.orgId) {
      //     this.ruleForm.orgDesc = this.DWList[i].deptName;
      //     break;
      //   }
      // }
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.isShowLoading) return;
          this.isShowLoading = true;

          reqTVehicleInfoAdd(this.ruleForm, this.reqUrl, mod)
            .then((res) => {
              // console.log({
              //   res: res,
              // });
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
      this.ruleForm.energyType = undefined;
      this.pleasett = '请选择'
      this.filesList = [];
      this.imgsList = [];
      this.$refs[formName].resetFields();


      this.$refs.cascader.$refs.panel.checkedValue = []; // 清空选中值

      this.$refs.cascader.$refs.panel.clearCheckedNodes(); // 清空级联选择器选中状态

      this.$refs.cascader.$refs.panel.activePath = []; // 清除高亮
    },
    setUrl(v) {
      this.reqUrl = v;
    },
    async getInfo(id) {
      this.isShow = true;
      const res = await reqTVehicleInfoInfo(id);
      if (res.data.vehicleType)
        res.data.vehicleType = res.data.vehicleType + "";
      if (res.data.energyType) res.data.energyType = res.data.energyType + "";

      this.ruleForm = res.data;
      // console.log(res);
      this.ruleForm.useType = this.ruleForm.useType + "";
      this.ruleForm.vehicleClass = this.ruleForm.vehicleClass + "";
      this.pleasett = this.ruleForm.orgDesc

      // console.log(this.$refs.cascader);
      this.$refs.cascader.checkedValue = [this.ruleForm.orgId]
      this.vehicleClassChange(this.ruleForm.vehicleClass)
      const res3 = await getDictList({ dictType: "vehicle_type_v1" });
      this.cllxList = res3.rows;
      // console.log(this.cllxList);
      // this.DWList = [
      //   {
      //     deptId:this.ruleForm.orgId,
      //     deptName: this.ruleForm.orgDesc,
      //   },
      // ];

      const ig = res.data,
        ls = [],
        ls2 = [];
      if (!ig.vehiclePic) {
        this.imgsList = [];
        this.filesList = [];
        this.ruleForm.vehiclePic = ''
        return;
      }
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
      obj.name = ig.vehiclePic;
      obj.url = process.env.VUE_APP_BASE_API + ig.vehiclePic;

      obj.response.data.name = ig.vehiclePic;
      obj.response.data.url = process.env.VUE_APP_BASE_API + ig.vehiclePic;

      row.fileUrl = ig.vehiclePic;
      ls.push(obj);
      this.imgsList.push(row);
      this.filesList = ls;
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
.demo-ruleForm {
  max-height: 700px;
  overflow-y: auto;

  ::v-deep.el-input__inner::placeholder {
    color: rgba(0, 0, 0) !important;
  }
}
</style>
