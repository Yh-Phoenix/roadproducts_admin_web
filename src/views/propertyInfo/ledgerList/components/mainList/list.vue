<!-- 主要线路列表 -->
<template>
  <div>
    <!-- 表格数据 -->
    <div style="margin-top: 0px">
      <div style="margin: 0 30px 15px" v-if="typeList.length > 0">{{ formInline.roadTypeCode }}：
        <el-radio-group fill="#fdab35" @input="setInput" v-model="roadTypeName">
          <el-radio-button v-for="item in typeList" :key="item.value" :label="item.label"></el-radio-button>
        </el-radio-group>
      </div>

      <slot></slot>
      <el-row style="padding: 40px 0 20px;">
        <el-button @click="setAdd" icon="el-icon-plus" type="primary"
          v-hasPermi="['propertyInfo:mainList:add']">新增</el-button>
      </el-row>
      <!-- <el-divider></el-divider> -->
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas"
        class="mytable-scrollbar">
        <template #direction="{ row }">
        {{ row.startDirection || '' }}-{{ row.endDirection || '' }}
        </template>
        <template #stakeK="{ row }">
          K{{ row.startLineKmLevel || '' }}+{{ row.startLineMLevel }}
        </template>
        <template #endK="{ row }">
          K{{ row.endLineKmLevel || '' }}+{{ row.endLineMLevel }}
        </template>
        <template #option="{ row }">
          <el-button type="text" @click="handleDetail(row)">详情</el-button>
          <el-button type="text" @click="handleEdit(row)" v-hasPermi="['propertyInfo:mainList:edit']">编辑</el-button>
          <el-button type="text" @click="handleDel(row)" v-hasPermi="['propertyInfo:mainList:remove']">删除</el-button>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" :search="search" @notice="_notice" :show.sync="isShowAdd"></details-dialog>
  </div>
</template>

<script>
import { reqRoadTypeList, reqMainRoadInfoDel, mainRoadInfoQuery } from "@/api/propertyInfo";
const detailsDialog = () => import("./details");
export default {
  inject: ['showRemoveList'],
  computed: {
    // 是否显示删除按钮
    removeList() {
      return this.showRemoveList()
    },
  },
  components: { detailsDialog },
  props: {
    search: {
      type: Object,
      default: () => {
        return {};
      },
    },
    list: {

    }
  },
  watch: {
    search: {
      handler(newName, oldName) {
        console.log(newName)
        this.formInline = newName;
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
          title: "路段名称",
          field: "roadDesc",
          align: "center",
        },
        {
          title: "路线名称",
          field: "routeName",
          align: "center",
        },
        {
          title: "路线编码",
          field: "roadCode",
          align: "center",
        },
        // {
        //   title: "技术等级",
        //   field: "technicalLevelName",
        //   align: "center",
        // },
        {
          title: "路段方向",
          // field: "startDirection",
          slots: { default: "direction" },
          align: "center",
        },
        // {
        //   title: "起点名称",
        //   field: "startLocationDesc",
        //   align: "center",
        // },
        // {
        //   title: "终点名称",
        //   field: "endLocationDesc",
        //   align: "center",
        // },
        // {
        //   title: "创建时间",
        //   field: "createTime",
        //   align: "center",
        // },
        {
          title: "起点桩号",
          slots: { default: "stakeK" },
          align: "center",
        },
        {
          title: "终点桩号",
          slots: { default: "endK" },
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      typeList: [],
    };
  },
  created() {
    this.typeList = this.list
    this.roadTypeName = this.list[0]?.label
    this.roadTypeCode = this.list[0]?.id

    this.formInline.relationId = this.list[0]?.id
    // console.log(this.list);
    this.getData();


  },
  methods: {
    _notice() {
      this.getData();
    },
    setInput(e) {
      for (let i = 0; i < this.typeList.length; i++) {
        if (this.typeList[i].label == e) {
          this.formInline.relationId = this.typeList[i].id;
          break;
        }
      }
      this.getData();
    },
    setAdd() {
      this.$refs.details.setUrl("add");
      this.$refs.details.setIsShowBtn(true);

      setTimeout(() => {
        this.$refs.details.resetForm();
      }, 500);
      this.isShowAdd = true;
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
    handleDel(row) {
      this.$confirm(`确定删除路段名称为 ${row.roadDesc}的数据吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          reqMainRoadInfoDel(row.id)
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

    async getData() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await mainRoadInfoQuery(param);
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