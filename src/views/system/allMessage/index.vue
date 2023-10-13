<template>
  <div class="app-container">
    <div class="box">
      <div class="card">
        <div class="title">公告消息</div>

        <div class="content">
          <el-row style="margin: 10px 0" v-hasPermi="['add:btn']">
            <el-button size="mini" type="primary" @click="addFn(0)"
              >新增</el-button
            >
          </el-row>

          <vxe-grid
            @page-change="handlePageChange"
            :pager-config="tableData.page"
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
            :data="announcementMessageList"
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
            <template #attachName="{ row }">
              <span
                @click="download(row.attachId, i, a)"
                style="color: #1890ff; cursor: pointer; margin-right: 5px"
                v-for="(a, i) in row.attachName"
                :key="a"
                >{{ a }}</span
              >
            </template>
            <template #status="{ row }">
              <span>{{ row.isRead == 1 ? "已读" : "未读" }}</span>
            </template>

            <template #optionChargeSituationTime="{ row }">
              <span>{{ row.createTime ? row.createTime : "-" }}</span>
            </template>

            <template #operation="{ row }">
              <el-row>
                <el-button size="mini" type="primary" @click="getInfo(row.id)"
                  >详情</el-button
                >
                <el-button
                  size="mini"
                  v-if="row.createBy == user.userName"
                  icon="el-icon-edit"
                  type="success"
                  @click="editFn(row)"
                  >编辑</el-button
                >
                <el-button
                  @click="delFn(row.id)"
                  size="mini"
                  v-if="row.createBy == user.userName"
                  icon="el-icon-delete"
                  type="warning"
                  >删除</el-button
                >
              </el-row>
            </template>
          </vxe-grid>
        </div>
      </div>

      <div class="card">
        <div class="title">业务消息</div>

        <div class="content">
          <el-row v-hasPermi="['add:btn']" style="margin: 10px 0">
            <el-button size="mini" type="primary" @click="addFn(1)"
              >新增</el-button
            >
          </el-row>

          <vxe-grid
            @page-change="handlePageChange2"
            :pager-config="tableData2.page"
            ref="laneMonitorXTable"
            highlight-hover-row
            border
            show-overflow
            show-header-overflow
            sync-resize
            auto-resize
            class="vxe-table-element"
            :max-height="800"
            :loading="tableData2.loading"
            :columns="tableData2.tableColumns"
            :data="businessMessages"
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
            <template #attachName="{ row }">
              <span
                @click="download(row.attachId, i, a)"
                style="color: #1890ff; cursor: pointer; margin-right: 5px"
                v-for="(a, i) in row.attachName"
                :key="a"
                >{{ a }}</span
              >
            </template>

            <template #status="{ row }">
              <span>{{ row.isRead == 1 ? "已读" : "未读" }}</span>
            </template>

            <template #optionChargeSituationTime="{ row }">
              <span>{{ row.createTime ? row.createTime : "-" }}</span>
            </template>

            <template #operation="{ row }">
              <el-row>
                <el-button size="mini" type="primary" @click="getInfo(row.id)"
                  >详情</el-button
                >
                <el-button
                  v-if="row.createBy == user.userName"
                  size="mini"
                  icon="el-icon-edit"
                  type="success"
                  @click="editFn(row)"
                  >编辑</el-button
                >
                <el-button
                  @click="delFn(row.id)"
                  v-if="row.createBy == user.userName"
                  size="mini"
                  icon="el-icon-delete"
                  type="warning"
                  >删除</el-button
                >
              </el-row>
            </template>
          </vxe-grid>
        </div>
      </div>

      <!-- 弹出层 -->
      <el-dialog
        :title="edit ? '编辑消息' : '添加消息'"
        width="500px"
        :visible.sync="dialogFormVisible"
      >
        <el-form
          style="padding-bottom: 40px"
          :rules="rules"
          :inline="true"
          ref="formInline"
          :model="formInline"
        >
          <el-row>
            <el-form-item label="消息类型" prop="businessType">
              <el-select
                v-model="formInline.businessType"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in businessTypeList"
                  :key="item.id"
                  :label="item.lable"
                  :value="item.id"
                  v-show="addType==item.type"
                ></el-option>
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

          <el-row v-show="recipientType != '1'">
            <el-form-item label="接收人" prop="orgId">
              <el-select
                v-model="formInline.orgId"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in recipientList"
                  :key="item.id"
                  :label="item.deptName"
                  :value="item.deptId"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-row>

          <el-row>
            <el-form-item label="附件" prop="attachId">
              <uploadFile
                :filesList="filesList"
                :objParams="{ atmLimit: 1 }"
                @returnRes="_returnRes"
                @returnResDel="_returnResDel"
              />
            </el-form-item>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="内容" prop="content">
                <el-input
                  style="width: 180%"
                  :rows="5"
                  v-model="formInline.content"
                  type="textarea"
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
          </el-row>

          <div
            class="btns"
            style="
              position: absolute;
              bottom: 15px;
              transform: translateX(-5%);
              width: 100%;
              display: flex;
              justify-content: center;
            "
          >
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="handleSave">确 定</el-button>
          </div>
        </el-form>
      </el-dialog>

      <!-- 详情弹出层 -->
      <el-dialog :title="'信息详情'" width="500px" :visible.sync="showDetails">
        <el-form
          style="padding-bottom: 40px"
          :rules="rules"
          :inline="true"
          ref="form"
          :model="form"
        >
          <el-row>
            <el-col :span="12">
              <el-form-item label="发送人：" prop="">
                {{ form.senderOrgDesc }}
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="接收人：" prop="">
                {{ form.senderOrgDesc }}
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="消息类型：" prop="">
                {{ form.businessType == "XT" ? "公告消息" : "业务消息" }}
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="发送时间：" prop="">
                {{ form.createTime }}
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="24">
              <el-form-item label="内容：" prop="">
                {{ form.content }}
              </el-form-item>
            </el-col>
          </el-row>

          <el-row v-if="form.attachName">
            <el-col :span="24">
              <el-form-item label="附件：" prop="">
                <p
                  style="color: #1890ff; cursor: pointer"
                  @click="download(form.attachId, i, t)"
                  v-for="(t, i) in form.attachName"
                  :key="t"
                >
                  {{ t }}
                </p>
              </el-form-item>
            </el-col>
          </el-row>

          <div
            class="btns"
            style="
              position: absolute;
              bottom: 15px;
              transform: translateX(-5%);
              width: 100%;
              display: flex;
              justify-content: center;
            "
          >
            <el-button type="primary" @click="readFn" v-if="form.isRead == 0"
              >已 读</el-button
            >
            <el-button @click="showDetails = false">关 闭</el-button>
          </div>
        </el-form>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import uploadFile from "@/components/upload/uploadFile";
