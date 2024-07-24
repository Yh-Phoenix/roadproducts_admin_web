<!-- 附属设施列表 -->
<template>
  <div class="r_page">
    <!-- 表格数据 -->
    <div>

      <el-row class="second-list">
        <el-col :span="1.5" style="margin: 15px 10px;">
          附属设施：
        </el-col>

        <el-col :span="20">
          <el-radio-group fill="#fdab35" @input="setInput" v-model="roadTypeName">
            <el-radio-button v-for="item in typeList" :key="item.id" :label="item.label"></el-radio-button>
          </el-radio-group>
        </el-col>

      </el-row>


      <el-row class="third-list" v-show="typeList[levelIndex].children">
        <el-col :span="1.5" style="margin: 0px 10px;">
          {{ roadTypeName }}：
        </el-col>

        <el-col :span="20">
          <el-radio-group text-color="#f98f62" @input="setThirdLabel" v-model="levelLabel">
            <el-radio-button v-for="item in typeList[levelIndex].children" :key="item.id"
              :label="item.label"></el-radio-button>
          </el-radio-group>
        </el-col>

      </el-row>



      <el-row>
        <el-form :inline="true" label-width="100px" ref="ruleForm" :model="formInline" class="demo-form-inline">


          <el-form-item label="单位名称：" prop="companyId">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="setZDID">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="部门名称" prop="orgId">
            <el-cascader @change="handleChange" @focus="setOrgIsNull" v-model="formInline.orgId" clearable
              popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
              :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
            <!-- <el-select @focus="setOrgIsNull" @change="setGetList" v-model="formInline.orgId" clearable placeholder="请选择">
              <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
                </el-select> -->
          </el-form-item>
          <el-form-item label="路线名称：" prop="roadId">
            <el-select @focus="setRoadIsNull" v-model="formInline.roadId" clearable placeholder="请选择">
              <el-option v-for="item in XLList" :key="item.id" :label="item.roadDesc" :value="item.id"></el-option>
            </el-select>
          </el-form-item>


          <el-form-item>
            <el-button type="primary" @click="onSubmit">查询</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
        </el-form>
      </el-row>

      <slot></slot>

      <!-- <el-divider></el-divider> -->



      <el-row style="margin: 40px 0 20px;">
        <el-button @click="setAdd" icon="el-icon-plus" type="primary"
          v-hasPermi="['propertyInfo:ledgerList:add']">新增</el-button>
      </el-row>
      <!-- <el-divider></el-divider> -->
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="colTitle[roadTypeName]" :data="table.datas"
        class="mytable-scrollbar">
        <template #location="{ row }">
          {{ row.startLineKmLevel && 'k' }}{{ row.startLineKmLevel }} {{ row.startLineMLevel && '+' }} {{
          row.startLineMLevel }} - {{ row.endLineKmLevel && 'k' }}{{ row.endLineKmLevel }} {{ row.endLineMLevel && '+'
          }}
          {{ row.endLineMLevel }}
        </template>

        <template #lineLevel="{ row }">
          {{ row.lineKmLevel && 'k' }}{{ row.lineKmLevel }} {{ row.lineMLevel && '+' }} {{ row.lineMLevel }}
        </template>
        <template #option="{ row }">
          <el-button type="text" @click="handleDetail(row)"
            v-hasPermi="['propertyInfo:ledgerList:detail']">详情</el-button>
          <el-button type="text" @click="handleEdit(row)" v-hasPermi="['propertyInfo:ledgerList:extraedit']">编辑</el-button>
          <el-button type="text" @click="handleDel(row)" v-hasPermi="['propertyInfo:ledgerList:extraremove']">删除</el-button>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" :search="formInline" @notice="_notice" :show.sync="isShowAdd"></details-dialog>
  </div>
</template>

