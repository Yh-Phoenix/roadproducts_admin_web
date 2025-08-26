<template>
  <div class="app-container">
    <el-dialog title="主线路段" :visible.sync="isShow" :isShow="show" @close="[$emit('update:show', false)]" append-to-body
      :close-on-click-modal="false" :close-on-press-escape="false">
      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="120px" class="demo-ruleForm"
        :disabled='!isBtn'>

        <div class="card">
          <div class="title">
            基本信息
          </div>
          <el-row>
            <el-col :span="12">
              <el-form-item label="单位名称：" style="width: 347px;" prop="companyId">
                <!-- <el-input disabled v-model="ruleForm.companyDesc"></el-input> -->
                <el-select v-model="ruleForm.companyId" clearable placeholder="请选择" @change="setZDID">
                  <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                    :value="item.deptId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="12">
              <el-form-item label="路段id：" style="width: 347px;">
                <el-input v-model="ruleForm.timsRoadId" placeholder="请输入路段id"></el-input>
              </el-form-item>
            </el-col> -->
            <!-- <el-col :span="12">
              <el-form-item label="中队：" style="width: 347px;" prop="deptIds">

                <el-cascader v-model="ruleForm.deptIds" popper-class="cascader" ref="cascader" :key="cascaderKey"
                  :options="DWList" @change="handleChange"
                  :props="{ value: 'id', checkStrictly: true, emitPath: false, multiple: true }"
                  expand-trigger="hover"></el-cascader>

              </el-form-item>
            </el-col> -->
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item style="width: 347px;" label="路段名称：" prop="roadDesc">
                <!-- <el-select v-model="ruleForm.roadCode" clearable placeholder="请选择" >
                  <el-option v-for="(item, index) in roadList" :key="index" :label="item.roadDesc"
                    :value="item.roadCode"></el-option>
                </el-select> -->
                <el-input v-model="ruleForm.roadDesc" placeholder="请输入路段名称"></el-input>
              </el-form-item>
              <el-col :span="12">
                <el-form-item style="width: 347px;" label="路线编码：" prop="roadCode">
                  <el-input v-model="ruleForm.roadCode" placeholder="请输入路线编码"></el-input>
                </el-form-item>
              </el-col>
            </el-col>

            <el-col :span="12">
              <el-form-item style="width: 347px;" label="路线名称：">
                <el-input v-model="ruleForm.routeName" placeholder="请输入路线名称"></el-input>
              </el-form-item>
            </el-col>

          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="其他管辖部门：" style="width:400px;">
                <treeselect :flat="true" :multiple="true" v-model="ruleForm.otherOrgIds" :options="deptOptions2"
                  :show-count="true" placeholder="请选择其他管辖部门" :disabled='!isBtn' />
              </el-form-item>
            </el-col>
          </el-row>

          <!-- <el-row>
            <el-col :span="12">
              <el-form-item label="技术等级：" prop="technicalLevel">
                <el-select v-model="ruleForm.technicalLevel" clearable placeholder="请选择">
                  <el-option v-for="item in stateList" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
                </el-select> </el-form-item>
            </el-col>
          </el-row> -->
        </div>

        <div class="card">
          <div class="title">
            设施信息
          </div>
          <el-row>
            <el-col :span="12">

              <el-row>
                <el-col :span="14">
                  <el-form-item label="起点桩号：" prop="startLineKmLevel">
                    <el-input style="width: 150px;" placeholder="请输入" v-model="ruleForm.startLineKmLevel">
                      <template slot="prepend">K</template>
                    </el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="9">
                  <el-form-item label-width="60" label="" prop="startLineMLevel">
                    <el-input placeholder="请输入" v-model="ruleForm.startLineMLevel">
                      <template slot="prepend">+</template>
                    </el-input>
                  </el-form-item><!--  -->
                </el-col>

              </el-row>
            </el-col>

            <el-col :span="12">

              <el-row>
                <el-col :span="14">
                  <el-form-item label="终点桩号：" prop="endLineKmLevel">
                    <el-input style="width: 150px;" placeholder="请输入" v-model="ruleForm.endLineKmLevel">
                      <template slot="prepend">K</template>
                    </el-input>
                  </el-form-item>
                </el-col>

                <el-col :span="9">
                  <el-form-item label-width="60" label="" prop="endLineMLevel">
                    <el-input placeholder="请输入" v-model="ruleForm.endLineMLevel">
                      <template slot="prepend">+</template>
                    </el-input>
                  </el-form-item><!--  -->
                </el-col>

              </el-row>


            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="路段方向：" prop="startDirection">
                <el-row>
                  <el-col :span="11">
                    <el-input v-model="ruleForm.startDirection"></el-input>
                  </el-col>
                  <el-col :span="2" style="text-align: center"> ~ </el-col>
                  <el-col :span="11">
                    <el-input v-model="ruleForm.endDirection"></el-input>
                  </el-col>



                </el-row>
              </el-form-item>

            </el-col>
            <el-col :span="11">
              <span style="height: 36px; display: flex;align-items: center;">（例：太原~大同）</span>
            </el-col>

          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="起点名称：" prop="startLocationDesc">
                <el-input v-model="ruleForm.startLocationDesc"></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="终点名称：" prop="endLocationDesc">
                <el-input v-model="ruleForm.endLocationDesc"></el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <!-- <el-form-item label="主线里程：" prop="mainRoadDistance">
                <el-input @focus="mainRoadDistanceFocus" placeholder="请输入内容" v-model="ruleForm.mainRoadDistance">
                  <template slot="append">km</template>
                </el-input>
              </el-form-item> -->

              <el-form-item label="主线里程：" prop="mainRoadDistance">
                <el-input placeholder="请输入内容" v-model="ruleForm.mainRoadDistance">
                  <template slot="append">km</template>
                </el-input>
              </el-form-item>
            </el-col>
          </el-row>

          <el-form-item label="备注：" prop="remark">
            <el-input type="textarea" v-model="ruleForm.remark"></el-input>
          </el-form-item>


        </div>

        <el-row>
          <el-col :span="24">
            <el-form-item label-width="40%" v-if="isBtn">
              <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import { getDeptList, getDictList, getDeptListByUser, getDepartmentTree, noFilterDepartmentList } from "@/api/common.js";
