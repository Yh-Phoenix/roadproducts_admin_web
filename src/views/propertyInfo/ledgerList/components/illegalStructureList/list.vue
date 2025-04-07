  <!-- 涵洞通道列表 -->
  <template>
    <div>
      <!-- 表格数据 -->
      <div>
        <div v-if="list" style="margin:0 30px 15px">
          {{ formInline.roadTypeCode }}：
        </div>
  
        <slot></slot>
        <el-row style="padding: 40px 0 20px;">
          <el-button @click="setAdd" icon="el-icon-plus" type="primary"
            v-hasPermi="['propertyInfo:culvertPassageList:add']">新增</el-button>
        </el-row>
        <!-- <el-divider></el-divider> -->
        <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" @page-change="handlePageChange"
          :pager-config="table.page" :loading="table.loading" :columns="colTitle[roadTypeName]" :data="table.datas"
          class="mytable-scrollbar">
          <template #optionMidLineKmLevel="{ row }">
            {{ renText(row.lineKmLevel, row.lineMLevel) }}
          </template>
          <template #option="{ row }">
            <el-button type="text" @click="handleDetail(row)" >详情</el-button>
            <el-button type="text" @click="handleEdit(row)" v-hasPermi="['propertyInfo:culvertPassageList:edit']">编辑</el-button>
            <el-button type="text" @click="handleDel(row)" v-hasPermi="['propertyInfo:culvertPassageList:remove']">删除</el-button>
          </template>
        </vxe-grid>
      </div>
    </div>
  </template>
  
  <script>
  import {
    reqRoadCulvertInfoList,
    reqRoadCulvertInfoDel,
  } from "@/api/propertyInfo";
  export default {
    inject: ['showRemoveList'],
    computed: {
      // 是否显示删除按钮
      removeList() {
        return this.showRemoveList()
      }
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
          // console.log(newName);
          this.formInline = newName;
          // this.formInline.relationId = this.roadTypeCode;
          // this.search.relationId = this.roadTypeCode;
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
              title: "涵洞编码",
              field: "culvertCode",
              align: "center",
            },
            {
              title: "中心桩号",
              // field: "midLineKmLevel",
              slots: { default: "optionMidLineKmLevel" },
              align: "center",
            },
            {
              title: "位置类型",
              field: "locationTypeDesc",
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
        },
        typeList: []
      };
    },
  
    created() {
      // this.getData();
  
      this.$nextTick(() => {
        this.typeList = this.list
        // console.log(this.list);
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
                field: "directionName",
                align: "center",
              },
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
  
      });
  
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
            reqRoadCulvertInfoDel(row.id)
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
        const res = await reqRoadCulvertInfoList(param);
        this.table.datas = res.rows;
        this.table.page.total = res.total;
        this.table.loading = false;
        // console.log( res.rows);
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
  