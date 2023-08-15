  <!-- 其他列表 -->
<template>
  <div>
    <!-- 表格数据 -->
    <div >
      <div style="margin:0 60px 15px">
        {{ formInline.roadTypeCode }}：
        <el-button style="margin-left: 8px;" type="primary">{{ roadTypeName }}</el-button>
      </div>

      <slot></slot>

      <el-button  style="margin-top: 40px;"  @click="setAdd" icon="el-icon-plus" type="primary">新增</el-button>
      <el-divider></el-divider>
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="colTitle[roadTypeName]" :data="table.datas">
        <template #option="{ row }">
          <el-button type="text" @click="handleDetail(row)">详情</el-button>
          <el-button type="text" @click="handleEdit(row)">编辑</el-button>
          <el-button type="text" @click="handleDel(row)">删除</el-button>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" :search="search" @notice="_notice" :show.sync="isShowAdd"></details-dialog>
  </div>
</template>

<script>
import {
  reqRoadOtherInfoList,
  reqRoadOtherInfoDel,
} from "@/api/propertyInfo";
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
    list: {}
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
      },
      typeList: []
    };
  },

  created() {
    // this.getData();
    this.typeList = this.list
    if (this.list.length > 0) {
      this.roadTypeName = this.list[0]?.label
      this.roadTypeCode = this.list[0]?.id
      this.list.map(item => {
        this.colTitle[item.label] = [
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
        ]

      })
    }
  },
  methods: {
    setInput(e) {
      for (let i = 0; i < this.typeList.length; i++) {
        if (this.typeList[i].label == e) {
          this.formInline.relationId = this.typeList[i].value;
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
        .catch(() => { });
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
      param.roadTypeName = ""
      param.roadTypeCode = ""
      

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
