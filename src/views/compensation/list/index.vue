<!-- 赔补偿列表 -->
<!-- 赔补偿列表 -->
<template>
  <div class="app-container">
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="路赔信息" name="lpxx"></el-tab-pane>
      <el-tab-pane label="路赔月报" v-if="isShowMonthReport" name="lpyb"></el-tab-pane>
    </el-tabs>
    <!-- 路赔信息展示 -->
    <div v-show="activeName == 'lpxx'">
      <div class="params">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
          <el-row style="width: 100%;">
            <el-col :span="3">
              <el-form-item label="" prop="companyDesc">
                <el-input v-model="formInline.businessId" clearable placeholder="请输入工单编号"> </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="companyId">
                <el-select clearable v-model="formInline.companyId" placeholder="请选择单位名称" @change="companyChange">
                  <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="orgId">
                <el-cascader v-model="formInline.orgId" placeholder="请选择部门名称" popper-class="cascader" ref="cascader"
                  :key="cascaderKey" :options="DWList" @change="deptChange"
                  :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="accidentRoadId">
                <el-select v-model="formInline.accidentRoadId" placeholder="请选择路线名称">
                  <el-option v-for="(item, index) in roadList" :key="index" :label="item.roadDesc" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="6">
              <el-form-item label="" prop="reviewStatus">
                <el-select v-model="formInline.reviewStatus" placeholder="请选择审核状态" clearable>
                  <el-option v-for="item in auditList" :key="item.id" :label="item.label" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col> -->

            <el-col :span="3">

              <el-form-item label="" prop="completeStatus">
                <el-select v-model="formInline.completeStatus" placeholder="请选择办结情况" clearable>
                  <el-option v-for="item in concludeList" :key="item.id" :label="item.label" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3">

              <el-form-item label="" prop="completeStatus">
                <el-select v-model="formInline.payoutStatus" placeholder="请选择缴费情况" clearable>
                  <el-option v-for="item in payList" :key="item.id" :label="item.label" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3">

              <el-form-item label="" prop="completeStatus">
                <el-select v-model="formInline.acceptanceStatus" placeholder="请选择验收情况" clearable>
                  <el-option v-for="item in checkList" :key="item.id" :label="item.label" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="3">
              <el-form-item label="" prop="completeStatus">
                <el-select v-model="formInline.isMaintainSystem" placeholder="请选择是否推送养护" clearable>
                  <el-option v-for="item in conserveList" :key="item.id" :label="item.label" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col> -->
            <el-col :span="3">
              <el-form-item label="" prop="completeStatus">
                <el-select v-model="formInline.submitEnforcementDept" placeholder="请选择是否推送执法局" clearable>
                  <el-option v-for="item in conserveList" :key="item.id" :label="item.label" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>


            <el-col :span="3">
              <el-form-item label="" prop="status">
                <el-select @change="changeStatus" v-model="formInline.status" placeholder="请选择工单状态" clearable>
                  <el-option v-for="item in dict.type.lp_status" :key="item.value" :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="status">
                <el-select @change="changeStatus" v-model="formInline.compensationMethod" placeholder="请选择赔偿方式"
                  clearable>
                  <el-option v-for="item in payStatusList" :key="item.value" :label="item.label" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="status">
                <el-select @change="changeStatus" v-model="formInline.accidentType" placeholder="请选择事故类型" clearable>
                  <el-option v-for="item in dict.type.accident_Type" :key="item.value" :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>




            <!-- <el-col :span="4">

              <el-form-item label="" prop="companyDesc">
                <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择年份" @change="yearChange">
                </el-date-picker>
              </el-form-item>
            </el-col>

            <el-col :span="4">
              <el-form-item label="" prop="companyDesc">
                <el-select v-model="month" placeholder="请选择月份" clearable>
                  <el-option v-for="item in monthList" :key="item.id" :label="item.month" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col> -->
            <el-col :span="12">
              <el-form-item label="发生时间" prop="xcdate">
                <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>

                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" style="width: 150px;margin-right: 8px;"
                  v-model="xcdate[0]" type="datetime" placeholder="开始日期">
                </el-date-picker>
                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" style="width: 150px;margin-right: 8px;"
                  v-model="xcdate[1]" type="datetime" placeholder="结束日期">
                </el-date-picker>

              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="桩号区间" prop="startLocationK">
                <el-row style="width:400px;">
                  <el-col :span="12">
                    <el-input placeholder="公里" v-model="formInline.startLocationK">
                      <template slot="prepend">K</template>
                    </el-input>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="" prop="startLocationM">
                      <el-input placeholder="米" v-model="formInline.startLocationM">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form-item>

              <el-form-item label="至" prop="endLocationK">
                <el-row style="width:400px;">
                  <el-col :span="12">
                    <el-input placeholder="公里" v-model="formInline.endLocationK">
                      <template slot="prepend">K</template>
                    </el-input>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="" prop="endLocationM">
                      <el-input placeholder="米" v-model="formInline.endLocationM">
                        <template slot="prepend">+</template>
                      </el-input>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <!-- 查询 -->
        <el-form :inline="true" style="width: 200px;text-align: center;">
          <el-form-item>
            <el-button type="primary" @click="handleQuery">查询</el-button>
          </el-form-item>
          <el-form-item>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div style="margin-bottom: 20px">
        <el-button @click="toPages({}, null)" type="primary"
          v-hasPermi="['compensation:tReportClaimInfo']">添加</el-button>
        <el-button @click="handleDelete(deleteList)" type="primary" v-hasPermi="['compensation:delete']">删除</el-button>
        <el-button @click="exportList" type="primary">导出</el-button>
        <el-button type="primary" @click="$router.back()" v-if="anaysis">返回</el-button>
      </div>

      <!-- 下方填报说明 -->
      <div class="write-tip" style="margin-bottom: 15px">
        <div class="tip-div">填报说明:</div>
        <p class="tip-p">1、各单位对于发生的路赔事件，应实时录入系统</p>
        <p class="tip-p">2、各单位按照路产发生事件，按次录入信息，录入完成后需及时审核上报</p>
        <P class="tip-p">3、如果当下“进入办结”，在办结后，及时点击[进入办结]后，进行办结信息录入；</P>
        <P class="tip-p">4、办结后，数据不可修改，如需修改，需联系上级单位进行处理；</P>
        <P class="tip-p">5、系统会按月生成月报，各单位需及时审核确认月报信息。</P>
      </div>

      <!-- 表格数据 -->
      <div style="width: 100%;">
        <vxe-grid highlight-hover-row stripe border max-height="750" @page-change="handlePageChange"
          :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas" showFooter
          :footerMethod="footerMethod" @checkbox-change="checkboxChange" @checkbox-all="selectAllCheckboxChange"
          class="mytable-scrollbar">

          <template #businessStatusDesc="{ row }">
            <el-tag :color="statusColorArr[row.status]" style="border: none;" effect="dark">{{
              row.statusDesc }}</el-tag>
          </template>
          <template #mark="{ row }">
            <div>K{{ row.accidentLocationKm }}+{{ row.accidentLocationM }}</div>
          </template>
          <template #isEscape="{ row }">
            <div style="padding: 3px 20px;border-radius: 5px;display: inline-block;color: #fff;"
              :style="{ backgroundColor: row.isEscape == 1 ? '#d9001b' : '#f59a23' }">{{ row.isEscape == 1 ? '逃逸' : '路赔'
              }}</div>
          </template>

          <template #compensationMethod="{ row }">
            <div v-if="row.compensationMethod == 1" style="color: #19ba54;">
              缴费
            </div>
            <div v-else-if="row.compensationMethod == 2" style="color: #f5a71e;">
              自行恢复
            </div>
            <div v-else-if="row.compensationMethod == 3" style="color: #f22c2c;">
              缴费及自行恢复
            </div>
            <div v-else-if="row.compensationMethod == 4">
              --
            </div>
          </template>





          <!-- 办结 -->
          <template #completeStatus="{ row }" :title="row.completeStatusDesc">


            <!-- 赔偿方式为缴费及自行恢复 -->
            <div v-if="row.compensationMethod == 3 && row.isEscape != 1">
              <!-- 办结状态 0-未办结、1-已办结、2-已审核、3-待改正 -->
              <div :style="{ color: [1, 2].includes(Number(row.completeStatus)) ? 'green' : 'red' }"
                v-if="[1, 2].includes(Number(row.completeStatus))"
                :title="'缴费：' + (row.completeStatus == 1 ? '待审核' : '已审核')">已办结</div>
              <div :style="{ color: [1, 2].includes(Number(row.completeStatus)) ? 'green' : 'red' }" v-else>未办结</div>

              <div :style="{ color: [1, 2].includes(Number(row.completeStatus1)) ? 'green' : 'red' }"
                v-if="[1, 2].includes(Number(row.completeStatus1))"
                :title="'自行恢复：' + (row.completeStatus1 == 1 ? '待审核' : '已审核')">已办结
              </div>
              <div :style="{ color: [1, 2].includes(Number(row.completeStatus1)) ? 'green' : 'red' }" v-else>未办结</div>
            </div>

            <div v-else>
              <div :style="{ color: [1, 2].includes(Number(row.completeStatus)) ? 'green' : 'red' }"
                v-if="[1, 2].includes(Number(row.completeStatus))" :title="row.completeStatus == 1 ? '待审核' : '已审核'">已办结
              </div>
              <div :style="{ color: [1, 2].includes(Number(row.completeStatus)) ? 'green' : 'red' }" v-else>未办结</div>
            </div>

          </template>
          <!-- 验收 -->
          <template #acceptanceStatus="{ row }">

            <!-- 如果没有上传恢复通知单 就不需要验收  -->
            <div v-if="row.isAcceptance == 0">
              -
            </div>
            <div v-else>
              <!-- 赔偿方式为缴费及自行恢复 -->
              <div v-if="row.compensationMethod == 3 && row.isEscape != 1">
                <!-- 状态 0-未办结、1-已办结、2-已审核、3-待改正 -->
                <div :style="{ color: [1, 2, '1', '2'].includes(row.acceptanceStatus) ? 'green' : 'red' }"
                  v-if="[1, 2, '1', '2'].includes(row.acceptanceStatus)"
                  :title="'缴费：' + (row.acceptanceStatus == 1 ? '待审核' : '已审核')">
                  已验收</div>
                <!-- 未验收 没有标题 -->
                <div :style="{ color: [1, 2, '1', '2'].includes(row.acceptanceStatus) ? 'green' : 'red' }" v-else>未验收
                </div>

                <!-- 状态 0-未办结、1-已办结、2-已审核、3-待改正 -->
                <div :style="{ color: [1, 2, '1', '2'].includes(row.acceptanceStatus1) ? 'green' : 'red' }"
                  v-if="[1, 2, '1', '2'].includes(row.acceptanceStatus1)"
                  :title="'自行恢复：' + (row.acceptanceStatus1 == 1 ? '待审核' : '已审核')">
                  已验收</div>
                <div :style="{ color: [1, 2, '1', '2'].includes(row.acceptanceStatus1) ? 'green' : 'red' }" v-else>未验收
                </div>
              </div>

              <div v-else>
                <div :style="{ color: [1, 2, '1', '2'].includes(row.acceptanceStatus) ? 'green' : 'red' }"
                  v-if="[1, 2, '1', '2'].includes(row.acceptanceStatus)"
                  :title="(row.acceptanceStatus == 1 ? '待审核' : '已审核')">
                  已验收</div>
                <!-- 未验收 没有标题 -->
                <div :style="{ color: [1, 2, '1', '2'].includes(row.acceptanceStatus) ? 'green' : 'red' }" v-else>未验收
                </div>
              </div>
            </div>
          </template>

          <!-- 赔付 -->
          <template #payoutStatus="{ row }">
            <!-- 办结状态 0-未办结、1-已办结、2-已审核、3-待改正 -->
            <span :style="{ color: [1, 2, '1', '2'].includes(row.payoutStatus) ? 'green' : 'red' }"
              :title="row.payoutStatus == 1 ? '待审核' : '已审核'"
              v-if="[1, 2, '1', '2'].includes(row.payoutStatus) && row.compensationMethod != 2">
              已赔付</span>
            <!-- 未赔付 没有标题 -->
            <span :style="{ color: [1, 2, '1', '2'].includes(row.payoutStatus) ? 'green' : 'red' }" v-else>{{
              row.compensationMethod == 2 ? '-' : '未赔付' }} </span>
          </template>


          <template #option="{ row }">
            <el-row>

              <el-col :span="6">
                <span
                  :style="{ color: isAdmin || (row.compensationMethod != 3 && row.completeStatus != 2) || (row.compensationMethod == 3 && (row.completeStatus != 2 && row.completeStatus1 != 2)) ? '#1d8abb' : undefined }"
                  @click="toPages(row, true)" class="click-sapn" v-hasPermi="['compensation:list:edit']">完善</span>
              </el-col>



              <el-col :span="6">
                <span @click="toCompletionPages(row)" :style="{ color: row.isCompletion ? '#1d8abb' : undefined }"
                  class="click-sapn" v-hasPermi="['compensation:fileUpload']">办结</span>
              </el-col>

              <el-col :span="6">
                <span @click="toPaymentView(row)" :style="{ color: row.isPayment ? '#1d8abb' : undefined }"
                  class="click-sapn">缴费</span>
              </el-col>

              <!-- <el-col :span="6">
                <span @click="toAcceptanceView(row)" :style="{ color: row.isAcceptanceBtn ? '#1d8abb' : undefined }"
                  class="click-sapn">{{ (row.compensationMethod != 2 && row.constructionStatus != 2) ? '推送养护' : '验收' }} </span>
              </el-col> -->
              <el-col :span="6">
                <span @click="toAcceptanceView(row)" :style="{ color: row.isAcceptanceBtn ? '#1d8abb' : undefined }"
                  class="click-sapn">验收</span>
              </el-col>

              <el-col :span="6">
                <span @click="handleAuditDetail(row, true)" class="click-sapn" style="color: #1d8abb;">查看</span>
              </el-col>

              <el-col :span="6" v-hasPermi="['compensation:list:auditing']">
                <span
                  :style="{ color: (row.completeStatus == 1) || (row.completeStatus1 == 1) || (row.payoutStatus == 1) || (row.payoutStatus1 == 1) || (row.acceptanceStatus == 1) || (row.acceptanceStatus1 == 1) ? '#1d8abb' : undefined }"
                  class="click-sapn" @click="handleAuditDetail(row)">审核</span>
              </el-col>

              <el-col :span="12" v-hasPermi="['compensation:submit']">
                <span @click="showLegalDialog(row)" class="click-sapn"
                  :style="{ color: row.submitLegalDept == 1 || row.status == 4 ? undefined : '#1d8abb' }">提交法务</span>
              </el-col>
              <el-col :span="6" v-if="row.status != 0 && row.status != 1" v-hasPermi="['compensation:list:fallback']">
                <span @click="returnRow(row)" class="click-sapn" style="color:#1d8abb">回退</span>
              </el-col>
              <el-col :span="6" v-if="row.status == 0 && (row.amountModifyStatus == 0 || row.amountModifyStatus == 3 ||  row.amountModifyStatus == 2)">
                <span @click="changeMoney(row)" class="click-sapn" style="color:#1d8abb">修改金额</span>
              </el-col>
              <el-col :span="6" v-if="row.amountModifyStatus == 1" v-hasPermi="['compensation:list:auditMoney']">
                <span @click="enterAuditMoney(row)" class="click-sapn" style="color:#1d8abb">金额审核</span>
              </el-col>
            </el-row>
          </template>

        </vxe-grid>

        <el-dialog v-loading="legalLoading" class="process_orders_dialog" :visible.sync="LegalDialog" size="full"
          width="40%" :title="'提交法务文件上传'" top="20vh">

          <el-row>
            <UploadFile :keyId="'new_fw'" :objParams="{ replaceBtn: true, newStyleClass: true }" :atmLimit="999"
              :filesList="currentDoc.new_fw" @returnRes="_returnRes" @returnResDel="_returnResDel">
              <div class="attach_btn">
                上传附件
              </div>
            </UploadFile>

          </el-row>

          <div class="btn-group" style="display: flex;justify-content: center;margin-top: 100px;">
            <el-button @click="LegalDialog = false">取消</el-button>
            <el-button type="primary" @click="submitLegal">提交</el-button>
          </div>


        </el-dialog>


      </div>

    </div>
    <!-- 路赔月报展示 -->
    <div v-if="activeName == 'lpyb'">
      <MonthReport></MonthReport>
    </div>
    <el-dialog title="修改费用" :visible.sync="changeMoneydialog" width="30%">
      <el-form :model="moneyBody">
        <el-row>
          <el-col :span="24">
            <el-form-item label="修改费用">
              <el-input placeholder="" v-model="moneyBody.applyClaimAmount"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="修改原因">
              <el-input placeholder="" v-model="moneyBody.applyReason"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="超时证明材料" prop="name">
              <UploadFile :attachName="'overTime'" :objParams="{ replaceBtn: true, newStyleClass: true }"
                :atmLimit="999" :filesList="moneyBody.applySubmitAttachList" @returnRes="_returnOverRes"
                @returnResDel="_returnOverResDel">
                <div class="attach_btn">
                  上传附件
                </div>
              </UploadFile>
            </el-form-item>
          </el-col>
          <el-col>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <!-- <el-button type="danger" v-if="isAdmin" @click="deleteOver">删除</el-button> -->
        <el-button @click="changeMoneydialog = false">取 消</el-button>
        <el-button type="primary" @click="confirmChangeMoney">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { edittReportAccident, detailTReportClaimInfo } from "@/api/roadProducts/tReportAccidentInfo";
