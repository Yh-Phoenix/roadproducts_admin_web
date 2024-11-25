<!-- 非主要线路列表 -->
<!-- 非主要线路列表 -->
<template>
  <div>
    <!-- 表格数据 -->
    <div>
      <div style="margin: 0 20px 15px">
        {{ formInline.roadTypeCode }}：
        <el-radio-group fill="#fdab35" @input="setInput" v-model="roadTypeName">
          <el-radio-button v-for="item in typeList" :key="item.value" :label="item.label"></el-radio-button>
        </el-radio-group>
      </div>

      <slot></slot>
      <el-row style="padding: 40px 0 20px;">
        <el-col v-if="roadTypeName == '互通'">
          <el-button v-if="$store.state.user.userInfo.admin"  @click="setAdd" icon="el-icon-plus" type="primary"
            v-hasPermi="['propertyInfo:ledgerList:add']">新增</el-button>
        </el-col>
        <el-col v-else>
          <el-button @click="setAdd" icon="el-icon-plus" type="primary"
            v-hasPermi="['propertyInfo:ledgerList:add']">新增</el-button>
        </el-col>
      </el-row>
      <!-- <el-divider></el-divider> -->
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="roadTypeName == '互通' ? columns : columns2"
        :data="table.datas" class="mytable-scrollbar">
        <template #optionStartLineKmLevel="{ row }">
          {{ renText(row.startLineKmLevel, row.endLineMLevel) }}
        </template>

        <template #rampCode="{ row }">
          <p v-for="r in row.rampList" :key="r.id">{{ r.rampCode }}</p>
        </template>
        <template #rampDesc="{ row }">
          <p v-for="r in row.rampList" :key="r.id">{{ r.rampDesc }}</p>
        </template>

        <template #startLineMileage="{ row }">
          <p v-for="r in row.rampList" :key="r.id">{{ r.startLineKmLevel ? 'k' + r.startLineKmLevel : r.startLineKmLevel
            }}{{
          r.startLineMLevel ? '+' + r.startLineMLevel : r.startLineMLevel }}</p>
        </template>

        <template #endLineMileage="{ row }">
          <p v-for="r in row.rampList" :key="r.id">{{ r.endLineKmLevel ? 'k' + r.endLineKmLevel : r.endLineKmLevel }}{{
          r.endLineMLevel ? '+' + r.endLineMLevel : r.endLineMLevel }}</p>
        </template>

        <template #highWayWidth="{ row }">
          <p v-for="r in row.rampList" :key="r.id">{{ r.highWayWidth }}</p>
        </template>

        <template #highWayLength="{ row }">
          <p v-for="r in row.rampList" :key="r.id">{{ r.highWayLength }}</p>
        </template>

        <template #option="{ row }">
          <div v-if="roadTypeName == '互通'">
            <el-button v-if="$store.state.user.userInfo.admin" type="text" @click="handleDetail(row)"
              v-hasPermi="['propertyInfo:ledgerList:detail']">详情</el-button>
            <el-button type="text" @click="handleEdit(row)" v-hasPermi="['propertyInfo:ledgerList:edit']">编辑</el-button>
            <el-button v-if="$store.state.user.userInfo.admin" type="text" @click="handleDel(row)"
              v-hasPermi="['propertyInfo:ledgerList:remove']">删除</el-button>
          </div>
          <div v-else>
            <el-button type="text" @click="handleDetail(row)"
              v-hasPermi="['propertyInfo:ledgerList:detail']">详情</el-button>
            <el-button type="text" @click="handleEdit(row)" v-hasPermi="['propertyInfo:ledgerList:edit']">编辑</el-button>
            <el-button type="text" @click="handleDel(row)" v-if="removeList.includes('2')"
              v-hasPermi="['propertyInfo:ledgerList:remove']">删除</el-button>
          </div>
        </template>
      </vxe-grid>
    </div>
    <!--  -->
    <details-dialog ref="details" v-if="roadTypeName == '互通'" :search="search" @notice="_notice"
      :show.sync="isShowAdd"></details-dialog>
    <details-no-dialog v-else ref="details" :search="search" @notice="_notice"
      :show.sync="isShowAdd"></details-no-dialog>
  </div>
</template>

<script>
import { reqlistRoadInfoByType, reqUnMainRoadInfoDel, getUnMainLinkInfo } from "@/api/propertyInfo";
const detailsDialog = () => import("./details");
const detailsNoDialog = () => import("./detailsNo");
export default {
  inject: ['showRemoveList'],
  computed: {
    // 是否显示删除按钮
    removeList() {
      return this.showRemoveList()
    }
  },
  components: { detailsDialog, detailsNoDialog },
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
        this.formInline = newName;
        this.formInline.relationId = this.roadTypeCode;


        // console.log(this.formInline)

      },
      immediate: true,
    },
  },
  data() {
    return {
      isShowAdd: false,
      formInline: {},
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
      columns: [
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
          title: "互通名称",
          field: "interFlowDesc",
          align: "center",
        },
        // {
        //   title: "互通桩号",
        //   field: "startLineKmLevel",
        //   slots: { default: "optionStartLineKmLevel" },
        //   align: "center",
        // },
        // {
        //   title: "匝道数量",
        //   field: "rampCount",
        //   align: "center",
        // },
        {
          title: "匝道编号",
          slots: { default: "rampCode" },
          align: "center",
        },
        {
          title: "匝道名称（方向）",
          // field: "rampDesc",
          slots: { default: "rampDesc" },
          align: "center",
        },
        {
          title: "起点桩号",
          // field: "startLineKmLevel",
          slots: { default: "startLineMileage" },
          align: "center",
        },
        {
          title: "终点桩号",
          slots: { default: "endLineMileage" },

          align: "center",
        },
        {
          title: "路面长度（m）",
          slots: { default: "highWayLength" },

          align: "center",
        },
        {
          title: "路面宽度（m）",
          slots: { default: "highWayWidth" },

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
      columns2: [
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
          title: "收费站名称",
          field: "tollStationDesc",
          align: "center",
        },
        {
          title: "连接线长度",
          field: "linkLength",
          align: "center",
        },
        {
          title: "连接线宽度",
          field: "linkWidth",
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
      typeList: [
        // {
        //   label: "互通",
        //   value: "111",
        // },
        // {
        //   label: "连接线",
        //   value: "112",
        // },
      ],
    };
  },

  created() {
    this.typeList = this.list
    this.roadTypeName = this.list[0]?.label
    this.roadTypeCode = this.list[0]?.id

    this.formInline.relationId = this.list[0]?.id
    // console.log(this.list);
    // this.getData();

  },
  methods: {
    renText(ss, jj) {
      let s = '', j = '';
      if (ss) s = `k${ss}`
      if (jj) j = `+${jj}`
      return s + j;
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

          reqUnMainRoadInfoDel(row.id)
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
      }, 10);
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

    async getData(data) {
      this.table.loading = true;

      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
        // lineType: '2'
      };
      // if (this.roadTypeName == '连接线') {
      //   param.lineType = '3'
      // }
      param.roadTypeName = ''
      param.roadTypeCode = ''

      // 查询条件
      if (data) {
        for (const key in data) {
          param[key] = data[key]
        }
      }

      // console.log(param);
      // const res = await reqlistRoadInfoByType(param);
      const res = await getUnMainLinkInfo(param);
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