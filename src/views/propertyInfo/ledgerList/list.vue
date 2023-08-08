  <!-- 路产台账列表 -->
<template>
  <div class="ledgerList">
    <div>
      <el-collapse v-model="activeNames">
        <el-collapse-item title="条件搜索" name="1">
          <el-form
            :inline="true"
            label-width="120px"
            ref="ruleForm"
            :model="formInline"
            class="demo-form-inline"
          >
            <el-row>
              <el-form-item label="路产类型：">
                <el-radio-group
                  @input="setInput"
                  v-model="formInline.roadTypeCode"
                >
                  <el-radio-button
                    v-for="item in typeList"
                    :key="item.value"
                    :label="item.label"
                  ></el-radio-button>
                </el-radio-group>
              </el-form-item>
            </el-row>

            <el-form-item
              label="公路等级："
              prop="technicalLevel"
              v-if="formInline.roadTypeCode == '主线路段'"
            >
              <el-select
                v-model="formInline.technicalLevel"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in stateList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="路段名称："
              prop="roadDesc"
              v-if="formInline.roadTypeCode == '主线路段'"
            >
              <el-input
                v-model="formInline.roadDesc"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="单位名称："
              prop="companyId"
              v-if="formInline.roadTypeCode != '附属设施'"
            >
              <el-select
                v-model="formInline.companyId"
                clearable
                placeholder="请选择"
                @change="setZDID"
              >
                <el-option
                  v-for="item in depList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="路产保护中队："
              prop="orgId"
              v-if="formInline.roadTypeCode != '附属设施'"
            >
              <el-select
                @focus="setOrgIsNull"
                @change="setGetList"
                v-model="formInline.orgId"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in DWList"
                  :key="item.deptId"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="路线名称："
              prop="roadId"
              v-if="
                formInline.roadTypeCode == '非主线路段' ||
                formInline.roadTypeCode == '隧道' ||
                formInline.roadTypeCode == '桥梁' ||
                formInline.roadTypeCode == '涵洞通道' ||
                formInline.roadTypeCode == '其他'
              "
            >
              <el-select
                @focus="setRoadIsNull"
                v-model="formInline.roadId"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in XLList"
                  :key="item.id"
                  :label="item.roadDesc"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="长度分类："
              prop="tunnelLengthTypeId"
              v-if="formInline.roadTypeCode == '隧道'"
            >
              <el-select
                v-model="formInline.tunnelLengthTypeId"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in lenTypeList"
                  :key="item.dictValue"
                  :label="item.dictLabel"
                  :value="item.dictValue"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="方向："
              prop="upAndDownDirectionId"
              v-if="formInline.roadTypeCode == '桥梁'"
            >
              <el-select
                v-model="formInline.upAndDownDirectionId"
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
            <el-form-item
              label="跨境类型："
              prop="spanLengthTypeId"
              v-if="formInline.roadTypeCode == '桥梁'"
            >
              <el-select
                v-model="formInline.spanLengthTypeId"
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
            <el-form-item
              label="匝道方向："
              prop="rampDir"
              v-if="formInline.roadTypeCode == '非主线路段'"
            >
              <el-select
                @focus="setRoadTypeIsNull"
                v-model="formInline.rampDir"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in dirList"
                  :key="item.roadCode"
                  :label="item.roadDesc"
                  :value="item.roadCode"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="位置类型："
              prop="locationTypeId"
              v-if="formInline.roadTypeCode == '涵洞通道'"
            >
              <el-select
                v-model="formInline.locationTypeId"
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
            
            <el-form-item v-if="formInline.roadTypeCode != '附属设施'">
              <el-button type="primary" @click="onSubmit">查询</el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
          </el-form>
        </el-collapse-item>
      </el-collapse>
      <!-- 表格数据 -->
      <main-list
        ref="main"
        :search="formInline"
        v-if="formInline.roadTypeCode == '主线路段'"
      />
      <no-main
        ref="noMain"
        :search="formInline"
        v-if="formInline.roadTypeCode == '非主线路段'"
      />
      <tunnel-list
        ref="tunnel"
        :search="formInline"
        v-if="formInline.roadTypeCode == '隧道'"
      />
      <bridge-list
        ref="bridge"
        :search="formInline"
        v-if="formInline.roadTypeCode == '桥梁'"
      />
      <culvert-passage-list
        ref="culvertPassage"
        :search="formInline"
        v-if="formInline.roadTypeCode == '涵洞通道'"
      />
      <ancillary-facilities-list
        ref="ancillaryFacilitiesList"
        :search="formInline"
        v-if="formInline.roadTypeCode == '附属设施'"
      />
      <other-list
        ref="other"
        :search="formInline"
        v-if="formInline.roadTypeCode == '其他'"
      />
    </div>
  </div>
</template>

