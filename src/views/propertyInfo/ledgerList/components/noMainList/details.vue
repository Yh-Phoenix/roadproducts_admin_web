<template>
  <div class="app-container">
    <el-dialog title="非主线路段" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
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
              <el-form-item label="单位名称：" prop="companyId">
                <!-- <el-input disabled v-model="ruleForm.companyDesc"></el-input> -->
                <el-select :disabled="isEdit" v-model="ruleForm.companyId" clearable placeholder="请选择"
                  @change="setZDID">
                  <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="路产保护中队：" prop="orgId">
                <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="myCascader" :key="cascaderKey"
                  :options="DWList" @change="handleChange"
                  :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
                <!-- <el-input disabled v-model="ruleForm.orgDesc"></el-input> -->
                <!-- <el-select v-model="ruleForm.orgId" clearable placeholder="请选择" disabled>
                  <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select> -->
              </el-form-item></el-col>
          </el-row>
          <el-row>

            <el-col :span="9">
              <el-form-item label="路线名称：" prop="roadId">
                <el-select :disabled="isEdit" filterable v-model="ruleForm.roadId" clearable placeholder="请选择"
                  @change="setInitPage">
                  <el-option v-for="(item, index) in roadList" :key="index" :label="item.roadDesc"
                    :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="9">
              <el-form-item label="路线编码：">
                <el-input :disabled="isEdit" v-model="ruleForm.roadCode" disabled></el-input>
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
              <el-form-item label="路段分类：" prop="roadSectionClassId">
                <el-select :disabled="isEdit" v-model="ruleForm.roadSectionClassId" clearable placeholder="请选择">
                  <el-option v-for="item in typeList" :key="item.value" :label="item.label"
                    :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="9">
              <el-form-item label="互通桩号：" prop="startLineKmLevel">
                <el-row>
                  <el-col :span="12">
                    <el-input :disabled="isEdit" placeholder="请输入" v-model="ruleForm.startLineKmLevel"
                      oninput="value=value.replace(/[^0-9]/g,'')">
                      <template slot="prepend">K</template>
                    </el-input>
                  </el-col>

                  <el-col :span="12">
                    <el-form-item label="" prop="endLineMLevel">
                      <el-input :disabled="isEdit" placeholder="请输入" v-model="ruleForm.endLineMLevel"
                        oninput="value=value.replace(/[^0-9]/g,'')">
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
              <el-form-item label="互通名称：" prop="interFlowDesc">
                <el-input :disabled="isEdit" v-model="ruleForm.interFlowDesc"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="互通类型：" prop="interFlowTypeId">
                <el-select :disabled="isEdit" v-model="ruleForm.interFlowTypeId" clearable placeholder="请选择">
                  <el-option v-for="item in interFlowTypeList" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="9">
              <el-form-item label="互通形式：" prop="interFlowFormId">
                <el-select :disabled="isEdit" v-model="ruleForm.interFlowFormId" clearable placeholder="请选择">
                  <el-option v-for="item in interFlowXSList" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="匝道数量：" prop="rampCount">
                <el-input :disabled="isEdit" v-model="ruleForm.rampCount" disabled></el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="9">
              <el-form-item label="匝道总长：" prop="rampDistance">
                <el-input :disabled="isEdit" placeholder="请输入内容" v-model="ruleForm.rampDistance">
                  <template slot="append">m</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="9">
              <el-form-item label="枢纽id：" prop="rampDistance">
                <el-input :disabled="isEdit" placeholder="请输入枢纽id" v-model="ruleForm.timsHubId">
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </div>

        <div class="card">
          <div class="title">
            匝道信息
          </div>
          <el-row style="padding: 15px;">
            <!-- <el-collapse v-model="activeNames">
              <el-collapse-item title="" name="1"> -->
            <el-table :data="ruleForm.rampList" border style="width: 100%">
              <el-table-column fixed prop="date" label="匝道编号" width="100">
                <template slot-scope="scope">
                  <el-input :disabled="isEdit" v-model="scope.row.rampCode"></el-input>
                </template>
              </el-table-column>
              <el-table-column fixed prop="date" label="匝道名称(方向)" width="100">
                <template slot-scope="scope">
                  <el-input :disabled="isEdit" v-model="scope.row.rampDesc"></el-input>
                </template>
              </el-table-column>

              <el-table-column fixed prop="date" label="起点桩号" width="200">
                <template slot-scope="scope">
                  <el-row>
                    <el-col :span="12">
                      <el-input :disabled="isEdit" placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                        v-model="scope.row.startLineKmLevel" class="x_w_l">
                        <template slot="prepend">{{ scope.row.rampCode }}K</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input :disabled="isEdit" class="x_w_l" placeholder="请输入"
                        oninput="value=value.replace(/[^0-9\.]/g,'')" v-model="scope.row.startLineMLevel">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </template>
              </el-table-column>
              <el-table-column fixed prop="date" label="终点桩号" width="200">
                <template slot-scope="scope">
                  <el-row>
                    <el-col :span="12">
                      <el-input :disabled="isEdit" class="x_w_l" placeholder="请输入"
                        oninput="value=value.replace(/[^0-9]/g,'')" v-model="scope.row.endLineKmLevel">
                        <template slot="prepend">{{ scope.row.rampCode }}K</template>
                      </el-input>
                    </el-col>
                    <el-col :span="12">
                      <el-input :disabled="isEdit" class="x_w_l" placeholder="请输入"
                        oninput="value=value.replace(/[^0-9\.]/g,'')" v-model="scope.row.endLineMLevel">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-col>
                  </el-row>
                </template>
              </el-table-column>
              <el-table-column fixed prop="date" label="路面长度(m)" width="100">
                <template slot-scope="scope">
                  <el-input :disabled="isEdit" v-model="scope.row.highWayLength" @blur='setNums()'
                    oninput="value=value.replace(/[^0-9]\./g,'')"></el-input>
                </template>
              </el-table-column>
              <el-table-column fixed prop="date" label="路面宽度(m)" width="100">
                <template slot-scope="scope">
                  <el-input :disabled="isEdit" v-model="scope.row.highWayWidth"
                    oninput="value=value.replace(/[^0-9]\./g,'')"></el-input>
                </template>
              </el-table-column>
              <el-table-column v-if="isBtn && !isEdit" fixed="right" label="操作" width="90">
                <template slot-scope="scope">
                  <el-button @click="handleAdd(scope.row)" type="text" size="small">添加</el-button>
                  <el-button @click="handleDel(scope.row)" type="text" size="small">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
            <!-- </el-collapse-item>
            </el-collapse> -->
          </el-row>

          <el-row style="padding: 15px;">
            <el-form-item label="备注：" prop="remark">
              <el-input :disabled="isEdit" type="textarea" v-model="ruleForm.remark"></el-input>
            </el-form-item>
          </el-row>

        </div>

        <!-- <el-form-item v-if="isBtn"> -->
        <div v-if="isBtn" class="btn-group" style="display: flex; justify-content: center;">

          <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </div>

        <!-- </el-form-item> -->
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import { getDeptList, getDictList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
import {
  reqUnMainLinkInfoAdd,
  getUnMainLinkInfo,
  reqUnMainLinkInfoInfo,
  mainRoadInfoQuery,
  mainRoadList
} from "@/api/propertyInfo";
export default {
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
        this.ruleForm.rampList[0].relationId = newName.relationId;
      },
      immediate: true,
    },
  },
  components: {},
  data() {
    return {
      isEdit: false,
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
      activeNames: ["1"],
      typeList: [
        {
          label: "互通",
          value: "111",
        },
        {
          label: "连接线",
          value: "112",
        },
      ],
      ruleForm: {
        relationId: "",
        roadSectionClassId: "111",
        interFlowDesc: "",
        rampCount: "1",
        interFlowTypeId: "",
        interFlowTypeName: "",
        interFlowFormId: "",
        interFlowFormName: "",
        orgId: "",
        orgDesc: "",
        companyId: "",
        companyDesc: "",
        roadId: "",
        roadCode: "",
        roadDesc: "",
        rampDistance: "",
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
        rampList: [
          {
            relationId: "",
            rampCode: "",
            rampDesc: "",
            startLineKmLevel: "",
            startLineMLevel: "",
            endLineMLevel: "",
            endLineKmLevel: "",
            highWayLength: "",
            highWayWidth: "",
            orgId: "",
            orgDesc: "",
            companyId: "",
            companyDesc: "",
          },
        ],
      },
      rules: {
        roadId: [{ required: true, message: "请选择", trigger: "change" }],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        technicalLevel: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        interFlowDesc: [{ required: true, message: "请填写", trigger: "blur" }],
        startLocationDesc: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        endDirection: [{ required: true, message: "请填写", trigger: "blur" }],
        startDirection: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        endLineKmLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        startLineKmLevel: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        endLineMLevel: [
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
    async handleChange(id) {

      if (this.$refs.myCascader) {
        this.ruleForm.orgDesc = this.$refs.myCascader.getCheckedNodes()[0]?.data.label //获取联级选择器的label值
        this.$refs.myCascader.dropDownVisible = false
      }
      const param = {
        companyId: this.ruleForm.companyId,
        orgId: id,
        pageNum: 1,
        pageSize: 500,
        // relationId:this.ruleForm.relationId
      };
      const res1 = await mainRoadList(param);
      this.roadList = res1.rows;
    },

    handleAdd(row) {
      // console.log(row);
      let obj = {
        relationId: this.ruleForm.relationId,
        rampCode: "",
        rampDesc: "",
        startLineKmLevel: "",
        startLineMLevel: "",
        endLineMLevel: "",
        endLineKmLevel: "",
        highWayLength: "",
        highWayWidth: "",
        orgId: "",
        orgDesc: "",
        companyId: "",
        companyDesc: "",
      };
      this.ruleForm.rampList.push(obj);
      this.ruleForm.rampCount = this.ruleForm.rampList.length;
    },
    handleDel(item) {
      if (this.ruleForm.rampList.length == 1) return;
      var index = this.ruleForm.rampList.indexOf(item)
      if (index !== -1) {
        this.ruleForm.rampList.splice(index, 1)
      }
      this.ruleForm.rampCount = this.ruleForm.rampList.length;

      this.setNums();
    },
    async getstateList() {
      const res = await getDictList({ dictType: "un_main_line_htlx" });
      this.interFlowTypeList = res.rows;
      const res2 = await getDictList({ dictType: "un_main_line_htxs" });
      this.interFlowXSList = res2.rows;
    },
    setInitPage(e) {
      for (let i = 0; i < this.roadList.length; i++) {
        if (this.roadList[i].id == e) {
          this.ruleForm.roadCode = this.roadList[i].roadCode;

          this.ruleForm.technicalLevel = this.roadList[i].technicalLevel;
          // this.setZDID(this.ruleForm.companyId);
          // this.ruleForm.orgId = this.roadList[i].orgId;
          // this.ruleForm.orgDesc = this.roadList[i].orgDesc;
          // this.ruleForm.companyId = this.roadList[i].companyId;
          // this.ruleForm.companyDesc = this.roadList[i].companyDesc;
          break;
        }
      }
    },
    async getData() {
      const user = this.$store.getters.userInfo;
      let companyId = '', orgId = '';
      if (!user.admin) {
        companyId = user.companyId;
      }
      // const formInline = {
      //   relationId: "105",
      //   companyId: companyId,
      //   orgId: orgId,
      //   roadDesc: "",
      //   technicalLevel: "",
      // };
      const param = {
        companyId,
        // ...formInline,
        pageNum: 1,
        pageSize: 500,
        // relationId:this.ruleForm.relationId
      };
      const res = await mainRoadList(param);
      this.roadList = res.rows;

      // 公司列表获取
      const res1 = await getDeptListByUser()
      this.depList = res1.data;

      const res2 = await getDepartmentTree({ ancestors: this.ruleForm.companyId, isFilter: true })
      this.DWList = res2.data;

      // 如果是集团领导或者admin就不用默认显示部门和中队
      user.roles.map(t => {
        if (t.roleKey == "jtld" || t.admin) {
          this.isShowInformation = false
        }
      })

      if (!this.isShowInformation) {
        return
      }

      this.ruleForm.companyDesc = user.companyName
      this.ruleForm.companyId = user.companyId
      this.ruleForm.orgId = user.dept.deptId
      this.ruleForm.orgDesc = user.dept.deptName

      // console.log(this.ruleForm);
    },
    setNums() {
      let ls = this.ruleForm.rampList, num = 0;
      for (let i = 0; i < ls.length; i++) {
        num += Number(ls[i].highWayLength)
      };
      this.ruleForm.rampDistance = num;
    },
    submitForm(formName) {
      let mod = this.reqUrl == "add" ? "post" : "put";

      for (let i = 0; i < this.roadList.length; i++) {
        if (this.ruleForm.roadId == this.roadList[i].id) {
          this.ruleForm.roadDesc = this.roadList[i].roadDesc;
          break;
        }
      }
      this.ruleForm.rampList.map(t => {
        // 手动校验 有一个填了另一个必须填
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
            return
          }

        }
        // 终点桩号验证
        if (t.endLineKmLevel || t.endLineMLevel) {
          let flag = false
          if (t.endLineKmLevel && t.endLineMLevel) {
            flag = true
          }

          if (!flag) {
            this.$message({
              message: "请填写完整的终点桩号",
              type: "warning",
            });
            return
          }

        }
      })
      // this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
      // this.ruleForm.companyId = this.$store.getters.userInfo.companyId
      // this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
      // this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.isShowLoading) return;
          this.isShowLoading = true;
          reqUnMainLinkInfoAdd(this.ruleForm, this.reqUrl, mod)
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
      // setTimeout(()=>{
      //         this.$refs[formName].resetFields();
      // },500)

      const obj = {
        relationId: this.ruleForm.relationId,
        rampCode: "",
        rampDesc: "",
        startLineKmLevel: "",
        startLineMLevel: "",
        endLineMLevel: "",
        endLineKmLevel: "",
        highWayLength: "",
        highWayWidth: "",
        orgId: "",
        orgDesc: "",
        companyId: "",
        companyDesc: "",
      }
      this.ruleForm.rampList = [];
      this.ruleForm.rampList.push(obj);
      this.ruleForm.relationId = undefined;
      this.ruleForm.roadSectionClassId = '111';
      this.ruleForm.interFlowDesc = '';
      this.ruleForm.rampCount = '1';
      this.ruleForm.interFlowTypeId = '';
      this.ruleForm.interFlowTypeName = '';
      this.ruleForm.interFlowFormId = '';
      this.ruleForm.interFlowFormName = '';
      this.ruleForm.orgId = undefined;
      this.ruleForm.orgDesc = undefined;
      this.ruleForm.companyDesc = undefined;
      this.ruleForm.companyId = undefined;
      this.ruleForm.roadId = undefined;
      this.ruleForm.roadCode = undefined;
      this.ruleForm.roadDesc = undefined;
      this.ruleForm.rampDistance = undefined;
      this.ruleForm.startDirection = undefined;
      this.ruleForm.startLocationDesc = undefined;
      this.ruleForm.mainRoadDistance = undefined;
      this.ruleForm.technicalLevel = undefined;
      this.ruleForm.startLineMLevel = undefined;
      this.ruleForm.endLineMLevel = undefined;
      this.ruleForm.endLineKmLevel = undefined;
      this.ruleForm.startLineKmLevel = undefined;
      this.ruleForm.endDirection = undefined;
    },
    setIsShowBtn(status) {
      this.isBtn = status;
    },
    setUrl(v) {
      this.reqUrl = v;

      // 表单是否可修改
      // this.isEdit = true
      // if (v == 'edit' && this.$store.state.user.userInfo.admin) {
      //   this.isEdit = false
      // }
    },
    async getInfo(id, row) {
      const res = await reqUnMainLinkInfoInfo(id);
      // this.setZDID(res.data.companyId);
      if (res.data.rampList.length == 0) {
        res.data.rampList.push({
          relationId: res.data.relationId,
          rampCode: "",
          rampDesc: "",
          startLineKmLevel: "",
          startLineMLevel: "",
          endLineMLevel: "",
          endLineKmLevel: "",
          highWayLength: "",
          highWayWidth: "",
          orgId: "",
          orgDesc: "",
          companyId: "",
          companyDesc: "",
        })
      }
      this.ruleForm = res.data;
      // this.ruleForm.roadSectionClassId = typeof (this.ruleForm.roadSectionClassId) == 'number' ? String(this.ruleForm.roadSectionClassId) : ''
      // console.log(res)
      this.isShow = true;
      const param = {
        companyId: row.companyId,
        orgId: row.orgId,
        pageNum: 1,
        pageSize: 500,
        // relationId:this.ruleForm.relationId
      };
      const res1 = await mainRoadList(param);
      this.roadList = res1.rows;

      this.roadList.map(t => {
        if (t.roadDesc == this.ruleForm.roadDesc) {
          this.ruleForm.roadCode = t.roadCode
          // console.log(t.roadCode);
        }
      })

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
      // console.log(this.DWList);

      const param = {
        pageNum: 1,
        pageSize: 500,
        companyId: e,
      };
      const res = await mainRoadList(param);
      this.roadList = res.rows;

    },
    async INITDATA() {
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;
    },
  },
};
</script>


<style scoped lang="scss">
.card {

  background: #FFFFFF;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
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
