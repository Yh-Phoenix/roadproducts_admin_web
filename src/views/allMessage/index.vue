<template>
  <div class="app-container">
    <div class="box">
      <div class="card">
        <!-- <div class="title">公告消息</div> -->
        <div style="padding-top: 20px; padding-left: 15px;">
          <el-form :inline="true" ref="ruleForm" :model="formInlineData">
            <el-form-item label="" prop="wreckerNumber">
              <!-- <el-input v-model="formInlineData.businessType" placeholder="请输入" clearable /> -->
              <el-select v-model="formInlineData.businessType" placeholder="请选择分类">
                <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="" prop="companyId">
              <el-input v-model="formInlineData.title" clearable placeholder="请输入标题">
              </el-input>
            </el-form-item>
            <el-form-item label="发布时间" prop="companyId">
              <el-date-picker format="yyyy-MM-DD hh:mm:ss" value-format="yyyy-MM-DD hh:mm:ss"
                style="width: 150px;margin-right: 8px;" v-model="formInlineData.startTime" type="datetime"
                placeholder="开始时间">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="" prop="companyId">
              <el-date-picker format="yyyy-MM-DD hh:mm:ss" value-format="yyyy-MM-DD hh:mm:ss"
                style="width: 150px;margin-right: 8px;" v-model="formInlineData.endTime" type="datetime"
                placeholder="结束时间">
              </el-date-picker>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="getData">查询</el-button>
            </el-form-item>
            <el-form-item>
              <el-button @click="resetForm">重置</el-button>
            </el-form-item>
          </el-form>
        </div>
        <div class="content">
          <el-row style="margin: 10px 0" v-hasPermi="['add:btn']">
            <el-button size="mini" type="primary" @click="addFn(0)">新增</el-button>
            <el-button size="mini" type="warning" @click="allRead">一键已读</el-button>
          </el-row>

          <vxe-grid @page-change="handlePageChange" :pager-config="tableData.page" ref="laneMonitorXTable"
            highlight-hover-row border show-overflow show-header-overflow sync-resize auto-resize
            class="vxe-table-element" :max-height="800" :loading="tableData.loading" :columns="tableData.tableColumns"
            :data="announcementMessageList" @checkbox-all="({ selection }) => {
              selections = selection;
            }
            " @checkbox-change="({ selection }) => {
              selections = selection;
            }
            ">
            <template #attachName="{ row }">
              <div style="display: flex;flex-wrap: wrap;justify-content: center;">
                <span @click="documentPreview(a)" style="color: #1890ff; cursor: pointer; margin-right: 10px"
                  v-for="(a, i) in row.attachList" :key="a.id">{{ a.fileName }}</span>
              </div>

            </template>
            <template #type="{ row }">
              <div> {{ row.businessType == 'NEW_FILE' ? '文件' : '文本' }}</div>
            </template>
            <template #top1="{ row }">
              <div v-if="isTOtop">
                <el-switch v-model="row.isTop" :active-text="row.isTop == '1' ? '是' : '否'" active-value="1"
                  inactive-value="0" @change="topChange($event, row)">
                </el-switch>
              </div>
              <div v-else>
                {{ row.isTop == '1' ? '是' : '否' }}
              </div>
            </template>
            <template #readCnt="{ row }" v-if="isAdmin">
              {{ row.readCnt }}
            </template>
            <template #status="{ row }" v-else>
              <!-- <span>{{ row.isRead == 1 ? "已读" : "未读" }}</span> -->

              <span v-if="row.isReadFlag">已读</span>
              <!-- <el-switch v-else @change="switchChange($event, row)" v-model="row.isReadFlag" inactive-color="#ff4949">
              </el-switch> -->
              <span v-else>未读</span>
            </template>
            <template #optionChargeSituationTime="{ row }">
              <span>{{ row.createTime ? row.createTime : "-" }}</span>
            </template>

            <template #operation="{ row }">
              <el-row>
                <!-- <el-col :span="8">
                  <span style="color: #1890ff;cursor: pointer;" v-if="row.attachList && row.attachList.length > 0"
                    @click="getInfo(row.id)">预览附件</span>
                </el-col> -->
                <el-col :span="12">
                  <span style="color: #1890ff;cursor: pointer;" @click="getInfo(row.id)">查看</span>
                </el-col>

                <!-- <el-button size="mini" v-if="row.senderId == user.userId" icon="el-icon-edit" type="success"
                  @click="editFn(row)">编辑</el-button> -->
                <el-col :span="12">
                  <span style="color: #1890ff;cursor: pointer;" @click="delFn(row.id)"
                    v-if="row.senderId == user.userId || user.admin">删除</span>
                </el-col>

              </el-row>
            </template>
          </vxe-grid>
        </div>
      </div>

      <!-- <div class="card">
        <div class="title">业务消息</div>

        <div class="content">
          <el-row v-hasPermi="['add:btn']" style="margin: 10px 0">
            <el-button size="mini" type="primary" @click="addFn(1)">新增</el-button>
          </el-row>

          <vxe-grid @page-change="handlePageChange2" :pager-config="tableData2.page" ref="laneMonitorXTable"
            highlight-hover-row border show-overflow show-header-overflow sync-resize auto-resize
            class="vxe-table-element" :max-height="800" :loading="tableData2.loading" :columns="tableData2.tableColumns"
            :data="businessMessages" @checkbox-all="({ selection }) => {
                selections = selection;
              }
              " @checkbox-change="({ selection }) => {
      selections = selection;
    }
    ">
            <template #attachName="{ row }">
              <span @click="download(row.attachId, i, a)" style="color: #1890ff; cursor: pointer; margin-right: 5px"
                v-for="(a, i) in row.attachName" :key="a">{{ a }}</span>
            </template>

            <template #status="{ row }">
              <span>{{ row.isRead == 1 ? "已读" : "未读" }}</span>
            </template>

            <template #optionChargeSituationTime="{ row }">
              <span>{{ row.createTime ? row.createTime : "-" }}</span>
            </template>

            <template #operation="{ row }">
              <el-row>
                <el-button size="mini" type="primary" @click="getInfo(row.id)">详情</el-button>
                <el-button v-if="row.createBy == user.userName" size="mini" icon="el-icon-edit" type="success"
                  @click="editFn(row)">编辑</el-button>
                <el-button @click="delFn(row.id)" v-if="row.createBy == user.userName" size="mini" icon="el-icon-delete"
                  type="warning">删除</el-button>
              </el-row>
            </template>
          </vxe-grid>
        </div>
      </div> -->

      <!-- 弹出层 -->
      <el-dialog :title="edit ? '编辑消息' : '新增消息'" width="40%" :visible.sync="dialogFormVisible">
        <el-form style="padding-bottom: 40px" :rules="rules" :inline="true" ref="formInline" :model="formInline">
          <!-- <el-row>
            <el-form-item label="消息类型" prop="businessType">
              <el-select v-model="formInline.businessType" clearable placeholder="请选择">
                <el-option v-for="item in businessTypeList" :key="item.id" :label="item.lable" :value="item.id"
                  v-show="addType == item.type"></el-option>
              </el-select>
            </el-form-item>
          </el-row>

          <el-row>
            <el-form-item label="接收人类型" prop="recipientType">
              <el-radio v-model="recipientType" label="1">全部</el-radio>
              <el-radio :disabled="user.admin" v-model="recipientType" label="0">公司</el-radio>
              <el-radio :disabled="user.admin" v-model="recipientType" label="2">部门</el-radio>
              <el-radio :disabled="user.admin" v-model="recipientType" label="3">中队</el-radio>
            </el-form-item>
          </el-row>

          <el-row v-show="recipientType != '1'">
            <el-form-item label="接收人" prop="orgId">
              <el-select v-model="formInline.orgId" clearable placeholder="请选择">
                <el-option v-for="item in recipientList" :key="item.id" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-row> -->

          <el-row>
            <el-col :span="24">
              <el-form-item label="标题" prop="title">
                <el-input style="width: 650px" v-model="formInline.title" placeholder="请输入" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="内容" prop="content">
                <el-input style="width: 650px" :rows="5" v-model="formInline.content" type="textarea"
                  placeholder="请输入" />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-form-item label="附件" prop="attachId">
              <uploadFile :filesList="filesList" :objParams="{ atmLimit: 1 }" @returnRes="_returnRes"
                @returnResDel="_returnResDel" />
            </el-form-item>
          </el-row>

          <div class="btns" style="
                        position: absolute;
                        bottom: 15px;
                        transform: translateX(-5%);
                        width: 100%;
                        display: flex;
                        justify-content: center;
                      ">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="handleSave">确 定</el-button>
          </div>
        </el-form>
      </el-dialog>

      <!-- 详情弹出层(弃用) -->
      <el-dialog :title="'信息详情'" width="500px" :visible.sync="showDetails">
        <el-form style="padding-bottom: 40px" :rules="rules" :inline="true" ref="form" :model="form">
          <el-row>
            <el-col :span="12">
              <el-form-item label="发送人：" prop="">
                {{ form.senderOrgDesc }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="发送时间：" prop="">
                {{ form.createTime }}
              </el-form-item>
            </el-col>


          </el-row>

          <!-- <el-row>
            <el-col :span="12">
              <el-form-item label="消息类型：" prop="">
                {{ form.businessType == "XT" ? "公告消息" : "业务消息" }}
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="接收人：" prop="">
                {{ form.senderOrgDesc }}
              </el-form-item>
            </el-col>

          </el-row> -->

          <el-row>
            <el-col :span="24">
              <div class="business_title">
                内容：
              </div>
              <div class="business_content" style="text-indent: 2em;margin-top: 8px;">
                {{ form.content }}
              </div>

            </el-col>
          </el-row>

          <el-row v-if="form.attachName">
            <el-col :span="24">
              <div class="attachName" style="display: flex;align-items: flex-start;margin-top: 20px;">
                <div class="left" style="margin-right: 8px;white-space: nowrap;">
                  附件：
                </div>
                <div class="right">
                  <span style="color: #1890ff; cursor: pointer" @click="download(form.attachId, i, t)"
                    v-for="(t, i) in form.attachName" :key="t">
                    {{ t }}
                  </span>
                </div>

              </div>

            </el-col>
          </el-row>

          <div class="btns" style="
                        position: absolute;
                        bottom: 15px;
                        transform: translateX(-5%);
                        width: 100%;
                        display: flex;
                        justify-content: center;
                      ">
            <!-- <el-button type="primary" @click="readFn" v-if="form.isRead == 0">已 读</el-button> -->
            <el-button @click="showDetails = false">关 闭</el-button>
          </div>
        </el-form>
      </el-dialog>

      <!-- 消息详情弹窗 -->
      <el-dialog class="message_dialog" :visible.sync="showDetails" width="35%">
        <span slot="title" class="dialog-title">
          消息详情
        </span>
        <div class="message_details">

          <div class="message_details_conten">
            <div class="content_left">发 送 人:</div>
            <div class="content_right">{{ form.senderName }}</div>
          </div>

          <!-- <div class="message_details_conten">
            <div class="content_left">接 收 人:</div>
            <div class="content_right">{{ form.senderName }}</div>
          </div> -->

          <div class="message_details_conten">
            <div class="content_left">消息类型:</div>
            <div class="content_right">公告消息</div>
          </div>

          <div class="message_details_conten">
            <div class="content_left">发送时间:</div>
            <div class="content_right">{{ form.createTime }}</div>
          </div>

          <div class="message_details_conten">
            <div class="content_left" style="word-spacing: 24px;">内 容:</div>
            <div class="content_right">
              {{ form.content }}
            </div>
          </div>

          <div class="message_details_conten" v-if="form && form.attachList && form.attachList.length > 0">
            <div class="content_left" style="word-spacing: 24px;">附 件:</div>
            <div class="content_right">
              <span @click="documentPreview(t)" style="cursor: pointer;color: #017aeb;margin-right: 10px;"
                v-for="(t, i) in form.attachList" :key="i">{{ t.fileName }}</span>
            </div>
          </div>

        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="showDetails = false" style="">关 闭</el-button>
        </span>
      </el-dialog>

      <!-- 文档在线预览弹窗 弃用-->
      <!-- <el-dialog title="预览文件" :visible.sync="documentManageDialog" width="80vw">
        <div>
          <el-button type="primary" @click="downLoadDocument">下载</el-button>
          <vue-office-docx v-if="['docx', 'doc'].includes(documentFileData.documentFileUrl.split('.')[1])"
            :src="documentFileData.documentFileUrl" style="height: 80vh;" />
          <vue-office-excel v-if="documentFileData.documentFileUrl.split('.')[1] == 'xlsx'"
            :src="documentFileData.documentFileUrl" style="height: 80vh;" />
          <vue-office-pdf v-if="documentFileData.documentFileUrl.split('.')[1] == 'pdf'" style="height: 80vh;"
            :src="documentFileData.documentFileUrl" />
          <div v-if="['jpg', 'jpeg', 'png'].includes(documentFileData.documentFileUrl.split('.')[1])"
            style="display: flex;justify-content: center;align-items: center;">
            <el-image style="width: 200px; height: 200px;" :src="documentFileData.documentFileUrl"
              :preview-src-list="[documentFileData.documentFileUrl]">
            </el-image>
          </div>

        </div>
      </el-dialog> -->

      <!-- 文档在线预览弹窗 -->
      <el-dialog class="document_manage_dialog" :title="fileName" :visible.sync="documentManageDialog" width="80vw" :show-close="false" v-dialogDrag>
            <div slot="title" class="dialog-title">
                    <div class="title-text">{{ fileName || '' }}</div>
                    <div class="title_icon">
                        <svg t="1747898183406" class="icon" @click="lessenDialog(false)" style="cursor: pointer;" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3641" width="24" height="24"><path d="M319.978667 304.622933V173.085867c-0.085333-23.633067 6.0672-43.204267 29.678933-43.2896h0.196267c23.748267 0.029867 34.082133 19.626667 34.146133 43.392v170.624a41.7536 41.7536 0 0 1-41.9584 41.984H171.003733c-23.739733-0.029867-42.973867-10.752-43.003733-34.5088-0.029867-23.633067 19.089067-29.568 42.7008-29.597867H302.912a17.066667 17.066667 0 0 0 17.066667-17.066667z m0 418.346667a17.066667 17.066667 0 0 0-17.066667-17.066667H170.7008c-23.611733-0.0256-42.730667-5.960533-42.7008-29.5936 0.029867-23.761067 19.264-34.478933 43.003733-34.513066H342.208a41.7536 41.7536 0 0 1 41.792 41.984v170.628266c-0.064 23.765333-10.397867 43.362133-34.146133 43.392h-0.196267c-23.611733-0.085333-29.76-19.6608-29.678933-43.2896v-131.541333z m384.042666-418.346667a17.066667 17.066667 0 0 0 17.066667 17.066667H853.2992c23.611733 0.029867 42.730667 5.9648 42.7008 29.597867-0.029867 23.7568-19.264 34.478933-43.003733 34.5088H681.792a41.7536 41.7536 0 0 1-41.792-41.984v-170.624c0.064-23.765333 10.397867-43.362133 34.146133-43.392h0.196267c23.611733 0.085333 29.76 19.656533 29.678933 43.2896v131.541333z m0 418.346667v131.541333c0.085333 23.6288-6.0672 43.204267-29.678933 43.285334h-0.196267c-23.748267-0.0256-34.082133-19.618133-34.146133-43.387734v-170.624a41.7536 41.7536 0 0 1 41.9584-41.984h171.037867c23.739733 0.029867 42.973867 10.752 43.003733 34.5088 0.029867 23.633067-19.089067 29.568-42.7008 29.597867H721.088a17.066667 17.066667 0 0 0-17.066667 17.066667z" fill="#fff" p-id="3642"></path></svg>
                        <svg t="1747898210111" @click="closeDialog(false)" style="cursor: pointer;" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4634" width="24" height="24"><path d="M512 977.454545a462.289455 462.289455 0 0 1-329.122909-136.331636C1.442909 659.642182 1.442909 364.311273 182.877091 182.877091 270.754909 94.952727 387.630545 46.545455 512 46.545455s241.198545 48.407273 329.169455 136.331636c181.387636 181.434182 181.387636 476.765091 0 658.245818A462.568727 462.568727 0 0 1 512 977.454545z m0-861.090909a393.029818 393.029818 0 0 0-279.784727 115.898182c-154.205091 154.251636-154.205091 405.271273 0 559.522909A393.309091 393.309091 0 0 0 512 907.636364a393.309091 393.309091 0 0 0 279.784727-115.851637c154.205091-154.251636 154.205091-405.271273 0-559.522909A393.076364 393.076364 0 0 0 512 116.363636z m176.872727 572.509091a34.909091 34.909091 0 0 0 0-49.384727l-304.407272-304.407273A34.909091 34.909091 0 1 0 335.080727 384.465455l304.407273 304.407272a34.816 34.816 0 0 0 49.384727 0z m-304.407272 0l304.407272-304.407272a34.909091 34.909091 0 1 0-49.384727-49.384728l-304.407273 304.407273A34.909091 34.909091 0 1 0 384.465455 688.872727z" fill="#fff" p-id="4635"></path></svg>
                    </div>
                </div>
        <div v-loading="loadingFile" style="height: 100%;">
          <div v-if="documentManageDialog" style="text-align: center;margin-bottom: 10px;">
            <el-button type="primary" @click="downLoadDocument"
              v-if="documentFileData.documentFileUrl.split('.')[1] != 'pdf'">
              下载
            </el-button>
            <el-button type="primary" v-if="documentFileData.documentFileUrl.split('.')[1] != 'pdf'" v-print="print">
              打印
            </el-button>
          </div>
          <div v-if="documentManageDialog" :style="{ height: '97%', overflow: 'auto' }" @scroll="handleScroll"
            ref="scrollContainer">
            <vue-office-docx id="print-hz" ref="wordContent"
              v-if="['docx', 'doc'].includes(documentFileData.documentFileUrl.split('.')[1])"
              :src="documentFileData.documentFileUrl" style="height: auto;" />
            <vue-office-excel id="print-hz" v-if="documentFileData.documentFileUrl.split('.')[1] == 'xlsx'"
              :src="documentFileData.documentFileUrl" style="height: 100%;" />

            <!-- <pdf ref="pdf" id="print-hz" v-if="documentFileData.documentFileUrl.split('.')[1] == 'pdf'"
              v-for="(i, index) in pageTotalNum" :page="i" :key="i" :rotate="pageRotate"
              :src="documentFileData.documentFileUrl" :style="{ transform: `scale(${pdfscale})` }">
            </pdf> -->
            <iframe v-if="documentFileData.documentFileUrl.split('.')[1] == 'pdf'"
              :src="documentFileData.documentFileUrl" style="width: 100%;height: 98%;">
            </iframe>
            <div v-if="['jpg', 'jpeg', 'png'].includes(documentFileData.documentFileUrl.split('.')[1])"
              style="display: flex;justify-content: center;align-items: center;">
              <el-image style="width: 200px; height: 200px;" :src="documentFileData.documentFileUrl"
                :preview-src-list="[documentFileData.documentFileUrl]">
              </el-image>
            </div>
          </div>
        </div>
      </el-dialog>


    </div>
  </div>
</template>

<script>

//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import VueOfficePdf from '@vue-office/pdf'

import { mapMutations } from "vuex";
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
  setMessageAllRead,
} from "@/api/common.js";
import { changeTop } from '@/api/system/notice'
import pdf from 'vue-pdf'

