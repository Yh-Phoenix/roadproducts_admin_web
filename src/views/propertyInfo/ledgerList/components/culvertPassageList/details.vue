<template>
  <div class="app-container">
    <el-dialog
      title="涵洞通道"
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
            <el-form-item label="路线名称：" prop="roadDesc">
              <el-select
                v-model="ruleForm.roadDesc"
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
                v-model="ruleForm.companyDesc"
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
                v-model="ruleForm.orgDesc"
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
          <el-collapse-item title="涵洞信息" name="1">
            <el-row>
              <el-col :span="9">
                <el-form-item label="涵洞编码：" prop="culvertCode">
                  <el-input
                    placeholder="请输入"
                    v-model="ruleForm.culvertCode"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="中心桩号：" prop="midLineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.midLineKmLevel"
                      >
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.midLineMLevel"
                      >
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item></el-col
              >
            </el-row>

            <el-row>
              <el-col :span="9">
                <el-form-item label="涵洞类型：" prop="culvertTypeId">
                  <el-select
                    v-model="ruleForm.culvertTypeId"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in culvertTypeList"
                      :key="item.dictValue"
                      :label="item.dictLabel"
                      :value="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="位置类型：" prop="locationTypeId">
                  <el-select
                    v-model="ruleForm.locationTypeId"
                    clearable
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in WZLXList"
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
                <el-form-item label="所属互通：" prop="interFlowId">
                  <el-select
                    v-model="ruleForm.interFlowId"
                    placeholder="请选择"
                    @change="changeInterFlowDesc"
                  >
                    <el-option
                      :label="item.interFlowDesc"
                      :value="item.id"
                      v-for="item in interFlowDescList"
                      :key="item.id"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="匝道名称（方向）：" prop="rampDir">
                  <el-select
                    v-model="ruleForm.rampDir"
                    placeholder="请选择"
                    @change="changeRampDesc"
                    @visible-change="showrampDesc"
                  >
                    <el-option
                      :label="item.rampDesc"
                      :value="item.rampId"
                      v-for="item in rampDescList"
                      :key="item.rampId"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="交叉方式：" prop="crossTypeId">
                  <el-select v-model="ruleForm.crossTypeId" placeholder="请选择">
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in crossTypeList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="涵洞跨径：" prop="culvertSpan">
                  <el-input
                    oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入内容"
                    v-model="ruleForm.culvertSpan"
                  >
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="涵洞净高：" prop="culvertHight">
                  <el-input
                    oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入"
                    v-model="ruleForm.culvertHight"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="涵洞长度：" prop="culvertLength">
                  <el-input
                    oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入内容"
                    v-model="ruleForm.culvertLength"
                  >
                    <template slot="append">m</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-collapse-item>
          <el-collapse-item title="其他" name="2">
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
              <el-form-item
                label="照片："
                prop="picCulvert"
              >
                <upload
                  v-model="ruleForm.picCulvert"
                  :filesList="filesList"
                  :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </el-form-item>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="拍摄时间：" prop="picPickTime">
                  <el-date-picker
                    v-model="ruleForm.picPickTime"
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
        crossTypeId: "",
        culvertLength: "",
        culvertSpan: "",
        culvertHight: "",
        picPickTime: "",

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
        picCulvert: [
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
    changeRampDesc(val) {
      this.rampDescList.forEach((ele) => {
        if (ele.rampId == val) {
          this.ruleForm.rampName = ele.rampName; 
          // this.ruleForm.rampCode = ele.rampCode;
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
      console.log(res);
      this.rampDescList = res.rows;
    },
    // 出现匝道方向下拉
    showrampDesc(val) {
      if (!this.ruleForm.rampId) {
        this.$message({
          message: "请选择所属互通",
          type: "warning",
        });
      }
    },
    setRelationId(v) {
      this.ruleForm.relationId = v;
      console.log(Number(v));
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
      this.imgsList = [];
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
      const res15 = await reqMainLineRampDownList({relationId:'111'});
      this.interFlowDescList = res15;
      console.log(res15)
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

      if (this.imgsList.length != 0)
        this.ruleForm.picCulvert = this.imgsList[0].fileUrl;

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
      const res = await reqRoadCulvertInfoInfo(id);
      this.setZDID(res.data.companyId);
      this.getrampDesc(res.data.rampId);
      this.ruleForm = res.data;
      console.log(res);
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
      obj.name = ig.picCulvert;
      obj.fileName = ig.picCulvert;
      obj.id = ig.picCulvert;
      obj.fileUrl = ig.picCulvert;
      obj.url = process.env.VUE_APP_BASE_API + ig.picCulvert;

      obj.response.data.name = ig.picCulvert;
      obj.response.data.fileName = ig.picCulvert;
      obj.response.data.id = ig.picCulvert;
      obj.response.data.fileUrl = ig.picCulvert;
      obj.response.data.url = process.env.VUE_APP_BASE_API + ig.picCulvert;

      row.name = ig.picCulvert;
      row.attachId = ig.picCulvert;
      row.fileUrl = ig.picCulvert;
      ls.push(obj);
      this.imgsList.push(row);
      this.filesList = ls;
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
