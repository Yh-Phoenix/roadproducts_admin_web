<template>
  <div class="app-container">
    <el-dialog title="其他" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        :disabled="!isBtn">
        <div class="card">
          <div class="title">基础信息</div>
          <!-- <el-row>
            <el-col :span="9">
              <el-form-item label="路线名称：" prop="roadId">
                <el-select v-model="ruleForm.roadId" clearable placeholder="请选择" @change="setInitPage">
                  <el-option v-for="(item, index) in roadList" :key="index" :label="item.roadDesc"
                    :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row> -->

          <el-row>
            <el-col :span="9">
              <el-form-item label="设施名称：" prop="facilityName">
                <el-input v-model="ruleForm.facilityName" placeholder="输入名称"></el-input>
              </el-form-item>
            </el-col>
          </el-row>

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
                <el-cascader v-model="ruleForm.orgId" popper-class="cascader" ref="otherCascader" :key="cascaderKey"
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
          <div class="card" v-if="ruleForm.relationId == '123'">
            <div class="title">监控中心信息</div>
            <!-- <el-collapse-item title="监控中心信息" name="1"> -->
            <el-row>
              <el-col :span="9">
                <el-form-item label="监控中心名称：" prop="monitorCenter">
                  <el-input placeholder="请输入" v-model="ruleForm.monitorCenter" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label-width="150px" label="监控系统管理体制：" prop="monitorSystemDesc">
                  <el-input placeholder="请输入" v-model="ruleForm.monitorSystemDesc" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="9">
                <el-form-item label="监控级别：" prop="monitorLevel">
                  <el-input placeholder="请输入" v-model="ruleForm.monitorLevel" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="监控设备：" prop="monitorEquipment">
                  <el-input placeholder="请输入" v-model="ruleForm.monitorEquipment" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="9">
                <el-form-item label="负责人：" prop="userName">
                  <el-input placeholder="请输入" v-model="ruleForm.userName" />
                </el-form-item>
              </el-col>
              <el-col :span="9">
                <el-form-item label="建设时间：" prop="buildTime">
                  <el-date-picker v-model="ruleForm.buildTime" type="datetime" value-format="yyyy-MM-dd HH:mm"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <!-- </el-collapse-item> -->
          </div>

          <div class="card" v-else>
            <div class="title">设施信息</div>

            <el-row>
              <el-col :span="9">
                <el-form-item label="路产内容：" prop="roadProductContent ">
                  <el-input placeholder="输入路产内容" v-model="ruleForm.roadProductContent" />
                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="建立时间：" prop="buildTime">
                  <el-date-picker v-model="ruleForm.buildTime" type="datetime" placeholder="请选择日期"
                    value-format="yyyy-MM-dd hh:mm" />
                </el-form-item>
              </el-col>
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
              <el-col :span="9">
                <el-form-item label="中心桩号：" prop="lineKmLevel">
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
                <el-form-item label="所在辖区：" prop="roadProductLocation">
                  <el-input placeholder="请输入" v-model="ruleForm.roadProductLocation" />
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="9">
                <el-form-item label="路产数量：" prop="roadProductQuantity">
                  <el-input placeholder="请输入" v-model="ruleForm.roadProductQuantity" />
                </el-form-item>
              </el-col>

              <el-col :span="9">
                <el-form-item label="设施状况：" prop="status">
                  <el-select v-model="ruleForm.status" clearable placeholder="请选择">
                    <el-option v-for="item in status" :key="item.value" :label="item.label"
                      :value="item.value"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </div>

          <div class="card">
            <div class="title">设施照片</div>
            <!-- <el-collapse-item title="其他" name="2"> -->
            <el-row>
              <el-form-item label="设施照片：" prop="pic">
                <upload v-model="ruleForm.pic" :filesList="filesList" @returnRes="_returnRes"
                  @returnResDel="_returnResDel" />
              </el-form-item>
            </el-row>
            <el-row v-if="ruleForm.relationId != '123'">
              <el-form-item label="拍摄时间：" prop="picTime">
                <el-date-picker v-model="ruleForm.picTime" type="date" placeholder="请选择日期" value-format="yyyy-MM-dd" />
              </el-form-item>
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
  reqRoadOtherInfoAdd,
  reqRoadTypeList,
  reqRoadOtherInfoInfo,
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
      status: [
        {
          label: "在用",
          value: 1,
        },
        {
          label: "废弃",
          value: 0,
        },
        {
          label: "停用",
          value: 2,
        },
      ],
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
        // ------------------
        pic: "",
        picTime: '',
        buildTime: "",
        monitorCenter: "",
        monitorSystemDesc: "",
        userName: "",
        monitorLevel: "",
        monitorEquipment: "",
        remark: "",
        facilityName: "",
        roadProductContent: '',
        startLineKmLevel: '',
        startLineMLevel: '',
        endLineKmLevel: '',
        endLineMLevel: '',
        lineKmLevel: '',
        lineMLevel: '',
        roadProductLocation: '',
        roadProductQuantity: '',
      },
      // -------------
      filesList: [],
      imgsList: [],
      rules: {
        roadId: [{ required: true, message: "请选择", trigger: "change" }],
        pic: [{ required: true, message: "请选择", trigger: "change" }],
        buildTime: [{ required: true, message: "请选择", trigger: "change" }],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        technicalLevel: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        roadCode: [{ required: true, message: "请选择", trigger: "change" }],
        roadDesc: [{ required: true, message: "请选择", trigger: "change" }],
        monitorCenter: [{ required: true, message: "请选择", trigger: "blur" }],
        monitorSystemDesc: [
          { required: true, message: "请选择", trigger: "blur" },
        ],
        monitorLevel: [{ required: true, message: "请选择", trigger: "blur" }],
        monitorEquipment: [
          { required: true, message: "请选择", trigger: "blur" },
        ],
        userName: [{ required: true, message: "请选择", trigger: "blur" }],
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
      if (this.$refs.otherCascader) {
        this.ruleForm.orgDesc = this.$refs.otherCascader.getCheckedNodes()[0]?.data.label //获取联级选择器的label值
        this.$refs.otherCascader.dropDownVisible = false
      }
    },
    setRelationId(v) {
      this.ruleForm.relationId = v;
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
      this.imgsList = this.imgsList.filter((t) => t.attachId != items.id);
    },

    async getstateList() { },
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
      // console.log(user)
      let companyId = "",
        orgId = "";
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

      // const res1 = await getDeptList({ parentId: 100, status: 0 });
      // this.depList = res1.data;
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
      this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName;
      this.ruleForm.companyId = this.$store.getters.userInfo.companyId;
      this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId;
      this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName;
    },
    submitForm(formName) {
      let mod = this.reqUrl == "add" ? "post" : "put";

      if (this.imgsList.length != 0)
        this.ruleForm.pic = this.imgsList.map((t) => t.attachId).join(",");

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
          // this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName;
          // this.ruleForm.companyId = this.$store.getters.userInfo.companyId;
          // this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId;
          // this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName;
          reqRoadOtherInfoAdd(this.ruleForm, this.reqUrl, mod)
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
      const res = await reqRoadOtherInfoInfo(id);
      this.setZDID(res.data.companyId);
      this.ruleForm = res.data;
      console.log(res);
      const ig = res.data;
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
      // obj.name = ig.otherPic;
      // obj.fileName = ig.otherPic;
      // obj.id = ig.otherPic;
      // obj.fileUrl = ig.otherPic;
      // obj.url = process.env.VUE_APP_BASE_API + ig.otherPic;

      // obj.response.data.name = ig.otherPic;
      // obj.response.data.fileName = ig.otherPic;
      // obj.response.data.id = ig.otherPic;
      // obj.response.data.fileUrl = ig.otherPic;
      // obj.response.data.url = process.env.VUE_APP_BASE_API + ig.otherPic;

      // row.name = ig.otherPic;
      // row.attachId = ig.otherPic;
      // row.fileUrl = ig.otherPic;
      // ls.push(obj);
      // this.imgsList.push(row);
      // this.filesList = ls;

      // 图片数据设置
      if (ig.picList) {
        this.filesList = ig.picList.map((t) => {
          let obj = {
            response: {
              data: {},
            },
          };
          let row = {};

          obj.name = t.fileName;
          obj.fileName = t.fileName;
          obj.id = t.id;
          obj.fileUrl = t.fileUrl;
          obj.url = process.env.VUE_APP_BASE_API + t.fileUrl;

          obj.response.data.name = t.fileName;
          obj.response.data.fileName = t.fileName;
          obj.response.data.id = t.id;
          obj.response.data.fileUrl = t.fileUrl;
          obj.response.data.url = process.env.VUE_APP_BASE_API + t.fileUrl;

          row.name = t.fileName;
          row.attachId = t.id;
          row.fileUrl = t.fileUrl;

          this.imgsList.push(row);
          return obj;
        });
      }
    },
    async setZDID(e) {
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
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;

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
  background: #ffffff;
  box-shadow: 1px 1px 8px 2px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  border: 1px solid #e8e8e8;
  margin-bottom: 20px;

  .title {
    width: 108px;
    height: 32px;
    line-height: 32px;
    background: #fdeae3;
    border-radius: 4px;
    text-align: center;
    border-bottom-right-radius: 999px;
    position: relative;
    margin-bottom: 15px;

    &::before {
      display: block;
      content: "";
      width: 3px;
      height: 14px;
      background: #ff7800;
      border-radius: 1px;
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
    }
  }
}
</style>
