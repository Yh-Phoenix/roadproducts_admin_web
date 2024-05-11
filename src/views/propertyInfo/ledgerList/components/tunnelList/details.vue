<template>
  <div class="app-container">
    <el-dialog title="隧道" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        :disabled="!isBtn">

        <div class="card">
          <div class="title">
            基本信息
          </div>
          <!-- <el-row>
            <el-form-item label="路线名称：" prop="roadId">
              <el-select v-model="ruleForm.roadId" clearable placeholder="请选择" @change="setInitPage">
                <el-option v-for="(item, index) in roadList" :key="index" :label="item.roadDesc"
                  :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-row> -->

          <el-row>
            <el-col :span="9">
              <el-form-item label="路线名称：" prop="roadId">
                <el-select v-model="ruleForm.roadId" clearable placeholder="请选择" @change="setInitPage">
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
                <!-- <el-input disabled v-model="ruleForm.companyDesc"></el-input> -->
                <el-select v-model="ruleForm.companyId" clearable placeholder="请选择" @change="setZDID">
                  <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="9">
              <el-form-item label="路产保护中队：" prop="orgId">
                <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="tunneCascader" :key="cascaderKey"
                  :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                  expand-trigger="hover"></el-cascader> -->
                <!-- <el-input disabled v-model="ruleForm.orgDesc"></el-input> -->
                <!-- <el-select v-model="ruleForm.orgId" clearable placeholder="请选择" disabled>
                  <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>  -->
              <!-- </el-form-item></el-col> -->
          </el-row>
        </div>


        <el-collapse v-model="activeNames">
          <div class="card">
            <div class="title">
              隧道信息
            </div>
            <el-collapse-item title="" name="1">
              <el-row>
                <el-col :span="9"> </el-col>
                <el-col :span="9"> </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="隧道名称：" prop="tunnelDesc">
                    <el-input v-model="ruleForm.tunnelDesc"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="隧道编码：" prop="tunnelCode">
                    <el-input v-model="ruleForm.tunnelCode"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="隧道长度分类：" prop="tunnelLengthTypeId">
                    <el-select v-model="ruleForm.tunnelLengthTypeId" clearable placeholder="请选择">
                      <el-option v-for="item in lenTypeList" :key="item.dictValue" :label="item.dictLabel"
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
                        <el-form-item label="" prop="startLineMLevel">
                          <el-input placeholder="请输入" v-model="ruleForm.startLineMLevel">
                            <template slot="prepend">+</template>
                          </el-input>
                        </el-form-item>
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
                        <el-form-item label="" prop="endLineMLevel">
                          <el-input placeholder="请输入" v-model="ruleForm.endLineMLevel">
                            <template slot="prepend">+</template>
                          </el-input>
                        </el-form-item>

                      </el-col>
                    </el-row>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="中心桩号：" prop="lineKmLevel">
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
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="是否分离式隧道：" prop="isSeparateTunnelId">
                    <el-select v-model="ruleForm.isSeparateTunnelId" clearable placeholder="请选择">
                      <el-option v-for="item in SeparateList" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="上下行方向：" prop="upAndDownDirectionId">
                    <el-select v-model="ruleForm.upAndDownDirectionId" clearable placeholder="请选择">
                      <el-option v-for="item in upAndDownList" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="隧道长度：" prop="tunnelLength">
                    <el-input placeholder="请输入内容" v-model="ruleForm.tunnelLength">
                      <template slot="append">m</template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="隧道净高：" prop="tunnelHeight">
                    <el-input placeholder="请输入内容" v-model="ruleForm.tunnelHeight">
                      <template slot="append">m</template>
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="隧道净宽：" prop="tunnelWidth">
                    <el-input placeholder="请输入内容" v-model="ruleForm.tunnelWidth">
                      <template slot="append">m</template>
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="隧道全宽：" prop="tunnelTotalWidth">
                    <el-input placeholder="请输入内容" v-model="ruleForm.tunnelTotalWidth">
                      <template slot="append">m</template>
                    </el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="隧道照明：" prop="tunnelLightId">
                    <el-select v-model="ruleForm.tunnelLightId" clearable placeholder="请选择">
                      <el-option v-for="item in tunnelLightList" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="隧道通风：" prop="tunnelWindId">
                    <el-select v-model="ruleForm.tunnelWindId" clearable placeholder="请选择">
                      <el-option v-for="item in tunnelWindList" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="路面面层类型：" prop="roadUpTypeId">
                    <el-select v-model="ruleForm.roadUpTypeId" clearable placeholder="请选择">
                      <el-option v-for="item in roadUpTypeIdList" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-collapse-item>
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
                  <el-form-item label="监理单位：" prop="controlDesc">
                    <el-input placeholder="请输入内容" v-model="ruleForm.controlDesc">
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
                  <el-form-item label="建成通车日期：" prop="openCrossDate">
                    <el-date-picker v-model="ruleForm.openCrossDate" type="datetime" value-format="yyyy-MM-dd HH:mm"
                      placeholder="选择日期时间">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="总造价：" prop="totalCost">
                    <el-input placeholder="请输入内容" v-model="ruleForm.totalCost">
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
            <el-collapse-item title="" name="3">
              <el-row>
                <el-form-item label="照片" prop="pic">
                  <upload v-model="ruleForm.pic" :filesList="filesList" @returnRes="_returnRes"
                    @returnResDel="_returnResDel" />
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
              </el-row>
              <el-row>
                <el-form-item label="备注：" prop="remark">
                  <el-input type="textarea" v-model="ruleForm.remark"></el-input>
                </el-form-item>
              </el-row>
            </el-collapse-item>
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
  reqRoadTunnelAdd,
  reqRoadTypeList,
  reqRoadTunnelInfo,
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
      interFlowTypeList: [],
      interFlowXSList: [],
      activeNames: ["1", "2", "3"],
      ruleForm: {
        relationId: "",
        roadId: "",
        roadSectionClassId: "112",
        interFlowDesc: "",
        tollStationDesc: "",
        rampNum: "1",
        interFlowTypeId: "",
        interFlowTypeName: "",
        interFlowFormId: "",
        interFlowFormName: "",
        orgId: "",
        orgDesc: "",
        companyId: "",
        picTunnel: "",
        pic: '',
        picList: '',
        companyDesc: "",
        roadCode: "",
        roadDesc: "",
        sumLength: "",
        technicalLevel: "",
        startLineKmLevel: "",
        endLineMLevel: "",
        endLineKmLevel: "",
        startLineMLevel: "",
        startLineKmLevel: "",
        endDirection: "",
        startDirection: "",
        startLocationDesc: "",
        mainRoadDistance: "",
        remark: "",
        linkLength: "",
        linkWidth: "",

        tunnelDesc: "",
        tunnelCode: "",
        tunnelLengthTypeId: "",
        lineMLevel: "",
        lineKmLevel: "",
        isSeparateTunnelId: "",
        upAndDownDirectionId: "",
        tunnelLength: "",
        tunnelTotalWidth: "",
        tunnelHeight: "",
        tunnelWidth: "",
        tunnelLightId: "",
        tunnelWindId: "",
        buildOrgDesc: "",
        builderOrgDesc: "",
        controlDesc: "",
        openCrossDate: "",
        buildEndDate: "",
        buildStartDate: "",
        totalCost: "",
        picTime: "",
        roadUpTypeId: "",
      },
      lenTypeList: [],
      SeparateList: [],
      upAndDownList: [],
      tunnelLightList: [],
      tunnelWindList: [],
      roadUpTypeIdList: [],
      filesList: [],
      imgsList: [],
      rules: {
        roadId: [{ required: true, message: "请选择", trigger: "change" }],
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
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        technicalLevel: [
          { required: true, message: "请选择", trigger: "change" },
        ],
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
        tunnelDesc: [{ required: true, message: "请填写", trigger: "blur" }],
        startDirection: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        endLineKmLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        endLineMLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        startLineKmLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        startLineMLevel: [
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
      if (this.$refs.tunneCascader) {
        this.ruleForm.orgDesc = this.$refs.tunneCascader.getCheckedNodes()[0]?.data.label //获取联级选择器的label值
        this.$refs.tunneCascader.dropDownVisible = false
      }
    },

    // 去重方法
    removeDuplicate(arr) {
      const newArr = []
      arr.forEach(item => {
        if (newArr.indexOf(item) === -1) {
          newArr.push(item)
        }
      })
      return newArr // 返回一个新数组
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
      const obj = {
        name: items.fileName,
        attachId: items.id,
        fileUrl: items.fileUrl,
      };
      this.imgsList = this.imgsList.filter(t => t.attachId != obj.attachId)

      // const ls = this.imgsList;
      // for (let i = 0; i < ls.length; i++) {
      //   if (ls[i].attachId == obj.attachId) {
      //     this.imgsList.splice(i, 1);
      //     break;
      //   }
      // }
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
    },
    setInitPage(e) {
      for (let i = 0; i < this.roadList.length; i++) {
        if (this.roadList[i].id == e) {
          this.ruleForm.roadCode = this.roadList[i].roadCode;

          this.ruleForm.technicalLevel = this.roadList[i].technicalLevel;
          // this.setZDID(this.ruleForm.companyId);
          // this.ruleForm.companyId = this.roadList[i].companyId;
          // this.ruleForm.companyDesc = this.roadList[i].companyDesc;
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

      for (let i = 0; i < this.roadList.length; i++) {
        if (this.ruleForm.roadCode == this.roadList[i].roadCode) {
          this.ruleForm.roadDesc = this.roadList[i].roadDesc;
          break;
        }
      }
      // this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
      // this.ruleForm.companyId = this.$store.getters.userInfo.companyId
      // this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
      // this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName
      if (this.imgsList.length != 0) {
        // console.log(this.imgsList);
        let arr = this.imgsList.map(t => t.attachId)
        this.ruleForm.pic = this.removeDuplicate(arr).join(',');
      }

      // 传picList会报错
      delete this.ruleForm.picList

      // 手动校验 有一个填了另一个必须填
      // 中心桩号验证
      if (this.ruleForm.lineKmLevel || this.ruleForm.lineMLevel) {
        let flag = false
        if (this.ruleForm.lineKmLevel && this.ruleForm.lineMLevel) {
          flag = true
        }
        if (!flag) {
          this.$message({
            message: "请填写完整的中心桩号",
            type: "warning",
          });
          return
        }

      }

      // 不知道什么原因relationId变成105(主线路段) 在下面强写成102
      if (this.ruleForm.relationId=='105') {
        this.ruleForm.relationId = '102'
      }

      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.isShowLoading) return;
          this.isShowLoading = true;
          reqRoadTunnelAdd(this.ruleForm, this.reqUrl, mod)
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
      // this.ruleForm.roadId = undefined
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
      const res = await reqRoadTunnelInfo(id);
      this.setZDID(res.data.companyId);
      this.ruleForm = res.data;
      this.ruleForm.tunnelWindId = this.ruleForm.tunnelWindId ? String(this.ruleForm.tunnelWindId) : ''
      this.ruleForm.tunnelLightId = this.ruleForm.tunnelLightId ? String(this.ruleForm.tunnelLightId) : ''
      this.ruleForm.tunnelLengthTypeId = this.ruleForm.tunnelLengthTypeId ? String(this.ruleForm.tunnelLengthTypeId) : ''
      this.ruleForm.isSeparateTunnelId = this.ruleForm.isSeparateTunnelId ? String(this.ruleForm.isSeparateTunnelId) : ''
      this.ruleForm.upAndDownDirectionId = this.ruleForm.upAndDownDirectionId ? String(this.ruleForm.upAndDownDirectionId) : ''
      this.ruleForm.roadUpTypeId = this.ruleForm.roadUpTypeId ? String(this.ruleForm.roadUpTypeId) : ''
      

      console.log(res);
      // this.ruleForm.upAndDownDirectionId = this.ruleForm.upAndDownDirectionId?String(this.ruleForm.upAndDownDirectionId):''
      const ig = res.data
      //   ls = [];
      // let obj = {
      //   response: {
      //     data: {},
      //   },
      // },
      //   row = {};
      // obj.name = ig.picTunnel;
      // obj.fileName = ig.picTunnel;
      // obj.id = ig.picTunnel;
      // obj.fileUrl = ig.picTunnel;
      // obj.url = process.env.VUE_APP_BASE_API + ig.picTunnel;

      // obj.response.data.name = ig.picTunnel;
      // obj.response.data.fileName = ig.picTunnel;
      // obj.response.data.id = ig.picTunnel;
      // obj.response.data.fileUrl = ig.picTunnel;
      // obj.response.data.url = process.env.VUE_APP_BASE_API + ig.picTunnel;

      // row.name = ig.picTunnel;
      // row.attachId = ig.picTunnel;
      // row.fileUrl = ig.picTunnel;
      // ls.push(obj);
      // this.imgsList.push(row);
      // this.filesList = ls;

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
      // const res1 = await getDeptList({ parentId: e, status: 0 });
      // this.DWList = res1.data;

      this.cascaderKey = 0
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      this.DWList = res1.data;

      const param = {
        companyId: e,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await reqRoadTypeList(param);
      this.roadList = res.rows;
    },
    async INITDATA() {
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;
      // 获取公司列表
      const res1 = await getDeptListByUser()
      this.depList = res1.data;
      //  获取中队列表
      const res3 = await getDepartmentTree({ ancestors: this.$store.getters.userInfo.companyId, isFilter: true })
      this.cascaderKey++
      this.DWList = res3.data;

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
.app-container {
  background-color: #fff;
}

.card {

  background: #FFFFFF;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-bottom: 20px;
  border: 1px solid #eaedf2;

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

.demo-ruleForm {
  max-height: 700px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    display: none;
  }
}
</style>
