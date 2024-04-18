  <!-- 隧道列表 -->
<template>
  <div>
    <!-- 表格数据 -->
    <div>
      <!-- <div style="margin: 0 60px 15px">{{ formInline.roadTypeCode }}：</div> -->

      <slot></slot>
      <el-row style="padding: 40px 0 20px;">
        <el-button @click="setAdd" icon="el-icon-plus" type="primary"
          v-hasPermi="['propertyInfo:ledgerList:add']">新增</el-button>
      </el-row>
      <!-- <el-divider></el-divider> -->

      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas"
        class="mytable-scrollbar">
        <template #optionMidLineKmLevel="{ row }">
          {{ renText(row.lineKmLevel, row.lineMLevel) }}
        </template>
        <template #option="{ row }">
          <el-button type="text" @click="handleDetail(row)" v-hasPermi="['propertyInfo:ledgerList:detail']">详情</el-button>
          <el-button type="text" @click="handleEdit(row)" v-hasPermi="['propertyInfo:ledgerList:edit']">编辑</el-button>
          <el-button type="text" @click="handleDel(row)" v-hasPermi="['propertyInfo:ledgerList:remove']">删除</el-button>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" :search="search" @notice="_notice" :show.sync="isShowAdd"></details-dialog>
  </div>
</template>

<script>
import { reqRoadTunnelList, reqRoadTunnelDel } from "@/api/propertyInfo";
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
        console.log(newName);
        this.formInline = newName;
        this.formInline.relationId = this.formInline.roadTypeName;

      },
      immediate: true,
    },
  },
  data() {
    return {
      isShowAdd: false,
      formInline: {},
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
          title: "单位名称",
          field: "companyDesc",
          align: "center",
        },
        // {
        //   title: "中队",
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
          title: "隧道名称",
          field: "tunnelDesc",
          align: "center",
        },
        {
          title: "隧道编码",
          field: "tunnelCode",
          align: "center",
        },
        {
          title: "隧道长度类型",
          field: "tunnelLengthTypeDesc",
          align: "center",
        },
        {
          title: "中心桩号",
          field: "midLineKmLevel",
          slots: { default: "optionMidLineKmLevel" },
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
      ],

      typeList: []
    };
  },

  created() {
    // this.getData();
    this.typeList = this.list
  },
  methods: {
    _notice() {
      this.getData();
    },
    setAdd() {
      this.$refs.details.setUrl("add");
      this.$refs.details.setIsShowBtn(true);
      this.isShowAdd = true;
      setTimeout(() => {
        this.$refs.details.resetForm("ruleForm");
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
    renText(ss, jj) {
      let s = '', j = '';
      if (ss) s = `k${ss}`
      if (jj) j = `+${jj}`
      return s + j;
    },
    handleDel(row) {
      this.$confirm(`确定删除路段名称为 ${row.roadDesc}的数据吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          reqRoadTunnelDel(row.id)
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
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },

    async getData(data) {
      this.table.loading = true;
      let param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };

      // 处理传参错误
      if (data && data.relationId) {
        param = {
          ...param,
          ...data,
        }

      }
      param.relationId = '102'
      console.log(param);

      const res = await reqRoadTunnelList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>


<style lang="scss" scoped></style>
