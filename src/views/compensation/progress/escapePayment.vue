<!-- 逃逸-缴费 -->
<template>
  <div class="completion_view" v-loading="loading">
    <div class="push_notifications_btn" v-if="ruleForm.compensationMethod == 1 || (ruleForm.compensationMethod == 3 && ruleForm.compensationMethodChild == 1)">
      <el-button type="primary" size="small" v-if="ruleForm.submitEnforcementDept == 1">已推送</el-button>
      <el-button type="primary" size="small" @click="pushWorkOrder" v-else>推送</el-button>

    </div>
    <el-form :model="ruleForm" label-width="150px" ref="ruleForm">

      <div class="card">
        <div class="title">处理人信息</div>
        <el-row style="padding: 0 35px;">
          <el-col :span="6">
            单位： {{ ruleForm.companyDesc }}
          </el-col>
          <el-col :span="6">
            部门： {{ ruleForm.orgDesc }}
          </el-col>
          <el-col :span="6">
            处理人： {{ ruleForm.handlerDesc }}
          </el-col>
          <el-col :span="6">
            工单编号： {{ ruleForm.businessId }}
          </el-col>
        </el-row>

      </div>

      <div class="card">
        <div class="title">事件信息</div>
        <el-row style="margin: 0 35px 15px;">
          <el-col :span="6">
            发生时间： {{ ruleForm.accidentTime }}
          </el-col>
          <el-col :span="6">
            路产损坏类型： {{ ruleForm.accidentTypeDesc }}
          </el-col>
          <el-col :span="6">
            事件编号： {{ ruleForm.eventNumber }}
          </el-col>
          <el-col :span="6">
            赔偿方式： {{ ruleForm.compensationMethod == 1 ? '缴费' : ruleForm.compensationMethod ==
              2 ? '自行恢复' : ruleForm.compensationMethod == 3 ? '缴费及自行恢复' : ruleForm.compensationMethod == 4 ? '逃逸' : '' }}
          </el-col>
        </el-row>

        <el-row style="margin: 0 35px 15px;">
          <el-col :span="6">
            路段及方向： {{ ruleForm.accidentRoad }}
          </el-col>
          <el-col :span="6">
            位置类型： {{ ruleForm.accidentLocationTypeDesc }}
          </el-col>
          <el-col :span="6">
            路段方向： {{ ruleForm.accidentDir }}
          </el-col>
          <el-col :span="6">
            桩号： {{ 'K' + ruleForm.accidentLocationKm + '+' + ruleForm.accidentLocationM }}
          </el-col>
        </el-row>

        <el-row style="margin: 0 35px 15px;">
          <el-col :span="18">
            <div :title="ruleForm.accidentDesc">事件描述： {{ ruleForm.accidentDesc }}</div>
          </el-col>
        </el-row>
      </div>


      <div class="card" v-if="ruleForm.compensationMethod != 3">
        <div class="title">路产损失清单</div>
        <div style="padding: 0 25px 25px">
          <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="columns2"
            :data="ruleForm.lossesInfoList" showFooter :footerMethod="footerMethod">
          </vxe-grid>
        </div>
      </div>

      <div class="card">
        <div class="title">赔补偿义务人信息</div>
        <el-row>
          <el-col :span="5">
            <el-form-item label-width="160px" label="姓名" prop="driverName">
              <el-input class="w_w" v-model="ruleForm.driverName" placeholder="请填写"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label-width="160px" label="车牌号" prop="vehicleNum">
              <el-input class="w_w" v-model="ruleForm.vehicleNum" placeholder="请填写"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label="手机号码" prop="driverName">
              <el-input class="w_w" v-model="ruleForm.driverPhone" placeholder="请输入手机号码"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label-width="160px" label="车辆类型" prop="vehicleType">
              <el-select class="w_w" v-model="ruleForm.vehicleType" placeholder="请选择">
                <el-option v-for="(item, index) in dict.type.vehicle_type" :key="item.value" :label="item.label"
                  :value="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label-width="160px" label="车辆品牌" prop="vehicleBrand">
              <el-input class="w_w" v-model="ruleForm.vehicleBrand" placeholder="请填写"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

      </div>

      <div class="card">
        <div class="title">事故情况</div>
        <el-form-item label="事故描述" prop="accidentDesc">
          <div style="display: flex; flex-direction: column">
            <el-input class="w_w" type="textarea" style="width: 400px" :autosize="{ minRows: 4, maxRows: 4 }"
              placeholder="请输入内容" v-model="ruleForm.accidentDesc">
            </el-input>
            <div style="
                  width: 79px;
                  height: 29px;
                  background: #75c05f;
                  border-radius: 2px;
                  text-align: center;
                  line-height: 29px;
                  margin-top: 9px;
                ">
              <span style="font-size: 14px; color: #ffffff; cursor: pointer" @click="accidentDescription">点击生成</span>
            </div>
          </div>
        </el-form-item>
      </div>



      <div class="card" v-if="ruleForm.isEscape == 1">
        <div class="title">赔偿方式</div>
        <el-row>
          <el-form-item label="赔偿方式" prop="">
            <el-radio v-model="ruleForm.compensationMethod" label="1">缴费</el-radio>
            <el-radio v-model="ruleForm.compensationMethod" label="2">自行恢复</el-radio>
            <el-radio v-model="ruleForm.compensationMethod" label="3">缴费及自行恢复</el-radio>
          </el-form-item>
        </el-row>

      </div>

      <el-row v-if="ruleForm.compensationMethod == 3" style="display: flex;justify-content: center;">
        <el-col :span="6">
          <el-tabs class="compensation_method_tabs" v-model="ruleForm.compensationMethodChild" @tab-click="handleClick">
            <el-tab-pane label="缴费" name="1"></el-tab-pane>
            <el-tab-pane label="自行恢复" name="2"></el-tab-pane>
          </el-tabs>
        </el-col>
      </el-row>

      <div class="card" v-if="ruleForm.compensationMethod == 3">
        <div class="title">路产损失清单</div>
        <el-row>
          <el-button style="margin: 0px 15px 15px" size="small" type="primary" @click="openLossesDialog">修改
          </el-button>
        </el-row>
        <div class="table_box" style="padding: 0 15px 15px;">
          <el-table show-summary :summary-method="getSummaries"
            :data="ruleForm.isRecover == 0 ? ruleForm.paymentLosses : ruleForm.isRecover == 1 ? ruleForm.selfRecoverLosses : []"
            border stripe>
            <el-table-column width="50px" type="index" label="序号" align="center" />
            <el-table-column width="300px" label="路产名称" align="center" prop="name" />
            <el-table-column label="总数量" align="center" prop="count" />
            <el-table-column label="单价(元)" align="center" prop="unitPrice" />
            <el-table-column label="位置" align="center" prop="no" />
            <el-table-column label="单位" align="center" prop="unit" />
            <el-table-column label="恢复数量" align="center" prop="recoveryCount" />
            <el-table-column label="小计（元）" align="center" prop="subtotal" />
            <el-table-column label="备注" align="center" prop="remark" />
          </el-table>
        </div>

        <!-- 清单修改 -->
        <el-dialog class="process_orders_dialog" title="路产损失清单" :visible.sync="lossesInfoListDialog" width="70%"
          :close-on-click-modal="false">
          <el-form v-if="lossesInfoListDialog" :model="lossesInfoListForm" label-width="120px" ref="lossesInfoListForm"
            class="demo-ruleForm">
            <el-row>
              <el-button style="margin: 0px 15px 15px" size="small" type="primary" @click="addLosses">新增
              </el-button>
            </el-row>

            <el-table :key="rendertable"
              :data="ruleForm.isRecover == 0 ? lossesInfoListForm.paymentLosses : ruleForm.isRecover == 1 ? lossesInfoListForm.selfRecoverLosses : []"
              border stripe>
              <el-table-column width="50px" type="index" label="序号" align="center" />
              <el-table-column width="300px" label="路产名称" align="center" prop="">
                <template slot-scope="scope">
                  <el-form-item label-width="0px" prop="name">
                    <el-select clearable @change="lossesNameChange($event, scope.$index)" v-model="scope.row.name"
                      placeholder="请选择">
                      <el-option v-for="(item, index) in currentLossesInfoList" :key="item.id + Date.now()"
                        :label="item.name" :value="item.name">
                      </el-option>
                    </el-select>

                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column width="100px" label="总数量" align="center" prop="count" />
              <el-table-column width="100px" label="单价(元)" align="center" prop="unitPrice" />
              <el-table-column width="100px" label="位置" align="center" prop="no" />
              <el-table-column width="100px" label="单位" align="center" prop="unit" />
              <el-table-column width="150px" label="恢复数量" align="center" prop="recoveryCount">
                <template slot-scope="scope">
                  <el-form-item label-width="0px">
                    <el-input oninput="value=value.replace(/[^0-9]/g,'')"
                      @change="changErecoveryCount($event, scope.row)" placeholder="请输入"
                      v-model="scope.row.recoveryCount">
                    </el-input>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column width="150px" label="小计（元）" align="center" prop="subtotal">
                <template slot-scope="scope">
                  {{ Number(scope.row.recoveryCount) * Number(scope.row.unitPrice) }}
                </template>
              </el-table-column>
              <el-table-column width="150px" label="备注" align="center" prop="remark" />
              <el-table-column width="73px" label="操作" align="center" prop="">
                <template slot-scope="scope">
                  <el-button size="small" type="text" @click="delLossesInfoList(scope.$index)">
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>

            <table class="el_table" border>

              <tr>
                <td style="width: 50px;"></td>
                <td class="center" style="width: 300px;">合计（元）</td>
                <td style="width: 100px;"></td>
                <td style="width: 100px;"></td>
                <td style="width: 100px;"></td>
                <td style="width: 100px;"></td>
                <td style="width: 150px;"></td>
                <td class="center" style="width: 150px;"> {{ totalCount }}</td>
                <td style="width: 150px;"></td>
                <td style="width: 73px;"></td>
              </tr>

            </table>

          </el-form>
          <div style="display: flex;justify-content: center;margin: 25px 0;">
            <el-button @click="lossesInfoListDialog = false">返回</el-button>
            <el-button type="primary" @click="submitlLossesInfoList">确定</el-button>
          </div>
        </el-dialog>

      </div>

      <div class="card">
        <div class="title">文书填报</div>

        <el-row>
          <el-button style="margin: 10px 25px" size="small" type="primary" @click="handleDownload">模板下载
          </el-button>
        </el-row>

        <el-row style="padding: 0 25px 25px;">
          <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize max-height="600"
            :columns="columns" :data="currentDocList">

            <template #label="{ row }">
              <div class="doc_label">
                <span
                  :class="{ 'required': (ruleForm.compensationMethod != 2 && ruleForm.compensationMethodChild != 2) && !['lpqd', 'new_hftzd', 'new_hftzd1'].includes(row.code) }">{{
                    row.label
                  }}<span v-if="row.label1 && ruleForm.compensationMethod != 2" style="color: red;">{{ row.label1
                    }}</span></span>
              </div>
            </template>

            <template #fileList="{ row }">
              <p v-for="p in row.fileList" :key="p.id"
                style="display: flex;align-items: center;justify-content: center">
                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;" @click="handlePreviewDoc(p)">{{
                  p.fileName }}</span>
                <svg @click="_returnResDel(p, row.code)" style="cursor: pointer;" t="1712814361650" class="icon"
                  viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20"
                  height="20">
                  <path
                    d="M803.4 262.1H657.7v-62.4c0-11.6-9.3-20.9-20.9-20.9H387.1c-11.5 0-20.8 9.3-20.8 20.8V262H220.5c-11.5 0-20.8 9.3-20.8 20.8s9.3 20.8 20.8 20.8h20.8v499.7c0 23 18.6 41.6 41.6 41.6h455.4c23 0 41.6-18.6 41.7-41.6V303.8h23.4v0.1c11.5 0 20.9-9.3 20.9-20.9 0-11.5-9.3-20.9-20.9-20.9z m-395.5-41.6h208.2v41.6H407.9v-41.6zM741 345.4v437.2c0 11.5-9.3 20.8-20.8 20.9H303.8c-11.5 0-20.8-9.3-20.9-20.8V303.8H741v41.6z"
                    fill="#888" p-id="2977"></path>
                  <path
                    d="M636.9 439.1c11.5 0 20.8 9.3 20.8 20.8v223.8c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V460c0-11.5 9.3-20.9 20.8-20.9zM512 397.5c11.5 0 20.8 9.3 20.8 20.8v265.4c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V418.3c-0.1-11.5 9.3-20.8 20.8-20.8zM387.1 439.1c11.5 0 20.8 9.3 20.8 20.8v223.8c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V460c0-11.5 9.3-20.9 20.8-20.9z"
                    fill="#888" p-id="2978"></path>
                </svg>
              </p>
            </template>

            <template #state="{ row }">
              <div v-if="!['lpqd'].includes(row.code)">
                <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                </i>

                <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                </i>
              </div>
            </template>

            <template #option="{ row }">
              <el-row v-if="!['lpqd', 'new_hfzz'].includes(row.code)">
                <el-col :span="8">
                  <upload-file v-if="!loading" :keyId="row.code" :filesList="ruleForm.doc[row.code]"
                    @returnRes="_returnRes" @returnResDel="_returnResDel"
                    :objParams="{ replaceBtn: true, hideList: true, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] }">
                    <span style="color: #087cd4;">上传附件</span>
                  </upload-file>
                </el-col>

                <el-col :span="8">
                  <span style="color: #087cd4;cursor: pointer;" @click="openDialog(row)">在线编辑</span>
                </el-col>

                <el-col :span="8">
                  <span @click="downloadDoc(row.code, row.label)" style="color: #087cd4;cursor: pointer;">文书下载</span>
                </el-col>

              </el-row>


              <!-- 路赔清单的操作按钮 -->
              <el-row v-else-if="row.code == 'lpqd'">
                <el-col :span="8">
                  <span style="color: #b3b3b3;float: left;">上传附件</span>
                </el-col>

                <el-col :span="8">
                  <span style="color: #b3b3b3;">在线编辑</span>
                </el-col>

                <el-col :span="8">
                  <span style="color: #087cd4;cursor: pointer;" @click="handleDC">文书下载</span>
                </el-col>

              </el-row>

              <!-- 自行恢复资质的操作按钮 -->
              <el-row v-else-if="row.code == 'new_hfzz'">
                <el-col :span="8">
                  <upload-file v-if="!loading" :keyId="row.code" :filesList="ruleForm.doc[row.code]"
                    @returnRes="_returnRes" @returnResDel="_returnResDel"
                    :objParams="{ replaceBtn: true, hideList: true }">
                    <span style="color: #087cd4;">上传附件</span>
                  </upload-file>
                </el-col>

                <el-col :span="8">
                  <span style="color: #b3b3b3;">在线编辑</span>
                </el-col>

                <el-col :span="8">
                  <span style="color: #b3b3b3;">文书下载</span>
                </el-col>

              </el-row>

            </template>

          </vxe-grid>
        </el-row>

      </div>

      <div class="card" v-if="ruleForm.compensationMethod == 1 || ruleForm.compensationMethodChild == 1">
        <div class="title">缴费信息</div>
        <div v-if="ruleForm.compensationMethod != 2">
          <el-row style="padding: 0 25px 25px;" v-for="t in ruleForm.paymentCodeList">
            <el-col :span="6">
              <div style="display: flex;align-items: center;line-height: 36px;">
                <el-checkbox :disabled="t.status" @change="changePaymentCode(t)" v-model="t.status"
                  style="margin-right: 15px"></el-checkbox>
                缴款码：
                {{ t.paymentCode }}
              </div>
            </el-col>
            <el-col :span="6">
              <div style="display: flex;align-items: center;line-height: 36px;">
                缴款金额：
                {{ t.paymentAmount }}
                元
              </div>
            </el-col>
            <el-col :span="24" v-if="t.paymentNoticeList">
              <el-table border :data="t.paymentNoticeList" style="width: 50%">
                <el-table-column prop="fileName" label="路赔缴费单" align="center">
                </el-table-column>
                <el-table-column prop="" label="操作" width="200" align="center">
                  <template slot-scope="scope">
                    <el-button type="text" @click="handlePreviewDoc(scope.row)">预览</el-button>
                    <el-button type="text" @click="downloadFn($event, scope.row)">下载</el-button>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
            <el-col :span="24" style="display: flex;align-items: center;margin-top: 20px;">
              <div style="margin-right: 20px;">发票照片</div>
              <upload @returnRes="uploadImg" @returnResDel="removeImg" :filesList="t.invoicePhotoList"
                :Index="t.paymentCode" :isChange="true" :objParams="{ newStyle: true, atmLimit: 1 }"></upload>
            </el-col>
          </el-row>
        </div>
        <el-row style="padding: 0 25px 25px;">
          <el-col :span="6">
            <div style="display: flex;align-items: center;line-height: 36px;">
              应收金额：
              {{ ruleForm.receivableAmount }}
              元
            </div>
          </el-col>
          <el-col :span="6">
            <div style="display: flex;align-items: center;line-height: 36px;">

              实收金额：
              <el-input oninput="value=value.replace(/[^0-9]/g,'')" @input="receivedAmountChange"
                style="width: 30%;margin-right: 8px;" v-model="ruleForm.receivedAmount"></el-input>
              元
            </div>
          </el-col>
          <el-col :span="6">
            <div style="display: flex;align-items: center;line-height: 36px;">

              未收金额：
              {{ ruleForm.unreceivedAmount }}
              元
            </div>
          </el-col>
          <el-col :span="6" v-if="ruleForm.compensationMethod != 2">
            辖区对应执法机构:
            <el-select v-model="currentLawEnforcementAgency" @change="lawEnforcementAgencyChange" clearable
              placeholder="请选择辖区对应执法机构">
              <el-option v-for="(item, index) in lawEnforcementAgencyList" :key="index" :label="item.label"
                :value="item.value"></el-option>
            </el-select>
          </el-col>
        </el-row>
        <el-row style="padding: 0 25px 25px;" v-if="ruleForm.compensationMethod != 2">
          <el-col :span="6">
            经办人:<el-input style="width: 50%;" v-model="ruleForm.jbr"></el-input>
          </el-col>
        </el-row>
        <el-row style="padding: 0 25px 25px;"
          v-if="Number(ruleForm.receivableAmount) != Number(ruleForm.receivedAmount)">
          <el-col :span="6" style="display: flex;align-items: center;">
            未缴费原因：
            <el-input type="textarea" style="width: 70%;margin-right: 8px;"
              v-model="ruleForm.notPayoutReason"></el-input>
          </el-col>
        </el-row>

      </div>

      <div class="card" v-if="ruleForm.paymentReturnRecord && ruleForm.paymentReturnRecord.length > 0">
        <div class="title">退单说明</div>
        <el-row style="padding: 0 25px 25px;">
          <el-table border :data="ruleForm.paymentReturnRecord">
            <el-table-column prop="processTime" label="处理时间" align="center">
            </el-table-column>
            <el-table-column prop="systemMsg" label="回退说明" align="center">
            </el-table-column>
          </el-table>
        </el-row>
      </div>
      <div class="card" v-if="ruleForm.paymentInvoiceReturnRecord && ruleForm.paymentInvoiceReturnRecord.length > 0">
        <div class="title">缴费发票回退说明</div>
        <el-row style="padding: 0 25px 25px;">
          <el-table border :data="ruleForm.paymentInvoiceReturnRecord">
            <el-table-column prop="processTime" label="处理时间" align="center">
            </el-table-column>
            <el-table-column prop="remark" label="缴款码" align="center">
            </el-table-column>
            <el-table-column prop="systemMsg" label="回退说明" align="center">
            </el-table-column>
          </el-table>
        </el-row>
      </div>
    </el-form>

    <div style="display: flex;justify-content: center;margin: 25px 00;">
      <el-button @click="$router.go(-1)">返回</el-button>
      <el-button type="primary" @click="submitFn('0')">保存</el-button>
      <el-button type="primary" @click="submitFn('1')">提交审核</el-button>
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
        <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
          v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
        <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
            class="el-icon-arrow-right el-icon--right"></i></el-button>
        <el-button type="primary" @click.stop="clock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          顺时针</el-button>
        <el-button type="primary" @click.stop="counterClock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
          逆时针</el-button>
        <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
        <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button>
        <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum }} / {{
          pageTotalNum }}
        </div>
      </div>
      <div :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleScroll" ref="scrollContainer">
        <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
          :src="fileUrl" style="height: auto;" />
        <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 100%;" />
        <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" :page="pageNum"
          @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="fileUrl"
          :style="{ transform: `scale(${pdfscale})` }">
        </pdf>
        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
          style="display: flex;justify-content: center;align-items: center;">
          <el-image style="width: 400px; height: 400px;" :src="fileUrl" :preview-src-list="[fileUrl]">
          </el-image>
        </div>
      </div>
    </el-dialog>


    <el-dialog class="process_orders_dialog" :title="title" :visible.sync="dialogVisible" width="70%"
      :close-on-click-modal="false">
      <component :isEscape="ruleForm.isEscape" :show="dialogVisible" @close="closeDialog" :deptId="currentCompanyId"
        :is="isComp"></component>
    </el-dialog>




  </div>
