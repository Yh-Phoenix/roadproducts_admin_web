<!-- 涉路施工查询详情 -->
<template>
  <div class="app-container" v-loading="loading2">

    <div class="com_details" style="padding-bottom: 20px;">
      <div class="title">基础信息</div>
      <div class="container">

        <div class="top_item">
          <div class="type_btn">
            {{ detailInfo.typeDesc }}
          </div>
          <div style="margin: 0 10px;font-weight: bold;">
            项目编号：{{ detailInfo.businessId }}
          </div>
          <el-tag :color="statusColorArr[detailInfo.status]" style="border: none;border-radius: 999px;" effect="dark">{{
    detailInfo.statusDesc
  }}</el-tag>
        </div>

        <el-row style="padding: 15px 0;border-bottom: 1px solid #ccc;">
          <el-col :span="4">
            单位名称：{{ detailInfo.companyName }}
          </el-col>
          <el-col :span="1">
            |
          </el-col>
          <el-col :span="4">
            监管中队：{{ detailInfo.regulatoryDeptName }}
          </el-col>
        </el-row>

        <el-row style="margin-top: 10px;">
          项目名称：{{ detailInfo.projectName }}
        </el-row>

        <el-row style="margin-top: 10px;">
          <el-col :span="8">
            建设单位：{{ detailInfo.buildOrgName }}
          </el-col>
          <el-col :span="8">
            施工单位：{{ detailInfo.constructOrgName }}
          </el-col>
          <el-col :span="8">
            施工日期单位：{{ detailInfo.constructStartTime }} ~ {{ detailInfo.constructEndTime }}
          </el-col>
        </el-row>

        <el-row style="margin-top: 10px;">
          施工地点：{{ detailInfo.place }}
        </el-row>

      </div>

    </div>

    <!-- <div class="compensation-expenses">
      <div class="title">赔补偿费用</div>
      <div class="content">
        <el-row :gutter="20">
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">通行费损失补偿:</div>
              <div class="right" :title="detailInfo.lossCompAmount">{{ detailInfo.lossCompAmount }}万元</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title1">涉路施工协调服务费:</div>
              <div class="right" :title="detailInfo.servicesAmount">{{ detailInfo.servicesAmount }}万元</div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">路产赔补偿费:</div>
              <div class="right" :title="detailInfo.compAmount">{{ detailInfo.compAmount }}万元</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title1">公路资源占(利)用补偿费:</div>
              <div class="right" :title="detailInfo.occupyCompAmount">{{ detailInfo.occupyCompAmount }}万元</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title" style="width: 60px;">总计:</div>
              <div class="right" :title="detailInfo.totalAmount">{{ detailInfo.totalAmount }}万元</div>
            </div>
          </el-col>
        </el-row>
      </div>

    </div> -->

    <div class="compensation-expenses" style="padding-bottom: 20px;" v-if="detailInfo.phaseType > 1">
      <div class="title">费用明细</div>

      <div style="padding: 25px;">
        <el-table :data="costDetails" border stripe>
          <el-table-column label="通行费损失补偿（万元）" align="center" prop="lossCompAmount" />
          <el-table-column label="涉路施工协调服务费（万元）" align="center" prop="servicesAmount" />
          <el-table-column label="路产赔补偿费（万元）" align="center" prop="compAmount" />
          <el-table-column label="公路资源占(利)用补偿费（万元）" align="center" prop="occupyCompAmount" />
          <el-table-column label="总计（万元）" align="center" prop="totalCost" />
        </el-table>
      </div>
    </div>

    <div class="progress">
      <div class="title">流程进度</div>
      <div class="progress-item">
        <el-steps space="14%" :active="active">
          <el-step v-for="(item, index) in detailInfo.processInfoList" :key="index" :title="item.processType" :status="item.status ? 'finish' : ''">
            <template slot="description">
              <div>{{ item.userName }}</div>
              <div>{{ item.processTime }}</div>
              <div v-if="item.systemMsg">系统提示：{{ item.systemMsg }}</div>
            </template>
          </el-step>
        </el-steps>
      </div>
    </div>

    <div class="materials">
      <div class="title">相关材料文件</div>

      <div class="tab_list">
        <div @click="clickTab(t)" :class="{ 'active_tab': currentStatus >= t.phaseType }" class="tab" v-for="t in tabList" :key="t.id">
          {{ t.label }}
        </div>
      </div>

      <el-button style="margin-left: 15px;" type="primary" @click="multipleFileDownloads()">下载全部 </el-button>

      <div class="imgList">

        <vxe-grid v-if="[1, 2].includes(Number(detailInfo.phaseType))" highlight-hover-row stripe resizable auto-resize max-height="600" :columns="columns"
          :data="currentAttachDoc">
          <!-- <template #materialsRemark="{ row }">
            <el-input v-if="edit" v-model="row.remark" placeholder="请输入"></el-input>
            <span v-if="info">{{ row.remark }}</span>
          </template> -->

          <template #record="{ row }">
            <el-button type="text" @click="handleDetail(row)">查看</el-button>
          </template>

          <template #option="{ row }">
            <!-- <el-button type="primary" @click="handlePreview(row)">预览 </el-button> -->
            <el-button type="success" @click="handleDown(row)">下载 </el-button>
            <el-button type="primary" @click="handlePreviewDoc(row.id, row.fileUrl, row.fileName)"
              v-if="['docx', 'doc', 'pdf', 'xlsx', 'xls', 'jpg', 'jpeg', 'png'].includes(row.fileUrl && row.fileUrl.split('.')[1])">预览
            </el-button>
          </template>
        </vxe-grid>

        <vxe-grid v-else-if="detailInfo.phaseType > 2" border highlight-hover-row stripe resizable auto-resize max-height="600" :columns="columns2"
          :span-method="mergeCellsMethod" :data="licenseList">

          <template #fileType>
            <span>行政许可决定书</span>
          </template>
          <template #fileName="{ row }">
            <span v-if="row.licenseAttachList && row.licenseAttachList.length>0">{{ row.licenseAttachList[0].fileName || '' }}</span>
          </template>
          <!-- <template #materialsRemark="{ row }">
            <el-input v-if="edit" v-model="row.remark" placeholder="请输入"></el-input>
            <span v-if="info">{{ row.remark }}</span>
          </template> -->

          <template #option="{ row }">
            <el-button type="success" @click="handleDown(row,'licenseAttachList')">下载 </el-button>
            <el-button type="primary"
              @click="handlePreviewDoc(row.licenseAttachList[0].id, row.licenseAttachList[0].fileUrl, row.licenseAttachList[0].fileName)"
              v-if="(row.licenseAttachList&&row.licenseAttachList[0] && ['docx', 'doc', 'pdf', 'xlsx', 'xls', 'jpg', 'jpeg', 'png'].includes(row.licenseAttachList[0].fileUrl && row.licenseAttachList[0].fileUrl.split('.')[1]))">预览
            </el-button>
          </template>
        </vxe-grid>
      </div>
    </div>

    <!--  v-if="active >= 4" -->
    <!-- <div class="materials">
      <div class="title">许可相关</div>
      <div class="imgList">
        <vxe-grid border highlight-hover-row stripe resizable auto-resize max-height="600" :columns="columns2"
          :data="licenseList">

          <template #fileType>
            <span>行政许可决定书</span>
          </template>

          <template #option="{ row }">
            <el-button type="success" @click="handleDown(row)">下载 </el-button>
            <el-button type="primary" @click="handlePreviewDoc(row.id, row.fileUrl, row.fileName)"
              v-if="['docx', 'doc', 'pdf', 'xlsx', 'xls', 'jpg', 'jpeg', 'png'].includes(row.fileUrl && row.fileUrl.split('.')[1])">预览
            </el-button>
          </template>
        </vxe-grid>
      </div>
    </div> -->

    <div class="fallback-info" v-if="fallbackInfoData.length > 0">
      <div class="title">回退操作记录</div>
      <div class="content">
        <el-row :gutter="20" v-for="f in fallbackInfoData" :key="f.id + Date.now()">
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">时间：</div>
              <div class="right" :title="f.updateTime">{{ f.updateTime }}</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">操作人：</div>
              <div class="right" :title="f.operator">{{ f.operator }}</div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">提交时间：</div>
              <div class="right" :title="f.createTime">{{ f.createTime }}</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">回退原因：</div>
              <div class="right" :title="f.returnReason">{{ f.returnReason }}</div>
            </div>
          </el-col>
        </el-row>
      </div>

    </div>

    <div class="audit-records" v-if="info && detailInfo.auditRecordList && detailInfo.auditRecordList.length > 0">
      <div class="title">操作记录</div>
      <div class="content" style="padding: 15px 47px 15px 0;">
        <!-- <el-row :gutter="20" v-for="p in detailInfo.auditRecordList" :key="p.id + Date.now()">
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">时间：</div>
              <div class="right" :title="p.processTime">{{ p.processTime }}</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">操作人：</div>
              <div class="right" :title="p.userName">{{ p.userName }}</div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="span-container">
              <div class="left-title">审核状态：</div>
              <div class="right" :title="p.processStatus">{{ p.processStatus }}</div>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="span-container">
              <div class="left-title">审核意见：</div>
              <div style="width: 400px;" :title="p.systemMsg">{{ p.systemMsg }}</div>
            </div>
          </el-col>
        </el-row> -->

        <el-table :data="detailInfo.auditRecordList" border max-height="500">

          <el-table-column prop="processTime" label="操作时间" align="center">
          </el-table-column>

          <el-table-column prop="userName" label="操作人员" align="center">
          </el-table-column>

          <el-table-column prop="processStatus" label="操作内容" align="center">
          </el-table-column>

          <el-table-column prop="systemMsg" label="备注" align="center">
          </el-table-column>

        </el-table>

      </div>

    </div>

    <!--    <img :src="img" alt="">-->
    <div>
      <div class="result" v-if="edit">
        <div class="title">工单审核</div>
        <div class="edit-container">
          <div v-if="edit">
            审核结果
            <el-button style="margin-left: 20px" size="small" v-for="(item, index) in statusList" :key="index" @click="handleType(item.type)"
              :type="item.type == param.status ? 'primary' : ''">{{ item.title
              }}</el-button>

          </div>

          <div v-if="edit" style="margin-top: 20px; display: flex">
            <div style="flex-shrink: 0; margin-right: 20px;position: relative;">
              <img src="@/assets/required.png" style="position: absolute;left:-13px" v-if="param.status == '1'" />
              审核意见
            </div>
            <el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="param.msg" required>
            </el-input>
          </div>

        </div>
      </div>

      <div class="btn">
        <el-button type="primary" v-if="edit" @click="handleSave">提交</el-button>
        <el-button @click="goBack">返回</el-button>
      </div>
    </div>

    <el-dialog class="process_orders_dialog" :visible.sync="detailsDialog" size="full" width="55%" :title="recordTitle" top="20vh">
      <el-button style="margin-bottom: 15px;" icon="el-icon-download" @click="recordMultipleFileDownloads">批量下载</el-button>
      <vxe-grid @checkbox-all="selectAllCheckboxChange" @checkbox-change="checkboxChange" highlight-hover-row stripe resizable auto-resize max-height="600"
        :columns="recordColumns" :data="recordData">
        <template #option="{ row }">
          <el-button type="text" @click="handleDown(row)">下载 </el-button>
          <el-button type="text" @click="handlePreviewDoc(row.id, row.fileUrl, row.fileName)"
            v-if="['docx', 'doc', 'pdf', 'xlsx', 'xls', 'jpg', 'jpeg', 'png'].includes(row.fileUrl && row.fileUrl.split('.')[1])">预览
          </el-button>
        </template>
      </vxe-grid>

      <div class="btn-group" style="display: flex;justify-content: center;margin-top: 100px;">
        <el-button @click="detailsDialog = false">关闭</el-button>
      </div>
    </el-dialog>

    <el-dialog v-loading="loadingFile" :title="fileObj.name" :visible.sync="perviewFile" width="70vw" :show-close="false" v-dialogDrag class="aboutDia">
      <div slot="title" class="dialog-title">
        <div class="title-text">{{ fileObj.name || '' }}</div>
        <div class="title_icon">
          <svg t="1747898183406" class="icon" @click="lessenDialog(true)" style="cursor: pointer;" viewBox="0 0 1024 1024" version="1.1"
            xmlns="http://www.w3.org/2000/svg" p-id="3641" width="24" height="24">
            <path
              d="M319.978667 304.622933V173.085867c-0.085333-23.633067 6.0672-43.204267 29.678933-43.2896h0.196267c23.748267 0.029867 34.082133 19.626667 34.146133 43.392v170.624a41.7536 41.7536 0 0 1-41.9584 41.984H171.003733c-23.739733-0.029867-42.973867-10.752-43.003733-34.5088-0.029867-23.633067 19.089067-29.568 42.7008-29.597867H302.912a17.066667 17.066667 0 0 0 17.066667-17.066667z m0 418.346667a17.066667 17.066667 0 0 0-17.066667-17.066667H170.7008c-23.611733-0.0256-42.730667-5.960533-42.7008-29.5936 0.029867-23.761067 19.264-34.478933 43.003733-34.513066H342.208a41.7536 41.7536 0 0 1 41.792 41.984v170.628266c-0.064 23.765333-10.397867 43.362133-34.146133 43.392h-0.196267c-23.611733-0.085333-29.76-19.6608-29.678933-43.2896v-131.541333z m384.042666-418.346667a17.066667 17.066667 0 0 0 17.066667 17.066667H853.2992c23.611733 0.029867 42.730667 5.9648 42.7008 29.597867-0.029867 23.7568-19.264 34.478933-43.003733 34.5088H681.792a41.7536 41.7536 0 0 1-41.792-41.984v-170.624c0.064-23.765333 10.397867-43.362133 34.146133-43.392h0.196267c23.611733 0.085333 29.76 19.656533 29.678933 43.2896v131.541333z m0 418.346667v131.541333c0.085333 23.6288-6.0672 43.204267-29.678933 43.285334h-0.196267c-23.748267-0.0256-34.082133-19.618133-34.146133-43.387734v-170.624a41.7536 41.7536 0 0 1 41.9584-41.984h171.037867c23.739733 0.029867 42.973867 10.752 43.003733 34.5088 0.029867 23.633067-19.089067 29.568-42.7008 29.597867H721.088a17.066667 17.066667 0 0 0-17.066667 17.066667z"
              fill="#000" p-id="3642"></path>
          </svg>
          <svg t="1747898210111" @click="closeDialog(true)" style="cursor: pointer;" class="icon" viewBox="0 0 1024 1024" version="1.1"
            xmlns="http://www.w3.org/2000/svg" p-id="4634" width="24" height="24">
            <path
              d="M512 977.454545a462.289455 462.289455 0 0 1-329.122909-136.331636C1.442909 659.642182 1.442909 364.311273 182.877091 182.877091 270.754909 94.952727 387.630545 46.545455 512 46.545455s241.198545 48.407273 329.169455 136.331636c181.387636 181.434182 181.387636 476.765091 0 658.245818A462.568727 462.568727 0 0 1 512 977.454545z m0-861.090909a393.029818 393.029818 0 0 0-279.784727 115.898182c-154.205091 154.251636-154.205091 405.271273 0 559.522909A393.309091 393.309091 0 0 0 512 907.636364a393.309091 393.309091 0 0 0 279.784727-115.851637c154.205091-154.251636 154.205091-405.271273 0-559.522909A393.076364 393.076364 0 0 0 512 116.363636z m176.872727 572.509091a34.909091 34.909091 0 0 0 0-49.384727l-304.407272-304.407273A34.909091 34.909091 0 1 0 335.080727 384.465455l304.407273 304.407272a34.816 34.816 0 0 0 49.384727 0z m-304.407272 0l304.407272-304.407272a34.909091 34.909091 0 1 0-49.384727-49.384728l-304.407273 304.407273A34.909091 34.909091 0 1 0 384.465455 688.872727z"
              fill="#000" p-id="4635"></path>
          </svg>
        </div>
      </div>
      <div style="text-align: center;margin-bottom: 10px;">

        <el-button type="primary" @click="downloadFn" v-if="fileUrl.split('.')[1] != 'pdf'">
          下载
        </el-button>
        <!-- <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
          打印
        </el-button> -->
        <el-button type="primary" v-if="fileUrl.split('.')[1] != 'pdf'" v-print="print">
          打印
        </el-button>
        <!-- <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
          v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
        <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
            class="el-icon-arrow-right el-icon--right"></i></el-button> -->
        <!-- <el-button type="primary" @click.stop="clock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          顺时针</el-button>
        <el-button type="primary" @click.stop="counterClock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          逆时针</el-button>
        <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
        <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button> -->
        <!-- <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum }} / {{
          pageTotalNum }}
        </div> -->
      </div>
      <div :style="{ height: '100%', overflow: 'auto' }" @scroll="handleScroll" ref="scrollContainer" v-loading="loadingFile">
        <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl" style="height: auto;" />
        <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx' || fileUrl.split('.')[1] == 'xls'" :src="fileUrl" style="height: 100%;" />
        <!-- <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" v-for="(i, index) in pageTotalNum" :page="i"
          :key="i" :rotate="pageRotate" :src="fileUrl" :style="{ transform: `scale(${pdfscale})` }">
        </pdf> -->
        <iframe :src="fileUrl" v-if="fileUrl.split('.')[1] == 'pdf'" style="width: 100%;height: 100%;">
        </iframe>
        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])" style="display: flex;justify-content: center;align-items: center;">
          <el-image style="width: 400px; height: 400px;" :src="fileUrl" :preview-src-list="[fileUrl]">
          </el-image>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { attachList } from '@/api/common.js'