<script>
import {
  reqRoadAccessoryInfoList,
  reqRoadAccessoryInfoDel,
  reqUnMainLinkInfoList,
  reqRoadTypeTreeList
} from "@/api/propertyInfo";
import { getDeptList, getDictList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
const detailsDialog = () => import("./details");
export default {
  components: { detailsDialog },
  props: ['list'],
  data() {
    return {
      isShowAdd: false,
      formInline: {
        relationId: "",
        upAndDownDirectionId: "",
        spanLengthTypeId: "",
        installationTypeId: "",
        companyId: "",
        orgId: "",
        locationTypeId: "",
        tunnelLengthTypeId: "",
        rampDir: "",
        roadDesc: "",
        technicalLevel: "",
        roadTypeCode: "",
        roadTypeName: "",
      },
      roadTypeName: "",
      roadTypeCode: "",
      table: {
        loading: false,
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: "left",
          pageSizes: [10, 20, 50],
          layouts: [
            "Sizes",
            "PrevJump",
            "PrevPage",
            "Number",
            "NextPage",
            "NextJump",
            "FullJump",
            "Total",
          ],
          perfect: true,
        },
        datas: [],
      },
      colTitle: {
        防护设备: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",

          },
          // {
          //   title: "路产保护中队",
          //   field: "orgDesc",
          //   align: "center",
          // },
          {
            title: "路线名称",
            field: "roadDesc",
            align: "center",
          },
          {
            title: "路线编码",
            field: "roadCode",
            align: "center",
          },
          // {
          //   title: "方向",
          //   field: "directionName",
          //   align: "center",
          // },
          // {
          //   title: "设施类型",
          //   field: "installationTypeName",
          //   align: "center",
          // },
          // {
          //   title: "项目名称",
          //   field: "entryName",
          //   align: "center",
          // },
          // {
          //   title: "设施位置",
          //   field: "installationLocationName",
          //   align: "center",
          // },
          {
            title: "项目名称",
            field: "facilityName",
            align: "center",
          },
          {
            title: "设施位置",
            field: "facilityLocation",
            align: "center",
          },

          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        排水设施: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          // {
          //   title: "路产保护中队",
          //   field: "orgDesc",
          //   align: "center",
          // },
          {
            title: "路线名称",
            field: "roadDesc",
            align: "center",
          },
          {
            title: "路线编码",
            field: "roadCode",
            align: "center",
          },
          // {
          //   title: "方向",
          //   field: "directionName",
          //   align: "center",
          // },
          {
            title: "设施类型",
            field: "installationTypeName",
            align: "center",
          },
          {
            title: "项目名称",
            field: "entryName",
            align: "center",
          },
          {
            title: "设施位置",
            field: "installationLocationName",
            align: "center",
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        交通安全设施: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          // {
          //   title: "路产保护中队",
          //   field: "orgDesc",
          //   align: "center",
          // },
          {
            title: "路线名称",
            field: "roadDesc",
            align: "center",
          },
          {
            title: "路线编码",
            field: "roadCode",
            align: "center",
          },
          // {
          //   title: "方向",
          //   field: "directionName",
          //   align: "center",
          // },
          {
            title: "设施类型",
            field: "installationTypeName",
            align: "center",
          },
          {
            title: "项目名称",
            field: "entryName",
            align: "center",
          },
          {
            title: "设施位置",
            field: "installationLocationName",
            align: "center",
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        监控设施: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          // {
          //   title: "路产保护中队",
          //   field: "orgDesc",
          //   align: "center",
          // },
          {
            title: "路线名称",
            field: "roadDesc",
            align: "center",
          },
          {
            title: "路线编码",
            field: "roadCode",
            align: "center",
          },
          // {
          //   title: "方向",
          //   field: "directionName",
          //   align: "center",
          // },
          {
            title: "设施类型",
            field: "installationTypeName",
            align: "center",
          },
          {
            title: "项目名称",
            field: "entryName",
            align: "center",
          },
          {
            title: "设施位置",
            field: "installationLocationName",
            align: "center",
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        标志: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          // {
          //   title: "路产保护中队",
          //   field: "orgDesc",
          //   align: "center",
          // },
          {
            title: "路线名称",
            field: "roadDesc",
            align: "center",
          },
          {
            title: "路线编码",
            field: "roadCode",
            align: "center",
          },
          {
            title: "标志类型",
            field: "labelTypeIdName",
            align: "center",
          },
          {
            title: "标志名称",
            field: "labelDesc",
            align: "center",
          },
          {
            title: "标志编码",
            field: "labelCode",
            align: "center",
          },
          {
            title: "桩号",
            field: "lineKmLevel",
            align: "center",
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
      },
      typeList: [
        // {
        //   label: "防护设备",
        //   value: "118",
        // },
        // {
        //   label: "排水设施",
        //   value: "119",
        // },
        // {
        //   label: "交通安全设施",
        //   value: "120",
        // },
        // {
        //   label: "监控设施",
        //   value: "121",
        // },
        // {
        //   label: "标志",
        //   value: "122",
        // },
      ],
      XLList: [],
      DWList: [],
      ssTypeList: [],
      sswzList: [],
      depList: [],

      // 三级列表显示的索引值
      levelIndex: 0,
      levelLabel: '',
      cascaderKey: 0
    };
  },

  created() {

    if (this.$route.query.companyId) {
      this.formInline.companyId = Number(this.$route.query.companyId)
      this.setZDID(this.$route.query.companyId)
    }

    // if (this.$route.query.orgId) {
    //   this.formInline.orgId = Number(this.$route.query.orgId)
    // }

    // if (this.$route.query.roadDesc) {
    //   this.formInline.roadDesc = this.$route.query.roadDesc
    // }


    this.initData();
    this.typeList = this.list
    if (this.list) {
      this.roadTypeName = this.list[0].label
      this.roadTypeCode = this.list[0].id
      this.levelLabel = this.list[0].children[0].label
      this.formInline.relationId = this.list[0].children[0].id

      this.list.map(item => {
        this.colTitle[item.label] = [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          // {
          //   title: "路产保护中队",
          //   field: "orgDesc",
          //   align: "center",
          // },
          {
            title: "路线名称",
            field: "roadDesc",
            align: "center",
          },
          {
            title: "路线编码",
            field: "roadCode",
            align: "center",
          },
          // {
          //   title: "方向",
          //   field: "directionName",
          //   align: "center",
          // },
          {
            title: "设施类型",
            field: "relationDesc",
            align: "center",
          },
          {
            title: "项目名称",
            field: "facilityName",
            align: "center",
          },
          {
            title: "设施位置",
            field: "location",
            align: "center",
          },
          {
            title: "起止点桩号",
            slots: { default: "location" },
            align: "center",
          },
          {
            title: "中心桩号",
            slots: { default: "lineLevel" },
            align: "center",
          },
          {
            title: "创建时间",
            field: "createTime",
            align: "center",
            width: 150,
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ]

      })

    }
    this.getData();

    // console.log(this.colTitle);

  },

  methods: {
    async initData() {
      const res = await getDictList({ dictType: "accessory_ss_type" });
      this.ssTypeList = res.rows;
      const res1 = await getDictList({ dictType: "accessory_ss_location" });
      this.sswzList = res1.rows;
      const res2 = await getDeptListByUser()
      // console.log(res1.data)
      this.depList = res2.data;
    },
    async setZDID(e) {
      this.formInline.orgId = null;
      // const res1 = await getDeptList({ parentId: e, status: 0 });
      // this.DWList = res1.data;
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
    },
    // 级联选择器
    handleChange(e) {

      if (e) {
        this.setGetList(e)
      }

      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false
      }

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
    onSubmit() {
      this.getData();
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    async setGetList(e) {
      const param = {
        orgId: e,
        pageNum: 1,
        pageSize: 99,
      };
      const res = await reqUnMainLinkInfoList(param);
      // console.log(res.rows);
      this.XLList = res.rows;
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

    // 三级列表选择
    setThirdLabel(e) {

      this.typeList[this.levelIndex].children.map(item => {
        if (e == item.label) {
          // console.log(item);
          this.formInline.relationId = item.id;
          return
        }
      })
      this.getData();

      // console.log(this.levelLabel);
    },

    setInput(e) {
      // 把三级列表清空
      this.levelLabel = ''

      for (let i = 0; i < this.typeList.length; i++) {
        if (this.typeList[i].label == e) {
          // this.formInline.relationId = this.typeList[i].value;
          this.formInline.relationId = this.typeList[i].id;
          this.formInline.roadTypeName = this.typeList[i].label
          this.formInline.roadTypeCode = this.typeList[i].id
          this.levelIndex = i

          break;
        }
      }

      // console.log(this.typeList[this.levelIndex].children);



      this.getData();
    },
    _notice() {
      this.getData();
    },
    handleDel(row) {
      this.$confirm(`确定删除路段名称为 ${row.roadDesc}的数据吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          reqRoadAccessoryInfoDel(row.id)
            .then((res) => {
              // console.log({
              //   res: res,
              // });
              if (res.code == 200) {
                this.$message({
                  message: "成功!",
                  type: "success",
                });
                this.getData();
              }
            })
            .catch((err) => {
              console.log(err);
            });
        })
        .catch(() => { });
    },
    setAdd() {

      // if (!this.roadTypeName) {

      //   this.$message({
      //     message: '请先选择' + this.formInline.roadTypeCode,
      //     type: "warning",

      //   })

      //   return
      // }

      // console.log(this.levelLabel);
      if (!this.levelLabel) {
        this.$message({
          message: '请先选择' + this.roadTypeName,
          type: "warning",

        })
        return
      }

      new Promise((res, rej) => {
        this.$refs.details.setUrl("add");
        this.$refs.details.setIsShowBtn(true);
        this.isShowAdd = true;
        res()
      }).then(res=>{
        this.$refs.details.resetForm("ruleForm");
        this.$refs.details.setRelationId(this.formInline.relationId);
      })

    },
    handleEdit(row) {
      this.$refs.details.getInfo(row.id);
      this.$refs.details.setUrl("edit");
      this.$refs.details.setIsShowBtn(true);
    },
    handleDetail(row) {
      this.$refs.details.getInfo(row.id);
      this.$refs.details.setIsShowBtn(false);
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },

    async getData() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      // console.log(param);
      const res = await reqRoadAccessoryInfoList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
      // console.log(this.roadTypeName);

      // this.colTitle = 
    },

    async getTypeList() {
      let { data } = await reqRoadTypeTreeList({})
      // console.log(data);

    }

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
.app-container {
  background-color: #fff;
  min-height: 0;
}

.second-list ::v-deep.el-radio-button .el-radio-button__inner {
  border-left: 1px solid #DCDFE6;
  margin-bottom: 10px;
}

.third-list {
  margin: 15px 0 25px;

  & ::v-deep.el-radio-button .el-radio-button__inner {
    border: none;
    height: 16px;
    border-left: 1px solid #DCDFE6;
    padding: 0 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    margin-bottom: 0;
    background-color: #fff;


  }

  & ::v-deep.el-radio-button.el-radio-button--medium {
    &:nth-child(1) .el-radio-button__inner {
      border-left: none;
    }
  }
}


.r_page {
  padding: 20px;
}
</style>