</template>

<script>
import { submitDoc, changePaymentCodeStatus } from '@/api/compensation/fileUpload';
import { addTReportClaimInfo, detailTReportClaimInfo, getMainRoadInfoList, edittReportAccident } from '@/api/roadProducts/tReportAccidentInfo';
import { getAllDocData } from "@/api/roadProducts/tReportClaimInfo";
import { getToken } from "@/utils/auth";
import { getDeptList } from "@/api/system/dept";
import axios from "axios";
import { downloadGet } from "@/utils/request";
import { uuid, deepClone } from '@/utils/utils'

import moment from 'moment';
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'
import upload from "@/components/upload/upload";
import UploadFile from "@/components/upload/uploadFile";
const newKyjl = () => import("../components/fileUploadComp/kybg.vue");
const newKyjl1 = () => import("../components/fileUploadComp/kybg1.vue");
const newPcxy = () => import("../components/fileUploadComp/pcxy.vue");
const newPcxy1 = () => import("../components/fileUploadComp/pcxy1.vue");
const newTzs = () => import("../components/fileUploadComp/tzs.vue");
const newZfyj = () => import("../components/fileUploadComp/zfyj.vue");
const newXczp = () => import("../components/fileUploadComp/zp.vue");
const newHftzd = () => import("../components/fileUploadComp/hftzd.vue");
const newHftzd1 = () => import("../components/fileUploadComp/hftzd1.vue");
const newHfsqs = () => import("../components/fileUploadComp/hfsqs.vue");
const newTyjl = () => import("../components/fileUploadComp/tyjl.vue");
const newPjfyj = () => import("../components/fileUploadComp/pjfyj.vue");
export default {
  components: { newTyjl, newHfsqs, newHftzd, newHftzd1, newKyjl, newKyjl1, newPcxy, newPcxy1, newTzs, newZfyj, newXczp, newPjfyj, VueOfficeDocx, VueOfficeExcel, pdf, UploadFile, upload },
  dicts: ['vehicle_type'],
  data() {
    return {
      totalCount: 0,
      currentLossesInfoList: [],
      lossesInfoListForm: {
        paymentLosses: [],
        selfRecoverLosses: [],
      },
      // 路产损失清单弹窗
      lossesInfoListDialog: false,
      // 在线编辑用来展示的组件
      isComp: '',
      title: "",
      dialogVisible: false,
      // 当前工单的公司id
      currentCompanyId: undefined,
      currentLawEnforcementAgency: '',
      // 执法机构集合
      lawEnforcementAgencyList: [],
      ruleForm: {
        doc: {
          new_kyjl: [],
          new_kyjl1: [],
          new_zfyj: [],
          new_xczp: [],
          new_tzs: [],
          new_pcxy: [],
          new_pcxy1: [],
          new_hftzd: [],
          new_hftzd1: [],
          new_hfsqs: [],
          new_hfzz: [],

        }
      },
      loading: true,

      columns: [
        { type: "seq", title: "序号", align: "center", width: 60 },
        {
          title: "文书标题",
          // field: "label",
          slots: { default: "label" },
          align: "center",
        },
        {
          title: "附件",
          slots: { default: "fileList" },
          align: "center",
        },
        {
          title: "状态",
          slots: { default: "state" },
          align: "center",
          width: 100
        },

        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
          width: 250

        },
      ],
      columns2: [
        { type: "seq", title: "序号", align: "center", width: 60 },
        {
          title: "名字",
          field: "name",
          align: "center",
        },
        {
          title: "单价",
          field: "unitPrice",
          align: "center",
        },
        {
          title: "数量",
          field: "count",
          align: "center",
        },
        {
          title: "位置",
          field: "no",
          align: "center",
        },
        {
          title: "总价",
          field: "subtotal",
          align: "center",
        },
      ],
      lossesColumns: [
        { type: "seq", title: "序号", align: "center", width: 60 },
        {
          title: "名字",
          field: "name",
          align: "center",
        },
        {
          title: "单位",
          field: "unit",
          align: "center",
        },
        {
          title: "单价",
          field: "unitPrice",
          align: "center",
        },
        {
          title: "数量",
          field: "recoveryCount",
          align: "center",
        },
        {
          title: "位置",
          field: "no",
          align: "center",
        },
        {
          title: "总价(元)",
          field: "subtotal",
          align: "center",
        },
      ],
      footerData: [["", "合计", "", "", "", "", ""]],
      lossesInfoData: [],
      // 缴费文书列表
      documentList: [
        {
          code: "new_kyjl",
          label: "高速公路路产赔（补）偿事件现场勘查记录",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
          // 缴费及自行恢复-缴费
          compensationMethodChild: 1,
        },
        {
          code: "new_kyjl1",
          label: "高速公路路产赔（补）偿事件现场勘查记录",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
          // 缴费及自行恢复-自行恢复
          compensationMethodChild: 2,
        },
        {
          code: "new_zfyj",
          label: "赔偿义务人身份证及车辆证件照片",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
        },
        {
          code: "new_tyjl",
          label: "高速公路路产损坏逃逸事件调查记录",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: false,
          // 是否是自行恢复
          isRecovery: false,
          // 是否逃逸
          isEscape: false,
        },
        {
          code: "new_xczp",
          label: "高速公路事件现场照片",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: false,
          // 是否是自行恢复
          isRecovery: false,
          // 是否逃逸
          isEscape: false,
        },
        {
          code: "new_tzs",
          label: "高速公路路产赔（补）偿通知书",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
        },
        {
          code: "new_pcxy",
          label: "高速公路路产赔偿协议",
          label1: "(请上传照片格式附件)",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
          compensationMethodChild: 1,
        },
        {
          code: "new_pcxy1",
          label: "高速公路路产赔偿协议",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
          // 缴费及自行恢复-自行恢复
          compensationMethodChild: 2
        },
        {
          code: "new_hftzd",
          label: "高速公路恢复通知单",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: false,
          // 是否是自行恢复
          isRecovery: false,
          // 是否逃逸
          isEscape: false,
          compensationMethodChild: 1,
        },
        {
          code: "new_hftzd1",
          label: "高速公路恢复通知单",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: true,
          // 缴费及自行恢复-自行恢复
          compensationMethodChild: 2
        },
        {
          code: "new_hfsqs",
          label: "自行恢复高速公路路产申请书",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: false,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
        },
        {
          code: "new_pjfyj",
          label: "缴费票据复印件",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: false,
          // 是否逃逸
          isEscape: true,
        },
        {
          code: "new_hfzz",
          label: "自行恢复资质上传",
          label1: "",
          state: 0,
          // 是否缴费
          isRecover: false,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: false,
        },
        {
          code: "lpqd",
          label: "路赔清单",
          label1: "",
          state: 1,
          // 是否缴费
          isRecover: true,
          // 是否是自行恢复
          isRecovery: true,
          // 是否逃逸
          isEscape: true,
        },

      ],

      // 下载文件对象
      fileObj: {
        id: null,
        name: null
      },
      print: {
        id: 'print-hz'
      },
      fileUrl: '',
      pdfscale: 1,
      pageNum: 1,
      pageTotalNum: 1,
      pageRotate: 0,
      perviewFile: false,

      rendertable: true,
      sgldList: [],
    };
  },
  watch: {
    'ruleForm.compensationMethod': {
      deep: true,
      handler(newValue, oldValue) {
        // 由于isRecover字段已经删掉了  需要根据新增的compensationMethod(赔偿方式)去加一个isRecover
        let currentiIsRecover = '0'
        switch (newValue) {
          case '1':
            currentiIsRecover = '0'
            break;
          case '2':
            currentiIsRecover = '1'
            break;
          case '3':
            // 默认选择第一个
            this.ruleForm.compensationMethodChild = this.ruleForm.compensationMethodChild || '1'
            // 缴费及自行恢复-缴费
            if (this.ruleForm.compensationMethodChild == 1) {
              currentiIsRecover = '0'
            } else if (this.ruleForm.compensationMethodChild == 2) {
              // 缴费及自行恢复-自行恢复
              currentiIsRecover = '1'
            }

            break;

          default:
            break;
        }

        this.$set(this.ruleForm, 'isRecover', currentiIsRecover)

        this.setLossesInfoList()
        this.setLossesInfoData()

      },
    },


  },


  computed: {

    // 编号
    businessNo() {
      // 去掉工单id的XC  然后再用正则匹配字母可得到 公司缩写
      let abbreviation = this.ruleForm?.businessId?.substring(2).match(/[a-zA-Z]+/g);
      //  时间
      let time = moment(this.ruleForm.createTime).format('YYMMDD')
      // 第几个工单  用时间去切割开  例："XCSTCS102892024061301".split('20240613') 得到 ['XCSTCS10289', '01']
      let num = this.ruleForm?.businessId?.split(moment(this.ruleForm.createTime).format('YYYYMMDD'))[1]
      let No = abbreviation + '-' + this.ruleForm.orgId + '-' + time + num
      return No
    },

    currentTabelData() {
      let arr = []
      if (this.ruleForm.isRecover == 0) {
        arr = this.ruleForm.paymentLosses || []
      } else if (this.ruleForm.isRecover == 1) {
        arr = this.ruleForm.selfRecoverLosses || []
      }
      return arr
    },

    currentDocList() {
      let arr = this.documentList
      // 新加了一种 赔付方式-缴费及自行恢复
      if (this.ruleForm.isRecover == 0) {
        arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.isRecover)
      }
      if (this.ruleForm.isRecover == 1) {
        arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.isRecovery)
      }

      if (this.ruleForm.compensationMethod == 3) {

        // 缴费及自行恢复-缴费
        if (this.ruleForm.compensationMethodChild == 1) {
          arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.isRecover)
        }

        // 缴费及自行恢复-自行恢复
        if (this.ruleForm.compensationMethodChild == 2) {
          arr = this.documentList.filter(t => t.compensationMethodChild != 1 && t.isRecovery)
        }

      }

      return arr
    },
  },
  mounted() {
    this.getData()
  },

  methods: {
    // 提交发票照片
    async uploadImg(e) {
      let obj = {}
      // let obj = this.ruleForm.paymentCodeList.find(t => t.paymentCode == e.Index)
      this.ruleForm.paymentCodeList.forEach((item) => {
        if (item.paymentCode == e.Index) {
          item.invoicePhotoList = [{
            id: e.id,
            fileUrl: e.fileUrl,
            url: process.env.VUE_APP_BASE_API + e.fileUrl
          }]
          obj = item
        }
      })
      // console.log(e.Index);
      // obj.invoicePhotoList = [{
      //   id: e.id,
      //   fileUrl: e.fileUrl,
      //   url: process.env.VUE_APP_BASE_API + e.fileUrl
      // }]
      try {
        const res = await changePaymentCodeStatus({ ...obj, status: obj.status ? 1 : 0 }, this.ruleForm.id)
        this.$message.success('上传成功')
      } catch (error) {
        this.ruleForm.paymentCodeList.forEach((item) => {
          if (item.paymentCode == e.Index) {
            item.invoicePhotoList = []
          }
        })
      }
    },
    async removeImg(e) {
      let obj = this.ruleForm.paymentCodeList.find(t => t.paymentCode == e.Index)
      obj.invoicePhotoList = []
      const res = await changePaymentCodeStatus({ ...obj, status: obj.status ? 1 : 0 }, this.ruleForm.id)
      if (res.code == 200) {
        this.$message.success('删除成功')
      } else {
        this.$message.error('删除失败')
      }
    },
    // 改变缴款码状态
    async changePaymentCode(item) {
      try {
        await this.$confirm(`是否提交${item.paymentCode}该缴款码?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(res => {
          changePaymentCodeStatus({ ...item, status: item.status ? 1 : 0 }, this.ruleForm.id).then(res => {
            if (res.code == 200) {
              this.$message.success('操作成功')
              window.open('http://cztyw.shanxi.gov.cn/publicpay/payindex', '_blank');
            }
          })
          // })

        }).catch(res => {
          // 用户点击取消 恢复状态值
          item.status = !item.status
        })
      } catch (error) {
        console.error('报错信息:', error);
      }
    },
    // 选择执法机构
    lawEnforcementAgencyChange(e) {
      this.ruleForm.jfzd = ''
      this.ruleForm.jfdd = ''
      if (e) {
        this.ruleForm.jfzd = e.split('支队')[0] + '支队'
        this.ruleForm.jfdd = e.split('支队')[1] || ''
      }


      submitDoc({
        id: this.ruleForm.id,
        // 1-路赔办结、2-路赔缴费、3-路赔验收
        type: 2,
        status: '0',
        doc: this.ruleForm.doc,
        claimAmount: this.ruleForm.receivableAmount,
        receivedAmount: this.ruleForm.receivedAmount,
        unreceivedAmount: this.ruleForm.unreceivedAmount,
        notPayoutReason: this.ruleForm.notPayoutReason,
        jfdd: this.ruleForm.jfdd || '',
        jfzd: this.ruleForm.jfzd || '',
      })

    },
    // 获取执法机构
    async getLawEnforcementAgency(orgId) {
      let data = await getDeptList({ ancestors: orgId })
      if (data.rows.length > 0) {
        this.lawEnforcementAgencyList = []
        data.rows[0].lawEnforcementAgency?.split('、').map(t => {
          if (t.split('总队').length > 0 && t.split('总队')[1]) {
            this.lawEnforcementAgencyList.push({
              label: t.split('总队')[1],
              value: t.split('总队')[1]
            })
          } else if (t && !t.split('总队')[1]) {  //如果切不开 就按原值显示
            this.lawEnforcementAgencyList.push({
              label: t,
              value: t
            })
          }
        })
      }

    },
    // 推送工单
    pushWorkOrder() {
      this.$confirm(`此操作将推送工单数据至执法局, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(async (res) => {
        if (!this.currentLawEnforcementAgency) {
          this.$message.warning('请选择辖区对应执法队')
          return
        }
        if (!this.ruleForm.jbr) {
          this.$message.warning('请填写经办人')
          return
        }
        if (!this.ruleForm.driverName) {
          this.$message.warning('请填写司机姓名')
          return
        }
        await edittReportAccident({ ...this.ruleForm })
        this.loading = true
        axios({
          method: "POST",
          headers: { Authorization: "Bearer " + getToken() },
          url: process.env.VUE_APP_BASE_API + `/roadProducts/tReportClaimInfo/pushWorkOrder`,
          data: {
            id: this.ruleForm.id,
            jbr: this.ruleForm.jbr,
            // receivedAmount
          }
        }).then(res => {
          this.loading = false
          res.data.code == 500 && this.$message.error(res.data.msg)
          res.data.code == 200 && this.$message.success('推送成功')
        })
      })
    },
    receivedAmountChange(e) {
      this.ruleForm.unreceivedAmount = Number(this.ruleForm.receivableAmount) - Number(e) > 0 ? Number(this.ruleForm.receivableAmount) - Number(e) : 0
      // 限制实收金额不能大于应收金额
      this.ruleForm.receivedAmount = Number(this.ruleForm.receivableAmount) - Number(e) > 0 ? Number(e) : Number(this.ruleForm.receivableAmount)
    },

    // 获取路段集合
    async getRoadInfo() {
      // 路段获取
      const res = await getMainRoadInfoList({ companyId: this.ruleForm.companyId, orgId: this.ruleForm.orgId, pageSize: 500 });
      res.rows.forEach((e) => {
        e.ldfxList = [
          {
            key: e.startDirection,
            value: e.startDirection,
          },
          {
            key: e.endDirection,
            value: e.endDirection,
          },
        ];
      });
      this.sgldList = res.rows;
    },

    // 生成事故描述
    accidentDescription() {
      let vehicleTypeName = this.dict.type.vehicle_type.filter(
        (e) => e.value == this.ruleForm.vehicleType
      )[0]?.label;
      let road = this.sgldList.filter(
        (e) => e.id == this.ruleForm.accidentRoadId
      )[0];
      let str = `${this.ruleForm.accidentTime}许,${this.ruleForm.driverName}驾驶${this.ruleForm.vehicleNum
        }${this.ruleForm.vehicleBrand}${vehicleTypeName}行驶至（${road.roadCode + road.roadDesc
        }-${this.ruleForm.accidentLocationTypeDesc}-`;

      switch (this.ruleForm.accidentLocationType) {
        case "1":
          let str1 =
            str +
            `${this.ruleForm.accidentDir}方向-K${this.ruleForm.accidentLocationKm}+${this.ruleForm.accidentLocationM}）处发生${this.ruleForm.accidentTypeDesc}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str1);
          break;
        case "2":
          let str2 =
            str +
            `${this.ruleForm.interflowDesc}-${this.ruleForm.rampDesc}-${this.ruleForm.rampCode || ''}K${this.ruleForm.accidentLocationKm}+${this.ruleForm.accidentLocationM}）处发生${this.ruleForm.accidentTypeDesc}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str2);
          break;
        case "3":
          let str3 =
            str +
            `${this.ruleForm.linkDesc}-K${this.ruleForm.accidentLocationKm}+${this.ruleForm.accidentLocationM}）处发生${this.ruleForm.accidentTypeDesc}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str3);
          break;
        case "4":
          let str4 =
            str +
            `${this.ruleForm.locationDesc}-K${this.ruleForm.accidentLocationKm}+${this.ruleForm.accidentLocationM}）处发生${this.ruleForm.accidentTypeDesc}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str4);
          break;
      }
    },

    setLossesInfoData() {
      let arr = []
      arr = this.ruleForm.isRecover == 0 ? this.ruleForm.paymentLosses : this.ruleForm.isRecover == 1 ? this.ruleForm.selfRecoverLosses : []
      this.lossesInfoData = JSON.parse(JSON.stringify(arr))
      // this.$set(this,'lossesInfoData',JSON.parse(JSON.stringify(arr)))

      let lossesDataList = this.ruleForm.compensationMethod != 3 ? this.ruleForm.lossesInfoList : this.lossesInfoData
      //   处理清单总计
      let num = 0;
      lossesDataList?.map((t) => {
        num += Number(t.subtotal);
      });
      this.footerData[0][5] = num + '元';

    },
    footerMethod() {
      // 接收二维数组
      return this.footerData;
    },
    // 设置下拉框所绑定的数据
    setLossesInfoList() {

      // 如果不是缴费及自行恢复 不需要走下面
      if (this.ruleForm.compensationMethod != 3) {
        return
      }

      if (this.ruleForm.lossesInfoList && this.ruleForm.lossesInfoList.length > 0) {
        this.currentLossesInfoList = []
        // console.log('ruleForm=>', this.ruleForm.lossesInfoList);


        this.currentLossesInfoList = this.ruleForm.lossesInfoList.map(t => {
          // 在缴费阶段  要把自行恢复的路产数量给减掉
          if (this.ruleForm.isRecover == 0) {
            this.ruleForm.selfRecoverLosses?.map(item => {
              if (item.name == t.name) {
                t.count = Number(t.count) - Number(item.recoveryCount)
              }
            })
          } else if (this.ruleForm.isRecover == 1) {
            // 在自行恢复阶段  要把缴费的路产数量给减掉
            this.ruleForm.paymentLosses?.map(item => {

              if (item.name == t.name) {
                t.count = Number(t.count) - Number(item.recoveryCount)
              }
            })

          }

          //如果数量小于0 就不用显示
          if (t.count <= 0) {
            return
          }

          // t.id = Math.random() * 1000 + Date.now()
          // this.currentLossesInfoList.push({ ...t })
          t.id = uuid()

          // 深拷贝
          const clonedObj = deepClone(t);
          return clonedObj

        }).filter(t => t)



      }
    },

    changErecoveryCount(e, row) {


      // 最大恢复数量
      let obj = deepClone(this.currentLossesInfoList.find(t => t.name == row.name))



      if (Number(obj.count) < Number(e)) {
        this.$set(row, 'recoveryCount', obj.count)
        this.$message.warning('当前路产恢复数量不能大于' + obj.count)
      }
      this.totalCount = 0
      if (this.ruleForm.isRecover == 0) {
        this.lossesInfoListForm.paymentLosses.map(t => {
          this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
        })
      } else if (this.ruleForm.isRecover == 1) {
        this.lossesInfoListForm.selfRecoverLosses.map(t => {
          this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
        })
      }


      this.rendertable = !this.rendertable   //更新key的值



    },

    openLossesDialog() {
      this.lossesInfoListDialog = true
      let arr1 = []
      let arr2 = []
      arr1 = this.ruleForm.paymentLosses?.map(t => {
        t.id = Math.random() * 1000 + Date.now()
        return t
      })
      arr2 = this.ruleForm.selfRecoverLosses?.map(t => {
        t.id = Math.random() * 1000 + Date.now()
        return t
      })

      this.lossesInfoListForm.paymentLosses = arr1 && arr1.length > 0 ? JSON.parse(JSON.stringify(arr1)) : []
      this.lossesInfoListForm.selfRecoverLosses = arr2 && arr2.length > 0 ? JSON.parse(JSON.stringify(arr2)) : []

    },

    // 选择路产名称
    lossesNameChange(e, index) {

      let obj = deepClone(this.currentLossesInfoList.find(t => t.name == e))

      // 恢复数量默认为最大数量
      obj.recoveryCount = obj.count
      // this.$set(obj,'recoveryCount',obj.count)

      if (this.ruleForm.isRecover == 0) {
        // this.lossesInfoListForm.paymentLosses[index] = obj
        this.$set(this.lossesInfoListForm.paymentLosses, index, obj)
      } else if (this.ruleForm.isRecover == 1) {
        // this.lossesInfoListForm.selfRecoverLosses[index] = obj
        this.$set(this.lossesInfoListForm.selfRecoverLosses, index, obj)

      }
      // 更新费用
      this.totalCount = 0
      if (this.ruleForm.isRecover == 0) {
        this.lossesInfoListForm.paymentLosses.map(t => {
          this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
        })
      } else if (this.ruleForm.isRecover == 1) {
        this.lossesInfoListForm.selfRecoverLosses.map(t => {
          this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
        })
      }
      this.rendertable = !this.rendertable   //更新key的值



    },
    delLossesInfoList(index) {
      if (this.ruleForm.isRecover == 0) {
        this.lossesInfoListForm.paymentLosses = this.lossesInfoListForm.paymentLosses.filter((t, i) => index != i)
      } else if (this.ruleForm.isRecover == 1) {
        this.lossesInfoListForm.selfRecoverLosses = this.lossesInfoListForm.selfRecoverLosses.filter((t, i) => index != i)
      }
    },
    addLosses() {
      let obj = {
        id: uuid(),
        name: '',
        count: 0,
        recoveryCount: 0,
        number: null,
        no: null,
        remark: '',
        subtotal: 0,
        unit: '',
        unitPrice: 0,
      }
      if (this.ruleForm.isRecover == 0) {
        this.lossesInfoListForm.paymentLosses = this.lossesInfoListForm.paymentLosses || []
        this.lossesInfoListForm.paymentLosses.push(obj)
      } else if (this.ruleForm.isRecover == 1) {

        this.lossesInfoListForm.selfRecoverLosses = this.lossesInfoListForm.selfRecoverLosses || []
        this.lossesInfoListForm.selfRecoverLosses.push(obj)
      }

    },

    // 导航栏改变
    handleClick(tab, e) {
      this.ruleForm.compensationMethodChild = tab.name

      let currentiIsRecover = '0'
      // 缴费及自行恢复-缴费
      if (tab.name == 1) {
        currentiIsRecover = '0'
      } else if (tab.name == 2) {
        // 缴费及自行恢复-自行恢复
        currentiIsRecover = '1'
      }

      this.$set(this.ruleForm, 'isRecover', currentiIsRecover)
      this.setLossesInfoList()
      this.setLossesInfoData()

    },

    // 验证提交
    verifySub() {
      let flag = true
      this.currentDocList.map(t => {
        // 非必填的文书
        let arr = ['new_hftzd', 'new_hftzd1']
        if (t.state == 0 && !arr.includes(t.code)) {
          flag = false
        }
      })

      return flag
    },

    // 提交路产损失清单
    async submitlLossesInfoList() {


      let arr = this.ruleForm.isRecover == 0 ? this.lossesInfoListForm.paymentLosses : this.ruleForm.isRecover == 1 ? this.lossesInfoListForm.selfRecoverLosses : []

      let flag = false
      // 如果有未填的恢复数量  需要提示
      arr?.map(t => {
        if (t.recoveryCount == '') {
          flag = true
        }
      })

      if (flag) {
        this.$message.warning('请输入恢复数量')
        return
      }





      // 否则只保存路产损失清单
      let params = {
        id: this.ruleForm.id,
        type: 2,
        paymentLosses: this.lossesInfoListForm.paymentLosses,
        selfRecoverLosses: this.lossesInfoListForm.selfRecoverLosses,
        compensationMethod: this.ruleForm.compensationMethod,
        compensationMethodChild: this.ruleForm.compensationMethodChild,
        doc: this.ruleForm.doc,
        status: 0,
        claimAmount: this.totalCount
      }
      submitDoc(params).then(res => {
        if (res.code == 200) {
          this.$message.success('提交成功')
          this.getData()
          this.lossesInfoListDialog = false
        } else {
          this.$message.error('提交失败');
        }
      })

    },

    // 提交
    async submitFn(status = undefined) {
      // <!-- 2024-11-15 自行恢复文书都改成非必填 -->
      if (this.ruleForm.compensationMethod != 2 && this.ruleForm.compensationMethodChild != 2 && status == 1 && !this.verifySub()) {
        this.$message.warning('请将文书填报完毕')
        return
      }

      // 如果没上传恢复通知单 就不需要验收 
      let isAcceptance = undefined
      if (status == 1) {
        this.currentDocList.map(t => {
          if (["new_hftzd", "new_hftzd1"].includes(t.code)) {
            isAcceptance = t.state
          }
        })
      }


      this.loading = true
      let parmas = JSON.parse(JSON.stringify(this.ruleForm))
      parmas = {
        id: this.ruleForm.id,
        // 1-路赔办结、2-路赔缴费、3-路赔验收
        type: 2,
        doc: this.ruleForm.doc,
        compensationMethod: this.ruleForm.compensationMethod,
        // 如果是逃逸-验收  且是缴费及自行恢复 只改一个状态(因为都放一起填报了)
        compensationMethodChild: this.ruleForm.isEscape == 1 && this.ruleForm.compensationMethod == 3 ? 1 : this.ruleForm.compensationMethodChild,
        claimAmount: this.ruleForm.receivableAmount,
        receivedAmount: this.ruleForm.receivedAmount,
        unreceivedAmount: this.ruleForm.unreceivedAmount,
        notPayoutReason: this.ruleForm.notPayoutReason,
        isAcceptance,
        status,
      }


      this.ruleForm.lossesList = this.ruleForm.lossesInfoList || []
      // 赔付时间不需要传
      delete this.ruleForm.payoutSubmitTime
      Promise.all([
        addTReportClaimInfo(this.ruleForm, "edit"),
        submitDoc(parmas)
      ]).then(([claimInfoRes, docRes]) => {
        this.loading = false
        if (docRes.code == 200) {
          this.$message.success('提交成功')
          // this.getData()
          this.$router.go(-1)
        } else {
          this.$message.error('提交失败');
        }
      })




    },

    // 关闭在线编辑弹窗
    closeDialog() {
      this.dialogVisible = false
      // 关闭弹窗后需要再次调用文书所填报的数据接口  避免已经填报了 但是状态为 非填
      this.getDocData()
    },
    // 在线编辑函数
    async openDialog({ code, label }) {
      this.loading = true
      // 调在线编辑之前  要根据现在选择的赔偿方式去判断是否先保存数据
      let params = {
        id: this.ruleForm.id,
        type: 2,
        compensationMethod: this.ruleForm.compensationMethod,
        compensationMethodChild: this.ruleForm.compensationMethodChild,
        status: 0,
      }

      let bodyData = deepClone(this.ruleForm)
      bodyData.lossesList = bodyData.lossesInfoList || []

      // 赔付时间不需要传
      delete bodyData.payoutSubmitTime
      addTReportClaimInfo(bodyData, "edit").then(res => {
        if (res.code == 200) {
          submitDoc(params).then(res2 => {
            if (res2.code == 200) {
              this.title = label;
              this.isComp = code.replace('_', '-');
              this.dialogVisible = true;
              this.loading = false
            }
          }).catch(err => {
            this.$message.error('请求失败');

          })
        }
      }).catch(err => {
        this.$message.error('请求失败');

      })

      // submitDoc(params).then(res => {
      //   if (res.code == 200) {
      //     this.title = label;
      //     this.isComp = code.replace('_', '-');
      //     this.dialogVisible = true;
      //     this.loading = false
      //   }
      // }).catch(err => {
      //   this.$message.error(err);
      // })


      // this.title = label;
      // this.isComp = code.replace('_', '-');
      // this.dialogVisible = true;
      // this.loading = false

    },

    _returnRes(row, key) {

      // 在页面中添加
      this.documentList.map(t => {
        if (t.code == key) {
          t.fileList.push(row)
          t.state = 1
        }
      })
      // 在传值中添加
      this.ruleForm.doc[key] = this.ruleForm.doc[key] || []
      const list = this.ruleForm.doc[key].concat([row]);
      this.$nextTick(() => {
        this.$set(this.ruleForm.doc, key, list);
      });

    },
    _returnResDel(row, key) {
      // console.log(items);
      // console.log(key);
      this.documentList.map(t => {
        if (t.code == key) {
          t.fileList = t.fileList.filter(item => item.id != row.id)

          // 如果为空 改变状态值
          if (t.fileList.length <= 0) {
            t.state = 0
          }
        }
      })
      this.ruleForm.doc[key] = this.ruleForm.doc[key].filter(item => item.id != row.id)

    },

    // 在线预览
    handlePreviewDoc({ id, fileUrl, fileName }) {
      this.fileObj.id = id
      this.fileObj.name = fileName
      this.fileUrl = process.env.VUE_APP_BASE_API + fileUrl
      this.pdfscale = 1
      this.perviewFile = true
      this.pageNum = 1
    },

    // 获取文书填报的数据
    async getDocData() {
      // 这个接口请求回来的字段是不带 new_ 的  请求的是在线编辑数据
      let res = await getAllDocData(this.$route.query.id)
      for (let key2 in res.data) {
        if (res.data[key2]) {
          // 处理赔补偿文书状态
          this.documentList.map((t) => {
            if (t.code.replace('new_', '') == key2) {
              t.state = 1;
            }
          });
        }
      }
    },

    //  获取初始化数据
    async getData() {
      this.loading = true
      let { data } = await detailTReportClaimInfo(this.$route.query.id)
      // 之前是公司id 24-07-04 换成部门id
      this.currentCompanyId = data.orgId
      // 避免doc为null
      data.doc = data.doc || this.ruleForm.doc
      this.ruleForm = data

      // 是否逃逸 isEscape 1-是 0-否
      // 默认是缴费
      this.ruleForm.compensationMethod = this.ruleForm.compensationMethod || '1'

      this.ruleForm.compensationMethodChild = this.ruleForm.compensationMethodChild || '1'

      this.setLossesInfoData()







      if (data.doc) {
        let doc = data.doc

        this.documentList.map(t => {

          if (t.code == 'lpqd' || t.label == "路赔清单") {
            return
          }

          // 如果有该文书  就改变状态
          if (doc[t.code] && doc[t.code].length > 0) {
            t.state = 1;
            t.fileList = doc[t.code]

            // 用来发请求的数据
          } else {
            t.fileList = []
          }
        })



      }

      // 这个接口请求回来的字段是不带 new_ 的  请求的是在线编辑数据
      let res = await getAllDocData(this.$route.query.id)
      for (let key2 in res.data) {
        if (res.data[key2]) {
          // 处理赔补偿文书状态
          this.documentList.map((t) => {
            if (t.code.replace('new_', '') == key2) {
              t.state = 1;
            }
          });
        }
      }
      this.getLawEnforcementAgency(this.ruleForm.orgId)
      await this.getRoadInfo()
      if (this.ruleForm.jfzd && this.ruleForm.jfdd) {
        this.currentLawEnforcementAgency = this.ruleForm.jfzd + this.ruleForm.jfdd
      }
      // 缴费信息
      this.ruleForm.paymentCodeList = this.ruleForm.paymentCodeList || []
      if (this.ruleForm.paymentCodeList && this.ruleForm.paymentCodeList.length > 0) {
        this.ruleForm.paymentCodeList.forEach((item) => {
          if (item.invoicePhotoList && item.invoicePhotoList.length > 0) {
            item.invoicePhotoList[0].url = process.env.VUE_APP_BASE_API + item.invoicePhotoList[0].fileUrl
          } else {
            item.invoicePhotoList = []
          }
        })
      }
      // 处理成布尔值  方便选择框选
      this.ruleForm.paymentCodeList?.map(t => {
        t.status = t.status == 1 ? true : false
      })
      this.loading = false

    },

    //底部合计2
    getSummaries2(param) {
      const { columns, data, row } = param;
      if (!data || !columns) {
        return
      }
      const sums = {};
      columns?.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '合计（元）';
          return;
        }
        const values = data?.map(item => Number(item[column.property]));
        if (column.label == "小计（元）") {
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return prev + curr;
              } else {
                return prev;
              }
            }, 0);
            // sums[index] += ' kg';
          } else {
            // sums[index] = 'N/A';
          }
        }
      });
      return sums;
    },

    //底部合计
    getSummaries(param) {
      const { columns, data } = param;
      if (!data || !columns) {
        return
      }
      const sums = {};
      columns?.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '合计（元）';
          return;
        }
        const values = data?.map(item => Number(item[column.property]));
        if (column.label == "小计（元）") {
          if (!values.every(value => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              const value = Number(curr);
              if (!isNaN(value)) {
                return prev + curr;
              } else {
                return prev;
              }
            }, 0);
            // sums[index] += ' kg';
          } else {
            // sums[index] = 'N/A';
          }
        }
      });
      return sums;
    },
    async handleDC() {
      this.downloadGet(
        `/roadProducts/tReportClaimInfo/exportLossesInfo/${this.$route.query.id}`,
        `路产损失清单_${new Date().getTime()}.xlsx`
      );
    },

    // 模版下载
    async handleDownload() {
      let docCode = ''
      switch (Number(this.ruleForm.isRecover)) {
        case 0:
          docCode = this.currentDocList.filter(t => t.code != 'lpqd').map(t => t.code).join(',')
          break;
        case 1:
          docCode = this.currentDocList.filter(t => t.code != 'lpqd').map(t => t.code).join(',')
          break;

        default:
          break;
      }

      // console.log(docCode);

      this.downloadGet(
        `/roadProducts/roadDoc/download/template/cover,home_page,directory,${docCode}`,
        `文书模版.zip`
      );
    },

    // 文书下载
    downloadDoc(item, name) {
      axios({
        method: "get",
        headers: { Authorization: "Bearer " + getToken() },
        url:
          process.env.VUE_APP_BASE_API +
          `/roadProducts/roadDoc/downloadDoc/${this.$route.query.id}/${item}`,
      }).then((res) => {
        console.log(res);
        let arr = res.headers["content-disposition"].split(".")[1];
        let arr1 = arr.split(";")[0];
        downloadGet(
          `/roadProducts/roadDoc/downloadDoc/${this.$route.query.id}/${item}`,
          name + "." + arr1
        );

      });
      // }
    },

    // 附件下载
    downloadFn() {
      this.downloadGet(`/roadProducts/attach/download/count/${this.fileObj.id}`, this.fileObj.name);
    },

    // 滚动翻页
    handleScroll(e) {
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


  },
};
</script>


