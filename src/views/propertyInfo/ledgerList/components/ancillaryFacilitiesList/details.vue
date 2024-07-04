<template>
  <div class="app-container">
    <el-dialog title="附属设施" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        :disabled="!isBtn">

        <div class="card">

          <div class="title">
            基本信息
          </div>

          <div class="content">

            <el-row>

              <el-col :span="9">
                <el-form-item label="设施名称：" prop="facilityName">
                  <el-input v-model="ruleForm.facilityName" placeholder="输入名称"></el-input>
                </el-form-item>
              </el-col>

              <!-- <el-col :span="9">
                <el-form-item label="路产编号" prop="roadPropertyNumber">
                  <el-input v-model="ruleForm.roadPropertyNumber" placeholder="输入编号"></el-input>
                </el-form-item>
              </el-col> -->


            </el-row>


            <el-row>

              <el-col :span="9">
                <el-form-item label="单位名称：" prop="companyId">
                  <!-- <el-input disabled v-model="ruleForm.companyDesc"></el-input> -->

                  <el-select v-model="ruleForm.companyId" clearable placeholder="请选择" @change="setZDID">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>

                  <!-- <el-cascader :disabled="depList.length <= 0" :options="depList"
                    @change="cascdaerChange" :props="{ value: 'id' }"></el-cascader> -->

                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="建档部门：" prop="orgId">
                  <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="ancillaryFacilitiesCascader"
                    :key="cascaderKey" :options="DWList" @change="handleChange"
                    :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
                  <!-- <el-select v-model="ruleForm.companyDesc" clearable placeholder="请选择" @change="setZDID">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select> -->
                  <!-- 
                  <el-cascader v-model="ruleForm.orgId" :key="cascaderKey" :disabled="DWList.length <= 0" :options="DWList" @change="handleChange"
                    :props="{ value: 'id' }"></el-cascader> -->
                  <!-- <el-input disabled v-model="ruleForm.orgDesc"></el-input> -->

                </el-form-item>
              </el-col>


            </el-row>

            <el-row>

              <el-col :span="9">
                <el-form-item label="路段名称">
                  <el-select v-model="ruleForm.roadId" clearable placeholder="选择路段" @change="ldSelect">
                    <el-option v-for="(item, index) in roadList" :key="item.id + index" :label="item.roadDesc"
                      :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="路段编码：">
                  <el-input v-model="ruleForm.roadCode" disabled placeholder="输入路段编码"></el-input>
                </el-form-item>
              </el-col>

            </el-row>
          </div>

        </div>



        <el-collapse v-model="activeNames">

          <div class="card">

            <div class="title">
              设施信息
            </div>

            <!-- <el-collapse-item title="" name="1"> -->
            <!-- 1 -->
            <el-row>
              <el-col :span="9">
                <el-form-item label="路产内容：" prop="facilityDesc ">
                  <el-input placeholder="输入路产内容" v-model="ruleForm.facilityDesc" />
                </el-form-item>
              </el-col>

              <el-col :span="9">

                <el-form-item label="建立时间：" prop="buildDate">
                  <el-date-picker v-model="ruleForm.buildDate" type="date" placeholder="请选择日期"
                    value-format="yyyy-MM-dd" />
                </el-form-item>
              </el-col>

              <!-- <el-col :span="9">
                <el-form-item label="建立时间：" prop="buildDate">
                  <el-date-picker v-model="ruleForm.buildDate" type="year" placeholder="选择年份">
                  </el-date-picker>
                </el-form-item>
              </el-col> -->
            </el-row>




            <el-row>

              <el-col :span="9">
                <el-form-item label="起点桩号：" prop="startLineKmLevel">
                  <el-row>
                    <el-col :span="12">
                      <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.startLineKmLevel">
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.startLineMLevel">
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
                      <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.endLineKmLevel">
                        <template slot="prepend">k</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="ruleForm.endLineMLevel">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
            </el-row>



            <el-row>
              <!-- 1 -->
              <!-- <el-col :span="9">
                <el-form-item label="路产类型：" prop="installationTypeId">
                  <el-select v-model="ruleForm.installationTypeId" placeholder="请选择">
                    <el-option :label="item.dictLabel" :value="item.dictValue" v-for="item in ssTypeList"
                      :key="item.dictValue"></el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->
              <el-col :span="9">
                <el-form-item label="中心桩号：" prop="startLineKmLevel">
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
                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="面板尺寸：" prop="panelSize">
                  <el-input placeholder="请输入" v-model="ruleForm.panelSize" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>

              <el-col :span="9">
                <el-form-item label="路产数量：" prop="quantity">
                  <el-input placeholder="请输入" v-model="ruleForm.quantity" />
                </el-form-item>
              </el-col>

              <!-- 1 -->
              <el-col :span="9">
                <el-form-item label="设施状况：" prop="status">
                  <el-select v-model="ruleForm.status" clearable placeholder="请选择">
                    <!-- 1 -->
                    <el-option v-for="item in status" :key="item.value" :label="item.label"
                      :value="item.value"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="9">
                <el-form-item label="所在辖区：" prop="location">
                  <el-input placeholder="请输入" v-model="ruleForm.location" />
                </el-form-item>
              </el-col>
            </el-row>



            <el-collapse-item v-if="false" title="" name="2">
              <el-row v-if="Number(ruleForm.relationId) <= 121">
                <el-col :span="9">
                  <el-form-item label="施工单位：" prop="buildDesc">
                    <el-input placeholder="请输入" v-model="ruleForm.buildDesc" />
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="监理单位：" prop="controlDesc">
                    <el-input placeholder="请输入" v-model="ruleForm.controlDesc" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="9" v-if="Number(ruleForm.relationId) == 122">
                  <el-form-item label="设置单位：" prop="setDesc">
                    <el-input placeholder="请输入" v-model="ruleForm.setDesc" />
                  </el-form-item>
                </el-col>
                <el-col :span="9">
                  <el-form-item label="建设时间：" prop="buildDate">
                    <el-date-picker v-model="ruleForm.buildDate" type="datetime" placeholder="请选择日期"
                      value-format="yyyy-MM-dd hh:mm" />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-collapse-item>
          </div>



          <div class="card">

            <div class="title">
              设施照片
            </div>
            <el-collapse-item title="" name="3">
              <el-row>
                <!-- <el-form-item label="照片：" prop="installationPic" v-if="Number(ruleForm.relationId) <= 121">
                  <upload v-model="ruleForm.installationPic" :filesList="filesList" @returnRes="_returnRes"
                    @returnResDel="_returnResDel" />
                </el-form-item> -->
                <el-form-item label="设施照片：" prop="pic">
                  <upload :objParams="{newStyle: true}" v-model="ruleForm.pic" :filesList="filesList" @returnRes="_returnRes"
                    @returnResDel="_returnResDel" />
                </el-form-item>
              </el-row>
              <el-row>
                <el-form-item label="拍摄时间：" prop="picTime">
                  <el-date-picker v-if="Number(ruleForm.relationId) <= 121" v-model="ruleForm.picTime"
                    type="datetime" placeholder="请选择日期" value-format="yyyy-MM-dd hh:mm" />
                  <el-date-picker v-else v-model="ruleForm.picTime" type="datetime" placeholder="请选择日期"
                    value-format="yyyy-MM-dd hh:mm" />
                </el-form-item>
              </el-row>
              <!-- <el-row>
                <el-form-item label="近景照片：" prop="nearPic" v-if="Number(ruleForm.relationId) == 122">
                  <upload v-model="ruleForm.nearPic" :filesList="filesList1" :objParams="{ atmLimit: 1 }"
                    @returnRes="_returnRes1" @returnResDel="_returnResDel1" />
                </el-form-item>
              </el-row>
              <el-row v-if="Number(ruleForm.relationId) == 122">
                <el-col :span="9">
                  <el-form-item label="拍摄时间：" prop="nearPickTime">
                    <el-date-picker v-model="ruleForm.nearPickTime" type="datetime" placeholder="请选择日期"
                      value-format="yyyy-MM-dd hh:mm" />
                  </el-form-item>
                </el-col>
              </el-row> -->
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
import { getDeptList, getDictList, getDepartmentList, getDepartmentTree, getDeptListByUser } from "@/api/common.js";
import {
  reqRoadAccessoryInfoAdd,
  reqRoadTypeList,
  reqRoadAccessoryInfoInfo,
  reqUnMainLinkInfoList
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
    show(newVal) {
      this.isShow = newVal;
      if (!newVal) {
        this.resetForm("ruleForm");
      }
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
      // 路线名称数据
      XLList: [],
      // 联级选择器的key
      cascaderKey: 0,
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
        lineKmLevel: '',
        lineMLevel: '',
        numCnt: "",
        installationCategory: "",
        entryName: "",
        // 设施名称
        facilityName: '',
        // 路产编号
        roadPropertyNumber: '',
        // 路产数量
        quantity: '',
        // 所在辖区
        location: '',
        // 路产内容
        facilityDesc: '',
        // 设施状态
        status: '',
        pic: '',
        picTime: ''
      },
      // -------------
      status: [
        {
          label: '在用',
          value: 1
        },
        {
          label: '废弃',
          value: 0
        },
        {
          label: '停用',
          value: 2
        }
      ],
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
        // lineKmLevel: [
        //   { required: true, message: "请输入", trigger: "blur" },
        // ],
        // startLineKmLevel: [
        //   { required: true, message: "请输入", trigger: "blur" },
        // ],
        // endLineKmLevel: [
        //   { required: true, message: "请输入", trigger: "blur" },
        // ],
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

    // 用递归把数据数分割 data：需要分割的数据  limit：分割多少层 conunt:当前层数
    // handleTreeData(data, limit = 2, count = 1) {
    //   return data?.map((x) => ({
    //     ...x,
    //     children: count < limit ? this.handleTreeData(x.children, limit, count + 1) : null,
    //   }))
    // },

    // 单位名称联级选择方法
    // cascdaerChange(ids) {     
    //   this.ruleForm.companyDesc = ids[ids.length - 1]
    //   this.setZDID(this.ruleForm.companyDesc)
    // },


    ldSelect(v) {
      // console.log(this.XLList);
      this.roadList.map(t => {
        if (t.id == v) {
          this.ruleForm.roadCode = t.roadCode
          this.ruleForm.roadDesc = t.roadDesc
        }
      })
      // console.log(this.ruleForm);
    },

    // 部门级联选择器(弃用)
    async orgHandleChange(ids) {
      if (!ids) return
      this.ruleForm.orgId = ids[ids.length - 1]

      const param = {
        orgId: this.ruleForm.orgId,
        pageNum: 1,
        pageSize: 99,
      };
      this.ruleForm.roadDesc = ''
      const res = await reqUnMainLinkInfoList(param);
      this.XLList = res.rows;

    },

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
      this.imgsList = this.imgsList.filter(t => t.attachId != items.id)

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

    async getstateList() { },
    // 弃用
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
      // 请求路段名称
      const res = await reqRoadTypeList(param);
      this.roadList = res.rows;
      // console.log(res.rows);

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

      this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
      this.ruleForm.companyId = this.$store.getters.userInfo.companyId
      this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
      this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName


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

      if (this.imgsList.length != 0) {
        this.ruleForm.pic = this.imgsList.map(t => t.attachId).join(',')

        // if (Number(this.ruleForm.relationId) <= 121) this.ruleForm.installationPic = this.imgsList[0].fileUrl;
        // else {
        //   this.ruleForm.farPic = this.imgsList[0].fileUrl;
        //   this.ruleForm.pic = this.imgsList[0].fileUrl;

        // }

      } else {
        this.ruleForm.pic = ''

      }

      if (this.imgsList1.length != 0) this.ruleForm.nearPic = this.imgsList1[0].fileUrl;

      // 校验是否存在填了一个桩号 另一个没填
      let flag = this.checkLineLevel()
      if (!flag) {
        return
      }/*  */
      // console.log(this.ruleForm);

      this.$refs[formName].validate((valid) => {
        if (valid) {
          // for (let i = 0; i < this.roadList.length; i++) {
          //   if (this.ruleForm.roadCode == this.roadList[i].roadCode) {
          //     this.ruleForm.roadDesc = this.roadList[i].roadDesc;
          //     break;
          //   }
          // }
          if (this.isShowLoading) return;
          this.isShowLoading = true;
          // this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
          // this.ruleForm.companyId = this.$store.getters.userInfo.companyId
          // this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
          // this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName
          // console.log(this.ruleForm);
          reqRoadAccessoryInfoAdd(this.ruleForm, this.reqUrl, mod)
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

      this.ruleForm = {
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
        lineKmLevel: '',
        lineMLevel: '',
        numCnt: "",
        installationCategory: "",
        entryName: "",
        // 设施名称
        facilityName: '',
        // 路产编号
        roadPropertyNumber: '',
        // 路产数量
        quantity: '',
        // 所在辖区
        location: '',
        // 路产内容
        facilityDesc: '',
        // 设施状态
        status: '',
        pic: '',
        picTime: ''
      }



      this.filesList = [];
      this.imgsList = [];
      this.filesList1 = [];
      this.imgsList1 = [];
      this.$refs[formName].resetFields();

      this.cascaderKey = 0
      // console.log(this.roadList);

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
      const res = await reqRoadAccessoryInfoInfo(id);
      this.setZDID(res.data.companyId);
      this.ruleForm = res.data;
      // console.log(res);
      const ig = res.data
      //   ls = [],
      //   ls2 = [];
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
      //   row = {},
      //   row2 = {};


      // obj.name = ig.installationPic ? ig.installationPic : ig.farPic;

      // obj.url = ig.installationPic ? process.env.VUE_APP_BASE_API + ig.installationPic : process.env.VUE_APP_BASE_API + ig.farPic;

      // obj.response.data.name = ig.installationPic ? ig.installationPic : ig.farPic;
      // obj.response.data.url = ig.installationPic ? process.env.VUE_APP_BASE_API + ig.installationPic : process.env.VUE_APP_BASE_API + ig.farPic;
      // row.fileUrl = ig.installationPic ? ig.installationPic : ig.farPic;

      // 不知道上面farPic这个是干嘛的 但接口返回的picList才是图片集合
      // if(ig.picList)
      // ig.picList.map(t => {
      //   obj.name = t.installationPic ? t.installationPic : (t.fileName||t.name);
      //   obj.url = t.installationPic ? process.env.VUE_APP_BASE_API + t.installationPic : process.env.VUE_APP_BASE_API + t.fileUrl;
      //   obj.response.data.name = t.installationPic ? t.installationPic : (t.fileName||t.name);
      //   obj.response.data.url = t.installationPic ? process.env.VUE_APP_BASE_API + t.installationPic : process.env.VUE_APP_BASE_API + t.fileUrl;;

      //   ls.push(obj);

      // })

      // console.log(ls);
      // ls.push(obj);
      // this.imgsList.push(row);
      // this.filesList = ls;
      // obj2.name = ig.nearPic;
      // obj2.url = process.env.VUE_APP_BASE_API + ig.nearPic;

      // obj2.response.data.name = ig.nearPic;
      // obj2.response.data.url = process.env.VUE_APP_BASE_API + ig.nearPic;

      // row2.fileUrl = ig.nearPic;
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



      // console.log(this.filesList1)
      // console.log(this.imgsList1)
    },

    // 级联选择器
    async handleChange(id) {
      // const param = {
      //   ...this.ruleForm,
      //   pageNum: 1,
      //   pageSize: 99,
      // };
      // this.ruleForm.roadDesc = ''
      // const res = await reqRoadTypeList(param);
      // this.roadList = res.rows;

      if (this.$refs.ancillaryFacilitiesCascader) {
        this.ruleForm.orgDesc = this.$refs.ancillaryFacilitiesCascader.getCheckedNodes()[0]?.data.label //获取联级选择器的label值
        this.$refs.ancillaryFacilitiesCascader.dropDownVisible = false
      }
    },

    async setZDID(e) {
      // 先把部门上一次的数据清空
      this.DWList = [];
      this.ruleForm.orgId = undefined;
      this.ruleForm.orgDesc = undefined;
      this.ruleForm.companyDesc = this.depList.filter(t => t.deptId == e)[0].deptName

      this.cascaderKey = 0
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      this.DWList = res1.data;

      const param = {
        pageNum: 1,
        pageSize: 99,
        companyId: e,
      };
      const res = await reqRoadTypeList(param);
      this.roadList = res.rows;
    },
    async INITDATA() {
      const res5 = await getDictList({ dictType: "tunnel_direction" });
      this.upAndDownList = res5.rows;
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;
      const res = await getDictList({ dictType: "accessory_ss_type" });
      this.ssTypeList = res.rows;
      const res3 = await getDictList({ dictType: "accessory_ss_location" });
      this.sswzList = res3.rows;
      const res4 = await getDictList({ dictType: "accessory_bz_type" });
      this.bzTypeList = res4.rows;

      // const res1 = await getDeptList({ parentId: 10137, status: 0 });
      // this.depList = res1.data
    },
  },
};
</script>



<style scoped lang="scss">
.uploadStyle .el-upload--picture-card .content_text {
  transform: translate(105%, -38%);
}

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