import { reqMainRoadInfoAdd, reqMainRoadInfoInfo, reqRoadTypeList } from "@/api/propertyInfo";
import Treeselect from "@riophae/vue-treeselect";
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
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
      },
      immediate: true,
    },

    // 监听起点和终点桩号计算值的变换
    mainRoadDistance(n, o) {
      n ? this.ruleForm.mainRoadDistance = n.toFixed(3) : this.ruleForm.mainRoadDistance = ''
    }

  },
  computed: {
    // 计算出主线里程
    mainRoadDistance() {
      let num = ''

      // if (this.ruleForm.endLineKmLevel && this.ruleForm.endLineMLevel && this.ruleForm.startLineKmLevel && this.ruleForm.startLineMLevel) {
      num = (this.ruleForm.endLineKmLevel * 1 + this.ruleForm.endLineMLevel / 1000) - (this.ruleForm.startLineKmLevel * 1 + this.ruleForm.startLineMLevel / 1000)
      // }

      return Math.abs(num);
    },

  },
  components: {
    Treeselect
  },
  data() {
    return {
      // 其他所属部门树
      deptOptions2: undefined,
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
      // 路段名称数据
      roadList: [],
      ruleForm: {
        relationId: "",
        companyId: "",
        companyDesc: "",
        deptIds: "",
        orgDesc: "",
        roadCode: "",
        roadDesc: "",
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
        endLocationDesc: '',
        routeName: ''
      },
      rules: {
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        deptIds: [{ required: true, message: "请选择", trigger: "change" }],
        technicalLevel: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        // startLocationDesc: [
        //   { required: true, message: "请填写", trigger: "blur" },
        // ],
        endDirection: [{ required: true, message: "请填写", trigger: "blur" }],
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
        roadCode: [{ required: true, message: "请填写", trigger: "blur" }],
        roadDesc: [{ required: true, message: "请填写", trigger: "blur" }],
        // endLocationDesc: [
        //   { required: true, message: "请填写", trigger: "blur" },
        // ],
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
    // 其他所属部门
    noFilterDepartmentList(this.$store.getters.userInfo.companyId).then(res => {
      this.deptOptions2 = res.data;

    })
  },
  methods: {

    // 级联选择器
    handleChange(id) {

      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }
    },

    // 路段名称选择
    // setRoad(v) {
    //   console.log(v);
    //   this.ruleForm.roadId = v
    // },

    submitForm(formName) {
      let mod = 'post';


      const param = { ...this.ruleForm };
      if (param.otherOrgIds && param.otherOrgIds.length > 0) {
        param.otherOrgIds = param.otherOrgIds.join(',')
      }

      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.isShowLoading) return;
          this.isShowLoading = true;
          reqMainRoadInfoAdd(param, this.reqUrl, mod)
            .then((res) => {
              //   console.log({
              //     res: res,
              //   });
              if (res.code == 200) {
                this.$message({
                  message: "成功!",
                  type: "success",
                });

                this.$emit("notice");
                this.isShowLoading = false;
                this.resetForm('ruleForm');
                this.ruleForm.timsRoadId = null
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
      this.ruleForm.relationId = null
      this.ruleForm.companyId = null
      this.ruleForm.companyDesc = null
      this.ruleForm.deptIds = null
      this.ruleForm.orgDesc = null
      this.ruleForm.roadCode = null
      this.ruleForm.roadDesc = null
      this.ruleForm.createTime = null,
        this.ruleForm.endLineKmLevel = null,
        this.ruleForm.routeCode = null,
        this.ruleForm.startLineKmLevel = null,
        this.ruleForm.id = null,
        this.ruleForm.startLineMLevel = undefined;
      this.ruleForm.endLineMLevel = undefined;
      this.ruleForm.endDirection = undefined;
      this.ruleForm.roadId = undefined
      this.ruleForm.routeName = undefined;
      this.ruleForm.startDirection = undefined;
      this.ruleForm.mainRoadDistance = undefined;
      if (!this.isShowInformation) {
        return
      }
      // 单位名称和中队用当前用户默认
      // this.ruleForm.companyDesc = this.$store.getters.userInfo.companyName
      // this.ruleForm.companyId = this.$store.getters.userInfo.companyId
      // this.ruleForm.orgId = this.$store.getters.userInfo.dept.deptId
      // this.ruleForm.deptIds = [this.$store.getters.userInfo.dept.deptId]
      // this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName

    },
    setIsShowBtn(status) {
      this.isBtn = status;
    },
    setUrl(v) {
      this.reqUrl = v;
    },
    async getInfo(id) {
      const res = await reqMainRoadInfoInfo(id);
      this.ruleForm = res.data;
      this.ruleForm.otherOrgIds = this.ruleForm.otherOrgIds ? this.ruleForm.otherOrgIds.split(',') : undefined
      // const res3 = await noFilterDepartmentList(this.ruleForm.companyId)
      this.cascaderKey++
      // this.DWList = res3.data;
      this.isShow = true;


    },
    async setZDID(e) {
      this.DWList = [];
      this.ruleForm.deptIds = [];
      this.ruleForm.orgDesc = undefined;

      if (!e) {
        return
      }

      this.depList.map(t => {
        if (t.deptId == e) {
          this.ruleForm.companyDesc = t.deptName
        }
      })
      // const res1 = await getDeptList({ parentId: e, status: 0 });
      // this.DWList = res1.data;
      this.cascaderKey = 0
      // const res1 = await noFilterDepartmentList(e)
      // this.DWList = res1.data;
    },
    async INITDATA() {
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;

      const param = {
        orgId: this.$store.getters.userInfo.dept.deptId,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await reqRoadTypeList(param);
      this.roadList = res.rows;
      // console.log(this.roadList);


      // 获取单位
      // const res1 = await getDeptList({ parentId: 10137, status: 0 });
      // this.depList = res1.data;
      const res1 = await getDeptListByUser()
      this.depList = res1.data;
      // console.log(res1.data)
      //  获取中队列表
      // const res3 = await noFilterDepartmentList(this.$store.getters.userInfo.companyId)
      this.cascaderKey++
      // this.DWList = res3.data;
      // console.log(this.DWList);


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
      this.ruleForm.deptIds = [this.$store.getters.userInfo.dept.deptId]
      this.ruleForm.orgDesc = this.$store.getters.userInfo.dept.deptName
    },
  },
};
</script>

<style>
.cascader .el-cascader-panel .el-checkbox {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.cascader .el-cascader-panel .el-checkbox__inner {
  visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}
</style>


<style scoped lang="scss">
.card {

  background: #FFFFFF;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-bottom: 20px;

  &:nth-child(2) {
    padding-bottom: 20px;
    padding-right: 15px;
  }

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
