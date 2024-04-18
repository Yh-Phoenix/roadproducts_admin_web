  <!-- 其他列表 -->
<template>
  <div>
    <!-- 表格数据 -->
    <div>
      <div style="margin: 0 60px 15px">
        <!-- {{ formInline.roadTypeCode }}：
        <el-button style="margin-left: 8px;" type="primary">{{ roadTypeName }}</el-button> -->

        <el-row class="second-list">
          <el-col :span="1.5" style="margin: 10px"> 其他： </el-col>

          <el-col :span="20">
            <el-radio-group
              fill="#fdab35"
              @input="setInput"
              v-model="roadTypeName"
            >
              <el-radio-button
                v-for="item in typeList"
                :key="item.id"
                :label="item.label"
              ></el-radio-button>
            </el-radio-group>
          </el-col>
        </el-row>
      </div>

      <slot></slot>
      <el-row style="padding: 40px 0 20px;">
        <el-button
        @click="setAdd"
        icon="el-icon-plus"
        type="primary"
        v-hasPermi="['propertyInfo:ledgerList:add']"
        >新增</el-button
      >
        </el-row>
      <!-- <el-divider></el-divider> -->
      <vxe-grid
        highlight-hover-row
        stripe
        resizable
        auto-resize
        max-height="600"
        @page-change="handlePageChange"
        :pager-config="table.page"
        :loading="table.loading"
        :columns="colTitle[roadTypeName]"
        :data="table.datas"
        class="mytable-scrollbar"
      >
        <template #status="{ row }"> 
          <span v-if="row.status==1">在用</span>
          <span v-else-if="row.status==0">废弃</span>
          <span v-else>停用</span>
         </template>

        <template #option="{ row }">
          <el-button type="text" @click="handleDetail(row)" v-hasPermi="['propertyInfo:ledgerList:detail']">详情</el-button>
          <el-button type="text" @click="handleEdit(row)" v-hasPermi="['propertyInfo:ledgerList:edit']">编辑</el-button>
          <el-button type="text" @click="handleDel(row)" v-hasPermi="['propertyInfo:ledgerList:remove']">删除</el-button>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog
      ref="details"
      :search="search"
      @notice="_notice"
      :show.sync="isShowAdd"
    ></details-dialog>
  </div>
</template>

<script>
import { reqRoadOtherInfoList, reqRoadOtherInfoDel } from "@/api/propertyInfo";
const detailsDialog = () => import("./details");
export default {
  components: { detailsDialog },
  props: {
    search: {
      type: Object,
      default: () => {
        return {};
      },
    },
    list: {},
  },
  watch: {
    search: {
      handler(newName, oldName) {
        // console.log(newName);
        this.formInline = newName;
        this.formInline.relationId = this.roadTypeCode;
        this.search.relationId = this.roadTypeCode;
      },
      immediate: true,
    },
  },
  data() {
    return {
      isShowAdd: false,
      formInline: {},
      roadTypeName: "监控中心",
      roadTypeCode: "123",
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
        监控中心: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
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
            title: "监控中心名称",
            field: "monitorCenter",
            align: "center",
          },
          {
            title: "监控系统管理体制",
            field: "monitorSystemDesc",
            align: "center",
          },
          {
            title: "监控级别",
            field: "monitorLevel",
            align: "center",
          },
          {
            title: "监控设备",
            field: "monitorEquipment",
            align: "center",
          },
          {
            title: "建设时间",
            field: "buildTime",
            align: "center",
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        其他: [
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
            title: "路产内容",
            field: "roadProductContent",
            align: "center",
          },
          {
            title: "所在辖区",
            field: "roadProductLocation",
            align: "center",
          },
          {
            title: "路产数量",
            field: "roadProductQuantity",
            align: "center",
          },
          {
            title: "设施状况",
            // field: "status",
            slots: { default: "status" },
            align: "center",
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
      },
      typeList: [],
    };
  },

  created() {
    // this.getData();
    this.typeList = this.list;
    // 由于之前用的是静态数据 导致现在有公司用的是静态数据的id  所以动态获取数据时把id改为之前用的静态id
    this.list[0].id = "123";

    // console.log(this.typeList);
    if (this.list.length > 0) {
      this.roadTypeName = this.list[0]?.label;
      this.roadTypeCode = this.list[0]?.id;
      // this.list.map((item) => {
      //   this.colTitle[item.label] = [
      //     {
      //       title: "单位名称",
      //       field: "companyDesc",
      //       align: "center",
      //     },
      //     {
      //       title: "路线名称",
      //       field: "roadDesc",
      //       align: "center",
      //     },
      //     {
      //       title: "路线编码",
      //       field: "roadCode",
      //       align: "center",
      //     },
      //     {
      //       title: "监控中心名称",
      //       field: "monitorCenter",
      //       align: "center",
      //     },
      //     {
      //       title: "监控系统管理体制",
      //       field: "monitorSystemDesc",
      //       align: "center",
      //     },
      //     {
      //       title: "监控级别",
      //       field: "monitorLevel",
      //       align: "center",
      //     },
      //     {
      //       title: "监控设备",
      //       field: "monitorEquipment",
      //       align: "center",
      //     },
      //     {
      //       title: "建设时间",
      //       field: "buildTime",
      //       align: "center",
      //     },
      //     {
      //       title: "操作",
      //       slots: { default: "option" },
      //       align: "center",
      //     },
      //   ];
      // });
    }
  },
  methods: {
    setInput(e) {
      for (let i = 0; i < this.typeList.length; i++) {
        if (this.typeList[i].label == e) {
          this.formInline.relationId = this.typeList[i].id;
          break;
        }
      }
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
          reqRoadOtherInfoDel(row.id)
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
        .catch(() => {});
    },
    setAdd() {
      this.$refs.details.setUrl("add");
      this.$refs.details.setIsShowBtn(true);
      this.isShowAdd = true;
      setTimeout(() => {
        this.$refs.details.resetForm("ruleForm");
        this.$refs.details.setRelationId(this.formInline.relationId);
      }, 500);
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
      param.roadTypeName = "";
      param.roadTypeCode = "";

      const res = await reqRoadOtherInfoList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep.app-container {
  background-color: #fff;
  min-height: 0;
}
</style>