<script>
import { reqUnMainLinkInfoList, reqMainLineRampList,reqRoadTypeTreeList } from "@/api/propertyInfo";
import { getDeptList, getDictList } from "@/api/common.js";
import mainList from "./components/mainList/list.vue";
import noMain from "./components/noMainList/list.vue";
import tunnelList from "./components/tunnelList/list.vue";
import bridgeList from "./components/bridgeList/list.vue";
import culvertPassageList from "./components/culvertPassageList/list.vue";
import ancillaryFacilitiesList from "./components/ancillaryFacilitiesList/list.vue";
import otherList from "./components/otherList/list.vue";
export default {
  name: "maintainRecordsList",
  components: {
    mainList,
    noMain,
    tunnelList,
    bridgeList,
    culvertPassageList,
    ancillaryFacilitiesList,
    otherList,
  },
  data() {
    return {
      activeNames: ["1"],
      lenTypeList: [],
      formInline: {
        relationId: "105",
        upAndDownDirectionId: "",
        spanLengthTypeId: "",
        companyId: "",
        orgId: "",
        locationTypeId: "",
        tunnelLengthTypeId: "",
        rampDir: "",
        roadDesc: "",
        technicalLevel: "",
        roadTypeCode: "主线路段",
        roadTypeName: "105",
      },
      // 路产类型数据
      typeList: [
        {
          label: "主线路段",
          value: "105",
        },
        {
          label: "非主线路段",
          value: "101",
        },
        {
          label: "隧道",
          value: "102",
        },
        {
          label: "桥梁",
          value: "106",
        },
        {
          label: "涵洞通道",
          value: "107",
        },
        {
          label: "附属设施",
          value: "108",
        },
        {
          label: "其他",
          value: "109",
        },
      ],
      stateList: [],
      depList: [],
      DWList: [],
      XLList: [],
      dirList: [],
      upAndDownList: [],
      KJLXList: [],
      WZLXList: [],
    };
  },

  created() {
    this.INITDATA();
    this.getRoadType()

  },
  methods: {

    // 获取路产类型
    async getRoadType(){
      let {data} = await reqRoadTypeTreeList({})
      this.typeList = data[0].children
      // console.log(this.typeList);
    },

    async setGetList(e) {
      this.formInline.roadId = "";
      const param = {
        ...this.formInline,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await reqUnMainLinkInfoList(param);
      // console.log(res.rows)

      
      this.XLList = res.rows;
      
    },
    setOrgIsNull(e) {
      if (!this.formInline.companyId) {
        this.$message({
          message: "请选择单位!",
          type: "warning",
        });
        return;
      }
    },
    setRoadIsNull(e) {
      if (!this.formInline.orgId) {
        this.$message({
          message: "请选择中队!",
          type: "warning",
        });
        return;
      }
    },
    setRoadTypeIsNull(e) {
      if (!this.formInline.roadId) {
        this.$message({
          message: "请选择路线!",
          type: "warning",
        });
        return;
      }
    },
    setInput(e) {
      for (let i = 0; i < this.typeList.length; i++) {
        if (this.typeList[i].label == e) {
          this.formInline.relationId = this.typeList[i].value;
          break;
        }
      }
      // console.log(e);
      this.resetForm('ruleForm');
      setTimeout(() => {
        this.onSubmit();
      }, 500);
    },
    async setZDID(e) {
      this.formInline.orgId = null;
      const res1 = await getDeptList({ parentId: e, status: 0 });
      this.DWList = res1.data || [];
    },
    async onSubmit() {
      if (this.formInline.roadTypeCode == "主线路段") this.$refs.main.getData();
      if (this.formInline.roadTypeCode == "非主线路段") {
        this.getReqMainLineRampList();
        this.$refs.noMain.getData();
      }
      if (this.formInline.roadTypeCode == "隧道") {
        const res3 = await getDictList({ dictType: "tunnel_length_type" });
        this.lenTypeList = res3.rows;
        this.$refs.tunnel.getData();
      }
      if (this.formInline.roadTypeCode == "桥梁") {
        const res3 = await getDictList({ dictType: "tunnel_direction" });
        this.upAndDownList = res3.rows;
        const res = await getDictList({ dictType: "bridge_lenght_type" });
        this.KJLXList = res.rows;
        this.$refs.bridge.getData();
      }
      if (this.formInline.roadTypeCode == "涵洞通道") {
        const res = await getDictList({ dictType: "culvert_location_type" });
        this.WZLXList = res.rows;
        this.$refs.culvertPassage.getData();
      }
      if (this.formInline.roadTypeCode == "其他") {
        this.$refs.other.getData();
      }
    },
    getReqMainLineRampList() {
      reqMainLineRampList({ roadId: this.formInline.relationId }).then(
        (res) => {
          console.log({
            res: res,
          });
          // if (res.code == 200) {
          //   this.dirList = false;
          // }
        }
      );
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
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

<style rel="stylesheet/scss" lang="scss">
.ledgerList {
  padding: 20px;
}
</style>