import {
  getDeptList,
  getMessageNoticeNum,
  deleteMessageNotice,
  setMessageNoticeState,
  reqMessageNoticeList,
  getDeptDataByUser,
  getDepartmentTree,
  addMessageNotice,
  messageNoticeInfo,
  editMessageNotice,
} from "@/api/common.js";
export default {
  components: { uploadFile },
  data() {
    return {
      // 用户信息
      user: [],

      isSpecialDialog: false,
      selections: [],
      // 公告消息表格数据
      tableData: {
        loading: false,
        columnsDataList: [],
        tableColumns: [
          { type: "seq", title: "序号", align: "center" },
          {
            title: "发送人",
            field: "updateBy",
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
            slots: { default: "attachName" },
            // field: "attachName",
            align: "center",
          },
          {
            title: "状态",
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

      // 业务消息表格数据
      tableData2: {
        loading: false,
        columnsDataList: [],
        tableColumns: [
          { type: "seq", title: "序号", align: "center" },
          {
            title: "发送人",
            field: "updateBy",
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
            // field: "attachName",
            slots: { default: "attachName" },
            align: "center",
          },
          {
            title: "状态",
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
      recipientType: "1",

      // 弹出层是否展示
      dialogFormVisible: false,
      // 详情弹出层
      showDetails: false,

      // 用来判断当前是新增还是编辑
      edit: false,

      // 弹出层表单数据
      formInline: {
        // 消息类型
        businessType: "",
        // 接收人类型
        recipientType: "1",
        // 接收人id
        orgId: "",
        // 消息内容
        content: "",
        // 附件id
        attachId: "",
      },

      // 消息详情弹出层数据
      form: {},

      rules: {
        businessType: [
          { required: true, message: "请选择消息类型", trigger: "blur" },
        ],
        recipientType: [
          { required: true, message: "请选择接收人类型", trigger: "blur" },
        ],
        content: [{ required: true, message: "请输入内容", trigger: "blur" }],
      },

      // 消息类型列表
      businessTypeList: [
        {
          lable: "系统消息",
          id: "XT",
          type:0,
        },
        {
          lable: "路赔处理",
          id: "LP",
          type:1,
        },
        {
          lable: "清障救援",
          type:1,
          id: "QZ",
        },
        {
          lable: "路网巡查",
          type:1,
          id: "XC",
        },
        {
          lable: "涉路施工",
          type:1,
          id: "SL",
        },
      ],

      // 接收人列表
      recipientList: [],
      // 接收人列表处理后的数据
      handleRecipientList: [],
      // 附件列表
      imgsList: [],
      filesList: [],

      cascaderKey: 0,

      // 公告消息列表
      announcementMessageList: [],
      // 业务消息列表
      businessMessages: [],

      // 新增权限
      fallbackAuthority: false,

      // 单选框是否是回显值
      isEcho: false,

      // 新增的类型  0是公告消息模块新增  1是业务消息模块
      addType:0,
    };
  },
  watch: {
    // 监听单选框的变化
    recipientType(nVal, oVal) {
      if (nVal != oVal) {
        this.formInline.recipientType = nVal == 1 ? 1 : 2;
        this.formInline.orgId = this.isEcho ? this.formInline.orgId : "";
        switch (nVal) {
          // 选择公司
          case "0":
            this.getDeptData(1);
            // this.handleRecipientList = this.handleTreeData(this.recipientList, 2)
            this.break;
          // 选择全部
          case "1":
            break;
          // 选择部门
          case "2":
            this.getDeptData("100");
            // this.handleRecipientList = this.handleTreeData(this.recipientList, 3)

            break;
          // 选择中队
          case "3":
            this.getDeptData("101,102,103");
            // this.handleRecipientList = this.handleTreeData(this.recipientList, 4)

            break;
          default:
            break;
        }

        // 只有第一次进来是回显触发的监听器
        this.isEcho = false;
        // console.log(this.formInline.recipientType);
      }
    },
  },
  mounted() {},
  created() {
    this.$nextTick(() => {
      this.user = this.$store.getters.userInfo;

      this.$store.state.user.roles.map((t) => {
        if (t == "admin" || t.roleKey == "jtld" || t == "zdz") {
          this.fallbackAuthority = true;
        }
      });

      this.getData();
    });
  },
  methods: {
    handlePageChange({ currentPage, pageSize }) {
      this.tableData.page.currentPage = currentPage;
      this.tableData.page.pageSize = pageSize;
      this.getData();
    },
    handlePageChange2({ currentPage, pageSize }) {
      this.tableData2.page.currentPage = currentPage;
      this.tableData2.page.pageSize = pageSize;
      this.getData();
    },

    // 删除方法
    delFn(id) {
      deleteMessageNotice(id).then((res) => {
        if (res.code == 200) {
          this.$confirm(`是否确认删除当前消息`, "系统提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }).then((res) => {
            this.$message.success("删除成功");
            this.getData();
          });
        }
      });
    },

    // 已读方法
    readFn() {
      setMessageNoticeState(this.form.id).then((res) => {
        if (res.code == 200) {
          getMessageNoticeNum().then(({ data }) => {});
          this.$message.success("修改成功");
          this.showDetails = false;
          this.getData();
        }
      });
    },

    // 下载方法
    download(ids, i, fileName) {
      let id = ids.split(",")[i];
      this.downloadGet(
        `/roadProducts/standardization/download/${id}`,
        fileName
      );
    },

    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList.push(obj);
      // console.log(this.imgsList);
    },
    _returnResDel(items) {
      // console.log(items);
      if (!items.id) {
        this.imgsList = this.imgsList.filter(
          (t) => t.attachId != items.response.id
        );
        return;
      }

      this.imgsList = this.imgsList.filter((t) => t.attachId != items.id);
    },

    // 联级选择框方法
    setGetList(id) {
      // console.log(id);
      this.formInline.orgId = id[id.length - 1];
    },

    // 获取详情
    getInfo(id) {
      messageNoticeInfo(id).then(({ data }) => {
        this.showDetails = true;
        this.form = data;
        this.form.attachName = this.form.attachName
          ? this.form.attachName.split(",")
          : "";
      });
    },

    // 新增按钮

    addFn(i) {
      this.addType = i
      
      this.dialogFormVisible = true;
      // 清空数据
      // this.$refs.formInline.resetFields();

      this.formInline = {
        // 消息类型
        businessType: "",
        // 接收人类型
        recipientType: "1",
        // 接收人id
        orgId: "",
        // 消息内容
        content: "",
        // 附件id
        attachId: "",
      };
      // console.log(this.formInline);
      this.recipientType = "1";
      this.imgsList = [];
      this.filesList = [];
      this.edit = false;
    },

    // 消息编辑按钮
    editFn(row) {
      this.dialogFormVisible = true;
      this.edit = true;
      // 清空数据
      this.formInline = {
        // 消息类型
        businessType: "",
        // 接收人类型
        recipientType: "1",
        // 接收人id
        orgId: "",
        // 消息内容
        content: "",
        // 附件id
        attachId: "",
      };
      this.recipientType = "1";
      this.imgsList = [];
      this.filesList = [];

      messageNoticeInfo(row.id).then(({ data }) => {
        this.formInline = data;

        // console.log(this.formInline.remark);

        // 由于正常修改可能导致没有响应式 从而影响到选择框选了没值 所以通过$set修改
        this.$set(
          this.formInline,
          "orgId",
          (this.formInline.remark && this.formInline.remark.split(",")[1]) || ""
        );
        this.formInline.orgId = this.formInline.orgId
          ? Number(this.formInline.orgId)
          : "";

        this.recipientType =
          (this.formInline.remark && this.formInline.remark.split(",")[0]) ||
          "1";
        this.isEcho = true;
        // console.log(this.formInline.orgId);

        // 附件数据设置
        if (data.attachList) {
          data.attachList.map((t) => {
            let obj = {
              response: {
                data: {},
              },
            };
            let obj2 = {};
            obj.name = t.fileName;
            obj.fileName = t.fileName;
            obj.id = t.id;
            obj.fileUrl = t.fileUrl;
            obj.url = process.env.VUE_APP_BASE_API + t.fileUrl;

            obj.response.data.name = t.fileName;
            obj.response.data.fileName = t.fileName;
            obj.response.data.id = t.id;
            obj.response.data.fileUrl = t.fileUrl;
            obj.response.data.url = process.env.VUE_APP_BASE_API + t.fileUrl;

            obj2.name = t.fileName;
            obj2.attachId = t.id;
            obj2.fileUrl = t.fileUrl;

            this.imgsList.push(obj2);
            this.filesList.push(obj);
          });
        } else {
          this.filesList = [];
          this.imgsList = [];
        }
      });
    },

    // 提交方法
    handleSave() {
      // 处理图片
      this.formInline.attachId = this.imgsList.map((t) => t.attachId).join(",");
      // console.log(this.imgsList);
      this.formInline.attachName = this.imgsList.map((t) => t.name).join(",");
      this.formInline.senderId = this.user.userId;
      // 由于接收人类型和接收人id在详情接口里没有字段 所以暂用备注字段存储
      this.formInline.remark = this.recipientType + "," + this.formInline.orgId;

      // console.log(this.formInline);
      if (this.edit) {
        editMessageNotice(this.formInline).then((res) => {
          if (res.code == 200) {
            this.$message.success("修改成功");
            this.dialogFormVisible = false;
            this.getData();
          }
        });
        return;
      }

      // console.log(this.formInline);

      addMessageNotice(this.formInline).then((res) => {
        if (res.code == 200) {
          setMessageNoticeState(this.formInline.id);
          this.$message.success("添加成功");
          this.dialogFormVisible = false;
          this.getData();
        }
      });
    },

    // 用递归把数据数分割 data：需要分割的数据  limit：分割多少层 conunt:当前层数
    handleTreeData(data, limit = 2, count = 1) {
      return data?.map((x) => ({
        ...x,
        children:
          count < limit
            ? this.handleTreeData(x.children, limit, count + 1)
            : null,
      }));
    },

    async getData() {
      this.tableData.loading = true;
      this.tableData2.loading = true;

      this.announcementMessageList = [];
      this.businessMessages = [];

      const res = await reqMessageNoticeList({
        queryType: 1,
        receiverId: this.user.userId,
        createBy: this.user.userId,
        pageNum: this.tableData.page.currentPage,
        pageSize: this.tableData.page.pageSize,
      });
      this.tableData.loading = false;
      this.tableData.page.total = res.total;

      res.rows.map((t) => {
        t.attachName = t.attachName ? t.attachName.split(",") : "";
        // if (t.createBy == this.user.userName) {
        //   t.isRead = 1
        // }
      });

      this.announcementMessageList = res.rows;

      const res2 = await reqMessageNoticeList({
        queryType: 2,
        receiverId: this.user.userId,
        createBy: this.user.userId,
        pageNum: this.tableData2.page.currentPage,
        pageSize: this.tableData2.page.pageSize,
      });
      this.tableData2.loading = false;
      this.tableData2.page.total = res2.total;

      res2.rows.map((t) => {
        t.attachName = t.attachName ? t.attachName.split(",") : "";
        // if (t.createBy == this.user.userName) {
        //   t.isRead = 1
        // }
      });
      this.businessMessages = res2.rows;

      // this.tableData.columnsDataList = res.rows;
    },

    // 获取部门列表
    async getDeptData(typeStr) {
      this.recipientList = [];
      // 传99可获取全部(公司类型 公司名称 部门 中队)
      let { data } = await getDeptList({ typeStr, optFullPath: 1 });

      data.map((t) => {
        if (t.orgFullPath) {
          // 将返回 "长治公司,路网运行保障部" 处理成 长治公司-路网运行保障部 且联级不能超过3层 如果超过把第一层删掉
          t.deptName = t.orgFullPath.split(",");
          if (t.deptName.length > 2) {
            t.deptName = t.deptName.splice(1)
          }
          t.deptName  =  t.deptName.join("-");
        }
      });
      this.recipientList = data;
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
    background: #e1f1ff;
    border-radius: 4px;
    border-bottom-right-radius: 30px;
    text-align: center;
    line-height: 32px;
    padding-right: 20px;
    position: relative;

    &::before {
      display: block;
      content: "";
      width: 3px;
      height: 14px;
      background: #349dff;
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
