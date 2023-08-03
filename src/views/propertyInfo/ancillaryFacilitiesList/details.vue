<template>
  <div class="app-container">
    <el-dialog
      title="路域设施"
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
                v-if="isBtn"
              >
                <el-option
                  v-for="(item, index) in roadList"
                  :key="index"
                  :label="item.roadDesc"
                  :value="item.id"
                ></el-option>
              </el-select>
              <span v-else>{{ ruleForm.roadDesc }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="方向：" prop="directionId">
              <el-row v-if="isBtn">
                <el-col :span="11">
                <el-input
                v-model="ruleForm.startDirection"
                disabled
              ></el-input>
              </el-col>
              <el-col :span="2">
                至
              </el-col>
              <el-col :span="11">
              <el-input
                v-model="ruleForm.endDirection"
                disabled
              ></el-input>
              </el-col>
              </el-row>
              <!-- <el-select
                v-model="ruleForm.directionId"
                clearable
                placeholder="请选择"
                v-if="isBtn"
              >
                <el-option
                  v-for="item in upAndDownList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select> -->
              <span v-else>{{ ruleForm.startDirection }}&nbsp;&nbsp;至&nbsp;&nbsp;{{ ruleForm.endDirection }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="路线编码：">
              <el-input
                v-if="isBtn"
                v-model="ruleForm.roadCode"
                disabled
              ></el-input>
              <span v-else>{{ ruleForm.roadCode }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="建档时间：" prop="filingTime">
              <el-date-picker
                v-model="ruleForm.filingTime"
                type="datetime"
                placeholder="请选择日期"
                value-format="yyyy-MM-dd hh:mm"
                v-if="isBtn"
              />
              <span v-else>{{ ruleForm.filingTime }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="公司名称：">
              <el-select
                v-model="ruleForm.companyId"
                clearable
                placeholder="请选择"
                @change="setZDID"
                disabled
                v-if="isBtn"
              >
                <el-option
                  v-for="item in depList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select>
              <span v-else>{{ ruleForm.companyDesc }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="建档部门：">
              <el-select
                v-model="ruleForm.orgId"
                clearable
                placeholder="请选择"
                disabled
                v-if="isBtn"
              >
                <el-option
                  v-for="item in DWList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select>
              <span v-else>{{ ruleForm.orgDesc }}</span>
            </el-form-item></el-col
          >
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="记录人：" v-if="ruleForm.roadId">
              <el-select
                v-model="ruleForm.recorderId"
                clearable
                placeholder="请选择"
                v-if="isBtn"
              >
                <el-option
                  v-for="item in qfldList"
                  :key="item.userId"
                  :label="item.nickName"
                  :value="item.userId"
                ></el-option>
              </el-select>
              <span v-else>{{ ruleForm.recorderName }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="拍照人：" v-if="ruleForm.roadId">
              <el-select
                v-model="ruleForm.photographerId"
                clearable
                placeholder="请选择"
                v-if="isBtn"
              >
                <el-option
                  v-for="item in qfldList"
                  :key="item.userId"
                  :label="item.nickName"
                  :value="item.userId"
                ></el-option>
              </el-select>
              <span v-else>{{ ruleForm.photographerName }}</span>
            </el-form-item></el-col
          >
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="审核人：" v-if="ruleForm.roadId">
              <el-select
                v-model="ruleForm.reviewerId"
                clearable
                placeholder="请选择"
                v-if="isBtn"
              >
                <el-option
                  v-for="item in qfldList"
                  :key="item.userId"
                  :label="item.nickName"
                  :value="item.userId"
                ></el-option>
              </el-select>
              <span v-else>{{ ruleForm.reviewerName }}</span>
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
                    v-if="isBtn"
                  >
                    <template slot="prepend">k</template>
                  </el-input>
                  <span v-else
                    >k{{ ruleForm.midLineKmLevel }}+{{
                      ruleForm.midLineMLevel
                    }}</span
                  >
                </el-col>
                <el-col :span="12">
                  <el-input
                    placeholder="请输入"
                    oninput="value=value.replace(/[^0-9]/g,'')"
                    v-model="ruleForm.midLineMLevel"
                    v-if="isBtn"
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
            <el-form-item label="设施名称：" prop="facilityName">
              <el-input
                v-if="isBtn"
                placeholder="请输入"
                v-model="ruleForm.facilityName"
              />
              <span v-else>{{ ruleForm.facilityName }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="9">
            <el-form-item label="护网距离：" prop="hwDistance">
              <el-input
                v-if="isBtn"
                placeholder="请输入"
                v-model="ruleForm.hwDistance"
              />
              <span v-else>{{ ruleForm.hwDistance }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="9">
            <el-form-item label="所有者：" prop="owner">
              <el-input
                v-if="isBtn"
                placeholder="请输入"
                v-model="ruleForm.owner"
              />
              <span v-else>{{ ruleForm.owner }}</span>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="9">
            <el-form-item label="护网距离：" prop="hwDistance">
              <el-input placeholder="请输入" v-model="ruleForm.hwDistance" />
            </el-form-item>
          </el-col> -->
        </el-row>
        <el-row>
          <el-row>
            <el-form-item label="照片：" prop="farPic">
              <upload
                v-model="ruleForm.farPic"
                :filesList="filesList"
                :objParams="{ id: ruleForm.id }"
                @returnRes="_returnRes"
                @returnResDel="_returnResDel"
                v-if="isBtn"
              />
              <img
                v-else
                v-for="(item, index) in filesList"
                :key="index"
                :src="item.url"
                class="r_img"
                alt=""
              />
            </el-form-item>
          </el-row>
          <el-row>
            <el-form-item label="备注：" prop="remark">
              <el-input
                v-if="isBtn"
                type="textarea"
                v-model="ruleForm.remark"
              ></el-input>
              <span v-else>{{ ruleForm.remark }}</span>
            </el-form-item>
          </el-row>
        </el-row>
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
import { uuid } from "@/utils/utils";
import { getDeptList, getDictList, getUserList } from "@/api/common.js";
import {
  reqRoadAreaFacilitiesAdd,
  reqRoadTypeList,
  reqRoadAreaFacilitiesInfo,
  reqRoadAreaFacilitiesRemove,
} from "@/api/propertyInfo";
import upload from "@/components/upload/uploads";
export default {
  components: { upload },
  props: {
    show: {
      type: Boolean,
      default: false,
    },
    // search: {
    //   type: Object,
    //   default: () => {
    //     return {};
    //   },
    // },
  },
  watch: {
    show() {
      this.isShow = this.show;
    },
    // search: {
    //   handler(newName, oldName) {
    //     console.log(newName);
    //     this.ruleForm.relationId = newName.relationId;
    //   },
    //   immediate: true,
    // },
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
        id: uuid(),
        orgId: "",
        orgDesc: "",
        companyId: "",
        companyDesc: "",
        roadId: "",
        roadCode: "",
        roadDesc: "",
        filingTime: "",
        rampDir: "",
        rampName: "",
        remark: "",
        directionId: "",
        recorderId: "",
        recorderName: "",
        photographerId: "",
        photographerName: "",
        reviewerId: "",
        reviewerName: "",
        facilityName: "",
        midLineKmLevel: "",
        midLineMLevel: "",
        hwDistance: "",
        owner: "",
        // ------------------
      },
      // -------------
      filesList: [],
      imgsList: [],
      qfldList: [],

      rules: {
        roadId: [{ required: true, message: "请选择", trigger: "change" }],

        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        roadCode: [{ required: true, message: "请选择", trigger: "change" }],
        roadDesc: [{ required: true, message: "请选择", trigger: "change" }],

        // directionId: [{ required: true, message: "请选择", trigger: "change" }],
        midLineKmLevel: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        midLineMLevel: [{ required: true, message: "请输入", trigger: "blur" }],
        facilityName: [{ required: true, message: "请输入", trigger: "blur" }],
      },
    };
  },
  created() {
    this.INITDATA();
    this.getData();
  },
  methods: {
    async getqfldData(orgId) {
      const res = await getUserList({
        pageNum: 1,
        pageSize: 100,
        deptId: orgId,
      });
      this.qfldList = res.rows;
    },

    _returnRes(row) {
      console.log(row);
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList.push(obj);
    },
    _returnResDel(row) {
      console.log(row);
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      const ls = this.imgsList;
      for (let i = 0; i < ls.length; i++) {
        if (ls[i].attachId == obj.attachId) {
          this.imgsList.splice(i, 1);
          break;
        }
      }

      reqRoadAreaFacilitiesRemove(row.id).then((res) => {
        console.log(res);
      });
    },
    setInitPage(e) {
      for (let i = 0; i < this.roadList.length; i++) {
        if (this.roadList[i].id == e) {
          console.log(this.roadList[i]);
          this.ruleForm.startDirection = this.roadList[i].startDirection;
          this.ruleForm.endDirection = this.roadList[i].endDirection;
          this.ruleForm.roadCode = this.roadList[i].roadCode;
          this.ruleForm.roadCode = this.roadList[i].roadCode;
          this.ruleForm.companyId = this.roadList[i].companyId;
          this.ruleForm.companyDesc = this.roadList[i].companyDesc;
          this.setZDID(this.ruleForm.companyId);
          this.ruleForm.orgId = this.roadList[i].orgId;
          this.ruleForm.orgDesc = this.roadList[i].orgDesc;
          this.getqfldData(this.ruleForm.companyId);
          break;
        }
      }
    },
    async getData() {
      const formInline = {
        relationId: "105",
        companyId: "",
        orgId: "",
        roadDesc: "",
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

      this.$refs[formName].validate((valid) => {
        if (valid) {
          for (let i = 0; i < this.roadList.length; i++) {
            if (this.ruleForm.roadCode == this.roadList[i].roadCode) {
              this.ruleForm.roadDesc = this.roadList[i].roadDesc;
              break;
            }
          }
          for (let i = 0; i < this.qfldList.length; i++) {
            if (this.ruleForm.recorderId == this.qfldList[i].userId) {
              this.ruleForm.recorderName = this.qfldList[i].nickName;
            }
            if (this.ruleForm.photographerId == this.qfldList[i].userId) {
              this.ruleForm.photographerName = this.qfldList[i].nickName;
            }
            if (this.ruleForm.reviewerId == this.qfldList[i].userId) {
              this.ruleForm.reviewerName = this.qfldList[i].nickName;
            }
          }
          if (this.isShowLoading) return;
          this.isShowLoading = true;

          reqRoadAreaFacilitiesAdd(this.ruleForm, this.reqUrl, mod)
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
      this.ruleForm.startLineMLevel = undefined;
      this.ruleForm.endLineMLevel = undefined;
      this.ruleForm.installationTypeId = undefined;
      this.filesList = [];
      this.imgsList = [];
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
      const res = await reqRoadAreaFacilitiesInfo(id);
      this.setZDID(res.data.companyId);
      this.getqfldData(res.data.companyId);
      res.data.photographerId = Number(res.data.photographerId);
      res.data.recorderId = Number(res.data.recorderId);
      res.data.reviewerId = Number(res.data.reviewerId);
      this.ruleForm = res.data;
      console.log(res);
      let ls = res.data.fileList || [],ils = [],fls = [];

      for (let i = 0; i < ls.length; i++) {
        const obj = {
            name: ls[i].fileName,
            attachId: ls[i].id,
            fileUrl: process.env.VUE_APP_BASE_API + ls[i].fileUrl,
          },
          obj2 = {
            name: ls[i].fileName,
            url: process.env.VUE_APP_BASE_API + ls[i].fileUrl,
            response: {
              data: [
                {
                  name: ls[i].fileName,
                  url: process.env.VUE_APP_BASE_API + ls[i].fileUrl,
                  attachId: ls[i].id,
                  id: ls[i].id,
                  fileUrl: process.env.VUE_APP_BASE_API + ls[i].fileUrl,
                },
              ],
            },
          };
          ils.push(obj);
          fls.push(obj2);
      }
      this.imgsList = ils;
        this.filesList = fls;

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
    },
  },
};
</script>

<style scoped lang="scss">
.demo-ruleForm {
  max-height: 700px;
  overflow-y: auto;
}
.r_img+.r_img{
  margin-left: 20px;
}
.r_img {
  width: 146px;
  height: 146px;
}
</style>
