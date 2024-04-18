<template>
  <div class="app-container">
    <el-dialog title="桥梁" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        :disabled="!isBtn">

        <div class="card">

          <div class="title">
            基础信息
          </div>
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
              <el-form-item label="方向：" prop="direction">
                <el-select @change="directionChange" v-model="ruleForm.direction" clearable placeholder="请选择">
                  <el-option v-for="item in upAndDownList" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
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
                <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="bridgeCascader" :key="cascaderKey"
                  :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                  expand-trigger="hover"></el-cascader> -->
                <!-- <el-input disabled v-model="ruleForm.orgDesc"></el-input> -->
                <!-- <el-select v-model="ruleForm.orgDesc" clearable placeholder="请选择" disabled>
                  <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>  -->
              <!-- </el-form-item></el-col> -->
          </el-row>
        </div>


        <el-collapse v-model="activeNames">

          <div class="card">

            <div class="title">
              桥梁信息
            </div>
            <!-- <el-collapse-item title="" name="1"> -->
            <!-- <el-row>
              <el-col :span="9">
                <el-form-item label="桥梁分类：" prop="bridgeClass">
                  <el-select v-model="ruleForm.bridgeClass" clearable placeholder="请选择">
                    <el-option v-for="item in bridgeClassList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9"> </el-col>
            </el-row> -->
            <el-row>
              <el-col :span="9">
                <el-form-item label="桥梁名称：" prop="facilityName">
                  <el-input v-model="ruleForm.facilityName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="桥梁代码：" prop="facilityCode">
                  <el-input v-model="ruleForm.facilityCode"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="跨径长度分类：" prop="spanLengthType">
                  <el-select v-model="ruleForm.spanLengthType" clearable placeholder="请选择">
                    <el-option v-for="item in KJLXList" :key="item.dictValue" :label="item.dictLabel"
                      :value="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="起点桩号：" prop="startLineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input placeholder="请输入" v-model="ruleForm.startLineKmLevel">
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input placeholder="请输入" v-model="ruleForm.startLineMLevel">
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
                      <el-input placeholder="请输入" v-model="ruleForm.endLineKmLevel">
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input placeholder="请输入" v-model="ruleForm.endLineMLevel">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="9">
                <el-form-item label="中心桩号：" prop="">
                  <el-row>
                    <el-col :span="12">
                      <el-input placeholder="请输入" v-model="ruleForm.lineKmLevel">
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input placeholder="请输入" v-model="ruleForm.lineMLevel">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
              <!-- <el-col :span="9">
                <el-form-item label="功能：" prop="functionType">
                  <el-input placeholder="请输入" v-model="ruleForm.functionType" />
                </el-form-item>
              </el-col> -->
              <el-col :span="9">
                <el-form-item label="桥梁全长：" prop="bridgeLength">
                  <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入"
                    v-model="ruleForm.bridgeLength">
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="桥梁全宽：" prop="bridgeWidth">
                  <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入内容"
                    v-model="ruleForm.bridgeWidth">
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="桥下净高：" prop="bridgeDownHeight">
                  <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入内容"
                    v-model="ruleForm.bridgeDownHeight">
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="设计荷载：" prop="designLoadId">
                  <el-select v-model="ruleForm.designLoadId" placeholder="请选择">
                    <el-option :label="item.dictLabel" :value="item.dictValue" v-for="item in designLoadList"
                      :key="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="跨越地物类型：" prop="crossingFeatureTypeId">
                  <el-select v-model="ruleForm.crossingFeatureTypeId" placeholder="请选择">
                    <el-option :label="item.dictLabel" :value="item.dictValue" v-for="item in crossingFeatureTypeList"
                      :key="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="跨越地物名称：" prop="crossingFeatureDesc">
                  <el-input placeholder="请输入" v-model="ruleForm.crossingFeatureDesc" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="是否互通立交：" prop="isInterChangeId" v-if="Number(ruleForm.relationId) <= 116">
                  <el-select v-model="ruleForm.isInterChangeId" placeholder="请选择">
                    <el-option :label="item.dictLabel" :value="item.dictValue" v-for="item in SeparateList"
                      :key="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="两侧引道长度：" prop="approachesLength" v-else>
                  <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入内容"
                    v-model="ruleForm.approachesLength">
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <!-- </el-collapse-item> -->

            <el-collapse-item v-if="false" title="建设情况" name="2">
              <el-row>
                <el-col :span="9">
                  <el-form-item label="建设单位：" prop="buildOrgDesc">
                    <el-input placeholder="请输入内容" v-model="ruleForm.buildOrgDesc">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="设计单位：" prop="designOrgDesc">
                    <el-input placeholder="请输入内容" v-model="ruleForm.designOrgDesc">
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="施工单位：" prop="builderOrgDesc">
                    <el-input placeholder="请输入内容" v-model="ruleForm.builderOrgDesc">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="监理单位：" prop="supervisionOrgDesc">
                    <el-input placeholder="请输入内容" v-model="ruleForm.supervisionOrgDesc">
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="修建年度：" prop="buildStartDate">
                    <el-date-picker v-model="ruleForm.buildStartDate" type="datetime" value-format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="竣工日期：" prop="buildEndDate">
                    <el-date-picker v-model="ruleForm.buildEndDate" type="datetime" value-format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="建成通车日期：" prop="openingCrossDate">
                    <el-date-picker v-model="ruleForm.openingCrossDate" type="datetime" value-format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="总造价：" prop="totalCost">
                    <el-input oninput="value=value.replace(/[^0-9.]/g,'')" placeholder="请输入内容"
                      v-model="ruleForm.totalCost">
                      <template slot="append">亿元</template>
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-collapse-item>
          </div>

          <div class="card">

            <div class="title">
              其他
            </div>
            <!-- <el-collapse-item title="" name="3"> -->
            <el-row>
              <el-form-item label="桥上全貌：" prop="pic">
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
            <!-- <el-row>
              <el-form-item label="桥下全貌：" prop="picSecond">
                <upload v-model="ruleForm.picSecond" :filesList="filesList1" :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes1" @returnResDel="_returnResDel1" />
              </el-form-item>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="拍摄时间：" prop="picTime">
                  <el-date-picker v-model="ruleForm.picTime" type="datetime" value-format="yyyy-MM-dd HH:mm"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row> -->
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
      // 关联id  当表单重置时就用这个id
      relationId: '',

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
        direction: '',
        directionDesc: '',
        // ------------------
        bridgeClass: "",
        spanLengthType: "",
        facilityCode: "",
        startLineKmLevel: "",
        startLineMLevel: "",
        endLineKmLevel: "",
        endLineMLevel: "",
        lineKmLevel: "",
        lineMLevel: "",
        picSecond: "",
        pic: "",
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
        facilityName: "",
        pickFirstTime: "",
        pickSecondTime: "",
        remark: "",
        picTime: '',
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
        pic: [{ required: true, message: "请选择", trigger: "change" }],
        upAndDownDirectionId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        isSeparateTunnelId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        tunnelLengthTypeId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        spanLengthType: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        technicalLevel: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        facilityName: [{ required: true, message: "请填写", trigger: "blur" }],
        bridgeLength: [{ required: true, message: "请填写", trigger: "blur" }],
        bridgeWidth: [{ required: true, message: "请填写", trigger: "blur" }],
        linkWidth: [{ required: true, message: "请填写", trigger: "blur" }],
        linkLength: [{ required: true, message: "请填写", trigger: "blur" }],
        // lineKmLevel: [
        //   { required: true, message: "请填写", trigger: "blur" },
        // ],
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
        // endLineKmLevel: [
        //   { required: true, message: "请填写", trigger: "blur" },
        // ],
        // startLineKmLevel: [
        //   { required: true, message: "请填写", trigger: "blur" },
        // ],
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

     this.ruleForm.roadDesc = undefined
     this.ruleForm.roadCode = undefined

      const param = {
        orgId:id,
        pageNum: 1,
        pageSize: 99,
      };
    reqRoadTypeList(param).then(res=>{
          
        this.roadList = res.rows;
      });

      if (this.$refs.bridgeCascader) {
        this.ruleForm.orgDesc = this.$refs.bridgeCascader.getCheckedNodes()[0]?.data.label //获取联级选择器的label值
        this.$refs.bridgeCascader.dropDownVisible = false
      }
    },

    directionChange(v) {
      // console.log(this.upAndDownList);

      this.upAndDownList.map(t => {
        if (t.dictValue == v) {
          this.ruleForm.directionDesc = t.dictLabel
          return
        }
      })
    },

    setRelationId(v) {
      this.ruleForm.relationId = v;
      this.relationId = v
      // console.log(v);
      if (Number(v) <= 116) this.ruleForm.bridgeClass = '1';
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
      this.imgsList = this.imgsList.filter(t => t.attachId != items.id)
      console.log(items);
      console.log(this.imgsList);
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
      // console.log(this.upAndDownList);
      const res6 = await getDictList({ dictType: "tunnel_light" });
      this.tunnelLightList = res6.rows;
      const res7 = await getDictList({ dictType: "tunnel_wind" });
      this.tunnelWindList = res7.rows;
      const res8 = await getDictList({ dictType: "tunnel_up_type" });
      this.roadUpTypeIdList = res8.rows;
      const re9 = await getDictList({ dictType: "bridge_length_type" });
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
          // this.ruleForm.companyId = this.roadList[i].companyId;
          // this.ruleForm.companyDesc = this.roadList[i].companyDesc;
          this.ruleForm.technicalLevel = this.roadList[i].technicalLevel;
          // this.setZDID(this.ruleForm.companyId);
          // this.ruleForm.orgId = this.roadList[i].orgId;
          // this.ruleForm.orgDesc = this.roadList[i].orgDesc;
          break;
        }
      }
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
      // console.log(res.rows);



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

    submitForm(formName) {
      let mod = this.reqUrl == "add" ? "post" : "put";


      if (this.imgsList.length != 0) this.ruleForm.pic = this.imgsList.map(t => t.attachId).join(',');



      // 校验是否存在填了一个桩号 另一个没填
      let flag = this.checkLineLevel()

      if (!flag) {
        return
      }


      // if (this.imgsList1.length != 0) this.ruleForm.picFirst = this.imgsList1[0].fileUrl;

      this.$refs[formName].validate((valid) => {
        if (valid) {
          for (let i = 0; i < this.roadList.length; i++) {
            if (this.ruleForm.roadCode == this.roadList[i].roadCode) {
              this.ruleForm.roadDesc = this.roadList[i].roadDesc;
              this.ruleForm.roadId = this.roadList[i].id;
              break;
            }
          }
          if (this.isShowLoading) return;
          this.isShowLoading = true;
          // this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
          // this.ruleForm.companyId = this.$store.getters.userInfo.companyId
          // this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
          // this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName
          this.ruleForm.relationId = this.ruleForm.relationId ? this.ruleForm.relationId : this.relationId;

          delete this.ruleForm.picList

          // console.log(this.ruleForm);
          reqRoadBridgeInfoAdd(this.ruleForm, this.reqUrl, mod)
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
      this.ruleForm.companyId = undefined;
      // this.ruleForm.technicalLevel = undefined;
      // this.ruleForm.startLineMLevel = undefined;
      // this.ruleForm.endLineMLevel = undefined;
      // this.ruleForm.endDirection = undefined;
      // 清空图片
      this.imgsList = [];
      this.filesList = [];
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
      const res = await reqRoadBridgeInfoInfo(id);
      // this.setZDID(res.data.companyId);
      this.ruleForm = res.data;

      this.ruleForm.direction = this.ruleForm.direction ? String(this.ruleForm.direction) : ''
      this.ruleForm.designLoadId = this.ruleForm.designLoadId ? String(this.ruleForm.designLoadId) : ''
      this.ruleForm.crossingFeatureTypeId = this.ruleForm.crossingFeatureTypeId ? String(this.ruleForm.crossingFeatureTypeId) : ''
      this.ruleForm.isInterChangeId = this.ruleForm.isInterChangeId ? String(this.ruleForm.isInterChangeId) : ''
      this.ruleForm.spanLengthType = this.ruleForm.spanLengthType ? String(this.ruleForm.spanLengthType) : ''

      // console.log(res);
      const ig = res.data
      //   ls = [], ls2 = [];
      // let obj = {
      //   response: {
      //     data: {},
      //   },
      // },
      //   obj2 = {
      //     response: {
      //       data: {},
      //     },
      //   },
      //   row = {}, row2 = {};
      // obj.name = ig.picSecond;
      // obj.fileName = ig.picSecond;
      // obj.id = ig.picSecond;
      // obj.fileUrl = ig.picSecond;
      // obj.url = process.env.VUE_APP_BASE_API + ig.picSecond;

      // obj.response.data.name = ig.picSecond;
      // obj.response.data.fileName = ig.picSecond;
      // obj.response.data.id = ig.picSecond;
      // obj.response.data.fileUrl = ig.picSecond;
      // obj.response.data.url = process.env.VUE_APP_BASE_API + ig.picSecond;

      // row.name = ig.picSecond;
      // row.attachId = ig.picSecond;
      // row.fileUrl = ig.picSecond;
      // ls.push(obj);
      // this.imgsList.push(row);
      // this.filesList = ls;
      // // ----------------------
      // obj2.name = ig.picFirst;
      // obj2.fileName = ig.picFirst;
      // obj2.id = ig.picFirst;
      // obj2.fileUrl = ig.picFirst;
      // obj2.url = process.env.VUE_APP_BASE_API + ig.picFirst;

      // obj2.response.data.name = ig.picFirst;
      // obj2.response.data.fileName = ig.picFirst;
      // obj2.response.data.id = ig.picFirst;
      // obj2.response.data.fileUrl = ig.picFirst;
      // obj2.response.data.url = process.env.VUE_APP_BASE_API + ig.picFirst;

      // row2.name = ig.picFirst;
      // row2.attachId = ig.picFirst;
      // row2.fileUrl = ig.picFirst;
      // ls2.push(obj2);
      // this.imgsList1.push(row2);
      // this.filesList1 = ls2;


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
     this.ruleForm.roadDesc = undefined
     this.ruleForm.roadCode = undefined
     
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