<style lang="scss" scoped>
.compensation_method_tabs ::v-deep .el-tabs__nav-scroll {
  display: flex;
  justify-content: center;
}

// 在线编辑弹窗样式
.process_orders_dialog ::v-deep .el-dialog__body {
  padding: 15px 35px;
  border-top: 1px solid #ccc;
  box-sizing: border-box;
}

.process_orders_dialog ::v-deep .el-form-item {
  margin-bottom: 15px;

}

.push_notifications_btn {
  position: fixed;
  right: 20px;
  top: 105px;
  z-index: 999;
}

/* 表格样式 */
.el_table {
  width: 100%;
  border-collapse: collapse;
  font-family: Arial, sans-serif;
  border-collapse: collapse;
  /* 合并单元格边框 */
  border: 1px solid #E4E4E4;
  /* 设置边框样式和颜色 */

  /* 内容居中样式 */
  .center {
    text-align: center;
  }


  /* 表头样式 */
  th {
    padding: 14px;
    text-align: center;
    font-weight: bold;
    border-bottom: 1px solid #ebeef5;
    background-color: #f5f7fa;
  }

  td {
    padding: 14px;
  }
}



.completion_view {
  padding: 15px;
  background-color: #ecf0f4;
  min-height: 100vh;



  .card {
    background: #ffffff;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    margin-bottom: 15px;
    padding-bottom: 15px;
    font-size: 14px;

    .doc_label {
      .required {
        position: relative;

        &::before {
          display: inline-block;
          content: '*';
          position: absolute;
          right: -9px;
          top: -2px;
          color: red;
          font-size: 22px;
        }
      }
    }

    .title {
      font-size: 14px;
      font-weight: bold;
      margin-bottom: 20px;
      min-width: 88px;
      max-width: 150px;
      height: 32px;
      background: #fdeae3;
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
        background: #ff7800;
        border-radius: 1px;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
      }
    }

  }
}
</style>