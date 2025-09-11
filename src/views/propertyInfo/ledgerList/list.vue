<!-- 路产台账列表 -->
<template>
  <div class="ledgerList">
    <div>

      <div class="card">
        <el-form :inline="true" label-width="120px" ref="ruleForm" :model="formInline" class="demo-form-inline">
          <el-button @click="$router.go(-1)" style="margin: 0 0 10px 35px;">返回</el-button>

          <el-row>
            <el-form-item label="路产类型：" style="margin-bottom: 0;">
              <el-radio-group @input="setInput" v-model="formInline.roadTypeCode">
                <el-radio-button v-for="item in typeList" :key="item.label" :label="item.label"></el-radio-button>
              </el-radio-group>
            </el-form-item>
          </el-row>

          <!-- <el-form-item label="公路等级：" prop="technicalLevel" v-if="formInline.roadTypeCode == '主线路段'">
            <el-select v-model="formInline.technicalLevel" clearable placeholder="请选择">
              <el-option v-for="item in stateList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
                  </el-form-item> -->



          <div class="form-group" style="margin-top: 15px;">


            <el-form-item label="路段名称：" prop="roadDesc" v-if="formInline.roadTypeCode == '主线路段'">
              <el-input v-model="formInline.roadDesc" placeholder="请输入"></el-input>
            </el-form-item>
            <el-form-item label="单位名称：" prop="companyId" v-if="formInline.roadTypeCode != '附属设施'">
              <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="setZDID">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>

            <el-form-item label="路产保护中队" prop="orgId"
              v-if="!['主线路段', '附属设施'].includes(formInline.roadTypeCode)">
              <el-cascader v-model="formInline.orgId" ref="cascader" popper-class="cascader" :key="cascaderKey"
                :disabled="!DWList" :options="DWList" @change="handleChange"
                :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>

              <!-- <el-select @focus="setOrgIsNull" @change="setGetList" v-model="formInline.orgId" clearable
                placeholder="请选择">
                <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
                      </el-select> -->

            </el-form-item>

            <el-form-item label="路线名称：" prop="roadId" v-if="formInline.roadTypeCode == '非主线路段' ||
          formInline.roadTypeCode == '隧道' ||
          formInline.roadTypeCode == '桥梁' ||
          formInline.roadTypeCode == '涵洞通道' ||
          formInline.roadTypeCode == '其他'
          ">
              <!-- @focus="setRoadIsNull" @change="roadIdchange" -->
              <el-select  v-model="formInline.roadId" clearable placeholder="请选择">
                <el-option v-for="item in XLList" :key="item.id" :label="item.roadDesc" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="长度分类：" prop="tunnelLengthTypeId" v-if="formInline.roadTypeCode == '隧道'">
              <el-select v-model="formInline.tunnelLengthTypeId" clearable placeholder="请选择">
                <el-option v-for="item in lenTypeList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="方向：" prop="upAndDownDirectionId" v-if="formInline.roadTypeCode == '桥梁'">
              <el-select v-model="formInline.upAndDownDirectionId" clearable placeholder="请选择">
                <el-option v-for="item in upAndDownList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>
            <!-- <el-form-item label="跨境类型：" prop="spanLengthTypeId" v-if="formInline.roadTypeCode == '桥梁'">
              <el-select v-model="formInline.spanLengthTypeId" clearable placeholder="请选择">
                <el-option v-for="item in KJLXList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item> -->
            <!-- <el-form-item label="匝道方向：" prop="rampDir" v-if="formInline.roadTypeCode == '非主线路段'">
              <el-select @focus="setRoadTypeIsNull" v-model="formInline.rampDir" clearable placeholder="请选择">
                <el-option v-for="item in dirList" :key="item.roadCode" :label="item.roadDesc"
                  :value="item.roadDesc"></el-option>
              </el-select>
            </el-form-item> -->
            <el-form-item label="位置类型：" prop="locationTypeId" v-if="formInline.roadTypeCode == '涵洞通道'">
              <el-select v-model="formInline.locationTypeId" clearable placeholder="请选择">
                <el-option v-for="item in WZLXList" :key="item.dictValue" :label="item.dictLabel"
                  :value="item.dictValue"></el-option>
              </el-select>
            </el-form-item>

            <el-form-item v-if="formInline.roadTypeCode != '附属设施'">
              <el-button type="primary" @click="onSubmit">查询</el-button>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
          </div>


        </el-form>

        <!-- 表格数据 -->
        <div v-if="typeList.length > 0">
          <main-list :list="typeList[0].children || ''" ref="main" :search="formInline"
            v-if="formInline.roadTypeCode == '主线路段'">
            <div class="divider-line">

            </div>
          </main-list>
          <no-main :list="typeList[1].children || ''" ref="noMain" :search="formInline"
            v-if="formInline.roadTypeCode == '非主线路段'">
            <div class="divider-line">

            </div>
          </no-main>
          <tunnel-list :list="typeList[2].children || ''" ref="tunnel" :search="formInline"
            v-if="formInline.roadTypeCode == '隧道'">
            <div class="divider-line">

            </div>
          </tunnel-list>
          <bridge-list :list="typeList[3].children || ''" ref="bridge" :search="formInline"
            v-if="formInline.roadTypeCode == '桥梁'">
            <div class="divider-line">

            </div>
          </bridge-list>

          <culvert-passage-list :list="typeList[4].children || ''" ref="culvertPassage" :search="formInline"
            v-if="formInline.roadTypeCode == '涵洞通道'">
            <div class="divider-line">

            </div>
          </culvert-passage-list>

          <ancillary-facilities-list :list="typeList[5].children || ''" ref="ancillaryFacilitiesList"
            :search="formInline" v-if="formInline.roadTypeCode == '附属设施'">

            <div class="divider-line">

            </div>
          </ancillary-facilities-list>
          <!-- <illegalList  ref="illegalList"
            :search="formInline" v-if="formInline.roadTypeCode == '非法建筑物'">

            <div class="divider-line">

            </div>
          </illegalList> -->
          <other-list :list="typeList[6].children || ''" ref="other" :search="formInline"
            v-if="formInline.roadTypeCode == '其他'">
            <div class="divider-line">

            </div>
          </other-list>
        </div>

      </div>

    </div>
  </div>
