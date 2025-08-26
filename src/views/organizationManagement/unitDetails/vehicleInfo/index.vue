<template>
  <div class="r_pages">
    <el-form ref="ruleForm" label-width="120px" :inline="true" :model="formInline">
      <el-form-item label="所属部门：" prop="orgId">
        <!--        <el-select v-model="formInline.orgId" clearable placeholder="请选择">-->
        <!--          <el-option-->
        <!--            v-for="item in DWList"-->
        <!--            :key="item.deptId"-->
        <!--            :label="item.deptName"-->
        <!--            :value="item.deptId"-->
        <!--          ></el-option>-->
        <!--        </el-select>-->
        <el-cascader v-model="formInline.orgId" :key="cascaderKey" popper-class="cascader" ref="orgCascader"
          :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
          clearable expand-trigger="hover"></el-cascader>
      </el-form-item>

      <el-form-item label="车辆分类：" prop="vehicleClass">
        <el-select v-model="formInline.vehicleClass" clearable placeholder="请选择">
          <el-option v-for="item in CLFLList" :key="item.dictValue" :label="item.dictLabel"
            :value="item.dictValue"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="使用状态：" prop="useType">
        <el-select v-model="formInline.useType" clearable placeholder="请选择">
          <el-option v-for="item in SYZTList" :key="item.dictValue" :label="item.dictLabel"
            :value="item.dictValue"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="车牌号码：" prop="vehicleNo">
        <el-input v-model="formInline.vehicleNo" placeholder="请输入" style="width: 100%" />
      </el-form-item>
      <el-form-item label="车牌编号：" prop="vehicleNumber">
        <el-input v-model="formInline.vehicleNumber" placeholder="请输入" style="width: 100%" />
      </el-form-item>
      <el-form-item label="购置/调拨时间：" prop="purchaseDate">
        <el-date-picker v-model="formInline.purchaseDate" type="datetime" placeholder="请选择"
          value-format="yyyy-MM-dd HH:mm" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitForm">搜索</el-button>
        <el-button @click="resetForm('ruleForm')">重置</el-button>
        <el-button v-if="$route.query.orgId || $route.query.companyId" @click="$router.go(-1)">返回</el-button>
      </el-form-item>
    </el-form>
    <br />
    <el-button @click="setAdd" type="primary">新增</el-button>
    <div style="margin-top: 40px">
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas" class="mytable-scrollbar">
        <template #optionImg="{ row }">
          <img v-if="row.vehiclePic" @click="setFD(row)" :src="setImgUrl(row)" class="img_w" alt="">
        </template>
        <template #isInstallDevice="{ row }">
          <div>{{ row.isInstallDevice == "1"?"是":"否" }}</div>
        </template>
        <template #isInstallCamera="{ row }">
          <div>{{ row.isInstallCamera == "1"?"是":"否" }}</div>
        </template>
        <template #option="{ row }">
          <el-button type="text" @click="handleEdit(row)">修改</el-button>
          <el-button type="text" @click="handleDel(row)">删除</el-button>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" :search="crow" @notice="_notice" :show.sync="isShowAdd"></details-dialog>
    <!--  -->
    <el-dialog title="车辆信息" :visible.sync="isShowLane" append-to-body :close-on-click-modal="false"
      :close-on-press-escape="false" width="500px">
      <el-form :model="laneForm" :rules="rulesLane" ref="laneForm" label-width="120px">
        <el-row>
          <el-form-item label="车牌号码：" prop="vehicleNo">
            <el-input v-model="laneForm.vehicleNo" disabled />
          </el-form-item>
        </el-row>
        <el-row>
          <el-form-item label="使用状态：" prop="useType">
            <el-select v-model="laneForm.useType" clearable placeholder="请选择" style="width:100%">
              <el-option v-for="item in DWList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
        </el-row>

        <el-form-item style="margin-top: 40px">
          <el-button type="primary" @click="submitLaneForm('laneForm')">确定</el-button>
          <el-button @click="resetLaneForm('laneForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <!--  -->
    <el-dialog :visible.sync="imgDialogVisible" size="full" :modal="false" title="查看大图片">
      <img width="100%" :src="imgUrl" alt="" />
    </el-dialog>
  </div>
