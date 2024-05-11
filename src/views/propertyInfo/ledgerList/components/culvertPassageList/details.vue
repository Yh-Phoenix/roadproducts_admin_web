<template>
  <div class="app-container">
    <el-dialog title="涵洞通道" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        :disabled="!isBtn">


        <div class="card">

          <div class="title">
            基础信息
          </div>
          <!-- <el-row>
            <el-col :span="9">
              <el-form-item label="路线名称：" prop="roadDesc">
                <el-select v-model="ruleForm.roadDesc" clearable placeholder="请选择" @change="setInitPage">
                  <el-option v-for="(item, index) in roadList" :key="index" :label="item.roadDesc"
                    :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
             <el-col :span="9"> -->
          <!-- <el-form-item label="方向：" prop="bridgeDirection">
              <el-select
                v-model="ruleForm.bridgeDirection"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in upAndDownList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item> -->
          <!-- </el-col> -->
          <!-- </el-row>  -->

          <el-row>
            <el-col :span="9">
              <el-form-item label="路线名称：" prop="roadDesc">
                <el-select v-model="ruleForm.roadDesc" clearable placeholder="请选择" @change="setInitPage">
                  <el-option v-for="(item, index) in roadList" :key="index" :label="item.roadDesc"
                    :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="路线编码：">
                <el-input v-model="ruleForm.roadCode" disabled></el-input>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="12">
              <el-form-item label="技术等级：">
                <el-select v-model="ruleForm.technicalLevel" clearable placeholder="请选择" disabled>
                  <el-option v-for="item in stateList" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
                </el-select> </el-form-item></el-col> -->
          </el-row>
          <el-row>
            <el-col :span="9">
              <el-form-item label="单位名称：" prop="companyId">
                <el-select v-model="ruleForm.companyId" clearable placeholder="请选择" @change="setZDID">
                  <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>
                <!-- <el-input disabled v-model="ruleForm.companyDesc"></el-input> -->

              </el-form-item>
            </el-col>
            <!-- <el-col :span="9">
              <el-form-item label="路产保护中队：" prop="orgId">
                <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="culvertPassageCascader"
                  :key="cascaderKey" :options="DWList" @change="handleChange"
                  :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader> -->
                <!-- <el-select v-model="ruleForm.orgDesc" clearable placeholder="请选择" disabled>
                  <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>  -->
                <!-- <el-input disabled v-model="ruleForm.orgDesc"></el-input> -->
              <!-- </el-form-item></el-col> -->
          </el-row>
        </div>

        <el-collapse v-model="activeNames">

          <div class="card">

            <div class="title">
              涵洞信息
            </div>
            <!-- <el-collapse-item title="涵洞信息" name="1"> -->
            <el-row>
              <el-col :span="9">
                <el-form-item label="涵洞编码：" prop="culvertCode">
                  <el-input placeholder="请输入" v-model="ruleForm.culvertCode" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="中心桩号：" prop="">
                  <el-row>
                    <el-col :span="12">
                      <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.lineKmLevel">
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.lineMLevel">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item></el-col>
            </el-row>

            <el-row>
              <el-col :span="9">
                <el-form-item label="涵洞类型：" prop="culvertTypeId">
                  <el-select v-model="ruleForm.culvertTypeId" placeholder="请选择">
                    <el-option v-for="item in culvertTypeList" :key="item.dictValue" :label="item.dictLabel"
                      :value="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="位置类型：" prop="locationTypeId">
                  <el-select v-model="ruleForm.locationTypeId" clearable placeholder="请选择" @change="changeLocationTypeId">
                    <el-option v-for="item in WZLXList" :key="item.dictValue" :label="item.dictLabel"
                      :value="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="所属互通：" prop="interFlowId">
                  <el-select v-model="ruleForm.interFlowId" placeholder="请选择" @focus="showrampDesc2"
                    @change="changeInterFlowDesc">
                    <el-option :label="item.interFlowDesc" :value="item.id" v-for="item in interFlowDescList"
                      :key="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="匝道名称（方向）：" prop="rampId">
                  <el-select v-model="ruleForm.rampId" placeholder="请选择" @change="changeRampDesc" @focus="showrampDesc">
                    <el-option :label="item.rampCode + item.rampDesc" :value="item.rampId" v-for="item in rampDescList"
                      :key="item.rampId"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="交叉方式：" prop="crossTypeId">
                  <el-select v-model="ruleForm.crossTypeId" placeholder="请选择">
                    <el-option :label="item.dictLabel" :value="item.dictValue" v-for="item in crossTypeList"
                      :key="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="涵洞跨径：" prop="culvertSpan">
                  <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入内容"
                    v-model="ruleForm.culvertSpan">
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="涵洞净高：" prop="culvertHeight">
                  <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入"
                    v-model="ruleForm.culvertHeight" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="涵洞长度：" prop="culvertLength">
                  <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入内容"
                    v-model="ruleForm.culvertLength">
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <!-- </el-collapse-item> -->

          </div>


          <div class="card">

            <div class="title">
              其他
            </div>
            <!-- <el-collapse-item title="其他" name="2"> -->
            <!-- <el-row>
              <el-col :span="9">
                <el-form-item label="地理位置：" prop="locationDesc">
                  <el-select
                    v-model="ruleForm.locationDesc"
                    placeholder="请选择"
                  >
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in locationDescList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row> -->
            <el-row>
              <el-form-item label="照片：" prop="pic">
                <!-- <upload v-model="ruleForm.picCulvert" :filesList="filesList" :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes" @returnResDel="_returnResDel" /> -->
                <upload v-model="ruleForm.pic" :filesList="filesList" @returnRes="_returnRes"
                  @returnResDel="_returnResDel" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="拍摄时间：" prop="picTime">
                  <el-date-picker v-model="ruleForm.picTime" type="date" value-format="yyyy-MM-dd"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-form-item label="备注：" prop="remark">
                <el-input type="textarea" v-model="ruleForm.remark"></el-input>
              </el-form-item>
            </el-row>
            <!-- </el-collapse-item> -->
          </div>

        </el-collapse>

        <el-form-item v-if="isBtn" style="margin-top: 40px">
          <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import { getDeptList, getDictList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
import {
  reqRoadCulvertInfoAdd,
  reqRoadTypeList,
  reqRoadCulvertInfoInfo,
  reqMainLineRampDownList,
  reqMainLineRampList,
} from "@/api/propertyInfo";
import upload from "@/components/upload/upload";
export default {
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
        // console.log(newName);
        this.ruleForm.relationId = newName.relationId;
      },
      immediate: true,
    },
  },
  data() {
    return {
      // 是否显示公司和中队默认选择
      isShowInformation: true,
      cascaderKey: 0,
      isBtn: true,
      isShowLoading: false,
      isShow: this.show,
      reqUrl: "add",
      stateList: [],
      depList: [],
      DWList: [],
      roadList: [],
      activeNames: ["1", "2"],
      ruleForm: {
        relationId: "",
        orgId: "",
        orgDesc: "",
        companyId: "",
        companyDesc: "",
        roadId: "",
        roadCode: "",
        roadDesc: "",
        technicalLevel: "",
        bridgeDirection: "",
        rampDir: "",
        rampName: "",
        // ------------------
        culvertCode: "",
        picCulvert: "",
        culvertTypeId: "",
        rampId: "",
        locationTypeId: "",
        locationTypeDesc: '',
        crossTypeId: "",
        culvertLength: "",
        culvertSpan: "",
        culvertHeight: "",
        picTime: "",
        pic: '',
        bridgeDesc: "",
        bridgeCode: "",
        startLineKmLevel: "",
        startLineMLevel: "",
        endLineKmLevel: "",
        endLineMLevel: "",
        lineKmLevel: "",
        lineMLevel: "",
        picSecond: "",
        picFirst: "",
        totalCost: "",
        openingCrossDate: "",
        buildEndDate: "",
        supervisionOrgDesc: "",
        buildStartDate: "",
        builderOrgDesc: "",
        buildOrgDesc: "",
        designOrgDesc: "",
        approachesLength: "",
        isInterChangeId: "",
        crossingFeatureDesc: "",
        crossingFeatureTypeId: "",
        designLoadId: "",
        bridgeDownHeight: "",
        bridgeWidth: "",
        bridgeLength: "",
        functionType: "",
        spanLengthTypeId: "",
        pickFirstTime: "",
        pickSecondTime: "",
        remark: "",
      },

      locationDescList: [],
      crossTypeList: [],
      rampDescList: [],
      interFlowDescList: [],
      culvertTypeList: [],
      upAndDownList: [],
      WZLXList: [],
      // -------------
      filesList: [],
      imgsList: [],
      rules: {
        bridgeDirection: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        pic: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        roadId: [{ required: true, message: "请选择", trigger: "change" }],
        picSecond: [{ required: true, message: "请选择", trigger: "change" }],
        picFirst: [{ required: true, message: "请选择", trigger: "change" }],
        upAndDownDirectionId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        isSeparateTunnelId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        tunnelLengthTypeId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        spanLengthTypeId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        technicalLevel: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        bridgeDesc: [{ required: true, message: "请填写", trigger: "blur" }],
        bridgeLength: [{ required: true, message: "请填写", trigger: "blur" }],
        bridgeWidth: [{ required: true, message: "请填写", trigger: "blur" }],
        linkWidth: [{ required: true, message: "请填写", trigger: "blur" }],
        linkLength: [{ required: true, message: "请填写", trigger: "blur" }],
        lineKmLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        interFlowDesc: [{ required: true, message: "请填写", trigger: "blur" }],
        startLocationDesc: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        tollStationDesc: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        endDirection: [{ required: true, message: "请填写", trigger: "blur" }],
        tunnelDec: [{ required: true, message: "请填写", trigger: "blur" }],
        startDirection: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        endLineKmLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        startLineKmLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        roadCode: [{ required: true, message: "请选择", trigger: "change" }],
        roadDesc: [{ required: true, message: "请选择", trigger: "change" }],
        endLocationDesc: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        startDirection: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        mainRoadDistance: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    this.INITDATA();
    this.getData();
    this.getstateList();
  },
  methods: {

    // 级联选择器
    handleChange(id) {
      if (this.$refs.culvertPassageCascader) {
        this.ruleForm.orgDesc = this.$refs.culvertPassageCascader.getCheckedNodes()[0]?.data.label //获取联级选择器的label值
        this.$refs.culvertPassageCascader.dropDownVisible = false
      }
    },

    //校验桩号方法
    checkLineLevel() {
      let t = this.ruleForm
      // 起点桩号验证
      if (t.startLineKmLevel || t.startLineMLevel) {
        let flag = false
        if (t.startLineKmLevel && t.startLineMLevel) {
          flag = true
        }

        if (!flag) {
          this.$message({
            message: "请填写完整的起点桩号",
            type: "warning",
          });
          return flag
        }

      }

      // 终点桩号验证
      if (t.endLineKmLevel || t.endLineMLevel) {
        let flag2 = false
        if (t.endLineKmLevel && t.endLineMLevel) {
          flag2 = true
        }

        if (!flag2) {
          this.$message({
            message: "请填写完整的终点桩号",
            type: "warning",
          });
          return flag2
        }

      }

      // 中点桩号验证
      if (t.lineKmLevel || t.lineMLevel) {
        let flag3 = false
        if (t.lineKmLevel && t.lineMLevel) {
          flag3 = true
        }
        if (!flag3) {
          this.$message({
            message: "请填写完整的中点桩号",
            type: "warning",
          });
          return flag3
        }

      }

      return true
    },

    changeLocationTypeId(v) {
      console.log(v);
      this.WZLXList.map(t => {
        if (t.dictValue == v) {
          this.ruleForm.locationTypeDesc = t.dictLabel
        }
      })
    },

    changeRampDesc(val) {
      this.rampDescList.forEach((ele) => {
        if (ele.rampId == val) {
          this.ruleForm.rampName = ele.rampName;
          this.ruleForm.rampCode = ele.rampCode || '';
          this.ruleForm.rampDesc = ele.rampDesc
        }
      });
    },
    changeInterFlowDesc(val) {
      this.ruleForm.rampDir = "";
      this.rampDescList = [];
      if (val) {
        this.getrampDesc(val);
      }
    },
    async getrampDesc(v) {
      const res = await reqMainLineRampList({ relationId: v });
      // console.log(res);
      this.rampDescList = res.rows;
    },

    // 所属互通下拉
    showrampDesc2(val) {
      if (!this.ruleForm.roadDesc) {
        this.$message({
          message: "请选择路线名称",
          type: "warning",
        });
      }
    },

    // 出现匝道方向下拉
    showrampDesc(val) {

      if (!this.ruleForm.interFlowId) {
        this.$message({
          message: "请选择所属互通",
          type: "warning",
        });
      }
    },
    setRelationId(v) {
      this.ruleForm.relationId = v;
      // console.log(Number(v));
      if (Number(v) <= 116) this.ruleForm.bridgeClass = "1";
      else this.ruleForm.bridgeClass = "0";
    },
    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList.push(obj);
    },
    _returnResDel(items) {
      this.imgsList = this.imgsList.filter(t => t.attachId != items.id)
      // console.log(this.imgsList);


    },

    async getstateList() {
      const res5 = await getDictList({ dictType: "tunnel_direction" });
      this.upAndDownList = res5.rows;
      const re12 = await getDictList({ dictType: "culvert_hd_type" });
      this.culvertTypeList = re12.rows;
      const res14 = await getDictList({ dictType: "culvert_location_type" });
      this.WZLXList = res14.rows;
      const res16 = await getDictList({ dictType: "culvert_corss_type" });
      this.crossTypeList = res16.rows;

    },
    async setInitPage(e) {
      // console.log(e);
      for (let i = 0; i < this.roadList.length; i++) {
        if (this.roadList[i].id == e) {
          // console.log(this.roadList[i]);
          this.ruleForm.roadCode = this.roadList[i].roadCode;
          this.ruleForm.roadId = this.roadList[i].id;
          this.ruleForm.technicalLevel = this.roadList[i].technicalLevel;
          // this.setZDID(this.ruleForm.companyId);
          // this.ruleForm.orgId = this.roadList[i].orgId;
          // this.ruleForm.orgDesc = this.roadList[i].orgDesc;
          // this.ruleForm.companyId = this.roadList[i].companyId;
          // this.ruleForm.companyDesc = this.roadList[i].companyDesc;
          break;
        }
      }

      const res15 = await reqMainLineRampDownList({ relationId: '111', roadId: e });
      this.interFlowDescList = res15;
      // console.log(res15)

    },
    async getData() {
      const user = this.$store.getters.userInfo;
      // console.log(user)
      let companyId = '', orgId = '';
      if (!user.admin) {
        if (user.gly) {
          companyId = user.companyId;
        } else {
          orgId = user.orgId;
        }
      }
      const formInline = {
        // relationId: "105",
        // companyId: companyId,
        orgId: orgId,
        // roadDesc: "",
        // technicalLevel: "",
      };
      const param = {
        ...formInline,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await reqRoadTypeList(param);
      this.roadList = res.rows;

    },
    submitForm(formName) {
      let mod = this.reqUrl == "add" ? "post" : "put";

      if (this.imgsList.length != 0)
        // this.ruleForm.picCulvert = this.imgsList[0].fileUrl;
        this.ruleForm.pic = this.imgsList.map(t => t.attachId).join(',')
      // console.log(this.ruleForm.pic);


      // 手动校验 有一个填了另一个必须填
      // 中点桩号验证
      if (this.ruleForm.lineKmLevel || this.ruleForm.lineMLevel) {
        let flag = false
        if (this.ruleForm.lineKmLevel && this.ruleForm.lineMLevel) {
          flag = true
        }

        if (!flag) {
          this.$message({
            message: "请填写完整的中点桩号",
            type: "warning",
          });
          return
        }

      }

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
          // this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
          // this.ruleForm.companyId = this.$store.getters.userInfo.companyId
          // this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
          // this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName
          // console.log(this.ruleForm);
          reqRoadCulvertInfoAdd(this.ruleForm, this.reqUrl, mod)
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
              // console.log(err);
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
      this.ruleForm.companyId = undefined;
      this.ruleForm.technicalLevel = undefined;
      this.ruleForm.startLineMLevel = undefined;
      this.ruleForm.endLineMLevel = undefined;
      this.ruleForm.endDirection = undefined;
      this.ruleForm.rampDir = undefined
      this.ruleForm.lineKmLevel = undefined
      this.ruleForm.lineMLevel = undefined
      // 清空图片
      this.imgsList = [];
      this.filesList = [];
      this.$refs[formName].resetFields();

      this.$refs[formName].resetFields();
      if (!this.isShowInformation) {
        return
      }
      // 单位名称和中队用当前用户默认
      this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
      this.ruleForm.companyId = this.$store.getters.userInfo.companyId
      this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
      this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName
    },
    setIsShowBtn(status) {
      this.isBtn = status;
    },
    setUrl(v) {
      this.reqUrl = v;
    },
    async getInfo(id) {
      this.isShow = true;
      // 清空图片
      this.imgsList = [];
      this.filesList = [];
      const res = await reqRoadCulvertInfoInfo(id);
      const res15 = await reqMainLineRampDownList({ relationId: '111', roadId: res.data.roadId });
      this.interFlowDescList = res15;
      // this.setZDID(res.data.companyId);
      this.getrampDesc(res.data.interFlowId);
      this.ruleForm = res.data;



      // 将值转成字符串 因为下拉框的value是字符串
      this.ruleForm.culvertTypeId = this.ruleForm.culvertTypeId ? String(this.ruleForm.culvertTypeId) : ''
      this.ruleForm.locationTypeId = this.ruleForm.locationTypeId ? String(this.ruleForm.locationTypeId) : ''
      this.ruleForm.rampId = this.ruleForm.rampId ? String(this.ruleForm.rampId) : ''
      // this.ruleForm.rampDir = this.ruleForm.rampDir? String(this.ruleForm.rampDir):''
      this.ruleForm.crossTypeId = this.ruleForm.crossTypeId ? String(this.ruleForm.crossTypeId) : ''
      // console.log(res);
      const ig = res.data


      // 图片数据设置
      if (ig.picList) {

        this.filesList = ig.picList.map(t => {

          let obj = {
            response: {
              data: {},
            },
          }
          let row = {}

          obj.name = t.fileName;
          obj.fileName = t.fileName;
          obj.id = t.id;
          obj.fileUrl = t.fileUrl;
          obj.url = process.env.VUE_APP_BASE_API + (t.fileUrl);

          obj.response.data.name = t.fileName;
          obj.response.data.fileName = t.fileName;
          obj.response.data.id = t.id;
          obj.response.data.fileUrl = t.fileUrl;
          obj.response.data.url = process.env.VUE_APP_BASE_API + (t.fileUrl);

          row.name = t.fileName;
          row.attachId = t.id;
          row.fileUrl = t.fileUrl;

          this.imgsList.push(row);
          return obj
        })


      }




    },
    async setZDID(e) {
      this.DWList = [];
      this.ruleForm.orgId = undefined;
      this.ruleForm.orgDesc = undefined;
      this.ruleForm.companyDesc = this.depList.filter(t => t.deptId == e)[0].deptName

      this.cascaderKey = 0
      // const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      // this.DWList = res1.data;
      const param = {
        companyId:e,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await reqRoadTypeList(param);
      this.roadList = res.rows;
    },
    async INITDATA() {
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;
      // const res1 = await getDeptList({ parentId: 100, status: 0 });
      // this.depList = res1.data;

      // 获取公司列表
      const res1 = await getDeptListByUser()
      this.depList = res1.data;
      //  获取中队列表
      // const res3 = await getDepartmentTree({ ancestors: this.$store.getters.userInfo.companyId, isFilter: true })
      this.cascaderKey++
      // this.DWList = res3.data;

      // 如果是集团领导或者admin就不用默认显示部门和中队
      this.$store.getters.userInfo.roles.map(t => {
        if (t.roleKey == "jtld" || t.admin) {
          this.isShowInformation = false
        }
      })

      if (!this.isShowInformation) {
        return
      }
      // console.log(this.$store.getters.userInfo);
      this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
      this.ruleForm.companyId = this.$store.getters.userInfo.companyId
      this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
      this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName

    },
  },
};
</script>

<style scoped lang="scss">
.demo-ruleForm {
  max-height: 700px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    display: none;
  }
}

.card {

  background: #FFFFFF;
  box-shadow: 1px 1px 8px 2px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  border: 1px solid #e8e8e8;
  margin-bottom: 20px;

  .title {
    width: 108px;
    height: 32px;
    line-height: 32px;
    background: #FDEAE3;
    border-radius: 4px;
    text-align: center;
    border-bottom-right-radius: 999px;
    position: relative;
    margin-bottom: 15px;

    &::before {
      display: block;
      content: '';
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

}
</style>
