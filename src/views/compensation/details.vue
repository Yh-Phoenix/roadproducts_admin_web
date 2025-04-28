<!-- 赔补偿详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <div class="basic">
        <div class="title">基本信息：</div>
        <!--        <div>-->
        <!--          <div class="tb_list">-->
        <div style="display: flex; margin-top: 35px">
          <div class="tb_item item1">
            <div class="left">工单编号:</div>
            <div class="right" :title="$route.query.id">
              {{ $route.query.id }}
            </div>
          </div>
          <div class="tb_item">
            <div class="left">单位名称:</div>
            <div class="right" :title="detailInfo.companyDesc">
              {{ detailInfo.companyDesc }}
            </div>
          </div>
          <div class="tb_item">
            <div class="left">部门名称:</div>
            <div class="right" :title="detailInfo.orgDesc">
              {{ detailInfo.orgDesc }}
            </div>
          </div>
          <div class="tb_item">
            <div class="left">记录人:</div>
            <div class="right" :title="detailInfo.reporter">
              {{ detailInfo.reporter }}
            </div>
          </div>
          <!--          </div>-->
          <!-- <div class="tb_list">

            <div class="tb_item">
              <div class="left">记录时间:</div>
              <div class="right">{{ detailInfo.reportTime }}</div>
            </div>
                                </div> -->
          <!--        </div>-->
          <!--        <div style="display: flex; align-items: center">-->
          <div class="tb_item">
            <div class="left">工单状态</div>
            <div class="right" :title="detailInfo.statusDesc">
              {{ detailInfo.statusDesc }}
            </div>
          </div>
          <div class="tb_item">
            <div class="left">赔补偿总金额</div>
            <div class="right right1" :title="detailInfo.claimAmount">
              {{ detailInfo.claimAmount }}元
              <!-- {{ (detailInfo.totalAmount / 10000).toFixed(2) }}万元 -->
            </div>
          </div>
          <!--        </div>-->
        </div>
      </div>

      <div class="position">
        <div class="title">事故情况</div>
        <div class="container">
          <!--        <div class="tb_list">-->
          <!-- <div class="tb_item">
            <div class="left">关联事件:</div>
            <div class="right">{{ detailInfo.accidentId }}</div>
                                </div> -->
          <!-- <div class="tb_item">
            <div class="left">事故类型:</div>
            <div class="right">{{ sglx.filter(e => e.dictValue == detailInfo.accidentType)[0] && sglx.filter(e =>
              e.dictValue
              == detailInfo.accidentType)[0].dictLabel }}</div>
                                </div> -->
          <!--        </div>-->
          <el-row :gutter="20">
            <el-col :span="4">
              <div class="span-container">
                <div class="left">事故类型:</div>
                <div class="right" :title="sglx.filter(
              (e) => e.dictValue == detailInfo.accidentType
            )[0] &&
              sglx.filter(
                (e) => e.dictValue == detailInfo.accidentType
              )[0].dictLabel
              ">
                  {{
              sglx.filter(
                (e) => e.dictValue == detailInfo.accidentType
              )[0] &&
              sglx.filter(
                (e) => e.dictValue == detailInfo.accidentType
              )[0].dictLabel
            }}
                </div>
              </div>
            </el-col>
            <!-- <el-col :span="4">
              <div class="span-container">
                <div class="left">事故日期:</div>
                <div class="right" :title="detailInfo.accidentDate">
                  {{ detailInfo.accidentDate }}
                </div>
              </div>
            </el-col> -->
            <el-col :span="4">
              <div class="span-container">
                <div class="left">事故时间:</div>
                <div class="right" :title="detailInfo.accidentTime">
                  {{ detailInfo.accidentTime }}
                </div>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="4">
              <div class="span-container">
                <div class="left">赔偿义务人:</div>
                <div class="right" :title="detailInfo.driverName">
                  {{ detailInfo.driverName }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container">
                <div class="left">车辆品牌:</div>
                <div class="right" :title="detailInfo.vehicleBrand">
                  {{ detailInfo.vehicleBrand }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container">
                <div class="left">车辆车型:</div>
                <div class="right" :title="detailInfo.vehicleTypeName">
                  {{ detailInfo.vehicleTypeName }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container">
                <div class="left">车辆牌号:</div>
                <div class="right" :title="detailInfo.vehicleNum">
                  {{ detailInfo.vehicleNum }}
                </div>
              </div>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="4">
              <div class="span-container">
                <div class="left">事故路段:</div>
                <div class="right" :title="detailInfo.accidentRoad">
                  {{ detailInfo.accidentRoad }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container">
                <div class="left">位置类型:</div>
                <div class="right" :title="sgwz.filter(
              (e) => e.dictValue == detailInfo.accidentLocationType
            )[0] &&
              sgwz.filter(
                (e) => e.dictValue == detailInfo.accidentLocationType
              )[0].dictLabel
              ">
                  {{
              sgwz.filter(
                (e) => e.dictValue == detailInfo.accidentLocationType
              )[0] &&
              sgwz.filter(
                (e) => e.dictValue == detailInfo.accidentLocationType
              )[0].dictLabel
            }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container" v-if="detailInfo.accidentLocationType == 4">
                <div class="left">位置描述:</div>
                <div class="right" :title="detailInfo.locationDesc">
                  {{ detailInfo.locationDesc }}
                </div>
              </div>
            </el-col>
            <!--          <div class="tb_item item1" v-if="detailInfo.accidentLocationType == 3">-->
            <el-col :span="4">
              <div class="span-container" v-if="detailInfo.accidentLocationType == 3">
                <div class="left">所属连接线:</div>
                <div class="right" :title="detailInfo.linkDesc">
                  {{ detailInfo.linkDesc }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container" style="display: flex; align-items: center"
                v-if="detailInfo.accidentLocationType == 2">
                <div class="left">匝道名称(方向):</div>
                <div class="right" :title="detailInfo.rampCode + detailInfo.rampDesc">
                  {{ detailInfo.rampCode }}{{ detailInfo.rampDesc }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container" v-if="detailInfo.accidentLocationType == 1">
                <div class="left">路段方向:</div>
                <div class="right" :title="detailInfo.accidentDir">
                  {{ detailInfo.accidentDir }}
                </div>
              </div>
            </el-col>
            <el-col :span="4" v-if="detailInfo.accidentLocationType != 2">
              <div class="span-container">
                <!--          <div class="tb_item item1" v-if="detailInfo.accidentLocationType != 2">-->
                <div class="left">事故位置:</div>
                <div class="right">
                  K{{ detailInfo.accidentLocationKm }}+{{
              detailInfo.accidentLocationM
            }}
                </div>
              </div>
            </el-col>
            <el-col :span="4" v-else>
              <div class="span-container">
                <!--          <div class="tb_item item1" v-else>-->
                <div class="left">事故位置:</div>
                <div class="right">
                  {{ detailInfo.rampCode }}K{{
              detailInfo.accidentLocationKm
            }}+{{ detailInfo.accidentLocationM }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="span-container">
                <div class="left">处理人:</div>
                <div class="right">
                  {{ detailInfo.handlerDesc }}
                  <!-- {{
                    handlerList.filter((e) => e.userId == detailInfo.handler)[0] &&
                    handlerList.filter((e) => e.userId == detailInfo.handler)[0]
                      .nickName
                                        }} -->
                </div>
              </div>
            </el-col>
          </el-row>

          <el-row :gutter="20">
            <el-col :span="24">
              <div class="span-container">
                <div class="left">事故描述:</div>
                <div class="right" :title="detailInfo.accidentDesc" style="width: 100%">
                  {{ detailInfo.accidentDesc }}
                </div>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <div class="list">
        <div class="title">路产损失清单</div>
        <div class="list-item">

          <div class="old-system-import" v-if="detailInfo.remark == '导入'">
            <ul>
              <li>
                <div class="tb_item">来源</div>
                <div class="tb_item">清单内容</div>
                <div class="tb_item">总计</div>
              </li>

              <li>
                <div class="tb_item">导入</div>
                <div class="tb_item">{{ detailInfo.oldSystemExt1 }}</div>
                <div class="tb_item">
                  {{ detailInfo.claimAmount }}
                </div>
              </li>
            </ul>
          </div>

          <el-table :data="detailInfo.lossesInfoList" style="width: 100%" v-else>
            <el-table-column prop="name" align="center" label="名字">
            </el-table-column>
            <el-table-column prop="count" align="center" label="数量">
            </el-table-column>
            <el-table-column prop="unit" align="center" label="单位">
            </el-table-column>
            <el-table-column align="center" label="位置" v-if="detailInfo.accidentLocationType == 1">
              <template slot-scope="scope">
                <div>{{ scope.row.no }}</div>
              </template>
            </el-table-column>
            <el-table-column prop="unitPrice" align="center" label="单价（元）">
            </el-table-column>
            <el-table-column prop="remark" align="center" label="备注">
            </el-table-column>
            <el-table-column prop="subtotal" align="center" label="总价格（元）">
            </el-table-column>
          </el-table>



          <!-- <div class="tb_list" v-for="(item, index) in detailInfo.lossesInfoList" :key="index">
          <div class="tb_item">
            <div style="margin-right:10px">{{ item.name }}:</div>
            <div class="right">{{ item.subtotal }}元</div>
          </div>
                              </div> -->
        </div>

        <div v-if="!detailInfo.remark" class="total"
          style="padding: 15px; text-align: right; width: 80%; margin: 0 auto">
          总计：{{ detailInfo.claimAmount }}（元）
        </div>
      </div>

      <div class="pic">
        <div class="title">路产损坏照片</div>
        <div class="imgList">
          <div class="img_item" v-for="item in detailInfo.picUrlList" :key="item.id">
            <viewer :images="detailInfo.picUrlList">
              <img style="width: 80px; height: 60px; object-fit: cover" :src="imgUrl + item.fileUrl" alt="" />
            </viewer>
            <!--          <span>图片{{ index + 1 }}</span>-->
          </div>
        </div>
      </div>

      <div class="record">
        <div class="title">赔补偿记录</div>
        <div style="display: flex; margin-top: 35px">
          <!-- <div class="tb_item item1">
            <div class="left">赔补偿类型:</div>
            <div class="right">
              {{
                detailInfo.claimType == 1
                  ? "重大"
                  : detailInfo.claimType == 2
                  ? "一般"
                  : "简易"
              }}
            </div>
                                </div> -->
          <div class="tb_item item1">
            <div class="left">开始处理时间:</div>
            <div class="right">{{ detailInfo.date }}</div>
          </div>
          <!-- <div class="tb_item">
            <div class="left">办结情况:</div>
            <div class="right">
              {{ detailInfo.isHandle == 1 ? "办结" : "未办结" }}
            </div>
                                </div> -->
          <!-- <div class="tb_item">
            <div class="left">处理时间:</div>
            <div class="right">{{ detailInfo.time }}</div>
                                </div> -->
          <div class="tb_item">
            <div class="left">应收金额:</div>
            <div class="right">{{ detailInfo.claimAmount }}元</div>
          </div>
          <div class="tb_item">
            <div class="left">实收金额:</div>
            <div class="right">{{ detailInfo.completionStatus == 0 ? 0 : detailInfo.receivedAmount }}元</div>
          </div>
          <div class="tb_item">
            <div class="left">未收金额:</div>
            <div class="right">{{ detailInfo.completionStatus == 0 ? detailInfo.claimAmount :
              detailInfo.unreceivedAmount
              }}元</div>
          </div>
        </div>

        <div style="display: flex; padding: 25px 0">
          <div class="tb_item item1">
            <div class="left">办结日期:</div>
            <div class="right">
              {{ detailInfo.completionDate }}
            </div>
          </div>

          <div class="tb_item">
            <div class="left">办结状态:</div>
            <div class="right">
              {{ detailInfo.completionStatus == 1 ? "已办结" : "未办结" }}
            </div>
          </div>

          <div class="tb_item" v-if="detailInfo.completionStatus == 0">
            <div class="left">未办结原因:</div>
            <div class="right">{{ detailInfo.notCompletionReason }}</div>
          </div>

        </div>

        <div style="display: flex; padding-bottom:15px;">
          <div class="tb_item item1">
            <div class="left">备注:</div>
            <div class="right">
              {{ detailInfo.remark || '' }}
            </div>
          </div>
        </div>

      </div>

      <div class="document-list record">
        <div class="title">赔补偿文书</div>

        <!-- <div class="document-title" style="margin: 15px auto ;width: 80%;">
          <el-button style="margin-left: 40px;" @click="lookUpBook(0)" type="primary">查看文书填报</el-button>
                              </div> -->

        <el-row>
          <el-col style="display: flex; justify-content: end" :span="23">
            <el-button type="primary" @click="allDocDownLoad">整体导出已填报文书</el-button>
          </el-col>
        </el-row>
        <div class="table" style="padding: 15px">
          <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="600" :loading="table.loading"
            :columns="columns" :data="isOldDocument ? oldDocumentList : documentList">
            <template #state="{ row }">
              <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
              </i>

              <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
              </i>
            </template>

            <template #fileList="{ row }">
              <!-- <p style="color: #1890ff; cursor: pointer" @click="downloadFn(p.id, p.fileName)" v-for="p in row.fileList"
                :key="p.id">
                {{ p.fileName }}
              </p> -->
              <p style="color: #1890ff; cursor: pointer" @click="handlePreviewDoc(p.id, p.fileUrl, p.fileName)"
                v-for="p in row.fileList" :key="p.id">
                {{ p.fileName }}
              </p>
            </template>

            <template #option="{ row, rowIndex }">
              <el-button type="primary" @click="lookUpBook(rowIndex)" v-if="row.code != 'dcb'">查看</el-button>
            </template>
          </vxe-grid>
        </div>
        <!-- <div class="list-table" v-if="documentList.length > 0">
          <ul v-for="(d, i) in documentList" :key="i">
            <li>
              <div class="th">文书标题</div>
              <div class="th">状态</div>
              <div class="th">附件</div>


            </li>
            <li v-for="(t, index) in d" :key="t.code">
              数据已经切割了 所以索引值要变一下
              <div style="cursor: pointer;" class="td" @click="lookUpBook(i * 7 + index)">{{ t.label }}</div>
              <div class="td">
                <i v-if="t.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px;">

                </i>

                <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px;">

                </i>
              </div>
              <div class="td">
                <p @click="downloadFn(p.id, p.fileName)" v-for="p in t.fileList" :key="p.id">{{ p.fileName }}</p>
              </div>
            </li>
          </ul>
                              </div> -->
      </div>

      <div v-if="!detailInfo.remark" class="progress">
        <div class="title">流程进度</div>
        <div style="margin-top: 20px; margin-left: 58px; padding: 16px">
          <el-steps space="14%">
            <el-step v-for="(item, index) in detailInfo.processInfoList" :key="index" :title="item.processType"
              :status="item.status ? 'finish' : ''">
              <template slot="description">
                <div>{{ item.userName }}</div>
                <div>{{ item.processTime }}</div>
                <div v-if="item.systemMsg">系统提示：{{ item.systemMsg }}</div>
              </template>
            </el-step>
          </el-steps>
        </div>
      </div>

      <div class="record" v-if="detailInfo.auditRecordList && detailInfo.auditRecordList.length > 0">
        <div class="title">审核记录</div>
        <div style="display: flex; margin-top: 35px" v-for="p in detailInfo.auditRecordList">

          <div class="tb_item item1">
            <div class="left">时间：</div>
            <div class="right" :title="p.processTime">{{ p.processTime }}</div>
          </div>

          <div class="tb_item">
            <div class="left">操作人：</div>
            <div class="right" :title="p.userName">{{ p.userName }}</div>
          </div>
          <div class="tb_item">
            <div class="left">审核状态：</div>
            <div class="right" :title="p.processStatus">{{ p.processStatus }}</div>
          </div>
          <div class="tb_item">
            <div class="left">审核意见：</div>
            <div class="right" :title="p.systemMsg">{{ p.systemMsg }}</div>
          </div>
        </div>


      </div>

      <div class="record" v-if="fallbackInfoData.length > 0">
        <div class="title">回退操作记录</div>
        <div style="display: flex; margin-top: 35px" v-for="p in fallbackInfoData">

          <div class="tb_item item1">
            <div class="left">时间：</div>
            <div class="right" :title="p.updateTime">{{ p.updateTime }}</div>
          </div>

          <div class="tb_item">
            <div class="left">操作人：</div>
            <div class="right" :title="p.operator">{{ p.operator }}</div>
          </div>
          <div class="tb_item">
            <div class="left">提交时间：</div>
            <div class="right" :title="p.createTime">{{ p.createTime }}</div>
          </div>
          <div class="tb_item">
            <div class="left">回退原因：</div>
            <div class="right" :title="p.returnReason">{{ p.returnReason }}</div>
          </div>
        </div>


      </div>

      <!--      <div class="title">相关材料</div>-->
      <!--      <div style="margin-top: 20px">-->
      <!--        <el-table :data="attachDocList" style="width: 100%">-->
      <!--          <el-table-column prop="id" align="center" label="材料编号">-->
      <!--          </el-table-column>-->
      <!--          <el-table-column prop="fileType" align="center" label="材料类型">-->
      <!--          </el-table-column>-->
      <!--          <el-table-column prop="fileName" align="center" label="材料名称">-->
      <!--          </el-table-column>-->
      <!--          <el-table-column prop="createdAt" align="center" label="上传时间">-->
      <!--          </el-table-column>-->
      <!--          <el-table-column prop="downloadCount" align="center" label="下载次数">-->
      <!--          </el-table-column>-->
      <!--          <el-table-column prop="" align="center" label="操作">-->
      <!--            <template slot-scope="scope">-->
      <!--              <el-button type="text" @click="handlePreview(scope.row)"-->
      <!--                >预览</el-button-->
      <!--              >-->
      <!--              <el-button @click="download(scope.row)" type="text"-->
      <!--                >下载</el-button-->
      <!--              >-->
      <!--            </template>-->
      <!--          </el-table-column>-->
      <!--        </el-table>-->
      <!--      </div>-->
      <div class="check" v-if="isApproveInfo">
        <div class="title">工单审核</div>
        <el-form label-width="80px" :model="ruleForm" style="margin-top: 40px">
          <el-form-item label="审核结果" v-if="isApprove">
            <el-button @click="setBtnStatus(4)" :type="ruleForm.status == 4 ? 'warning' : ''">通过</el-button>
            <el-button @click="setBtnStatus(1)" :type="ruleForm.status == 1 ? 'warning' : ''">不通过</el-button>
            <!-- <el-button @click="setBtnStatus(5)" :type="ruleForm.status == 5 ? 'primary' : ''">终止</el-button>
                                <el-button @click="setBtnStatus(7)" :type="ruleForm.status == 7 ? 'primary' : ''">忽略</el-button> -->
          </el-form-item>
          <el-form-item label="审核结果" v-else>
            {{ detailInfo.approvalResult }}
          </el-form-item>
          <el-form-item label="审核意见">
            <el-input v-if="isApprove" type="textarea" :autosize="{ minRows: 4, maxRows: 4 }" placeholder="请输入内容"
              v-model="ruleForm.remark">
            </el-input>
            <span v-else>{{ detailInfo.approvalOpinion }}</span>
          </el-form-item>
        </el-form>
      </div>

      <div class="btn">
        <el-button v-if="isApprove" @click="setUp" type="primary">提交</el-button>
        <el-button @click="goBack">返回</el-button>
        <!-- <el-button @click="lookUpBook" type="primary" v-if="status=='待审核'">查看文书填报</el-button> -->
      </div>
    </div>
    <el-dialog :title="fileObj.name" :visible.sync="perviewFile" width="50vw">
      <div style="text-align: center;margin-bottom: 10px;">
        <el-button type="primary" @click="downloadFn">
          下载
        </el-button>
        <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
          打印
        </el-button>
        <el-button type="primary" v-else v-print="print">
          打印
        </el-button>
        <!-- <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
          v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
        <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
            class="el-icon-arrow-right el-icon--right"></i></el-button> -->
        <el-button type="primary" @click.stop="clock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          顺时针</el-button>
        <el-button type="primary" @click.stop="counterClock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          逆时针</el-button>
        <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
        <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button>
        <!-- <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum }} / {{
          pageTotalNum }}
        </div> -->
      </div>
      <div :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleScroll" ref="scrollContainer"
        v-loading="loadingFile">
        <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
          :src="fileUrl" style="height: auto;" />
        <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 100%;" />
        <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" v-for="(i, index) in pageTotalNum" :page="i"
          :key="i" :rotate="pageRotate" :src="fileUrl" :style="{ transform: `scale(${pdfscale})` }">
        </pdf>
        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
          style="display: flex;justify-content: center;align-items: center;">
          <el-image style="width: 400px; height: 400px;" :src="fileUrl" :preview-src-list="[fileUrl]">
          </el-image>
        </div>
      </div>
    </el-dialog>
    <!-- <el-dialog title="预览文件" :visible.sync="perviewFile" width="80vw">
      <div style="width: 100%;display: flex;justify-content: flex-end;margin-bottom: 10px;">
        <el-button type="primary" @click="downloadFn">下载</el-button>
      </div>
      <div>
        <vue-office-docx v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl" style="height: 80vh;" />
        <vue-office-excel v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 80vh;" />
        <vue-office-pdf v-if="fileUrl.split('.')[1] == 'pdf'" style="height: 80vh;" :src="fileUrl" />
        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
            style="display: flex;justify-content: center;align-items: center;">
            <el-image style="width: 400px; height: 400px;" :src="fileUrl"
                :preview-src-list="[fileUrl]">
            </el-image>
        </div>
      </div>
    </el-dialog> -->
  </div>
</template>

<script>
import { reqUpdateStatus } from "@/api/roadProducts/tReportAccidentInfo";
import { getDetails } from "@/api/compensation/anaysis";
import { getDictList, getUserList, viewFile } from "@/api/common.js";
import { download } from "../../utils/request";
import { getAllDocData, getOldAllDoc } from "@/api/roadProducts/tReportClaimInfo";
import { fallbackInformation } from '@/api/clearanceRescue/index.js';
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'

export default {
  components: { VueOfficeDocx, VueOfficeExcel, pdf },
  data() {
    return {
      loadingFile: false,
      // 是否是旧版文书
      isOldDocument: true,
      // 下载文件对象
      fileObj: {
        id: null,
        name: null
      },
      fileUrl: '',
      print: {
        id: 'print-hz'
      },
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      perviewFile: false,
      // 回退信息
      fallbackInfoData: [],
      // 业务状态
      status: "",
      handlerList: [],
      sglx: [],
      sgwz: [],
      isApprove: false,
      isApproveInfo: false,
      ruleForm: {
        status: 4,
        remark: "",
      },
      detailInfo: {},
      attachDocList: [],
      imgUrl: process.env.VUE_APP_BASE_API,
      // 赔补偿文书上传的数据
      documentList: [
        {
          code: "kyjl",
          label: "高速公路路产赔（补）偿事件现场勘查记录",
          state: 0,
        },
        // {
        //   code: "kcpmt",
        //   label: "高速公路现场勘察平面图",
        //   state: 0,
        // },
        // {
        //   code: 'sjspb',
        //   label: '公路赔偿事件审核表',
        //   state: 0
        // },
        // {
        //   code: 'kyjcbl',
        //   label: '公路赔偿事件勘察验查笔录',
        //   state: 0
        // },
        // {
        //   code: 'xwbl',
        //   label: '公路赔偿事件询问笔录',
        //   state: 0
        // },
        // {
        //   code: 'dcbg',
        //   label: '公路赔偿事件调查报告',
        //   state: 0
        // },
        {
          code: "tzs",
          label: "高速公路路产赔（补）偿通知书",
          state: 0,
        },
        // {
        //   code: "tzs_cg",
        //   label: "高速公路赔（补）偿通知书（存根）",
        //   state: 0,
        // },
        {
          code: "zfyj",
          label: "赔偿义务人身份证及车辆证件照片",
          state: 0,
        },
        {
          code: "xczp",
          label: "高速公路事件现场照片",
          state: 0,
        },
        {
          code: "pjfyj",
          label: "高速公路路产赔（补）偿缴费票据复印件",
          state: 0,
        },
        // {
        //   code: "hz",
        //   label: "高速公路赔（补）偿通知书送达回证",
        //   state: 0,
        // },
        // {
        //   code: "jabg",
        //   label: "高速公路赔（补）偿事件办结报告",
        //   state: 0,
        // },
        {
          code: "pcxy",
          label: "高速公路路产赔偿协议",
          state: 0,
        },

        {
          code: "dcb",
          label: "高速公路路产损坏调查表",
          state: 1,
        },

      ],

      // 赔补偿文书上传的数据(旧文书)
      oldDocumentList: [
        {
          code: "kybg",
          label: "高速公路赔（补）偿事件现场勘察报告",
          state: 0,
        },
        {
          code: "kcpmt",
          label: "高速公路现场勘察平面图",
          state: 0,
        },

        {
          code: "tzs",
          label: "高速公路赔（补）偿通知书",
          state: 0,
        },
        {
          code: "tzs_cg",
          label: "高速公路赔（补）偿通知书（存根）",
          state: 0,
        },
        {
          code: "fyj",
          label: "高速公路驾驶证行车证复印件",
          state: 0,
        },
        {
          code: "zp",
          label: "高速公路事件现场照片",
          state: 0,
        },
        {
          code: "pjfyj",
          label: "高速公路票据复印件",
          state: 0,
        },
        {
          code: "hz",
          label: "高速公路赔（补）偿通知书送达回证",
          state: 0,
        },
        {
          code: "jabg",
          label: "高速公路赔（补）偿事件办结报告",
          state: 0,
        },
        {
          code: "pcxy",
          label: "高速公路路产赔（补）偿协议",
          state: 0,
        },

        {
          code: "dcb",
          label: "高速公路路产损坏调查表",
          state: 1,
        },

      ],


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
        { type: "seq", title: "序号", align: "center" },
        {
          title: "文书标题",
          field: "label",
          align: "center",
        },

        {
          title: "状态",
          slots: { default: "state" },
          align: "center",
        },
        {
          title: "附件",
          // field: "label",
          slots: { default: "fileList" },

          align: "center",
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
        },
      ],
    };
  },
  created() {
    this.getCdList();
    this.getHandleUser();
    this.isApproveInfo = this.$route.query.isApproveInfo;
    if (this.$route.query.approve) this.isApprove = this.$route.query.approve;
  },
  mounted() {
    this.getData();
  },
  methods: {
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
    handlePreviewDoc(id, url, name) {
      this.fileObj.id = id
      this.fileObj.name = name
      this.fileUrl = process.env.VUE_APP_BASE_API + url
      this.pdfscale = 1
      this.perviewFile = true
      this.pageNum = 1
      let isPdf = this.fileUrl.split('.')[1] == 'pdf' ? true : false
      if (isPdf) this.getNumPages(this.fileUrl)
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
    //   全部文书下载
    allDocDownLoad() {
      let url = this.isOldDocument ? `/roadProducts/pbcDocData/downloadAll/${this.$route.query.id}` : `/roadProducts/roadDoc/downloadAll/${this.$route.query.id}`
      download(
        url,
        {},
        "赔补偿.zip"
      );
    },

    // 附件下载
    downloadFn() {
      this.downloadGet(`/roadProducts/attach/download/count/${this.fileObj.id}`, this.fileObj.name);
    },

    async getHandleUser() {
      const user = this.$store.getters.userInfo;
      const res = await getUserList({ deptId: user.dept.deptId, pageNum: 1 });
      this.handlerList = res.rows;
    },
    async getCdList() {
      const res1 = await getDictList({ dictType: "accident_type" });
      this.sglx = res1.rows;
      const res2 = await getDictList({ dictType: "accident_location_type" });
      this.sgwz = res2.rows;
    },
    async getData() {

      this.attachDocList = [];
      const id = this.$route.query.id;
      const res = await getDetails(id);
      this.detailInfo = res.data;

      //  res.data.createTime = '2024-04-01 00:00:00'
      // 判断是新文书 还是旧文书(2024-05-06 之后都是新文书)
      if (res.data.createTime) {
        let oldDate = new Date('2024-05-06 00:00:00').getTime()
        let newDate = new Date(res.data.createTime).getTime()
        this.isOldDocument = newDate <= oldDate ? true : false
      }


      // 回退信息
      let res2 = await fallbackInformation({ businessId: this.detailInfo.businessId, businessType: 'LP' })
      this.fallbackInfoData = res2.data

      this.status = res.data.status;

      // this.detailInfo.processInfoList.map((t, i) => {
      //   if (t.status == 0) {
      //     if (
      //       (t.processId =
      //         this.detailInfo.processInfoList[i + 1].processId &&
      //         this.detailInfo.processInfoList[i + 1] &&
      //         this.detailInfo.processInfoList[i + 1].status == 1)
      //     ) {
      //       this.detailInfo.processInfoList[i + 1].processType =
      //         this.detailInfo.processInfoList[i + 1].processType + "（退回）";
      //     }
      //   }
      // });

      // console.log(res.data);


      // 判断新旧数据 浅拷贝一个数据出来循环
      let docList = this.isOldDocument ? this.oldDocumentList : this.documentList

      // 文书上传的数据
      if (res.data.doc) {
        let doc = res.data.doc;

        if (this.isOldDocument) {
          // 避免有些旧文书是 用新文书在线编辑填的(也就是6个文书)
          doc.kcbg = doc.kcbg.concat(doc.new_kyjl)
          doc.pcxy = doc.pcxy.concat(doc.new_pcxy)
          doc.pjfyj = doc.pjfyj.concat(doc.new_pjfyj)
          doc.tzs = doc.tzs.concat(doc.new_tzs)
          doc.zp = doc.zp.concat(doc.new_xczp)
          doc.fyj = doc.fyj.concat(doc.new_zfyj)
        }


        // kybg对应kcbg
        doc.kybg = doc.kcbg;

        // 新文书字段
        if (!this.isOldDocument) {
          doc.kyjl = doc.new_kyjl
          doc.pcxy = doc.new_pcxy
          doc.pjfyj = doc.new_pjfyj
          doc.tzs = doc.new_tzs
          doc.xczp = doc.new_xczp
          doc.zfyj = doc.new_zfyj
        }





        // delete doc.kcbg;
        for (let key in doc) {
          // 相关材料
          // if (doc[key].length >= 1) this.setFiles(doc[key]);
          // 处理赔补偿文书状态
          docList.map((t) => {
            if (t.code == key && doc[key].length > 0) {
              t.state = 1;
              t.fileList = doc[key];
            }
          });
        }
      }

      // 文书填报的数据 getOldAllDoc-旧文书接口 getAllDocData-新文书接口
      let { data } = this.isOldDocument ? await getOldAllDoc(id) : await getAllDocData(id);

      for (let key2 in data) {
        if (data[key2]) {

          // 处理赔补偿文书状态
          docList.map((t) => {
            if (t.code == key2) {
              t.state = 1;
            }
            // 这里是zfyj对应 this.documentList里面的fyj
            if (key2 == 'zfyj' && t.code == 'fyj') {
              t.state = 1;
            }

          });
        }
      }


      if (this.detailInfo?.lossesInfoList?.length > 0) {
        docList[docList.length - 1].state = 1;
      }

      // 切成两边
      // let arr = []
      // arr[0] = this.documentList.slice(0, 7)
      // arr[1] = this.documentList.slice(7)
      // this.documentList = arr
    },
    setFiles(ig) {
      for (let i = 0; i < ig.length; i++) {
        this.attachDocList.push(ig[i]);
      }
    },
    setBtnStatus(v) {
      if (!this.isApprove) return;
      this.ruleForm.status = v;
    },
    setUp() {
      let title = "";
      switch (this.ruleForm.status) {
        case 4:
          title = "通过";
          break;
        case 1:
          title = "不通过";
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
          this.ruleForm.businessId = this.$route.query.id;
          reqUpdateStatus(this.ruleForm)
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
              console.log(err);
            });
        })
        .catch(() => { });
    },
    goBack() {
      this.$router.go(-1);
    },
    async handlePreview(data) {
      const res = await viewFile(data.id, "view");
      // 必须要存进localstorage，否则会报错，显示不完全
      window.localStorage.removeItem("viewHTML");
      window.localStorage.setItem("viewHTML", res);
      // 读取本地保存的html数据，使用新窗口打开
      var newWin = window.open("", "_blank");
      newWin.document.write(localStorage.getItem("viewHTML"));
      // 关闭输出流
      newWin.document.close();
    },
    async download(row) {
      this.downloadGet(
        `/roadProducts/attach/download/count/${row.id}`,
        row.fileName
      );
      this.$set(row, "downloadCount", Number(row.downloadCount) + 1);
      // this.getData();
      // const res = await downloadFile(row.id)
      // let eleLink = document.createElement("a");
      // eleLink.download = row.fileName;
      // eleLink.style.display = "none";
      // eleLink.href = process.env.VUE_APP_BASE_API + row.fileUrl;
      // document.body.appendChild(eleLink);
      // eleLink.click();
      // document.body.removeChild(eleLink);
    },
    //   查看文书字段填报信息
    lookUpBook(activeIndex) {
      //  console.log(activeIndex);
      let url = this.isOldDocument ? '/compensationManagement/oldFileUpload' : '/compensationManagement/compensationFileUpload'
      this.$router.push({
        path: `${url}?id=${this.$route.query.id}`,
        query: {
          activeIndex,
          type: this.isOldDocument ? 'old' : undefined
        },
      });
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .el-dialog__header {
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
}

.old-system-import {
  ul {
    border: 1px solid #eee;
    padding: 0;
    display: flex;
    flex-direction: column;

  }

  ul li {
    list-style: none;
    display: flex;
    align-items: center;
    line-height: 18px;
    background-color: #f2f2f2;
    padding: 15px 0;

    .tb_item {
      width: 30%;
      text-align: center;
    }

    &:last-child {
      background-color: #fff;
    }
  }
}

.btn {
  margin-top: 40px;
  text-align: center;
}

.com_details {
  box-sizing: border-box;

  .basic {
    //width: 1679px;
    height: 124px;
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    .tb_item {
      display: flex;
      align-items: center;
      width: 18%;

      .right {
        margin-left: 27px;
        font-size: 14px;
        font-family: Microsoft YaHei;
        font-weight: 500;
        color: #000000;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        flex: 1;
      }

      .right1 {
        color: #0083fe;
      }
    }

    .item1 {
      margin-left: 44px;
    }
  }

  .position {
    margin-top: 21px;
    //height: 260px;
    //width: 1679px;
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    .container {
      margin-left: 47px;
    }

    .span-container {
      display: flex;
      margin-bottom: 30px;

      .left {
        width: 80px;
        color: #333;
        flex-shrink: 0;
      }
    }
  }

  .list {
    //width: 1679px;
    //height: 229px;
    margin-top: 20px;
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    .list-item {
      padding: 11px;
    }
  }

  .pic {
    margin-top: 27px;
    //width: 1679px;
    //height: 164px;
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    .imgList {
      padding-left: 50px;
      padding-bottom: 30px;
    }
  }

  .record {
    margin-top: 23px;
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    min-height: 124px;

    &.document-list {
      padding-bottom: 15px;

      .list-table {
        width: 80%;
        margin: 0 auto;

        display: flex;

        ul {
          li {
            display: flex;

            .td {
              &:first-child {
                &:hover {
                  color: #1890ff;
                }
              }
            }

            .th,
            .td {
              width: 220px;
              min-height: 50px;
              display: flex;
              justify-content: center;
              align-items: center;
              border: 1px solid #ccc;

              &:nth-child(2) {
                border-right: none;
                border-left: none;
                width: 120px;
              }

              &:last-child {
                display: flex;
                flex-direction: column;
                font-size: 12px;

                p {
                  width: 100%;
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  text-align: center;
                  cursor: pointer;

                  &:hover {
                    color: #1890ff;
                  }
                }
              }
            }
          }
        }
      }
    }

    .tb_item {
      display: flex;
      align-items: center;
      width: 18%;

      .right {
        margin-left: 27px;
        font-size: 14px;
        font-family: Microsoft YaHei;
        font-weight: 500;
        color: #000000;
      }

      .right1 {
        color: #0083fe;
      }
    }

    .item1 {
      margin-left: 44px;
    }
  }

  .right {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    flex: 1;
  }

  .progress {
    margin-top: 25px;
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
  }

  .check {
    margin-top: 24px;
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    padding: 16px;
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

  //.tb_list {
  //  color: #666;
  //  font-size: 14px;
  //  display: flex;
  //
  //  .tb_item {
  //    display: flex;
  //    width: 460px;
  //

  //  }
  //}

  //.status {
  //  margin-right: 40px;
  //  font-size: 20px;
  //
  //  .top {
  //    color: #666;
  //    font-size: 14px;
  //  }
  //}

  .imgList {
    display: flex;
    width: 80px;
    height: 100px;
    margin-top: 20px;

    .img_item {
      margin-right: 20px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      border: 1px solid #ccc;
      border-radius: 4px;
      cursor: pointer;
    }
  }
}
</style>