</template>

<script>

import { reqUnMainLinkInfoList, reqMainLineRampList, reqRoadTypeTreeList, getRoadLineOrgList, reqRoadTypeList, reqlistRoadInfoByType, } from "@/api/propertyInfo";
import { getDeptList, getDictList, getDepartmentList, getDeptListByUser } from "@/api/common.js";
import mainList from "./components/mainList/list.vue";
import noMain from "./components/noMainList/list.vue";
import tunnelList from "./components/tunnelList/list.vue";
import bridgeList from "./components/bridgeList/list.vue";
import culvertPassageList from "./components/culvertPassageList/list.vue";
import ancillaryFacilitiesList from "./components/ancillaryFacilitiesList/list.vue";
import otherList from "./components/otherList/list.vue";
// import illegalList from "./components/illegalStructureList/list.vue"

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
    // illegalList
  },
  data() {
    return {
      // 联级选择器的key
      cascaderKey: 0,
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
        roadCode: '',
        roadDesc: ''
      },
      // 路产类型数据
      typeList: [],
      // typeList: [
      //   {
      //     label: "主线路段",
      //     value: "105",
      //   },
      //   {
      //     label: "非主线路段",
      //     value: "101",
      //   },
      //   {
      //     label: "隧道",
      //     value: "102",
      //   },
      //   {
      //     label: "桥梁",
      //     value: "106",
      //   },
      //   {
      //     label: "涵洞通道",
      //     value: "107",
      //   },
      //   {
      //     label: "附属设施",
      //     value: "108",
      //   },
      //   {
      //     label: "其他",
      //     value: "109",
      //   },
      // ],
      stateList: [],
      depList: [],
      DWList: [],
      XLList: [],
      dirList: [],
      upAndDownList: [],
      KJLXList: [],
      WZLXList: [],
      showRemoveList: '',
    };
  },

  created() {
    if (this.$route.query.companyId) {
      this.formInline.companyId = this.$route.query.companyId
      // this.setInput('附属设施')
      this.setZDID(this.$route.query.companyId)
    }
    if (this.$route.query.roadTypeCode) {
      this.formInline.roadTypeCode = this.$route.query.roadTypeCode
    }

    // if (this.$route.query.orgId) {
    //   this.formInline.orgId = Number(this.$route.query.orgId)
    // }

    // if (this.$route.query.roadDesc) {
    //   this.formInline.roadDesc = this.$route.query.roadDesc
    // }



    this.INITDATA();
    this.getRoadType()

    this.getConfigKey("propertyInfo.ledgerList.list.remove").then(response => {
      // 列表删除按钮参数权限字符
      this.showRemoveList = response.data?.split(',')
      // 第一个参数 *-开启 #-关闭
      if (this.showRemoveList[0] && this.showRemoveList[0] == '#') {
        // 如果是关闭状态 就默认给全部
        this.showRemoveList = ['1', '2', '3', '4', '5', '6', '7']
      }
    });

  },
  provide() {
    return {
      showRemoveList: () => this.showRemoveList,
    };
  },
  methods: {

    // 路段id改变 获取匝道方向
    async roadIdchange(id) {
      if (!id) {
        this.dirList = []
        this.formInline.rampDir = ''
        return
      }
      let data = await reqlistRoadInfoByType({ id, lineType: 2 })
      data.rows?.map(t => {
        t.rampList?.map(item => {
          let obj = {
            roadDesc: item.rampDesc,
            roadCode: item.rampCode,
            id: item.id
          }
          this.dirList.push(obj)
        })

      })
      console.log(this.dirList);

    },

    // 部门级联选择器
    async handleChange(ids) {
      // this.formInline.orgId = ids ? ids[ids.length - 1] : ''
      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }
      // this.setGetList()

      const param = {
        // companyId: e,
        orgId: ids,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await getRoadLineOrgList(param);


      this.XLList = res.rows;

    },

    // 获取路产类型
    async getRoadType() {
      let { data } = await reqRoadTypeTreeList({})
      console.log(data,'@@@@');
      this.typeList = data[0].children
      // console.log(this.typeList);
    },

    async setGetList(e) {
      const param = {
        companyId: e,
        // orgId: this.formInline.orgId,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await getRoadLineOrgList(param);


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
      // 清空部门选择
      // this.DWList = []
      // this.formInline.orgId = null;
      this.cascaderKey = 0
      for (let i = 0; i < this.typeList.length; i++) {
        if (this.typeList[i].label == e) {
          this.formInline.relationId = this.typeList[i].id;
          // this.formInline.relationId = this.typeList[i].value;
          break;
        }
      }
      // console.log(e);
      // this.resetForm('ruleForm');
      setTimeout(() => {
        this.onSubmit();
      }, 500);
    },
    async setZDID(v) {
      this.formInline.orgId = null;
      // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
      this.cascaderKey++
      const res1 = await getDepartmentList(v);
      this.DWList = res1.data || [];
      if (v) {
        this.setGetList(v)

      }
    },
    async onSubmit() {

      if (this.formInline.roadTypeCode == "主线路段") this.$refs.main.getData();
      if (this.formInline.roadTypeCode == "非主线路段") {
        this.getReqMainLineRampList();
        // console.log(this.formInline.roadTypeCode);
        this.$refs.noMain.getData({
          orgId: this.formInline.orgId,
          companyId: this.formInline.companyId,
          roadCode: this.formInline.roadCode,
        });
      }
      if (this.formInline.roadTypeCode == "隧道") {
        const res3 = await getDictList({ dictType: "tunnel_length_type" });
        this.lenTypeList = res3.rows;
        this.$refs.tunnel.getData({
          orgId: this.formInline.orgId,
          companyId: this.formInline.companyId,
          roadCode: this.formInline.roadCode,
          tunnelLengthTypeId: this.formInline.tunnelLengthTypeId,
          roadTypeName: '102',
          relationId: '102',
          roadId: this.formInline.roadId
        });
      }
      if (this.formInline.roadTypeCode == "桥梁") {
        const res3 = await getDictList({ dictType: "tunnel_direction" });
        this.upAndDownList = res3.rows;
        // const res = await getDictList({ dictType: "bridge_lenght_type" });
        // this.KJLXList = res.rows;
        this.$refs.bridge.getData({
          orgId: this.formInline.orgId,
          companyId: this.formInline.companyId,
          roadCode: this.formInline.roadCode,
          upAndDownDirectionId: this.formInline.upAndDownDirectionId,
          relationId: '106',
          roadId: this.formInline.roadId
        });
      }
      if (this.formInline.roadTypeCode == "涵洞通道") {
        const res = await getDictList({ dictType: "culvert_location_type" });
        this.WZLXList = res.rows;
        this.$refs.culvertPassage.getData();
      }
      if (this.formInline.roadTypeCode == "非法建筑物") {
        this.$refs.illegalList.getData({
          companyId: this.formInline.companyId,
          roadId: this.formInline.roadId
        });
      }
      if (this.formInline.roadTypeCode == "其他") {
        this.$refs.other.getData();
      }
    },
    async getReqMainLineRampList() {
      // reqMainLineRampList({ roadId: this.formInline.relationId }).then(
      //   (res) => {
      //     console.log({
      //       res
      //     });

      //   }
      // );

      const param = {
        orgId: this.formInline.orgId,
        companyId: this.formInline.companyId,
        roadCode: this.formInline.roadCode,
        pageNum: 1,
        pageSize: 99,
      };
      const data = await reqRoadTypeList(param);
      // console.log(data);
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      // this.handleChange()
      // 清空部门选择
      this.DWList = []
      this.cascaderKey = 0
      this.formInline.companyId = undefined
      this.formInline.orgId = undefined
      this.formInline.roadDesc = undefined

      // console.log(this.formInline);

      // 清空路线名称
      this.XLList = []
      this.formInline.roadCode = ''


    },
    async INITDATA() {
      const res2 = await getDictList({ dictType: "road_main_line_level" });
      this.stateList = res2.rows;
      const res1 = await getDeptListByUser()
      res1.data.forEach((item)=>{
        item.deptId = item.deptId.toString()
      })
      this.depList = res1.data;
    },
  },
};
</script>


<style>
.cascader .el-cascader-panel .el-radio {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
  visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}
</style>


<style lang="scss" scoped>
::v-deep.el-radio-button .el-radio-button__inner {
  background-color: #e1f1ff;
}

::v-deep.el-radio-button.is-active .el-radio-button__inner {
  background-color: #1890ff;
}

.ledgerList {
  padding: 20px;
  background-color: #eaedf2;

  .card {
    background-color: #fff;
    padding: 15px;


    .divider-line {
      border-bottom: 25px solid #eaedf2;
      position: absolute;
      left: 0;
      width: 100vw;
      height: 1px;
      // z-index: 1;
    }

  }

}
</style>
