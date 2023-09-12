<template>
  <div class="app-container">
    <div class="box">

      <div class="card">
        <div class="title">公告消息</div>

        <div class="content">

          <el-row style="margin: 10px 0;">
            <el-button size="mini" type="primary">新增</el-button>
          </el-row>

          <vxe-grid ref="laneMonitorXTable" highlight-hover-row border show-overflow show-header-overflow sync-resize
            auto-resize class="vxe-table-element" :max-height="800" :loading="tableData.loading"
            :columns="tableData.tableColumns" :data="tableData.columnsDataList" @checkbox-all="({ selection }) => {
              selections = selection;
            }
              " @checkbox-change="({ selection }) => {
    selections = selection;
  }
    ">

            <template #status="{ row }">
              <span>{{ row.isRead == 1 ? '已读' : '未读' }}</span>
            </template>

            <template #optionChargeSituationTime="{ row }">
              <span>{{
                row.createTime ? row.createTime : "-"
              }}</span>
            </template>

            <template #operation>
              <el-row>
                <el-button size="mini" type="primary">详情</el-button>
                <el-button size="mini" icon="el-icon-edit" type="success">编辑</el-button>
                <el-button size="mini" icon="el-icon-delete" type="warning">删除</el-button>
              </el-row>
            </template>
          </vxe-grid>

        </div>

      </div>


      <div class="card">
        <div class="title">业务消息</div>

        <div class="content">

          <el-row style="margin: 10px 0;">
            <el-button size="mini" type="primary" @click="editFn">新增</el-button>
          </el-row>

          <vxe-grid ref="laneMonitorXTable" highlight-hover-row border show-overflow show-header-overflow sync-resize
            auto-resize class="vxe-table-element" :max-height="800" :loading="tableData.loading"
            :columns="tableData.tableColumns" :data="tableData.columnsDataList" @checkbox-all="({ selection }) => {
              selections = selection;
            }
              " @checkbox-change="({ selection }) => {
    selections = selection;
  }
    ">

            <template #status="{ row }">
              <span>{{ row.isRead == 1 ? '已读' : '未读' }}</span>
            </template>

            <template #optionChargeSituationTime="{ row }">
              <span>{{
                row.createTime ? row.createTime : "-"
              }}</span>
            </template>

            <template #operation>
              <el-row>
                <el-button size="mini" type="primary">详情</el-button>
                <el-button size="mini" icon="el-icon-edit" type="success">编辑</el-button>
                <el-button size="mini" icon="el-icon-delete" type="warning">删除</el-button>
              </el-row>
            </template>
          </vxe-grid>

        </div>

      </div>


      <!-- 弹出层 -->
      <el-dialog :title="edit ? '编辑消息' : '添加消息'" width="500px" :visible.sync="dialogFormVisible">

        <el-form :inline="true" ref="ruleForm" :model="formInline">

          <el-row>
            <el-form-item label="消息类型" prop="status">
              <el-select v-model="formInline.businessType" clearable placeholder="请选择">
                <el-option v-for="item in businessTypeList" :key="item.id" :label="item.lable"
                  :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-row>

          <el-row>
            <el-form-item label="接收人类型" prop="recipientType">

              <el-radio v-model="recipientType" label="1">全部</el-radio>
              <el-radio v-model="recipientType" label="0">公司</el-radio>
              <el-radio v-model="recipientType" label="2">部门</el-radio>
              <el-radio v-model="recipientType" label="3">中队</el-radio>

            </el-form-item>
          </el-row>

          <el-row v-show="formInline.recipientType != 1">
            <el-form-item label="接收人" prop="status">
              <el-select v-model="formInline.receiverId" clearable placeholder="请选择">
                <el-option v-for="item in recipientList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-row>

        </el-form>

      </el-dialog>
    </div>
  </div>
</template>

<script>
import { reqMessageNoticeList, getDeptListByUser, getDepartmentList } from "@/api/common.js";
export default {
  components: {},
  data() {
    return {

      // 用户信息
      user: [],

      isSpecialDialog: false,
      selections: [],
      // 表格数据
      tableData: {
        loading: false,
        columnsDataList: [],
        tableColumns: [
          { type: "seq", title: "序号", align: "center" },
          {
            title: "发送人",
            field: "senderId",
            align: "center",
          },
          {
            title: "内容",
            field: "content",
            align: "center",
          },
          {
            title: "发送时间",
            field: "createTime",
            slots: { default: "optionChargeSituationTime" },
            align: "center",
          },

          {
            title: "附件",
            field: "attachName",
            align: "center",
          },
          {
            title: "状态",
            // field: "status",
            slots: { default: "status" },

            align: "center",
          },

          {
            title: "操作",
            align: "center",
            slots: { default: "operation" },
          },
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

      // 单选框选中的内容
      recipientType: '1',

      // 弹出层是否展示
      dialogFormVisible: false,

      // 用来判断当前是新增还是编辑
      edit: false,

      // 弹出层表单数据
      formInline: {
        businessType: '',
        recipientType: '',
        receiverId:'',
      },

      // 消息类型列表
      businessTypeList: [
        {
          lable: '系统消息',
          id: 'XT'
        },
        {
          lable: '路赔处理',
          id: 'LP'
        },
        {
          lable: '清障救援',
          id: 'QZ'
        },
        {
          lable: '路网巡查',
          id: 'XC'
        },
        {
          lable: '涉路施工',
          id: 'SL'
        },
      ],

      // 接收人列表
      recipientList: []

    };
  },
  watch: {
    recipientType(nVal, oVal) {

      if (nVal != oVal) {

        switch (nVal) {
          case '0':
            this.getCompanyList()
            break;
          case '2':
            this.getDeptList()
            break;
          default:
            break;
        }

      }


    },
  },
  mounted() { },
  created() {
    this.$nextTick(() => {
      this.getData();
      // this.getDeptList()
      this.user = this.$store.getters.userInfo;
      console.log(this.user);


    });
  },
  methods: {

    async getData() {
      this.tableData.loading = true;
      const res = await reqMessageNoticeList({ receiverId: this.user.userId });
      this.tableData.loading = false;
      this.tableData.page.total = res.total;

      this.tableData.columnsDataList = res.rows;

    },

    // 获取公司列表
    async getCompanyList() {
      let { data } = await getDeptListByUser()
      this.recipientList = data
      console.log(this.recipientList);
    },

    // 获取部门列表
    async getDeptList() {
      // 传99可获取全部
      let { data } = await getDepartmentList(99)
      this.recipientList = data
      console.log(this.recipientList);
    },

    // 消息编辑方法
    editFn() {
      this.dialogFormVisible = true
      this.edit = true
    },

  },
};
</script>

<style lang="scss" scoped>
.card {
  background-color: #fff;
  width: 100%;
  margin-bottom: 30px;

  .title {
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 20px;
    min-width: 108px;
    max-width: 150px;
    height: 32px;
    background: #E1F1FF;
    border-radius: 4px;
    border-bottom-right-radius: 30px;
    text-align: center;
    line-height: 32px;
    padding-right: 20px;
    position: relative;

    &::before {
      display: block;
      content: '';
      width: 3px;
      height: 14px;
      background: #349DFF;
      border-radius: 1px;
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
    }
  }

  .content {
    padding: 0 15px 15px;
  }
}
</style>