import { getRoadInfo, reviewSubmit } from '@/api/roadRelatedConstuction/index.js'
import { fallbackInformation } from '@/api/clearanceRescue/index.js'
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import VueOfficePdf from '@vue-office/pdf'
import { downloadFile, viewFile, getDictList, downloadZip } from '@/api/common.js'
import axios from 'axios';
import pdf from 'vue-pdf'
import { mapMutations } from 'vuex'
export default {
  data() {
    return {
      // 费用明细
      costDetails: [],
      tabList: [
        {
          label: '立项阶段',
          id: 1,
          phaseType: 1,
        },
        {
          label: '评审阶段',
          id: 2,
          phaseType: 2,
        },
        {
          label: '许可上传阶段',
          id: 3,
          phaseType: 3,
        },
      ],
      statusColorArr: ['#ee2626', '#ffc656', '#e78911', '#e78911', '#2f7ef5', '#33b388'],
      print: {
        id: 'print-hz'
      },
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      loadingFile: false,
      // 下载文件对象
      fileObj: {
        id: null,
        name: null
      },
      // 在线预览路径
      fileUrl: '',
      // 是否展示在线预览
      perviewFile: false,
      // 回退信息
      fallbackInfoData: [],
      attachDocList: [],
      // 许可列表
      licenseList: [],
      img: '',
      edit: false,
      info: false,
      detailInfo: {},
      statusList: [
        // 进入评审阶段
        {
          title: "通过",
          type: 4,
        },
        {
          title: "不通过",
          type: 1,
        },

      ],
      param: {
        status: 4,
        msg: "",
      },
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
      active: 0,
      columns: [
        { type: 'seq', width: 150, title: "材料编号", align: "center" },
        {
          title: "材料类型",
          field: "label",
          align: "center",
        },
        {
          title: "材料名称",
          field: "fileName",
          align: "center",
          width: 500
        },
        {
          title: "上传时间",
          field: "createTime",
          align: "center",
        },
        // {
        //   title: "批复意见",
        //   slots: { default: "materialsRemark" },
        //   align: "center",
        //   width: 200
        // },
        {
          title: "材料上传记录",
          slots: { default: "record" },
          align: "center",
          width: 130
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      columns2: [
        { type: 'seq', width: 150, title: "材料编号", align: "center" },

        {
          title: "材料类型",
          // field: "fileType",
          slots: { default: "fileType" },
          align: "center",
        },
        {
          title: "材料名称",
          // field: "fileName",
          slots: { default: "fileName" },
          align: "center",
          width: 500
        },
        {
          title: "上传时间",
          field: "createTime",
          align: "center",
        },
        // {
        //   title: "批复意见",
        //   slots: { default: "materialsRemark" },
        //   align: "center",
        //   width: 200
        // },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      ruleForm: {
        region: ""
      },

      // 项目类型
      type: '',
      docs: [
        // 立项阶段的材料
        {
          label: '征求意见函',
          key: 'yjh'
        },

        {
          label: '立项批复文件',
          key: 'lxwj'
        },
        {
          label: '设计批复文件',
          key: 'sjwj'
        },
        {
          label: '施工图设计或技术方案',
          key: 'sgtfa'
        },
        {
          label: '组织施工方案',
          key: 'sgfa'
        },
        {
          label: '应急方案',
          key: 'yjfa'
        },

        {
          label: '安全技术评价报告',
          key: 'apbg'
        },
        {
          label: '现场勘验报告',
          key: 'kybg'
        },
        {
          label: '被委托人身份证明',
          key: 'bwtr'
        },
        {
          label: '建设单位委托书或委托函',
          key: 'wth'
        },
        {
          label: '建设单位营业执照',
          key: 'yyzz'
        },
        {
          label: '建设单位税务登记证',
          key: 'swdjz'
        },
        {
          label: '建设单位组织机构代码证',
          key: 'dmz'
        },
        {
          label: '施工单位资质证书',
          key: 'zzzs'
        },
        {
          label: '其他',
          key: 'lx_qt',
        },


        // 评审阶段的材料
        {
          label: '施工图设计或技术方案专家意见',
          key: 'sgtfa_yj',
          isReview: true,
        },
        {
          label: '组织施工方案专家意见',
          key: 'sgfa_yj',
          isReview: true,
        },
        {
          label: '建设单位整改回复意见',
          key: 'dwzg_yj',
          isReview: true,

        },
        {
          label: '初步审核表',
          key: 'shb',
          isReview: true,

        },
        {
          label: '许可事项申请表',
          key: 'xksx',
          isReview: true,

        },
        {
          label: '安全承诺书',
          key: 'cns',
          isReview: true,

        },
        {
          label: '涉路施工路产赔（补）偿协议',
          key: 'pbcxy',
          isReview: true,

        },
        {
          label: '其他',
          key: 'ps_qt',
          isReview: true,
        },
      ],
      // 提交历史记录弹窗
      detailsDialog: false,
      // 弹窗标题
      recordTitle: '',
      recordColumns: [
        { type: 'checkbox', width: 50, align: "center" },
        {
          title: "文件名称",
          field: "fileName",
          align: "center",
        },
        {
          title: "上传时间",
          field: "createTime",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
      recordData: [],
      loading: false,
      loading2: false,
      selectList: [],
      currentStatus: 1,
    };
  },
  computed: {
    currentAttachDoc() {
      return this.attachDocList
    }
  },
  mounted() {
    this.edit = this.$route.query.type == 'edit' ? true : false
    this.info = this.$route.query.type == 'info' ? true : false
    this.getData()
  },
  methods: {
    ...mapMutations(['setIsperviewFile', 'setIsfileName', 'setIsfileUrl', 'setIsShow']),
    closeDialog() {
      this.perviewFile = false
    },
    lessenDialog() {
      this.setIsfileName(this.fileObj.name)
      this.setIsfileUrl(this.fileUrl)
      this.setIsShow(true)
      this.closeDialog()
    },
    mergeCellsMethod({ row, column, rowIndex, columnIndex, data }) {
      if (!data || data.length <= 1) return null;
      if (column.title === '材料类型') {
        // 获取当前行的材料类型
        const currentType = row.label || (row.fileType ? '行政许可决定书' : '');
        
        // 检查是否是当前连续相同类型的第一行
        let isFirstRow = true;
        if (rowIndex > 0) {
          const prevType = data[rowIndex - 1].label || (data[rowIndex - 1].fileType ? '行政许可决定书' : '');
          if (prevType === currentType) {
            isFirstRow = false;
          }
        }
        
        if (isFirstRow) {
          // 计算当前类型连续出现的次数
          let rowspan = 1;
          // 向下查找相同类型的行
          for (let i = rowIndex + 1; i < data.length; i++) {
            const nextType = data[i].label || (data[i].fileType ? '行政许可决定书' : '');
            if (nextType === currentType) {
              rowspan++;
            } else {
              break;
            }
          }
          // 如果连续多行相同，则设置合并
          if (rowspan > 1) {
            return { rowspan, colspan: 1 };
          }
        } else {
          // 不是第一行，隐藏当前单元格
          return { rowspan: 0, colspan: 0 };
        }
      }
      return null; // 其他列不合并
    },

    // 阶段材料点击
    clickTab(e) {

      // 不高亮的状态值不能点
      if (e.phaseType > this.currentStatus) {
        return
      }
      let doc = this.detailInfo.doc;
      this.attachDocList = []
      this.detailInfo.phaseType = e.phaseType

      // 需要判断是立项阶段还是评审阶段的审核
      this.currentDoc(e.phaseType).map(t => {

        if (doc[t.key] && doc[t.key].length > 0) {
          doc[t.key].map(item => {
            item.label = t.label
            item.key = t.key
          })
          this.attachDocList = this.attachDocList.concat(doc[t.key])
        } else {
          if (t.key.indexOf('_qt') != -1) { return; }
          this.attachDocList.push({
            label: t.label,
            key: t.key
          })
        }

      })

    },

    // 上传记录 多文件下载
    async recordMultipleFileDownloads() {
      // console.log(this.selectList);
      this.download(`/roadProducts/attach/downloadZip?zipName=相关材料`, this.selectList, this.recordTitle + '.zip')
    },

    // 复选框选中方法
    checkboxChange(e) {

      if (e.checked) {
        this.selectList.push(e.row.id)
      } else {
        this.selectList = this.selectList.filter(item => item != e.row.id)
      }
    },
    // 复选框全选方法
    selectAllCheckboxChange(e) {
      if (e.checked) {
        this.selectList = []
        e.records.map((item) => {
          this.selectList.push(item.id)
        })
      } else {
        this.selectList = []
      }
    },

    // 评审审核阶段的材料上传记录查看
    async handleDetail(row) {
      this.recordData=[];
      this.detailsDialog = true
      this.recordTitle = row.label
      if (!row.rid) {
        this.loading = false
        return
      }
      let param = {
        rId: row.rid
      }



      this.loading = true
      // let { rows } = await attachList(param)
      //this.recordData = rows
      this.recordData =[row];
      this.loading = false


    },

    // 返回对应的文书列表
    currentDoc(statusNum) {
      let phaseType = statusNum || this.ruleForm.phaseType
      let arr = this.docs
      // 立项阶段的审核
      if (phaseType == 1) {
        arr = this.docs.filter(t => !t.isReview)
        this.columns = this.columns.filter(t => t.title != '材料上传记录')
      }
      // 评审阶段的审核
      if (phaseType == 2) {
        arr = this.docs.filter(t => t.isReview)
        this.columns = [
          { type: 'seq', width: 150, title: "材料编号", align: "center" },
          {
            title: "材料类型",
            field: "label",
            align: "center",
          },
          {
            title: "材料名称",
            field: "fileName",
            // slots: { default: "fileName" },
            align: "center",
            width: 500
          },
          {
            title: "上传时间",
            field: "createTime",
            align: "center",
          },
          // {
          //   title: "批复意见",
          //   slots: { default: "materialsRemark" },
          //   align: "center",
          //   width: 200
          // },
          {
            title: "材料上传记录",
            slots: { default: "record" },
            align: "center",
            width: 130
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
          },
        ]

      }
      return arr
    },

    // 附件下载
    downloadFn() {
      this.downloadGet(`/roadProducts/attach/download/count/${this.fileObj.id}`, this.fileObj.name);
    },
    // 滚动翻页
    handleScroll(e) {
      return
      if (this.fileUrl.split('.')[1] != 'pdf') return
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
      if (this.fileUrl.split('.')[1] == 'pdf') {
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
    // handlePreviewDoc(id, url, name) {
    //   this.fileObj.id = id
    //   this.fileObj.name = name
    //   this.fileUrl = process.env.VUE_APP_BASE_API + url
    //   this.pdfscale = 1
    //   this.perviewFile = true
    // },
    // 在线预览
    handlePreviewDoc(id, url, name) {
      this.pageNum = 1
      this.fileObj.id = id
      this.fileObj.name = name
      this.fileUrl = process.env.VUE_APP_BASE_API + url
      this.pdfscale = 1
      this.perviewFile = true
      let isPdf = this.fileUrl.split('.')[1] == 'pdf' ? true : false
      // if (isPdf) this.getNumPages(this.fileUrl)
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
    async getData() {
      this.loading2 = true
      this.attachDocList = []
      const id = this.$route.query.id;
      const res = await getRoadInfo(id);
      // res.data.attachList.push(res.data.attachList[0])
      this.detailInfo = res.data;
      this.currentStatus = res.data.phaseType
      // console.log(this.detailInfo);
      if (res.data.phaseType != 1) {
        // 费用明细


        this.costDetails[0] = {
          lossCompAmount: res.data.lossCompAmount,
          servicesAmount: res.data.servicesAmount,
          compAmount: res.data.compAmount,
          occupyCompAmount: res.data.occupyCompAmount,
          totalCost: res.data.totalCost,
        }


      }


      // 回退信息
      let res2 = await fallbackInformation({ businessId: this.detailInfo.businessId, businessType: 'SL' })
      this.fallbackInfoData = res2.data

      let data = await getDictList({ dictType: 'road_construct_type' })

      data.rows.map(item => {
        if (item.dictSort == this.detailInfo.type && item.dictSort != 6) {
          this.type = item.dictLabel
        } else if (item.dictSort == 6) {
          this.type = this.detailInfo.typeDesc
        }
      })
      // console.log(data);

      // 获取步骤条active
      this.detailInfo.processInfoList.map((item) => {
        if (item.status == 1)
          this.active++
      })

      // console.log(this.active);
      let doc = res.data.doc;



      // if (this.detailInfo?.licenseList?.length > 0) {
      //   this.attachDocList = this.attachDocList.concat(this.detailInfo.licenseList)
      // }

      // 处理表格数据
      // for (let key in doc) {
      //   if (doc[key] && doc[key].length >= 1) {
      //     // 表格要加一个材料类型的内容
      //     let label = ''
      //     this.docs.map(t => {
      //       if (t.key == key) {
      //         label = t.label
      //       }
      //     })

      //    await this.setFiles(doc[key], label, key)

      //   };
      // }


      // 需要判断是立项阶段还是评审阶段的审核
      this.currentDoc(res.data.phaseType).map(t => {

        if (doc && doc[t.key] && doc[t.key].length > 0) {
          doc[t.key].map(item => {
            item.label = t.label
            item.key = t.key
          })
          this.attachDocList = this.attachDocList.concat(doc[t.key])
        } else {
          if (t.key.indexOf('_qt') != -1) { return; }
          this.attachDocList.push({
            label: t.label,
            key: t.key
          })
        }

      })


      // if (this.detailInfo?.attachList?.length > 0) {
      //   this.detailInfo.attachList.map(t => {
      //     t.label = '其他附属文件'
      //   })
      //   this.attachDocList = this.attachDocList.concat(this.detailInfo.attachList)
      // }



      if (res.data.phaseType == 1 || res.data.phaseType == 2) {
        let attachList = res.data.phaseType == 1 ? res.data.lxAttachList : res.data.psAttachList
        let rid = res.data.phaseType == 1 ? 'lx' : 'ps'
        attachList?.map(t => {
          t.label = '其他'
          t.key = rid + '_qt'
          this.attachDocList.push(t)
        })
      }

      // if (res.data.phaseType == 2) {
      //   if (res.data.lxAttachList && res.data.lxAttachList.length) {
      //     console.log(777)
      //     res.data.doc.lx_qt = []
      //     res.data.lxAttachList.map(t => {
      //       t.label = '其他'
      //       t.key = 'lx_qt'
      //       res.data.doc.lx_qt.push(t)
      //     })

      //   } else {
      //     console.log(12345)

      //   }


      // }


      if (res.data.phaseType == 3 || res.data.phaseType == 2) {
        if (res.data.psAttachList && res.data.psAttachList.length) {
          res.data.doc.ps_qt = []
          res.data.psAttachList.map(t => {
            t.label = '其他'
            t.key = 'ps_qt'
            res.data.doc.ps_qt.push(t)
          })


        }
        if (res.data.lxAttachList && res.data.lxAttachList.length) {
          res.data.doc.lx_qt = []
          res.data.lxAttachList.map(t => {
            t.label = '其他'
            t.key = 'lx_qt'
            res.data.doc.lx_qt.push(t)
          })


        }


      }


  // if (res.data.phaseType == 3){
  //   this.mergeCellsMethod()
  // }
      

      if (res.data.licenseList && res.data.licenseList.length) {
        let licenseList = []
        res.data.licenseList.forEach(element => {
          if (element.licenseAttachList) {
            element.licenseAttachList.forEach(item => {
              licenseList.push({ ...element, licenseAttachList: [item] })
            })
          }

        });

        this.licenseList = licenseList
      } else {
        this.licenseList = res.data.licenseList
      }


      

      // 许可列表

      // console.log(this.licenseList);



      //  许可材料编号改为索引值
      if (this.active >= 4) {
        this.licenseList?.map((item, i) => {
          item.index = i + 1
        })
      }

      // console.log(this.attachDocList);
      this.loading2 = false

    },
    setFiles(ig, label, key) {

      for (let i = 0; i < ig.length; i++) {
        ig[i].label = label
        ig[i].key = key
        this.attachDocList.push(ig[i]);
      }
    },
    handleType(type) {
      this.param.status = type;
    },
    goBack() {
      this.$router.go(-1);
    },
    handleSave() {
      if (this.param.status == '1' && !this.param.msg) {
        this.$message({
          message: '未通过审核需填写审核意见',
          type: "error",
        })
        return
      }
      let title = "";

      let bodyData = JSON.parse(JSON.stringify(this.param))
      switch (this.param.status) {
        case 4:
          title = "通过";

          bodyData.status = 1

          // // 立项阶段的审核(不管是子集团审核还是集团审核 都传同一个值 后端会根据工单状态去判断)
          // if ([2, 3].includes(this.detailInfo.status)) {
          //   bodyData.status = 4
          // }

          // // 评审阶段的审核
          // if ([5, 6].includes(this.detailInfo.status)) {
          //   bodyData.status = 7
          // }

          // // 许可上传的审核
          // if ([8, 9].includes(this.detailInfo.status)) {
          //   bodyData.status = 10
          // }

          break;
        case 1:
          title = "不通过";
          bodyData.status = 0

          break;
        case 5:
          title = "终止";
          break;
        case 7:
          title = "忽略";
          break;
      }
      this.$confirm(`确认${title}审核吗?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.param.businessId = this.$route.query.id;
          bodyData.businessId = this.$route.query.id
          bodyData.materials = {}


          // 由于后端是拿整个materials 去覆盖的 所以除了传当前审核的材料 之前提交的资料也需要一起提交
          for (const key in this.detailInfo.doc) {
            bodyData.materials[key] = this.detailInfo.doc[key]
          }


          // 处理文件
          this.docs.map(t => {
            this.attachDocList.map(item => {
              if (item.key == t.key) {
                bodyData.materials[t.key] = bodyData.materials[t.key] || []
                // 上面的forin 已经赋值了的 需要过滤掉
                bodyData.materials[t.key] = bodyData.materials[t.key].filter(e => e.id != item.id)
                bodyData.materials[t.key].push(item)
              }
            })

          })



          // return
          reviewSubmit(bodyData)
            .then((res) => {
              let { code, msg } = res;
              if (code == 200) {
                this.$message({
                  message: msg,
                  type: "success",
                });
                this.goBack();
              }
            })
            .catch((err) => {
            });
        })
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
    },
    async handlePreview(data) {
      const res = await viewFile(data.id)
      // 必须要存进localstorage，否则会报错，显示不完全
      window.localStorage.removeItem('viewHTML')
      window.localStorage.setItem('viewHTML', res)
      // 读取本地保存的html数据，使用新窗口打开
      var newWin = window.open('', '_blank')
      newWin.document.write(localStorage.getItem('viewHTML'))
      // 关闭输出流
      newWin.document.close()
    },
    async handleDown(data, type) {
      if (type == 'licenseAttachList') {
        this.downloadGet(`/roadProducts/attach/download/count/${data.license}`, data.licenseAttachList && data.licenseAttachList[0] ? data.licenseAttachList[0].fileName : '文件')
      } else {
        this.downloadGet(`/roadProducts/attach/download/count/${data.id}`, data.fileName)
      }
      this.$set(data, 'downloadCount', Number(data.downloadCount) + 1)
      // const res = await downloadFile(data.id)
      // const self = this
      // let aTag = document.createElement('a')
      // aTag.href = URL.createObjectURL(res)
      // aTag.click()
      // let blob = res;
      // let reader = new FileReader();
      // reader.readAsDataURL(blob);  // 转换为base64
      // reader.onload = function () {
      //   self.img = reader.result
      //   // let aTag = document.createElement('a')
      //   // aTag.href = URL.createObjectURL(reader.result)
      //   // aTag.click()
      //   // _this.url = reader.result
      // }

    },

    // 多文件下载
    async multipleFileDownloads() {
      let type = this.detailInfo.phaseType
      let text = type == 1 ? '立项阶段' : type == 2 ? '评审阶段' : '许可上传阶段'
      let ids = this.attachDocList.map(t => t.id)
      this.download(`/roadProducts/attach/downloadZip?zipName=相关材料`, ids, text + '-相关材料.zip')
    }
  },
  components: { VueOfficeDocx, VueOfficeExcel, VueOfficePdf, pdf },
};
</script>

<style lang="scss" scoped>
.process_orders_dialog ::v-deep .el-dialog__body {
  padding: 15px 35px;
  border-top: 1px solid #ccc;
  box-sizing: border-box;
}

.process_orders_dialog ::v-deep .el-form-item {
  margin-bottom: 15px;
}

.process_orders_dialog ::v-deep .el-form-item__label-wrap {
  margin-left: 10px !important;
}

.process_orders_dialog ::v-deep .el-form-item__content {
  margin-left: 102px !important;
}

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

.audit-records,
.fallback-info {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-top: 20px;

  .container,
  .content {
    margin-left: 47px;
  }

  .span-container {
    display: flex;
    margin-bottom: 30px;
    align-items: center;

    // .left {
    //   width: 80px;
    //   color: #333;
    //   flex-shrink: 0;
    // }

    // .left-title {
    //     margin-right: 15px;
    // }

    // .left-title1 {
    //   width: 155px;
    // }
  }
}

.compensation-expenses {
  margin-top: 20px;
}

.com_details,
.compensation-expenses {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  table {
    tr {
      td {
        text-align: center;
        padding: 3px 8px;
      }
    }
  }

  .container,
  .content {
    margin-left: 47px;
  }

  .container {
    .top_item {
      display: flex;
      align-items: center;

      .type_btn {
        padding: 2px 10px;
        background-color: #101010;
        color: #d0d187;
        font-weight: bold;
      }
    }
  }

  .span-container {
    display: flex;
    margin-bottom: 30px;
    align-items: center;

    .left {
      width: 80px;
      color: #333;
      flex-shrink: 0;
    }

    .left-title {
      width: 120px;
    }

    .left-title1 {
      width: 155px;
    }
  }
}

.progress {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-top: 20px;

  .progress-item {
    margin-left: 55px;
    padding: 15px;
  }
}

.materials {
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-top: 18px;

  .tab_list {
    width: 50%;
    margin: 0 auto 10px;
    display: flex;
    align-items: center;
    justify-content: space-around;

    .tab {
      border-radius: 999px;
      width: 135px;
      text-align: center;
      padding: 4px 0;
      border: 1px solid #ccc;
      color: #ccc;
      position: relative;
      cursor: pointer;

      &::before {
        display: inline-block;
        content: "";
        width: 95%;
        height: 2px;
        background-color: #ccc;
        position: absolute;
        right: 0;
        top: 50%;
        transform: translate(-111%, -50%);
      }

      &:first-child {
        &::before {
          width: 0px;
        }
      }

      &.active_tab {
        color: #2a82f0;
        border-color: #2a82f0;

        &::before {
          background-color: #2a82f0;
        }
      }
    }
  }

  .imgList {
    padding: 15px;
  }
}

.right {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  flex: 1;
}

.result {
  margin-top: 19px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  .edit-container {
    padding: 15px;
  }
}

//.tb_list {
//  margin-top: 20px;
//  color: #666;
//  font-size: 14px;
//  display: flex;
//
//  .tb_item {
//    display: flex;
//    width: 460px;
//
//    .left {
//      width: 100px;
//      color: #333;
//    }
//  }
//}

.status {
  margin-right: 40px;
  font-size: 20px;

  .top {
    color: #666;
    font-size: 14px;
  }
}

.right {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  flex: 1;
}

.btn {
  margin-top: 40px;
  text-align: center;
}

.dialog-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  .title-text {
    color: #000;
    font-weight: 700;
    font-size: 16px;
  }
  .title_icon {
    width: 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
.message_dialog ::v-deep.el-dialog .el-dialog__header {
  border-bottom: 1px solid #ccc;
}

::v-deep .el-dialog__body {
  padding-top: 10px !important;
  padding-bottom: 0px !important;
  height: 80vh;
}
</style>
