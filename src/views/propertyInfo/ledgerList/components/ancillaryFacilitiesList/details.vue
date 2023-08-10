<template>
  <div class="app-container">
    <el-dialog
      title="附属设施"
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
            <el-form-item label="方向：" prop="directionId">
              <el-select
                v-model="ruleForm.directionId"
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
          <el-collapse-item title="附属设施信息" name="1">
            <el-row>
              <el-col :span="9">
                <el-form-item label="设施分类：" prop="installationClassId">
                  <el-select
                    v-model="ruleForm.installationClassId"
                    clearable
                    placeholder="请选择"
                    disabled
                  >
                    <el-option
                      v-for="item in typeList"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item
                  label="设施类型："
                  v-if="Number(ruleForm.installationTypeId) <= 121"
                  prop="installationTypeId"
                >
                  <el-select
                    v-model="ruleForm.installationTypeId"
                    placeholder="请选择"
                  >
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in ssTypeList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item
                  v-if="Number(ruleForm.relationId) <= 121"
                  label="项目名称："
                  prop="facilityName"
                >
                  <el-input placeholder="请输入" v-model="ruleForm.facilityName" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row v-if="Number(ruleForm.relationId) <= 121">
              <el-col :span="9">
                <el-form-item label="设施位置：" prop="installationLocation">
                  <el-select
                    v-model="ruleForm.installationLocation"
                    placeholder="请选择"
                  >
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in sswzList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="桥隧名称：" prop="bridgeTunnelDesc">
                  <el-input
                    placeholder="请输入"
                    v-model="ruleForm.bridgeTunnelDesc"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="Number(ruleForm.relationId) <= 121">
              <el-col :span="9">
                <el-form-item label="起点桩号：" prop="startLineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.startLineKmLevel"
                      >
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')"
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
                        oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.endLineKmLevel"
                      >
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.endLineMLevel"
                      >
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="Number(ruleForm.relationId) <= 121">
              <el-col :span="9">
                <el-form-item label="数量：" prop="quantity">
                  <el-input
                    oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入"
                    v-model="ruleForm.quantity"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="Number(ruleForm.relationId) == 122">
              <el-col :span="9">
                <el-form-item label="标志类型：" prop="labelTypeId">
                  <el-select
                    v-model="ruleForm.labelTypeId"
                    placeholder="请选择"
                  >
                    <el-option
                      :label="item.dictLabel"
                      :value="item.dictValue"
                      v-for="item in bzTypeList"
                      :key="item.dictValue"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="标志名称：" prop="labelDesc">
                  <el-input placeholder="请输入" v-model="ruleForm.labelDesc" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="Number(ruleForm.relationId) == 122">
              <el-col :span="9">
                <el-form-item label="标志编码：" prop="labelCode">
                  <el-input placeholder="请输入" v-model="ruleForm.labelCode" />
                </el-form-item>
                </el-col>
              <el-col :span="9">
                <el-form-item label="桩号：" prop="lineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.lineKmLevel"
                      >
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input
                        placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.lineMLevel"
                      >
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="Number(ruleForm.relationId) == 122">
              <el-col :span="9">
                <el-form-item label="面板尺寸：" prop="panelSize">
                  <el-input
                    placeholder="请输入"
                    oninput="value=value.replace(/[^0-9]/g,'')"
                    v-model="ruleForm.panelSize"
                  >
                    <template slot="append">mm</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="支撑形式：" prop="holdForm">
                  <el-input placeholder="请输入" v-model="ruleForm.holdForm">
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row v-if="Number(ruleForm.relationId) == 122">
              <el-col :span="9">
                <el-form-item label="立柱尺寸：" prop="columnSize">
                  <el-input
                    oninput="value=value.replace(/[^0-9.]/g,'')"
                    placeholder="请输入"
                    v-model="ruleForm.columnSize"
                  >
                    <template slot="append">mm</template>
                  </el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-collapse-item>
          <el-collapse-item v-if="false" title="建设情况" name="2">
            <el-row v-if="Number(ruleForm.relationId) <= 121">
              <el-col :span="9">
                <el-form-item label="施工单位：" prop="buildDesc">
                  <el-input placeholder="请输入" v-model="ruleForm.buildDesc" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="监理单位：" prop="controlDesc">
                  <el-input
                    placeholder="请输入"
                    v-model="ruleForm.controlDesc"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9"  v-if="Number(ruleForm.relationId) == 122">
                <el-form-item label="设置单位：" prop="setDesc">
                  <el-input placeholder="请输入" v-model="ruleForm.setDesc" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="建设时间：" prop="buildDate">
                  <el-date-picker
                    v-model="ruleForm.buildDate"
                    type="datetime"
                    placeholder="请选择日期"
                    value-format="yyyy-MM-dd hh:mm"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-collapse-item>
          <el-collapse-item title="其他" name="3">
            <el-row>
              <el-form-item label="照片：" prop="installationPic" v-if="Number(ruleForm.relationId) <= 121">
                <upload
                  v-model="ruleForm.installationPic"
                  :filesList="filesList"
                  :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </el-form-item>
              <el-form-item label="远景照片：" prop="farPic" v-else>
                <upload
                  v-model="ruleForm.farPic"
                  :filesList="filesList"
                  :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes"
                  @returnResDel="_returnResDel"
                />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="拍摄时间：" prop="farPickTime">
                <el-date-picker
                    v-if="Number(ruleForm.relationId) <= 121"
                    v-model="ruleForm.farPickTime"
                    type="datetime"
                    placeholder="请选择日期"
                    value-format="yyyy-MM-dd hh:mm"
                  />
                <el-date-picker
                    v-else
                    v-model="ruleForm.farPickTime"
                    type="datetime"
                    placeholder="请选择日期"
                    value-format="yyyy-MM-dd hh:mm"
                    
                  />
              </el-form-item>
            </el-row>
            <el-row>
              <el-form-item label="近景照片：" prop="nearPic" v-if="Number(ruleForm.relationId) == 122">
                <upload
                  v-model="ruleForm.nearPic"
                  :filesList="filesList1"
                  :objParams="{ atmLimit: 1 }"
                  @returnRes="_returnRes1"
                  @returnResDel="_returnResDel1"
                />
              </el-form-item>
            </el-row>
            <el-row v-if="Number(ruleForm.relationId) == 122">
              <el-col :span="9">
                <el-form-item label="拍摄时间：" prop="nearPickTime">
                  <el-date-picker
                    v-model="ruleForm.nearPickTime"
                    type="datetime"
                    placeholder="请选择日期"
                    value-format="yyyy-MM-dd hh:mm"
                  />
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
  reqRoadAccessoryInfoAdd,
  reqRoadTypeList,
  reqRoadAccessoryInfoInfo,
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
      isBtn: true,
      isShowLoading: false,
      isShow: this.show,
      reqUrl: "add",
      stateList: [],
      depList: [],
      DWList: [],
      roadList: [],
      upAndDownList: [],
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
        rampDir: "",
        rampName: "",
        remark: "",
        directionId: "",
        labelTypeId: "",
        installationClassId: "118",
        // ------------------
        labelCode: "",
        nearPickTime: "",
        installationPickTime: "",
        nearPic: "",
        farPickTime: "",
        setDesc: "",
        controlDesc: "",
        buildDate: "",
        installationPic: "",
        farPic: "",
        picPickTime: "",
        buildDesc: "",
        panelSize: "",
        holdForm: "",
        columnSize: "",
        bridgeTunnelDesc: "",
        installationLocation: "",
        startLineKmLevel: "",
        startLineMLevel: "",
        endLineKmLevel: "",
        endLineMLevel: "",
        numCnt: "",
        installationCategory: "",
        entryName: "",
      },
      // -------------
      ssTypeList: [],
      sswzList: [],
      bzTypeList: [],
      filesList: [],
      imgsList: [],
      filesList1: [],
      imgsList1: [],
      typeList: [
        {
          label: "防护设备",
          value: "118",
        },
        {
          label: "排水设施",
          value: "119",
        },
        {
          label: "交通安全设施",
          value: "120",
        },
        {
          label: "监控设施",
          value: "121",
        },
        {
          label: "标志",
          value: "122",
        },
      ],
      rules: {
        roadId: [{ required: true, message: "请选择", trigger: "change" }],
        installationLocation: [{ required: true, message: "请选择", trigger: "change" }],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        nearPic: [{ required: true, message: "请选择", trigger: "change" }],
        farPic: [{ required: true, message: "请选择", trigger: "change" }],
        installationPic: [{ required: true, message: "请选择", trigger: "change" }],
        technicalLevel: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        roadCode: [{ required: true, message: "请选择", trigger: "change" }],
        roadDesc: [{ required: true, message: "请选择", trigger: "change" }],
   
     
        directionId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        lineKmLevel: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        startLineKmLevel: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        endLineKmLevel: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        numCnt: [
          { required: true, message: "请输入", trigger: "blur" },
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
    setRelationId(v) {
      this.ruleForm.relationId = v;
      this.ruleForm.installationClassId = v;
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

    async getstateList() {},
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
      // console.log(res.rows);
    },
    submitForm(formName) {
      let mod = this.reqUrl == "add" ? "post" : "put";

      if (this.imgsList.length != 0){
        if(Number(this.ruleForm.relationId) <= 121) this.ruleForm.installationPic = this.imgsList[0].fileUrl;
        else this.ruleForm.farPic = this.imgsList[0].fileUrl;
      }
        
      if (this.imgsList1.length != 0)
        this.ruleForm.nearPic = this.imgsList1[0].fileUrl;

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

          reqRoadAccessoryInfoAdd(this.ruleForm, this.reqUrl, mod)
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
      this.ruleForm.installationTypeId = undefined;
      this.filesList = [];
      this.imgsList = [];
      this.filesList1 = [];
      this.imgsList1 = [];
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
      const res = await reqRoadAccessoryInfoInfo(id);
      this.setZDID(res.data.companyId);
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
      obj.name = ig.installationPic?ig.installationPic:ig.farPic;
      obj.url = ig.installationPic?process.env.VUE_APP_BASE_API + ig.installationPic:process.env.VUE_APP_BASE_API + ig.farPic;

      obj.response.data.name = ig.installationPic?ig.installationPic:ig.farPic;
      obj.response.data.url =  ig.installationPic?process.env.VUE_APP_BASE_API +ig.installationPic:process.env.VUE_APP_BASE_API +ig.farPic;

      row.fileUrl = ig.installationPic?ig.installationPic:ig.farPic;
      ls.push(obj);
      this.imgsList.push(row);
      this.filesList = ls;
      // -
      obj2.name = ig.nearPic;
      obj2.url = process.env.VUE_APP_BASE_API + ig.nearPic;

      obj2.response.data.name = ig.nearPic;
      obj2.response.data.url = process.env.VUE_APP_BASE_API + ig.nearPic;

      row2.fileUrl = ig.nearPic;
      ls2.push(obj2);
      this.imgsList1.push(row2);
      this.filesList1 = ls2;


      console.log(this.filesList1)
      console.log(this.imgsList1)
    },
    async setZDID(e) {
      this.DWList = [];
      this.ruleForm.orgId = undefined;
      this.ruleForm.orgDesc = undefined;
      const res1 = await getDeptList({ parentId: e, status: 0 });
      this.DWList = res1.data;
    },
    async INITDATA() {
      const res5 = await getDictList({ dictType: "tunnel_direction" });
      this.upAndDownList = res5.rows;
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;
      const res1 = await getDeptList({ parentId: 100, status: 0 });
      // console.log(res1.data)
      this.depList = res1.data;
      const res = await getDictList({ dictType: "accessory_ss_type" });
      this.ssTypeList = res.rows;
      const res3 = await getDictList({ dictType: "accessory_ss_location" });
      this.sswzList = res3.rows;
      const res4 = await getDictList({ dictType: "accessory_bz_type" });
      this.bzTypeList = res4.rows;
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
