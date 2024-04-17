  <!-- 桥梁列表 -->
<template>
  <div>
    <!-- 表格数据 -->
    <div>
      <div class=".second-list" style="margin: 0 60px 30px">
        {{ formInline.roadTypeCode }}：

        <el-radio-group style="margin-left: 8px;" @input="setInput" v-model="roadTypeName">
          <el-radio-button v-for="item in typeList" :key="item.value" :label="item.label"></el-radio-button>
        </el-radio-group>
      </div>

      <el-row class="third-list" v-show="typeList[levelIndex].children && roadTypeName">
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

      <slot></slot>
      <el-row style="padding: 40px 0 20px;">
        <el-button  @click="setAdd" icon="el-icon-plus" type="primary" v-hasPermi="['propertyInfo:ledgerList:add']">新增</el-button>
        </el-row>
      <!-- <el-divider></el-divider> -->
      <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
        :pager-config="table.page" :loading="table.loading" :columns="colTitle[roadTypeName]" :data="table.datas" class="mytable-scrollbar">
        <template #optionMidLineKmLevel="{ row }" >
          {{ renText(row.midLineKmLevel, row.midLineMLevel) }}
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
        this.formInline = newName;
        // console.log(newName);
        this.formInline.relationId = newName.roadTypeName;
        // this.search.relationId = this.roadTypeCode;
      },
      immediate: true,
    },
  },
  data() {
    return {
      isShowAdd: false,
      formInline: {},
      // 二级列表选中的值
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
            title: "方向",
            field: "directionDesc",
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
            title: "方向",
            field: "directionDesc",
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
            title: "方向",
            field: "directionDesc",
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
            title: "方向",
            field: "directionDesc",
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

      // 三级列表显示的索引值
      levelIndex: 0,
      levelLabel: ''

    };
  },

  created() {
    // this.getData();
    if (this.list.length < 1) {
      return
    }
    this.typeList = this.list
    // 二级列表默认选择第一个
    // this.roadTypeName = this.list[0]?.label
    // this.roadTypeCode = this.list[0]?.id
    // this.formInline.relationId = this.list[0]?.id

    // console.log(this.list);
    // 把表格标题改成传进来的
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
        {
          title: "方向",
          field: "directionDesc",
          align: "center",
        },
        {
          title: "桥梁名称",
          field: "facilityName",
          align: "center",
        },
        // {
        //   title: "桥梁代码",
        //   field: "bridgeCode",
        //   align: "center",
        // },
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
  },
  methods: {

    // 三级列表选择
    setThirdLabel(e) {
      console.log(e);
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

    // 二级列表选择
    setInput(e) {
      for (let i = 0; i < this.typeList.length; i++) {
        if (this.typeList[i].label == e) {
          this.formInline.relationId = this.typeList[i].id;
          this.levelIndex = i
          break;
        }
      }
      this.levelLabel = ''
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

      if (!this.roadTypeName) {

        this.$message({
          message: '请先选择' + this.formInline.roadTypeCode,
          type: "warning",

        })

        return
      }

      if (!this.levelLabel && this.typeList[this.levelIndex].children && this.typeList[this.levelIndex].children.length > 0) {

        this.$message({
          message: '请先选择' + this.roadTypeName,
          type: "warning",

        })

        return
      }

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

    async getData(data) {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };

      param.roadTypeName = ""
      param.roadTypeCode = ""

      // 查询条件
      if (data) {
        for (const key in data) {
          param[key] = data[key]
        }
      }
      const res = await reqRoadBridgeInfoList(param);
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

.second-list ::v-deep.el-radio-button .el-radio-button__inner {
  border-left: 1px solid #DCDFE6;
  margin-bottom: 10px;
}

.third-list {
  margin: 15px 0 25px;

  & ::v-deep.el-radio-button .el-radio-button__inner {
    border: none;
    height: 16px;
    border-right: 1px solid #DCDFE6;
    padding: 0 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    margin-bottom: 0;
    background-color: #fff;
  }
}

</style>