import { removeWorkOrder, getRoadClaimInfo, getRoadClaimTotal, chaangeMoneyApply } from "@/api/compensation/anaysis.js";
import { getDeptListByUser, workOrderFallback, getDepartmentTree, getMainRoadInfoList } from '@/api/common.js'
import MonthReport from './MonthReport.vue'
import moment from 'moment'
import UploadFile from "@/components/upload/uploadFile";
export default {
  components: { MonthReport, UploadFile },
  dicts: ['lp_status', 'accident_Type'],
  name: 'List',
  watch: {
    // '$route.query': {
    //   handler(n) {
    //     // 分析页跳转
    //     if(n.anaysis){
    //        this.anaysis = n.anaysis
    //       //  清空上一次查询参数
    //       this.formInline.accidentType = null
    //       this.formInline.completeStatus = null
    //       this.formInline.statusList = null
    //       this.formInline.companyId = null
    //       this.formInline.timeType = null
    //       this.formInline.beginTime = null
    //       this.formInline.endTime = null
    //       // 重新赋值
    //         // 赔补偿事故类型参数
    //     if(n.accidentType){
    //       this.formInline.accidentType = n.accidentType
    //     }
    //     // 已办结参数
    //     if(n.completeStatus){
    //       this.formInline.completeStatus = Number(n.completeStatus)
    //     }
    //       // this.$set(this.formInline, 'statusList', [n.status])
    //       this.formInline.statusList = [n.status] ||undefined
    //       this.formInline.companyId = Number(n.companyId) || undefined
    //       this.formInline.timeType = n.timeType || undefined
    //       this.formInline.beginTime = n.startTime || undefined
    //       this.formInline.endTime = n.endTime || undefined
    //       !this.table.loading && this.getData()
    //     }else{
    //       this.anaysis = null
    //     }
    //     // 我的工作跳转
    //     if ((!n.statusList && !n.createBy && !n.startTime) || this.$route.name != 'List'||this.anaysis) {
    //       return
    //     }
    //     this.formInline.statusList = n.statusList ? n.statusList.split(',') : undefined
    //     this.formInline.createBy = n.createBy || undefined
    //     this.formInline.optReturn = n.optReturn || undefined
    //     this.formInline.beginTime = n.startTime || undefined
    //     this.formInline.endTime = n.endTime || undefined

    //     this.isMyView = true

    //     // 如果已经发送请求了 就不需要再发一次
    //     !this.table.loading && this.getData()

    //   },
    //   immediate: true
    // }
    '$route.query': {
      handler(n, o) {
        if (!n.userId) this.formInline.userId = null
        if (n.timeType) this.formInline.timeType = n.timeType
        if (!n.userId) this.formInline.userId = null
        if (n.anaysis) {
          this.anaysis = n.anaysis
        } else {
          this.anaysis = null
        }
      },
      immediate: true
    }
  },
  data() {
    const that = this
    return {
      changeMoneydialog: false,
      moneyBody: {
        id: null,
        applyClaimAmount: null,
        applyReason: null,
        applySubmitAttachIds: null,
        applySubmitAttachList: [],

      },
      xcdate: [],
      LegalDialog: false,
      legalLoading: false,
      currentId: null,
      currentDoc: {
        new_fw: []
      },
      fromRouterName: '',
      flag: false,
      anaysis: 0,
      statusColorArr: ['#FFC656', '#EE2626', '', '#E78911', '#33B388'],
      // 判断是否是 我的工作 跳过来调查询方法
      isMyView: false,
      // 本页面用的工单状态
      workOrderStatus: null,
      isShowMonthReport: false,

      monthList: [
        {
          month: '1月',
          id: '01'
        },
        {
          month: '2月',
          id: '02'
        },
        {
          month: '3月',
          id: '03'
        },
        {
          month: '4月',
          id: '04'
        },
        {
          month: '5月',
          id: '05'
        },
        {
          month: '6月',
          id: '06'
        },
        {
          month: '7月',
          id: '07'
        },
        {
          month: '8月',
          id: '08'
        },
        {
          month: '9月',
          id: '09'
        },
        {
          month: '10月',
          id: '10'
        },
        {
          month: '11月',
          id: '11'
        },
        {
          month: '12月',
          id: '12'
        },
      ],
      payStatusList: [
        {
          label: '缴费',
          value: 1
        },
        {
          label: '自行恢复',
          value: 2
        },
        {
          label: '缴费及自行恢复',
          value: 3
        },
      ],
      workStatusList: [
        {
          label: '待完善',
          code: 0,
        },
        {
          label: '待改正',
          code: 1,
        },
        {
          label: '待审核',
          code: 3,
        },
        {
          label: '已完结',
          code: 4,
        },
        {
          label: '未完结',
          code: 2,
        },
      ],

      // 存放复选框选中数据的id
      deleteList: [],
      // 导航栏
      activeName: 'lpxx',
      footerData: [
        ['', '合计', '数量', '', '', '', '', '', '', '', '', '', '', '万元']
      ],
      formInline: {
        companyId: null,
        orgId: null,
        accidentRoadId: null,
        reviewStatus: null,
        completeStatus: null,
        timeType: null,
        statDateStr: null,
        statusList: null,
        accidentType: null,
        createBy: undefined,
        optReturn: undefined,
        beginTime: undefined,
        endTime: undefined,
        timeType: "MONTH"
      },
      // 月份
      month: null,
      // 年份
      year: moment(new Date()).format('yyyy'),
      // 限制月份选择器
      pickerOptions: {
        disabledDate(time) {
          if (that.year) {
            const currentYear = new Date(that.year).getFullYear();
            const selectedYear = time.getFullYear();
            return selectedYear !== currentYear; // 只能选择当前年份的月份
          }
        }
      },
      // 表格配置
      table: {
        loading: true,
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
        { type: 'checkbox', width: 50, align: "center", fixed: "left", showOverflow: true },
        { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", showOverflow: true },
        {
          title: "单位名称",
          field: "companyDesc",
          align: "center",
          width: 150,
          fixed: "left",
          showOverflow: true
        },
        {
          title: "部门名称",
          field: "orgDesc",
          align: "center",
          fixed: "left",
          width: 150,
          showOverflow: true
        },
        {
          title: "路线名称",
          field: "accidentRoad",
          align: "center",
          width: 120,
          showOverflow: true
        },
        {
          title: "发生时间",
          field: "accidentTime",
          align: "center",
          width: 140,
          showOverflow: true
        },
        {
          title: "桩号",
          slots: { default: "mark" },
          align: "center",
          width: 80,
          showOverflow: true
        },
        {
          title: "事件定性",
          slots: { default: "isEscape" },
          align: "center",
          width: 140,
          showOverflow: true
        },
        {
          title: "赔偿方式",
          slots: { default: "compensationMethod" },
          align: "center",
          width: 140,
          showOverflow: true
        },
        {
          title: "事件描述",
          field: "accidentDesc",
          align: "center",
          width: 340,
          showOverflow: true
        },
        {
          title: "路产损失总金额(元)",
          field: "claimAmount",
          align: "center",
          width: 120,
          showOverflow: true
        },
        {
          title: "应收金额(元)",
          field: "receivableAmount",
          align: "center",
          width: 120,
          showOverflow: true
        },
        {
          title: "实收金额(元)",
          field: "receivedAmount",
          align: "center",
          width: 120,
          showOverflow: true
        },
        {
          title: "未收金额(元)",
          field: "unreceivedAmount",
          align: "center",
          width: 120,
          showOverflow: true
        },
        {
          title: "审核时长",
          field: "approvalTime",
          align: "center",
          width: 120,
          showOverflow: true
        },
        {
          title: "办结情况",
          slots: { default: "completeStatus" },
          align: "center",
          width: 120,
          showOverflow: true
        },



        {
          title: "赔付情况",
          slots: { default: "payoutStatus" },
          align: "center",
          width: 120,
          showOverflow: true
        },

        {
          title: "路产恢复情况",
          slots: { default: "acceptanceStatus" },
          align: "center",
          width: 120,
          showOverflow: true
        },

        {
          title: "工单状态",
          field: "businessStatusDesc",
          slots: { default: "businessStatusDesc" },
          align: "center",
          fixed: "right",
          width: 120,
          showOverflow: true
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
          fixed: "right",
          width: 200,
          showOverflow: true
        },
      ],
      deplist: [],
      // 部门列表
      DWList: [],
      cascaderKey: 0,
      // 审核列表
      auditList: [{
        id: 0,
        label: '未审核'
      },
      {
        id: 1,
        label: '已审核'
      }
      ],
      // 办结列表
      concludeList: [{
        id: 0,
        label: '未办结'
      },
      {
        id: 1,
        label: '已办结'
      }],
      conserveList: [
        {
          id: 0,
          label: '未推送'
        },
        {
          id: 1,
          label: '已推送'
        }
      ],
      // 缴费列表
      payList: [{
        id: 0,
        label: '未缴费'
      },
      {
        id: 1,
        label: '已缴费'
      }],
      checkList: [
        {
          id: 0,
          label: '未验收'
        },
        {
          id: 1,
          label: '已验收'
        }
      ],
      // 路段列表
      roadList: [],
      isAdmin: false,
    };
  },
  mounted() {
    this.getParams()
    this.isShowMonthReport = false

    this.$store.getters.permissions.map(t => {
      if (t == 'compensation:list:monthReport' || t == '*') {
        this.isShowMonthReport = true
      }

      if (t == '*' || this.$store.getters.userInfo.admin) {
        this.isAdmin = true
      }

    })
    // 从 我的工作  跳转过来
    // if (this.$route.query.statusList) {
    //   this.formInline.statusList = this.$route.query.statusList
    // }
    this.flag = true
    this.getData();
    getDeptListByUser().then(
      res => {
        this.deplist = res.data
      }
    )
  },
  beforeRouteEnter(to, from, next) {
    next((vn) => {
      vn.fromRouterName = from.name
      console.log(vn.fromRouterName);
    })
  },
  activated() {
    this.getParams()
    if (!this.flag) {
      !this.table.loading && this.getData();
    }
  },
  methods: {
    // 修改金额审核
    enterAuditMoney(row){
         this.$router.push({
          path: '/compensationManagement/details',
          query: {
            id: row.businessId,
            type: 'info',
            changeMoney:true
          }
        })
    },
    // 修改金额确定
    async confirmChangeMoney() {
      if (this.moneyBody.applySubmitAttachList && this.moneyBody.applySubmitAttachList.length > 0) {
        let arr = this.moneyBody.applySubmitAttachList.map(i => i.attachId)
        this.moneyBody.applySubmitAttachIds = arr.join(',')
      }
      await chaangeMoneyApply({ ...this.moneyBody }).then(res => {
        this.$message.success("填报成功")
        this.changeMoneydialog = false
      }).catch((reason) => {
        this.$message.console.error("填报失败");
        this.changeMoneydialog = false
      })
      this.moneyBody = {
        id: null,
        applyClaimAmount: null,
        applyReason: null,
        applySubmitAttachIds: null,
        applySubmitAttachList: [],

      }
      this.getData()
    },
    // 修改金额
    changeMoney(e) {
      this.moneyBody.id = e.id
      this.changeMoneydialog = true
    },
    // 附件上传
    _returnOverRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
      };
      this.moneyBody.applySubmitAttachList.push(obj);

    },
    // 附件删除
    _returnOverResDel(items) {
      const obj = {
        name: items.name,
        attachId: items.attachId
      };
      this.moneyBody.applySubmitAttachList = this.moneyBody.applySubmitAttachList.filter(t => t.attachId != obj.attachId)
    },

    // 回退工单
    returnRow(row) {
      this.$confirm(`此操作将回退工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写回退原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "回退原因不能为空";
              }
            },
          })
            .then(({ value }) => {
              workOrderFallback({ rId: row.id, returnReason: value, businessType: "LP" }).then((res) => {
                this.getData();
                this.$message({
                  message: "已回退",
                  type: "success",
                });
              });
            })
        })
    },
    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
        fileName: row.fileName,
        id: row.id,
        createTime: row.createTime,
        rid: row.rid
      };
      this.currentDoc.new_fw.push(obj);
    },
    _returnResDel(row) {
      this.currentDoc.new_fw = this.currentDoc.new_fw.filter(item => item.id != row.id)
    },

    async showLegalDialog(row) {
      if (row.submitLegalDept == 1 || row.status == 4) {
        return
      }

      this.LegalDialog = true
      this.legalLoading = true
      this.LegalList = []
      this.currentDoc = {
        new_fw: []
      }
      this.currentId = row.id

      let { data } = await detailTReportClaimInfo(row.id)
      this.legalLoading = false
      if (data.doc) {
        data.doc.new_fw = data.doc.new_fw || []
        data.doc.new_fw.map(t => {
          t.name = t.fileName
        })
        this.currentDoc = data.doc
      }


    },

    // 提交法务按钮
    submitLegal(row) {
      if (this.currentDoc.new_fw.length == 0) {
        this.$message.warning('请上传附件')
        return
      }
      let params = {
        id: this.currentId,
        submitLegalDept: 1,
        doc: this.currentDoc
      }
      this.legalLoading = true
      try {
        edittReportAccident(params).then(res => {
          if (res.code == 200) {
            this.legalLoading = false
            this.LegalDialog = false
            this.$message.success('已提交')
            this.getData()
            return
          }
          this.legalLoading = false
        })
      } catch (error) {
        this.legalLoading = false
        this.$message.error(error)
      }

    },

    getParams() {
      if (Object.keys(this.$route.query).length > 0) {
        const filteredObj = Object.entries(this.formInline).reduce((acc, [key, value]) => {
          if (value !== undefined && value !== null) {
            acc[key] = value;
          }
          return acc;
        }, {});
        if (this.$route.query.isStatistics) {
          this.$route.query.isStatistics = Boolean(this.$route.query.isStatistics)
        }
        if (this.$route.query.completeStatus) {
          this.$route.query.completeStatus = Number(this.$route.query.completeStatus)
        }
        if (this.$route.query.companyId) {
          this.$route.query.companyId = Number(this.$route.query.companyId)
          this.companyChange(this.$route.query.companyId)
        }
        if (this.$route.query.timeType == 'CUSTOM') {
          this.year = null
        }
        this.formInline = { ...filteredObj, ...this.$route.query, statusList: this.$route.query?.statusList?.split(',') || [this.$route.query.status] }
      }

    },
    // 工单状态改变
    changeStatus(v) {
      if (!v) {
        this.formInline.statusList = undefined
        return
      }

      this.formInline.statusList = [v]

    },
    yearChange() {
      this.month = null
    },
    footerMethod() {
      // 接收二维数组
      return this.footerData
    },
    // 跳转审核页面

    // 导航栏改变
    handleClick(tab, e) {
      this.activeName = tab.name
    },
    //删除按钮操作
    handleDelete(data) {
      if (data.length == 0) {
        this.$message({
          message: '未选中要删除的数据',
          type: 'warning'
        });
        return
      }
      this.$confirm(`此操作将删除工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写删除原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "删除原因不能为空";
              }
            },
          })
            .then(({ value }) => {

              removeWorkOrder({ ids: data, reason: value, }).then((res) => {
                this.getData();
                this.$message({
                  message: "已删除",
                  type: "success",
                });
              });
            })
        })
    },
    // 公司选择
    async companyChange(e) {
      if (!e) {
        this.formInline.companyId = undefined
        this.formInline.orgId = undefined
        this.DWList = []
        return
      }
      const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
    },
    // 部门改变
    deptChange(e) {
      getMainRoadInfoList({ orgId: e }).then(res => {
        this.roadList = res.rows
      })
    },
    handleQuery() {
      this.table.page.currentPage = 1
      this.getData()
    },
    // 导出列表数据
    exportList() {
      if (this.xcdate.length > 0 && this.xcdate[1] && !this.xcdate[0]) {
        this.$message.warning('请选择开始时间')
        return
      }

      if (this.xcdate.length > 0 && this.xcdate[0] && !this.xcdate[1]) {
        this.$message.warning('请选择结束时间')
        return
      }
      // if (this.month) {
      //   this.formInline.timeType = 'MONTH'
      //   this.formInline.statDateStr = (this.year || moment(new Date()).format('yyyy')) + '-' + this.month
      // } else if (this.year) {
      //   this.formInline.timeType = 'YEAR'
      //   this.formInline.statDateStr = this.year
      // } else {
      //   this.formInline.timeType = null
      //   this.formInline.statDateStr = null
      // }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
        xcdate: this.xcdate,
        // statusList: this.formInline.statusList || this.formInline.statusList == 0 ? [this.formInline.statusList] : null

      };
      if (param.xcdate?.length > 0) {

        param.beginTime = param.xcdate[0] ? moment(param.xcdate[0]).format("YYYY-MM-DD HH:mm:ss") : undefined;
        param.endTime = param.xcdate[1] ? moment(param.xcdate[1]).format("YYYY-MM-DD HH:mm:ss") : undefined;
      }
      // times版本已经舍弃 statusList
      if (param.statusList && param.statusList.length > 0) {
        param.status = param.statusList.join(',')
      }
      delete param.statusList
      this.download('/roadProducts/tReportClaimInfo/queryExport', {
        ...param
      }, `路产赔偿信息.xlsx`)
    },
    toPages(data = {}, type) {
      if (!this.isAdmin && data && (data.completeStatus == 2 || data.completeStatus1 == 2)) {
        return
      }
      this.$router.push({
        path: "/compensationManagement/tReportClaimInfo",
        query: {
          id: data.businessId,
          type,
        },
      });
    },
    // 文书填报
    toFileUpPages(data) {
      let isOldDocument = true
      if (data.createTime) {
        let oldDate = new Date('2024-05-06 00:00:00').getTime()
        let newDate = new Date(data.createTime).getTime()
        isOldDocument = newDate <= oldDate ? true : false
      }

      let url = isOldDocument ? '/compensationManagement/oldFileUpload' : 'compensationFileUpload'
      this.$router.push({
        path: url,
        query: {
          id: data.businessId,
        },
      });
    },

    // 详情页(审核、查看)
    handleAuditDetail(row, flag = false) {
      if (flag || (row.completeStatus == 1) || (row.completeStatus1 == 1) || (row.payoutStatus == 1) || (row.payoutStatus1 == 1) || (row.acceptanceStatus == 1) || (row.acceptanceStatus1 == 1)) {
        this.$router.push({
          path: '/compensationManagement/details',
          query: {
            id: row.businessId,
            type: flag ? 'info' : ''
          }
        })
      }

    },

    toCompletionPages(data) {

      if (!data.isCompletion) {
        return
      }
      this.$router.push({
        path: '/compensationManagement/completionView',
        query: {
          id: data.businessId,
        }
      })
    },
    // 缴费页面
    toPaymentView(data) {
      if (!data.isPayment) {
        return
      }
      let path = data.isEscape == 1 ? '/compensationManagement/escapePayment' : '/compensationManagement/paymentView'
      this.$router.push({
        path,
        query: {
          id: data.businessId,
        }
      })
    },
    // 验收页面
    toAcceptanceView(data) {

      // 办结之后才能进
      if (!data.isAcceptanceBtn) {
        return
      }
      this.$router.push({
        path: '/compensationManagement/acceptanceView',
        query: {
          id: data.businessId,
        }
      })
    },


    handleDetail(data) {
      this.$router.push({
        path: "compensationDetails",
        query: {
          id: data.businessId,
        },
      });
    },
    resetForm(formName) {
      this.formInline = {
        companyId: null,
        orgId: null,
        accidentRoadId: null,
        reviewStatus: null,
        completeStatus: null,
        timeType: null,
        statDateStr: null,
        // statusList: null,
        status: null,
        timeType: "MONTH"
      }
      this.workOrderStatus = null
      // this.year = null
      // this.mongth = null
      this.xcdate = []
      this.getData()
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {
      if (this.xcdate.length > 0 && this.xcdate[1] && !this.xcdate[0]) {
        this.$message.warning('请选择开始时间')
        return
      }

      if (this.xcdate.length > 0 && this.xcdate[0] && !this.xcdate[1]) {
        this.$message.warning('请选择结束时间')
        return
      }
      this.table.loading = true;
      // // 如果不是从 我的工作-回退业务 进来的(请求完第一次之后就不需要用从 我的工作页面带过来的数据)
      // if (!this.isMyView && this.$route.query.beginTime && !this.anaysis) {
      //   this.formInline.timeType = null
      //   this.formInline.statDateStr = null
      //   this.formInline.beginTime = undefined
      //   this.formInline.endTime = undefined
      //   this.formInline.statusList = undefined
      // }
      // if (this.month) {
      //   this.formInline.timeType = 'MONTH'
      //   this.formInline.statDateStr = (this.year || moment(new Date()).format('yyyy')) + '-' + this.month
      // } else if (this.year) {
      //   this.formInline.timeType = 'YEAR'
      //   this.formInline.statDateStr = this.year
      // } else {
      //   this.formInline.timeType = null
      //   this.formInline.statDateStr = null
      // }

      // // 如果是从 我的工作-回退业务 进来的
      // if (this.formInline.beginTime) {
      //   // 就把时间类型改成自定义的
      //   this.formInline.timeType = 'CUSTOM'
      //   this.formInline.statDateStr = undefined
      // }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
        xcdate: this.xcdate,
        // statusList: this.formInline.statusList || this.formInline.statusList == 0 ? [this.formInline.statusList] : null
      };
      if (param.xcdate?.length > 0) {

        param.beginTime = param.xcdate[0] ? moment(param.xcdate[0]).format("YYYY-MM-DD HH:mm:ss") : undefined;
        param.endTime = param.xcdate[1] ? moment(param.xcdate[1]).format("YYYY-MM-DD HH:mm:ss") : undefined;
      }

      // times版本已经舍弃 statusList
      if (param.statusList && param.statusList.length > 0) {
        param.status = param.statusList.join(',')
      }
      delete param.statusList

      const res = await getRoadClaimInfo(param);
      this.table.datas = res.rows;

      this.table.datas.map(t => {

        t.isCompletion = false
        t.isPayment = false
        t.isAcceptanceBtn = false
        // 审核按钮是否高亮
        t.toExamine = false
        // 是否可以办结 办结状态 0-未办结、1-已办结、2-已审核、3-待改正
        // if ((t.compensationMethod != 3 && [0, 3].includes(Number(t.completeStatus))) || (t.compensationMethod == 3 && ([0, 3].includes(Number(t.completeStatus)) || [0, 3].includes(Number(t.completeStatus1))))) {
        //   t.isCompletion = true
        // }



        // 是否可以缴费
        // if ((t.isEscape != 1 && t.compensationMethod != 3 && t.completeStatus == 2 && [0, 3].includes(Number(t.payoutStatus))) || (t.isEscape != 1 && t.compensationMethod == 3 && t.completeStatus == 2 && t.completeStatus1 == 2 && ([0, 3].includes(Number(t.payoutStatus)) || [0, 3].includes(Number(t.payoutStatus1))))) {
        //   t.isPayment = true
        // }





        // 是否可以验收
        // if ((t.compensationMethod != 3 && t.completeStatus == 2 && [0, 3].includes(Number(t.acceptanceStatus))) || (t.compensationMethod == 3 && t.completeStatus == 2 && t.completeStatus1 == 2 && ([0, 3].includes(Number(t.acceptanceStatus)) || [0, 3].includes(Number(t.acceptanceStatus1))))) {
        //   t.isAcceptanceBtn = true

        // }



        if (t.compensationMethod == 3 && t.isEscape != 1) {
          // 是否可以办结
          if ([0, 3].includes(Number(t.completeStatus)) || [0, 3].includes(Number(t.completeStatus1))) {
            t.isCompletion = true
          }

          // 是否可以缴费
          if (t.completeStatus == 2 && t.completeStatus1 == 2 && ([0, 3].includes(Number(t.payoutStatus)) || [0, 3].includes(Number(t.payoutStatus1)))) {
            t.isPayment = true
          }

          // 是否可以验收
          // if (t.completeStatus == 2 && t.completeStatus1 == 2 && ([0, 3].includes(Number(t.acceptanceStatus)) || [0, 3].includes(Number(t.acceptanceStatus1)))) {
          //   t.isAcceptanceBtn = true
          // }
          if (([0, 3].includes(Number(t.acceptanceStatus)) || [0, 3].includes(Number(t.acceptanceStatus1)))) {
            t.isAcceptanceBtn = true
          }

          // 是否可以审核
          if ((t.completeStatus == 1 || t.completeStatus1 == 1) || ((t.completeStatus == 2 && t.completeStatus1 == 2 && t.payoutStatus == 1)) || (t.completeStatus == 2 && t.completeStatus1 == 2 && (t.acceptanceStatus == 1 || t.acceptanceStatus1 == 1))) {
            t.toExamine = true
          }


        } else {
          // 不是【缴费及自行恢复】：未办结和待改正状态下可以进入办结   
          if ([0, 3].includes(Number(t.completeStatus))) {
            t.isCompletion = true
          }

          if (t.compensationMethod != 2 && t.completeStatus == 2 && [0, 3].includes(Number(t.payoutStatus))) {
            t.isPayment = true
          }

          // 是否可以验收
          // if (t.completeStatus == 2 && [0, 3].includes(Number(t.acceptanceStatus))) {
          //   t.isAcceptanceBtn = true
          // }
          if ([0, 3].includes(Number(t.acceptanceStatus))) {
            t.isAcceptanceBtn = true
          }


          // 是否可以审核
          if (t.completeStatus == 1 || (t.completeStatus == 2 && t.payoutStatus == 1) || (t.completeStatus == 2 && t.acceptanceStatus == 1)) {
            t.toExamine = true
          }

        }




        if (t.isAcceptance == 0) {
          t.isAcceptanceBtn = false
        }





      })

      this.table.page.total = res.total;
      // 合计
      const sum = await getRoadClaimTotal(param)

      this.footerData[0][3] = sum.data.totalCnt + '起事件'
      this.footerData[0][10] = sum.data.totalAmt
      this.footerData[0][11] = sum.data.ysTotalAmt
      this.footerData[0][12] = sum.data.ssTotalAmt
      this.footerData[0][13] = sum.data.wsTotalAmt
      this.table.loading = false;

      this.isMyView = false
      this.flag = false

    },
    // 回退方法
    handleFallback(data) {

      this.$confirm(`此操作将回退${data.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写回退原因?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValidator: (value) => {
              if (!value) {
                return '回退原因不能为空'
              }
            }
          }).then(({ value }) => {
            workOrderFallback({ businessId: data.businessId, returnReason: value, businessType: 'LP', rId: data.id }).then((res) => {
              this.getData()
              this.$message({
                message: '已回退',
                type: 'success'
              });
            })

          }).catch(() => {

          });


        })
        .catch(() => { });


    },
    // 复选框选中方法
    checkboxChange(e) {
      if (e.checked) {
        this.deleteList.push(e.row.id)
      } else {
        this.deleteList = this.deleteList.filter(item => item != e.row.id)
      }
      console.log(this.deleteList);
    },
    // 复选框全选方法
    selectAllCheckboxChange(e) {
      if (e.checked) {
        this.deleteList = []
        e.records.map((item) => {
          this.deleteList.push(item.id)
        })
      } else {
        this.deleteList = []
      }
    }
  },
  computed: {
  }
};
</script>


<style lang="scss" scoped>
.attach_btn {
  width: 88px;
  height: 32px;
  line-height: 2;
  color: #2F7EF5;
  border-radius: 2px 2px 2px 2px;
  border: 1px solid #2F7EF5;
}

::v-deep .vxe-table--render-default .col--last.col--ellipsis:not(.col--active)>.vxe-cell {
  overflow: visible !important;
}

.params {
  display: flex;
}

.app-container {
  background-color: #fff;

  .click-sapn {
    // color: #3783F5;
    cursor: pointer;
    color: #b3b3b3;
    font-weight: 800;
  }

  .btn-group {
    display: flex;
    justify-content: space-between;
    flex-wrap: nowrap;
  }

  .write-tip {
    width: 100%;
    padding: 10px;
    background-color: #FFF1F0;
    margin-top: 20px;
    color: #e01313;
    font-weight: 700;

    .tip-p {
      margin: 3px 10px;
    }
  }
}
</style>
<style>
.cascader .el-cascader-panel .el-radio {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
  visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}
</style>
