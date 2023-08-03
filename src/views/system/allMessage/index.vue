<template>
  <div class="app-container">
    <div class="box">
      <vxe-grid
        ref="laneMonitorXTable"
        highlight-hover-row
        border
        show-overflow
        show-header-overflow
        sync-resize
        auto-resize
        class="vxe-table-element"
        :max-height="800"
        :loading="tableData.loading"
        :columns="tableData.tableColumns"
        :data="tableData.columnsDataList"
        @checkbox-all="
          ({ selection }) => {
            selections = selection;
          }
        "
        @checkbox-change="
          ({ selection }) => {
            selections = selection;
          }
        "
      >
        <template #optionChargeSituationTime="{ row }">
          <span>{{
            row.createTime ? row.createTime : "-"
          }}</span>
        </template>

        <!-- <template #operate="{ row }">
          <el-button @click="webRTC(row, 2)" type="primary">特情处理</el-button>
          <el-button @click="setLaneStatus(row)" type="warning"
            >车道控制</el-button
          >
        </template> -->
      </vxe-grid>
    </div>
  </div>
</template>

<script>
import { reqMessageNoticeList } from "@/api/common.js";
export default {
  components: {},
  data() {
    return {
      isSpecialDialog: false,
      selections: [],
      tableData: {
        loading: false,
        columnsDataList: [],
        tableColumns: [
          { type: "seq", title: "序号", align: "center" },
          {
            title: "消息内容",
            field: "content",
            align: "center",
          },
          {
            title: "时间",
            field: "createTime",
            slots: { default: "optionChargeSituationTime" },
            align: "center",
          },
          //   {
          //     title: "操作",
          //     width: 250,
          //     fixed: "right",
          //     align: "center",
          //     slots: { default: "operate" },
          //   },
        ],
        page: {
          total: 0,
          currentPage: 1,
          pageSize: 10,
          align: "right",
          pageSizes: [5, 10, 20, 50, 100, 200, 500],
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
      },
    };
  },
  watch: {},
  mounted() {},
  created() {
    this.$nextTick(() => {
      this.getData();
    });
  },
  methods: {
    async getData() {
      const user = this.$store.getters.userInfo;
      this.tableData.loading = true;
      const res = await reqMessageNoticeList({receiverId: user.userId});
      this.tableData.loading = false;
      this.tableData.columnsDataList = res.rows;
      this.tableData.page.total = res.total;
    },
  },
};
</script>


