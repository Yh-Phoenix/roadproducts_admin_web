  <!-- 桥梁列表 -->
<template>
  <div>
    <!-- 表格数据 -->
    <div style="margin-top: 40px">
      <div>
        {{ formInline.roadTypeCode }}

        <el-radio-group @input="setInput" v-model="roadTypeName">
          <el-radio-button v-for="item in typeList" :key="item.value" :label="item.label"></el-radio-button>
        </el-radio-group>
      </div>
      <el-divider></el-divider>
      <el-button @click="setAdd" icon="el-icon-plus" type="primary">新增</el-button>
      <el-divider></el-divider>
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="colTitle[roadTypeName]" :data="table.datas">
        <template #optionMidLineKmLevel="{ row }">
          {{ renText(row.midLineKmLevel, row.midLineMLevel) }}
        </template>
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
  reqRoadBridgeInfoList,
  reqRoadBridgeInfoDel,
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
    list: {
      type: Array
    }
  },
  watch: {
    search: {
      handler(newName, oldName) {
        console.log(newName);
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
      roadTypeName: "主线桥",
      roadTypeCode: "113",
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
      typeList: [],
      // typeList: [
      //   {
      //     label: "主线桥",
      //     value: "113",
      //   },
      //   {
      //     label: "匝道桥",
      //     value: "114",
      //   },
      //   {
      //     label: "渡槽",
      //     value: "115",
      //   },
      //   {
      //     label: "连接线桥",
      //     value: "116",
      //   },
      //   {
      //     label: "天桥（跨线桥）",
      //     value: "117",
      //   },
      // ],
      colTitle: {
        主线桥: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "路产保护中队",
            field: "orgDesc",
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
            title: "方向",
            field: "directionDesc",
            align: "center",
          },
          // {
          //   title: "方向",
          //   field: "bridgeDirectionName",
          //   align: "center",
          // },
          // {
          //   title: "桥梁名称",
          //   field: "bridgeDesc",
          //   align: "center",
          // },
          // {
          //   title: "桥梁代码",
          //   field: "bridgeCode",
          //   align: "center",
          // },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        匝道桥: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "路产保护中队",
            field: "orgDesc",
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
            title: "方向",
            field: "bridgeDirectionName",
            align: "center",
          },
          {
            title: "桥梁名称",
            field: "bridgeDesc",
            align: "center",
          },
          // {
          //   title: "桥梁代码",
          //   field: "bridgeCode",
          //   align: "center",
          // },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        渡槽: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "路产保护中队",
            field: "orgDesc",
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
            title: "方向",
            field: "bridgeDirectionName",
            align: "center",
          },
          {
            title: "桥梁名称",
            field: "bridgeDesc",
            align: "center",
          },
          // {
          //   title: "桥梁代码",
          //   field: "bridgeCode",
          //   align: "center",
          // },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        连接线桥: [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "路产保护中队",
            field: "orgDesc",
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
            title: "方向",
            field: "bridgeDirectionName",
            align: "center",
          },
          {
            title: "桥梁名称",
            field: "bridgeDesc",
            align: "center",
          },
          // {
          //   title: "桥梁代码",
          //   field: "bridgeCode",
          //   align: "center",
          // },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
        '天桥（跨线桥）': [
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "路产保护中队",
            field: "orgDesc",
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
            title: "方向",
            field: "bridgeDirectionName",
            align: "center",
          },
          {
            title: "桥梁名称",
            field: "bridgeDesc",
            align: "center",
          },
          // {
          //   title: "桥梁代码",
          //   field: "bridgeCode",
          //   align: "center",
          // },
          {
            title: "桥梁中心桩号",
            field: "midLineKmLevel",
            slots: { default: "optionMidLineKmLevel" },
            align: "center",
          },
          {
            title: "功能",
            field: "functionType",
            align: "center",
          },
          {
            title: "按跨径长度分类",
            field: "spanLengthTypeName",
            align: "center",
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ],
      },
    };
  },

  created() {
    // this.getData();
    if (this.list.length < 1) {
          return
    }
    this.typeList = this.list
    this.roadTypeName = this.list[0]?.label
    this.roadTypeCode = this.list[0]?.id
    // 把表格标题改成传进来的
    this.list.map(item => {
      this.colTitle[item.label] = [
        {
          title: "单位名称",
          field: "companyDesc",
          align: "center",
        },
        {
          title: "路产保护中队",
          field: "orgDesc",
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
          title: "方向",
          field: "bridgeDirectionName",
          align: "center",
        },
        {
          title: "桥梁名称",
          field: "bridgeDesc",
          align: "center",
        },
        // {
        //   title: "桥梁代码",
        //   field: "bridgeCode",
        //   align: "center",
        // },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ]

    })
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
          reqRoadBridgeInfoDel(row.id)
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
      const res = await reqRoadBridgeInfoList(param);
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
    },
  },
};
</script>

<style rel="stylesheet/scss" lang="scss"></style>
