<template>
  <div class="app-container">
    <el-dialog
      title="桥梁"
      :visible.sync="isShow"
      :isShow="show"
      @close="[$emit('update:show', false)]"
      append-to-body
      :close-on-click-modal="false"
      :close-on-press-escape="false"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="120px"
        class="demo-ruleForm"
        :disabled="!isBtn"
      >
        <el-row>
          <el-col :span="9">
            <el-form-item label="路线名称：" prop="roadId">
              <el-select
                v-model="ruleForm.roadId"
                clearable
                placeholder="请选择"
                @change="setInitPage"
              >
                <el-option
                  v-for="(item,index) in roadList"
                  :key="index"
                  :label="item.roadDesc"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="方向：" prop="bridgeDirection">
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
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="路线编码：">
              <el-input v-model="ruleForm.roadCode" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="技术等级：">
              <el-select
                v-model="ruleForm.technicalLevel"
                clearable
                placeholder="请选择"
                disabled
              >
                <el-option
                  v-for="item in stateList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select> </el-form-item
          ></el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="单位名称：">
              <el-select
                v-model="ruleForm.companyId"
                clearable
                placeholder="请选择"
                @change="setZDID"
                disabled
              >
                <el-option
                  v-for="item in depList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="路产保护中队：">
              <el-select
                v-model="ruleForm.orgId"
                clearable
                placeholder="请选择"
                disabled
              >
                <el-option
                  v-for="item in DWList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select> </el-form-item
          ></el-col>
        </el-row>
        <el-collapse v-model="activeNames">
          <el-collapse-item title="桥梁信息" name="1">
            <el-row>
              <el-col :span="9">
                <el-form-item label="桥梁分类：" prop="bridgeClass">
                  <el-select
                    v-model="ruleForm.bridgeClass"
                    clearable
                    placeholder="请选择"
                    disabled
                  >
                    <el-option
                      v-for="item in bridgeClassList"
                      :key="item.deptId"
                      :label="item.deptName"
                      :value="item.deptId"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9"> </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="桥梁名称：" prop="bridgeDesc">
                  <el-input v-model="ruleForm.bridgeDesc"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="桥梁代码：" prop="bridgeCode">
                  <el-input v-model="ruleForm.bridgeCode"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="跨径长度分类：" prop="spanLengthTypeId">
                  <el-select
                    v-model="ruleForm.spanLengthTypeId"
                    clearable
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in KJLXList"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="起点桩号：" prop="startLineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        v-model="ruleForm.startLineKmLevel"
                      >
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        v-model="ruleForm.startLineMLevel"
                      >
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="终点桩号：" prop="endLineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        v-model="ruleForm.endLineKmLevel"
                      >
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        v-model="ruleForm.endLineMLevel"
                      >
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="中心桩号：" prop="midLineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        v-model="ruleForm.midLineKmLevel"
                      >
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        v-model="ruleForm.midLineMLevel"
                      >
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="功能：" prop="functionType">
                  <el-input placeholder="请输入" v-model="ruleForm.functionType" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="桥梁全长：" prop="bridgeLength">
                  <el-input
                  oninput="value=value.replace(/[^0-9.]/g,'')"
                        placeholder="请输入"
                        v-model="ruleForm.bridgeLength"
                      >
                        <template slot="append">m</template>
                      </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="桥梁全宽：" prop="bridgeWidth">
                  <el-input
                  oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入内容"
                    v-model="ruleForm.bridgeWidth"
                  >
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="桥下净高：" prop="bridgeDownHeight">
                  <el-input
                  oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入内容"
                    v-model="ruleForm.bridgeDownHeight"
                  >
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="设计荷载：" prop="designLoadId">
                  <el-select v-model="ruleForm.designLoadId" placeholder="请选择">
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in designLoadList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="跨越地物类型：" prop="crossingFeatureTypeId">
                  <el-select
                    v-model="ruleForm.crossingFeatureTypeId"
                    placeholder="请选择"
                  >
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in crossingFeatureTypeList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="跨越地物名称：" prop="crossingFeatureDesc">
                  <el-input
                    placeholder="请输入"
                    v-model="ruleForm.crossingFeatureDesc"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item
                  label="是否互通立交："
                  prop="isInterChangeId"
                  v-if="Number(ruleForm.relationId) <= 116"
                >
                  <el-select v-model="ruleForm.isInterChangeId" placeholder="请选择">
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in SeparateList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="两侧引道长度：" prop="approachesLength" v-else>
                  <el-input
                  oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入内容"
                    v-model="ruleForm.approachesLength"
                  >
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-collapse-item>
          <el-collapse-item v-if="false" title="建设情况" name="2">
            <el-row>
              <el-col :span="9">
                <el-form-item label="建设单位：" prop="buildOrgDesc">
                  <el-input
                    placeholder="请输入内容"
                    v-model="ruleForm.buildOrgDesc"
                  >
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="设计单位：" prop="designOrgDesc">
                  <el-input
                    placeholder="请输入内容"
                    v-model="ruleForm.designOrgDesc"
                  >
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="施工单位：" prop="builderOrgDesc">
                  <el-input
                    placeholder="请输入内容"
                    v-model="ruleForm.builderOrgDesc"
                  >
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="监理单位：" prop="supervisionOrgDesc">
                  <el-input
                    placeholder="请输入内容"
                    v-model="ruleForm.supervisionOrgDesc"
                  >
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="修建年度：" prop="buildStartDate">
                  <el-date-picker
                    v-model="ruleForm.buildStartDate"
                    type="datetime"
                    value-format="yyyy-MM-dd HH:mm"
                    placeholder="选择日期时间"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="竣工日期：" prop="buildEndDate">
                  <el-date-picker
                    v-model="ruleForm.buildEndDate"
                    type="datetime"
                    value-format="yyyy-MM-dd HH:mm"
                    placeholder="选择日期时间"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="建成通车日期：" prop="openingCrossDate">
                  <el-date-picker
                    v-model="ruleForm.openingCrossDate"
                    type="datetime"
                    value-format="yyyy-MM-dd HH:mm"
                    placeholder="选择日期时间"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="总造价：" prop="totalCost">
                  <el-input
                  oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入内容"
                    v-model="ruleForm.totalCost"
                  >
                    <template slot="append">亿元</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-collapse-item>
          <el-collapse-item title="其他" name="3">
            <el-row>
              <el-form-item label="桥上全貌：" prop="picFirst">
                <upload
                  v-model="ruleForm.picFirst"
                  :filesList="filesList"
                  :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </el-form-item>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="拍摄时间：" prop="pickFirstTime">
                  <el-date-picker
                    v-model="ruleForm.pickFirstTime"
                    type="datetime"
                    value-format="yyyy-MM-dd HH:mm"
                    placeholder="选择日期时间"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-form-item label="桥下全貌：" prop="picSecond">
                <upload
                  v-model="ruleForm.picSecond"
                  :filesList="filesList1"
                  :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes1"
                  @returnResDel="_returnResDel1"
                />
              </el-form-item>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="拍摄时间：" prop="pickSecondTime">
                  <el-date-picker
                    v-model="ruleForm.pickSecondTime"
                    type="datetime"
                    value-format="yyyy-MM-dd HH:mm"
                    placeholder="选择日期时间"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-form-item label="备注：" prop="remark">
                <el-input type="textarea" v-model="ruleForm.remark"></el-input>
              </el-form-item>
            </el-row>
          </el-collapse-item>
        </el-collapse>

        <el-form-item v-if="isBtn" style="margin-top: 40px">
          <el-button type="primary" @click="submitForm('ruleForm')"
            >立即创建</el-button
          >
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import { getDeptList, getDictList } from "@/api/common.js";
import {
  reqRoadBridgeInfoAdd,
  reqRoadTypeList,
  reqRoadBridgeInfoInfo,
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
        console.log(newName);
        this.ruleForm.relationId = newName.relationId;
      },
      immediate: true,
    },
  },
  data() {
    return {
      isBtn: true,
      isShowLoading: false,
      isShow: this.show,
      reqUrl: "add",
      stateList: [],
      depList: [],
      DWList: [],
      roadList: [],
      interFlowTypeList: [],
      interFlowXSList: [],
      activeNames: ["1", "2", "3"],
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
        // ------------------
        bridgeClass: "",
        bridgeDesc: "",
        bridgeCode: "",
        startLineKmLevel: "",
        startLineMLevel: "",
        endLineKmLevel: "",
        endLineMLevel: "",
        midLineKmLevel: "",
        midLineMLevel: "",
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
      bridgeClassList: [
        {
          deptId: "0",
          deptName: "天桥",
        },
        {
          deptId: "1",
          deptName: "非天桥",
        },
      ],

      lenTypeList: [],
      KJLXList: [],
      crossingFeatureTypeList: [],
      designLoadList: [],
      upAndDownList: [],
      SeparateList: [],
      // -------------
      filesList: [],
      imgsList: [],
      filesList1: [],
      imgsList1: [],
      rules: {
        roadId: [{ required: true, message: "请选择", trigger: "change" }],
        bridgeDirection: [{ required: true, message: "请选择", trigger: "change" }],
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
        midLineKmLevel: [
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
    setRelationId(v){
      this.ruleForm.relationId = v;
      console.log(Number(v))
      if(Number(v) <= 116) this.ruleForm.bridgeClass = '1';
      else this.ruleForm.bridgeClass = '0';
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
      this.imgsList = [];
    },
    _returnRes1(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList1.push(obj);
    },
    _returnResDel1(items) {
      this.imgsList1 = [];
    },
    async getstateList() {
      const res = await getDictList({ dictType: "un_main_line_htlx" });
      this.interFlowTypeList = res.rows;
      const res2 = await getDictList({ dictType: "un_main_line_htxs" });
      this.interFlowXSList = res2.rows;
      const res3 = await getDictList({ dictType: "tunnel_length_type" });
      this.lenTypeList = res3.rows;
      const res4 = await getDictList({ dictType: "tunnel_yes_no" });
      this.SeparateList = res4.rows;
      const res5 = await getDictList({ dictType: "tunnel_direction" });
      this.upAndDownList = res5.rows;
      const res6 = await getDictList({ dictType: "tunnel_light" });
      this.tunnelLightList = res6.rows;
      const res7 = await getDictList({ dictType: "tunnel_wind" });
      this.tunnelWindList = res7.rows;
      const res8 = await getDictList({ dictType: "tunnel_up_type" });
      this.roadUpTypeIdList = res8.rows;
      const re9 = await getDictList({ dictType: "bridge_lenght_type" });
      this.KJLXList = re9.rows;
      const re10 = await getDictList({ dictType: "bridge_design_load" });
      this.designLoadList = re10.rows;
      const re11 = await getDictList({ dictType: "bridge_type" });
      this.crossingFeatureTypeList = re11.rows;
    },
    setInitPage(e) {
      for (let i = 0; i < this.roadList.length; i++) {
        if (this.roadList[i].id == e) {
          this.ruleForm.roadCode = this.roadList[i].roadCode;
          this.ruleForm.companyId = this.roadList[i].companyId;
          this.ruleForm.companyDesc = this.roadList[i].companyDesc;
          this.ruleForm.technicalLevel = this.roadList[i].technicalLevel;
          this.setZDID(this.ruleForm.companyId);
          this.ruleForm.orgId = this.roadList[i].orgId;
          this.ruleForm.orgDesc = this.roadList[i].orgDesc;
          break;
        }
      }
    },
    async getData() {
      const user = this.$store.getters.userInfo;
      // console.log(user)
      let companyId = '',orgId = '';
      if(!user.admin){
        if(user.gly){
          companyId = user.companyId;
        }else{
          orgId = user.orgId;
        }
      }
      const formInline = {
        // relationId: "105",
        companyId: companyId,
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
      console.log(res.rows);
    },
    submitForm(formName) {
      let mod = this.reqUrl == "add" ? "post" : "put";

      if(this.imgsList.length != 0) this.ruleForm.picSecond = this.imgsList[0].fileUrl;
      if(this.imgsList1.length != 0) this.ruleForm.picFirst = this.imgsList1[0].fileUrl;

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
          reqRoadBridgeInfoAdd(this.ruleForm, this.reqUrl, mod)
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
      this.ruleForm.companyId = undefined;
      this.ruleForm.technicalLevel = undefined;
      this.ruleForm.startLineMLevel = undefined;
      this.ruleForm.endLineMLevel = undefined;
      this.ruleForm.endDirection = undefined;
      this.$refs[formName].resetFields();
    },
    setIsShowBtn(status) {
      this.isBtn = status;
    },
    setUrl(v) {
      this.reqUrl = v;
    },
    async getInfo(id) {
      this.isShow = true;
      const res = await reqRoadBridgeInfoInfo(id);
      this.setZDID(res.data.companyId);
      this.ruleForm = res.data;
      console.log(res);
      const ig = res.data,
        ls = [],ls2 = [];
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
        row = {},row2 = {};
      obj.name = ig.picSecond;
      obj.fileName = ig.picSecond;
      obj.id = ig.picSecond;
      obj.fileUrl = ig.picSecond;
      obj.url = process.env.VUE_APP_BASE_API + ig.picSecond;

      obj.response.data.name = ig.picSecond;
      obj.response.data.fileName = ig.picSecond;
      obj.response.data.id = ig.picSecond;
      obj.response.data.fileUrl = ig.picSecond;
      obj.response.data.url = process.env.VUE_APP_BASE_API + ig.picSecond;

      row.name = ig.picSecond;
      row.attachId = ig.picSecond;
      row.fileUrl = ig.picSecond;
      ls.push(obj);
      this.imgsList.push(row);
      this.filesList = ls;
// ----------------------
      obj2.name = ig.picFirst;
      obj2.fileName = ig.picFirst;
      obj2.id = ig.picFirst;
      obj2.fileUrl = ig.picFirst;
      obj2.url = process.env.VUE_APP_BASE_API + ig.picFirst;

      obj2.response.data.name = ig.picFirst;
      obj2.response.data.fileName = ig.picFirst;
      obj2.response.data.id = ig.picFirst;
      obj2.response.data.fileUrl = ig.picFirst;
      obj2.response.data.url = process.env.VUE_APP_BASE_API + ig.picFirst;

      row2.name = ig.picFirst;
      row2.attachId = ig.picFirst;
      row2.fileUrl = ig.picFirst;
      ls2.push(obj2);
      this.imgsList1.push(row2);
      this.filesList1 = ls2;
    },
    async setZDID(e) {
      this.DWList = [];
      this.ruleForm.orgId = undefined;
      this.ruleForm.orgDesc = undefined;
      const res1 = await getDeptList({ parentId: e, status: 0 });
      this.DWList = res1.data;
    },
    async INITDATA() {
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;
      const res1 = await getDeptList({ parentId: 100, status: 0 });
      // console.log(res1.data)
      this.depList = res1.data;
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