export default {
  components: { pdf, uploadFile, VueOfficeDocx, VueOfficeExcel, VueOfficePdf },
  data() {
    return {
      isAdmin:false,
      // 判断用户是否有展示置顶权限
      isTOtop: false,
      // 用户信息
      user: [],
      formInlineData: {
        businessType: null,
        startTime: null,
        endTime: null,
        title: null
      },
      isSpecialDialog: false,
      selections: [],
      // 公告消息表格数据
      tableData: {
        loading: false,
        columnsDataList: [],
        tableColumns: [

          { type: "seq", title: "序号", align: "center", width: 100 },
          {
            title: "类型",
            slots: { default: "type" },
            align: "center",
            width: 120
          },
          {
            title: "分类",
            field: "businessTypeDesc",
            align: "center",
            width: 120
          },
          {
            title: "标题",
            field: "title",
            align: "left",
            headerAlign: "center"
          },
          {
            title: "发送人",
            field: "senderName",
            align: "center",
            width: 100
          },
          {
            title: "发布时间",
            field: "createTime",
            slots: { default: "optionChargeSituationTime" },
            align: "center",
            width: 300
          },
          // {
          //   title: "附件",
          //   slots: { default: "attachName" },
          //   // field: "attachName",
          //   align: "center",
          // },
          {
            title: "是否置顶",
            slots: { default: "top1" },
            align: "center",
          },
          {
            title: "已阅人数",
            slots: { default: "readCnt" },
            align: "center",
            width: 100
          },
          {
            title: "阅读状态",
            slots: { default: "status" },
            align: "center",
            width: 100
          },
          {
            title: "操作",
            align: "center",
            slots: { default: "operation" },
            width: 150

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
      // 分类下拉
      options: [
        {
          label: '管理文件',
          value: 'NEW_FILE'
        },
        {
          label: '集团通知',
          value: 'XT'
        },
      ],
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
      loadingFile: false,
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
        businessType: "XT",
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
        title: [{ required: true, message: "请输入内容", trigger: "blur" }],
      },

      // 消息类型列表
      businessTypeList: [
        {
          lable: "系统消息",
          id: "XT",
          type: 0,
        },
        {
          lable: "路赔处理",
          id: "LP",
          type: 1,
        },
        {
          lable: "清障救援",
          type: 1,
          id: "QZ",
        },
        {
          lable: "路网巡查",
          type: 1,
          id: "XC",
        },
        {
          lable: "涉路施工",
          type: 1,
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
      addType: 0,

      // documentFileUrl: '',
      // 预览窗口
      documentManageDialog: false,
      // 当前预览文件的数据
      documentFileData: {
        // 预览地址
        documentFileUrl: ''
      },

      print: {
        id: 'print-hz'
      },
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      relationId: '',
      fileName: '',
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
  mounted() {

  },
  created() {
    this.$nextTick(() => {
      this.user = this.$store.getters.userInfo;
      this.$store.state.user.roles.map((t) => {
        if (t == "admin" || t.roleKey == "jtld" || t == "zdz") {
          this.fallbackAuthority = true;
        }
      });
      if (this.$store.state.user.roles.includes('admin') || this.$store.state.user.permissions.includes('add:btn')) {
        this.isTOtop = true

        this.tableData.tableColumns = [

          { type: "seq", title: "序号", align: "center", width: 100 },
          {
            title: "类型",
            slots: { default: "type" },
            align: "center",
            width: 120
          },
          {
            title: "分类",
            field: "businessTypeDesc",
            align: "center",
            width: 120
          },
          {
            title: "标题",
            field: "title",
            align: "left",
            headerAlign: "center"
          },
          {
            title: "发送人",
            field: "senderName",
            align: "center",
            width: 100
          },
          {
            title: "发布时间",
            field: "createTime",
            slots: { default: "optionChargeSituationTime" },
            align: "center",
            width: 300
          },
          {
            title: "是否置顶",
            slots: { default: "top1" },
            align: "center",
          },
          {
            title: "已阅人数",
            slots: { default: "readCnt" },
            align: "center",
            width: 100
          },
          {
            title: "操作",
            align: "center",
            slots: { default: "operation" },
            width: 150

          },
        ]
      } else {
        this.tableData.tableColumns = [

          { type: "seq", title: "序号", align: "center", width: 100 },
          {
            title: "类型",
            slots: { default: "type" },
            align: "center",
            width: 120
          },
          {
            title: "分类",
            field: "businessTypeDesc",
            align: "center",
            width: 120
          },
          {
            title: "标题",
            field: "title",
            align: "left",
            headerAlign: "center"
          },
          {
            title: "发送人",
            field: "senderName",
            align: "center",
            width: 100
          },
          {
            title: "发布时间",
            field: "createTime",
            slots: { default: "optionChargeSituationTime" },
            align: "center",
            width: 300
          },

          {
            title: "是否置顶",
            slots: { default: "top1" },
            align: "center",
          },

          {
            title: "阅读状态",
            slots: { default: "status" },
            align: "center",
            width: 100
          },
          {
            title: "操作",
            align: "center",
            slots: { default: "operation" },
            width: 150

          },
        ]
      }
      if(this.$store.state.user.roles.includes('admin')){
        this.isAdmin = true
      }
      new Promise((res, rej) => {
        this.getData(res);
      }).then(res => {
        if (this.$route.query.id) {
          this.getInfo(this.$route.query.id, true)
        }
      })



    });
  },
  methods: {
    ...mapMutations(['modifyMessageNoticeNum','setIsperviewFile', 'setIsfileName', 'setIsfileUrl', 'setIsShow']),

    closeDialog(){
      this.documentManageDialog = false
    },
    lessenDialog(){
         this.setIsfileName(this.fileName)
          this.setIsfileUrl(this.documentFileData.documentFileUrl)
          this.setIsShow(true)
          this.closeDialog()
    },
    getNumPages(url) {
      const scrollContainer = this.$refs.scrollContainer;
      scrollContainer && scrollContainer.scrollTo(0, 50)
      this.loadingFile = true
      let loadingTask = pdf.createLoadingTask(url);
      loadingTask.promise
        .then((pdf) => {
          this.pageTotalNum = pdf.numPages;
          // setTimeout(() => {
          //     this.loadingFile = false
          // }, 1000)

          const pagePromises = [];
          for (let i = 1; i <= this.pageTotalNum; i++) {
            pagePromises.push(pdf.getPage(i));
          }

          return Promise.all(pagePromises);

        })
        .then(() => {

          this.loadingFile = false; // 所有页面加载完成，更新状态
          console.log(`PDF加载完成，总页数: ${this.pageTotalNum}`);
        })
        .catch((err) => {
          // this.loadingFile = false;
          console.error("pdf 加载失败", err);
        });
    },
    // 滚动翻页
    handleScroll(e) {
      return
      if (this.documentFileData.documentFileUrl.split('.')[1] != 'pdf') return
      if (e.target.scrollTop === 0 && this.pageNum > 1) {
        this.pageNum = this.pageNum - 1
        const scrollContainer = this.$refs.scrollContainer;
        scrollContainer.scrollTo(0, 50);

      }
      if (this.pageNum >= this.pageTotalNum) return
      const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
      if (bottomOfContainer) {
        this.pageNum = this.pageNum + 1
        const scrollContainer = this.$refs.scrollContainer;
        scrollContainer.scrollTo(0, 50);

      }
    },
    // 打印
    pdfPrintAll() {
      if (this.documentFileData.documentFileUrl.split('.')[1] == 'pdf') {
        this.$nextTick(() => {
          this.$refs.pdf.print()
        })
      }
    },
    // 放大
    zoomIn() {
      if (this.pdfscale > 1.7) return
      this.pdfscale += 0.1
    },
    // 缩小
    zoomOut() {
      if (this.pdfscale < 0.7) return
      this.pdfscale -= 0.1
    },
    // 页面顺时针翻转90度。
    clock() {
      this.pageRotate += 90
    },
    // 页面逆时针翻转90度。
    counterClock() {
      this.pageRotate -= 90
    },
    // 上一页
    prePage() {
      let page = this.pageNum
      page = page > 1 ? page - 1 : this.pageTotalNum
      this.pageNum = page
    },

    // 下一页
    nextPage() {
      let page = this.pageNum
      page = page < this.pageTotalNum ? page + 1 : 1
      this.pageNum = page
    },



    // 一键已读
    async allRead() {
      let data = await setMessageAllRead()
      if (data.code == 200) {
        this.$message.success("修改成功");
        this.getData();
      }
    },

    // 状态开关改变
    switchChange(e, data) {

      this.readFn(data.id)
    },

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

    // 已读方法  id是 switch状态开关传过来的  或者是从ws的弹窗跳转过来的
    readFn(id = undefined) {
      setMessageNoticeState(id || this.form.id).then((res) => {
        if (res.code == 200) {
          getMessageNoticeNum({ businessType: 'NEW_FILE,XT' }).then(({ data }) => {
            this.modifyMessageNoticeNum(data)
          });

          // 如果是通过 switch开关修改的状态 就不刷新页面
          if (id) {
            return
          }
          this.$message.success("修改成功");
          this.showDetails = false;
          this.getData();

        }
      });
    },

    // 下载方法(从消息详情下载)
    download(ids, i, fileName) {
      let id = ids.split(",")[i];
      this.downloadGet(
        `/roadProducts/attach/download/${id}`,
        fileName
      );
    },
    // 预览里下载
    downLoadDocument() {
      this.downloadGet(`/roadProducts/attach/download/${this.documentFileData.id}`, this.documentFileData.fileName);
    },

    // 文档在线预览
    documentPreview(data) {
      let flag = ['jpg', 'jpeg', 'png', 'pdf', 'xlsx', 'xls', 'doc', 'docx'].includes(data.fileUrl.split('.')[1])
      this.pageNum = 1
      // 除去以上几种文件格式 其他的点击就下载
      if (!flag) {
        this.downloadGet(
          `/roadProducts/attach/download/${data.id}`,
          data.fileName
        );
        return
      }

      this.fileName = data.fileName
      this.pdfscale = 1
      this.documentFileData = { ...data }
      this.documentFileData.documentFileUrl = process.env.VUE_APP_BASE_API + this.documentFileData.fileUrl
      let isPdf = this.documentFileData.documentFileUrl.split('.')[1] == 'pdf' ? true : false
      if (isPdf) this.getNumPages(this.documentFileData.documentFileUrl)
      this.documentManageDialog = true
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
    async getInfo(id, fromMessageNotification = false) {
      // this.readFn(id)

      // 找到当前对象
      let item = this.announcementMessageList.find(t => t.id == id)
       this.readFn(id)
      // 如果是文档新增文件的消息 就直接预览 不需要打开详情
      if (item.businessType == 'NEW_FILE') {
        // 如果没有文件 或者文件被删除了 就提示一下
        if (!item.attachList || item.attachList.length <= 0) {
          this.$message({
            message: '文件为空',
            type: 'warning'
          })
          return
        }

        this.documentPreview(item.attachList[0])

        return
      } else if (item.businessType == 'SL_DSH') {
        this.$router.push({
          path: `/roadRelatedConstuction/roadConstructionDetails`,
          query: {
            id: item.businessId,
            type: 'edit'
          }
        })
        return
      } else if (item.businessType == 'QZ_BL_DSH' || item.businessType == 'QZ_CF_DSH' || item.businessType == 'QZ_DD_DSH') {
        this.$router.push({
          path: `/clearanceRescue/clearanceDetails`,
          query: {
            id: item.businessId,
            type: 'overTimeAudit'
          }
        })
        return
      }



      messageNoticeInfo(id).then(({ data }) => {
        this.showDetails = true;
        this.form = data;
        this.form.attachName = this.form.attachName
          ? this.form.attachName.split(",")
          : "";
      });

      // 如果是点下面弹窗进来的 需要将消息状态改成已读
      // if (fromMessageNotification) {
      // this.readFn(id)

      // }

      // console.log(this.announcementMessageList);

    },

    // 新增按钮

    addFn(i) {
      this.addType = i

      this.dialogFormVisible = true;
      // 清空数据
      // this.$refs.formInline.resetFields();

      this.formInline = {
        // 消息类型
        businessType: "XT",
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

      let param = {
        ...this.formInline
      }
      for (const key in param) {
        if (!param[key]) {
          param[key] = undefined
        }
      }
      delete param.orgId

      // console.log(this.formInline);
      if (this.edit) {
        editMessageNotice(param).then((res) => {
          if (res.code == 200) {
            this.$message.success("修改成功");
            this.dialogFormVisible = false;
            this.getData();
          }
        });
        return;
      }

      // console.log(this.formInline);
      addMessageNotice(param).then((res) => {
        if (res.code == 200) {
          // setMessageNoticeState(this.formInline.id);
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
    // 置顶改变
    topChange(value, e) {
      changeTop({
        id: e.id,
        isTop: value
      }).then(
        res => {
          this.$message({
            type: 'success',
            message: '修改成功'
          })
        }
      )
    },
    resetForm() {
      this.formInlineData = {
        businessType: null,
        startTime: null,
        endTime: null,
        title: null
      }

    },
    async getData(cb) {
      this.tableData.loading = true;
      this.tableData2.loading = true;

      this.announcementMessageList = [];
      this.businessMessages = [];

      const res = await reqMessageNoticeList({
        ...this.formInlineData,
        queryType: 1,
        receiverId: this.user.userId,
        senderId: this.user.userId,
        pageNum: this.tableData.page.currentPage,
        pageSize: this.tableData.page.pageSize,
      });
      this.tableData.loading = false;
      this.tableData.page.total = res.total;

      res.rows.map((t) => {
        t.attachName = t.attachName ? t.attachName.split(",") : "";
        // 添加一个状态 用于列表状态
        t.isReadFlag = t.isRead == 1 ? true : false
        // if (t.createBy == this.user.userName) {
        //   t.isRead = 1
        // }
      });

      this.announcementMessageList = JSON.parse(JSON.stringify(res.rows));
      // const res2 = await reqMessageNoticeList({
      //   queryType: 2,
      //   receiverId: this.user.userId,
      //   senderId: this.user.userId,
      //   pageNum: this.tableData2.page.currentPage,
      //   pageSize: this.tableData2.page.pageSize,
      // });
      // this.tableData2.loading = false;
      // this.tableData2.page.total = res2.total;

      // res2.rows.map((t) => {
      //   t.attachName = t.attachName ? t.attachName.split(",") : "";
      // });
      // this.businessMessages = res2.rows;

      // this.tableData.columnsDataList = res.rows;
      cb && cb()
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
          t.deptName = t.deptName.join("-");
        }
      });
      this.recipientList = data;
    },
  },
};
</script>

<style lang="scss" scoped>
.message_dialog ::v-deep.el-dialog .el-dialog__header {
  border-bottom: 1px solid #ccc;

}

::v-deep .el-upload .el-button {
  background-color: #fff;
  color: #2F7EF5;
}

.document_manage_dialog ::v-deep .el-dialog__header {
  background-color: #46a6ff;

  .el-dialog__title {
    color: #fff !important;
    padding: 10px;
  }

  .el-dialog__headerbtn .el-dialog__close {
    color: #000;
  }
}

::v-deep .el-dialog__body {
    padding-top: 10px !important;
    padding-bottom: 0px !important;
    height: 80vh;
}

// 消息详情弹窗
.message_dialog {
  .message_details {
    padding: 0 20px 15px;
    box-sizing: border-box;

    .message_details_conten {
      display: flex;
      height: 50px;
      align-items: center;
      line-height: 20px;

      .content_left {
        width: 60px;
        margin-right: 20px;
        word-spacing: 3px;
        white-space: nowrap;
        color: #aaa;
      }

      .content_right {
        font-weight: bold;
      }
    }
  }

}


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
.dialog-title{
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    .title-text{
        color: #fff;
        font-weight: 700;
    }
    .title_icon{
        width: 5%;
        display: flex;
        justify-content: space-between;
        align-items:center;
    }
}
</style>