</template>
<script >
import { getDeptList, getDictList } from "@/api/common.js";
import {
  reqTVehicleInfoDel,
  reqTVehicleInfoList,
} from '@/api/organizationManagement'
import { TreeDept } from "../../../../api/system/dept";
const detailsDialog = () => import("./details");
export default {
  components: { detailsDialog },
  props: {
    currentData: {
      type: Object,
      default: () => {
        return {};
      },
    },
    changeCompanyName: {
      type: Function,
    },
  },
  watch: {
    currentData: {
      handler(newName, oldName) {
        console.log(newName);

        // 如果没有传公司id过来 就需要把部门以及其他查询条件干掉 调重置方法
        if (!newName.deptId) {
          this.formInline = {
            companyId: "",
            orgId: "",
            vehicleClass: "",
            useType: "",
            vehicleNo: "",
            vehicleNumber: "",
            purchaseDate: "",
            isFilter: true
          }
          this.getData();
          return
        }

        this.crow = newName;
        this.formInline.companyId = newName.deptId;
        // this.formInline.orgId = null;
        this.cascaderKey = 0

        // 如果是通过机构信息点击进来 就用传过来的部门id
        if (this.$route.query.orgId) {
          this.formInline.orgId = Number(this.$route.query.orgId)
          this.formInline.vehicleClass = this.$route.query.vehicleClass
          this.isFilter = false
        }

        this.initData();
        this.getData();
      },
      immediate: true,
    },
  },
  data() {
    return {
      cascaderKey: 0,
      isShowAdd: false,
      imgDialogVisible: false,
      isShowLane: false,
      imgUrl: "",
      laneForm: {
        vehicleNo: "",
        useType: "",
      },
      formInline: {
        companyId: "",
        orgId: "",
        vehicleClass: "",
        useType: "",
        vehicleNo: "",
        vehicleNumber: "",
        purchaseDate: "",
        isFilter: true
      },
      crow: {},
      DWList: [],
      CLFLList: [],
      SYZTList: [],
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
      columns: [
        {
          title: "序号",
          type: "seq",
          align: "center",
        },
        {
          title: "所属公司",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "部门名称",
          field: "orgDesc",
          align: "center",
        },
        {
          title: "车牌号码",
          field: "vehicleNo",
          align: "center",
        },
        {
          title: "车辆分类",
          field: "vehicleClassName",
          align: "center",
        },
        {
          title: "车辆类型",
          field: "vehicleTypeName",
          align: "center",
        },
        {
          title: "购置/调拨  日期",
          field: "purchaseDate",
          align: "purchaseTime",
        },
        {
          title: "使用状态",
          field: "useTypeName",
          align: "center",
        },
        {
          title: "车辆照片",
          field: "vehiclePic",
          slots: { default: "optionImg" },
          align: "center",
        },
        {
          title: "安装定位设备",
          slots: { default: "isInstallDevice" },
          align: "center",
        },
        {
          title: "安装云台",
          slots: { default: "isInstallCamera" },
          align: "center",
        },
        {
          title: "设备平台",
          field: "devicePlatformDesc",
          align: "center",
        },
        {
          title: "备注",
          field: "remark",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      rulesLane: {
        useType: [{ required: true, message: "请选择", trigger: "change" }],
      },
    };
  },

  created() {

  },
  methods: {
    setImgUrl(row) {
      return row.vehiclePic ? process.env.VUE_APP_BASE_API + row.vehiclePic : '';
    },
    handleDel(row) {
      this.$confirm(`确定删除该条数据吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          reqTVehicleInfoDel(row.id)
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
    handleEdit(row) {
      this.$refs.details.getInfo(row.id);
      this.$refs.details.setUrl("edit");
    },
    submitLaneForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          alert("submit!");
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    resetLaneForm(formName) {
      this.$refs[formName].resetFields();
    },
    _notice() {
      this.getData();
    },
    setAdd() {
      this.$refs.details.setUrl("add");
      this.isShowAdd = true;
      // setTimeout(() => {
      this.$refs.details.resetForm("ruleForm");
      // }, 500);
    },
    handleEdit(row) {
      this.$refs.details.getInfo(row.id);
      this.$refs.details.setUrl("edit");
    },
    submitForm() {
      this.getData();
    },
    async initData() {
      // const res1 = await getDeptList({ parentId: this.crow.deptId, status: 0 });
      const res1 = await TreeDept(this.crow.deptId)
      this.cascaderKey++
      res1.data = res1.data.map((item) => {
        item.value = item.id
        // console.log(item.children);
        if (item.children?.length == 0) {
          item.children = null
        } else {
          item.children?.map((item1) => {
            item1.value = item1.id
          })
        }
        return item
      })
      this.DWList = res1.data;
      const res = await getDictList({ dictType: 'vehicle_class' })
      this.CLFLList = res.rows;
      const res2 = await getDictList({ dictType: 'vehicle_use_type' })
      this.SYZTList = res2.rows;
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.$refs.orgCascader.$refs.panel.clearCheckedNodes()
      this.isFilter = true
      this.$emit('changeCompanyName')
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    // 级联选择器
    handleChange(id) {

      // this.formInline.orgId = id[id.length - 1]

      // id && id.length > 0 ? this.formInline.isFilter = true : this.formInline.isFilter = false
      // 如果是通过下拉选择就需要过滤 也就是显示本级就行
      this.formInline.isFilter = true
      if (this.$refs.orgCascader) {
        this.$refs.orgCascader.dropDownVisible = false
      }
    },
    setFD(row) {
      this.imgUrl = process.env.VUE_APP_BASE_API + row.vehiclePic;
      this.imgDialogVisible = true;
    },
    async getData() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };

      // 如果是从统计表进来就不需要过滤 显示本级及以下
      if (!param.isFilter) {
        param.deptIdAndBelow = param.orgId
        delete param.orgId
      }

      delete param.isFilter
      // if (param.postIds) {
      //   param.isFilter = true
      // }
      // console.log(param.isFilter);
      const res = await reqTVehicleInfoList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;

      this.formInline.isFilter = false
      // console.log(param.isFilter);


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
<style scoped lang="scss">
.r_pages {
  padding: 20px;

  .img_w {
    width: 50px;
    height: 50px;
  }
}

</style>
