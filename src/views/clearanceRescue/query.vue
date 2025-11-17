<!-- 清障服务查询 -->
<template>
  <div class="app-container">

    <el-tabs v-hasPermi="['clearanceRescue:query:monthReport']" v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="清障信息" name="qzlb"></el-tab-pane>
      <el-tab-pane label="清障月报" name="qzyb"></el-tab-pane>
      <el-tab-pane label="清障救援明细" name="qzmx"></el-tab-pane>
      <!-- <el-tab-pane label="清障统计" name="qzrb"></el-tab-pane> -->
    </el-tabs>

    <div v-show="activeName == 'qzlb'">
      <div class="params">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
          <el-form-item label="" prop="workNumber">
            <el-input v-model="formInline.workNumber" placeholder="请输入工单编号" clearable />
          </el-form-item>
          <el-form-item label="" prop="companyId">
            <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司" @change="companyChange">
              <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="" prop="orgId">
            <el-cascader placeholder="请选择部门名称" v-model="formInline.orgId" popper-class="cascader" ref="cascader"
              :key="cascaderKey" :options="DWList" @change="deptChange"
              :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
          </el-form-item>

          <el-form-item label="" prop="clearanceType">
            <el-select v-model="formInline.clearanceType" clearable placeholder="请选择清障类型">
              <el-option v-for="item in qzlxTypeList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="" prop="clearanceType">
            <el-select v-model="formInline.rescueType" clearable placeholder="请选择救援类型">
              <el-option v-for="item in qzlxRescueList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="" prop="roadId">
            <el-select v-model="formInline.roadId" placeholder="请选择路线名称" clearable>
              <el-option v-for="item in roadList" :key="item.id" :label="item.roadDesc" :value="item.id">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="" prop="sourceId">
            <el-select v-model="formInline.sourceType" clearable placeholder="请选择信息来源">
              <el-option v-for="item in dict.type.source_type" :key="item.value" :label="item.label" :value="item.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="" prop="status">
            <el-select v-model="formInline.status" clearable placeholder="请选择工单状态">
              <el-option v-for="item in statusList" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue
                "></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="" prop="isEmptyDriving">
            <el-select v-model="formInline.isEmptyDriving" clearable placeholder="是否空驶">
              <el-option v-for="item in isEmptyList" :key="item.id" :label="item.label" :value="item.val"></el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="" prop="isChargeFees">
            <el-select v-model="formInline.isChargeFees" clearable placeholder="是否收取费用">
              <el-option v-for="item in isChargeFeesList" :key="item.id" :label="item.label"
                :value="item.val"></el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item label="" prop="wreckerNumber">
            <el-input v-model="formInline.wreckerNumber" placeholder="请输入清障车牌号" clearable />
          </el-form-item>
          <el-form-item label="" prop="clearingVehicle">
            <el-input v-model="formInline.clearingVehicle" placeholder="请输入被清车号" clearable />
          </el-form-item>
          <el-form-item label="">
            <el-select v-model="formInline.isArrivalRateDisplay" clearable placeholder="是否过滤到达率统计">
              <el-option v-for="item in isOverList" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="">
            <el-select v-model="formInline.isDepartureRateDisplay" clearable placeholder="是否过滤出发率统计">
              <el-option v-for="item in isOverList" :key="item.value" :label="item.label" :value="item.value"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="">
            <el-select v-model="formInline.isShowJtDsh" clearable placeholder="是否过滤超时审核">
              <el-option v-for="item in isAuditList" :key="item.value" :label="item.label"
                :value="item.value"></el-option>
            </el-select>
          </el-form-item>





          <el-form-item label="桩号区间" prop="startLocationK">
            <el-row style="width:300px;">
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
            <el-row style="width:275px;">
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


          <!-- <el-form-item label="清障出车时间" prop="">
            <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
            <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
            <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>

            <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
              format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;"
              v-model="formInline.departureBeginTime" type="datetime" placeholder="开始日期">
            </el-date-picker>
            <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
              format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;" v-model="formInline.departureEndTime"
              type="datetime" placeholder="结束日期">
            </el-date-picker>

          </el-form-item> -->

          <el-form-item label="创建时间" prop="">

            <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
              style="width: 150px;margin-right: 8px;" v-model="formInline.beginTime" type="datetime" placeholder="开始日期">
            </el-date-picker>
            <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
              style="width: 150px;margin-right: 8px;" v-model="formInline.endTime" type="datetime" placeholder="结束日期">
            </el-date-picker>

          </el-form-item>

          <el-form-item label="" prop="isMendData">

            <el-select v-model="formInline.isMendData" clearable placeholder="是否补录">
              <el-option v-for="item in mendList" :key="item.val" :label="item.label" :value="item.val
                "></el-option>
            </el-select>

          </el-form-item>






          <el-row style="width: 50%;margin-bottom: 10px;">


            <!-- <el-col :span="3">
              <el-button type="primary" @click="addNew" v-hasPermi="['clearanceRescue:query:add']">添加</el-button>
            </el-col> -->
            <el-col :span="3" v-if="$store.state.user.userInfo.admin">
              <el-button type="primary" @click="handleDelete(deleteList)"
                v-hasPermi="['clearanceRescue:query:remove']">删除</el-button>
            </el-col>
            <el-col :span="3">
              <el-button type="primary" @click="exportDoc" v-hasPermi="['clearanceRescue:query:export']">导出</el-button>
            </el-col>
            <el-col :span="3">
              <el-button type="primary" @click="$router.back()" v-if="analsis">返回</el-button>
            </el-col>
          </el-row>
        </el-form>
        <!-- 查询 -->
        <el-form :inline="true" style="width: 160px;text-align: center;flex-shrink: 0;">
          <el-form-item>
            <el-button type="primary" @click="getData">查询</el-button>
          </el-form-item>
          <el-form-item>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <!-- 表格数据 -->
      <div>
        <!-- showFooter :footerMethod="footerMethod" -->
        <vxe-grid ref="table" @checkbox-change="checkboxChange" @checkbox-all="selectAllCheckboxChange"
          highlight-hover-row stripe border max-height="700" :loading="table.loading" :columns="columns"
          :data="table.datas" class="mytable-scrollbar">
          <template #zh="{ row }">
            K{{ row.locationKm ? + row.locationKm : '' }}{{ row.locationM ? '+' + row.locationM : '' }}
          </template>
          <template #checkbox="{ row }" v-if="$store.state.user.userInfo.admin">
            <input style="cursor: pointer;border-color: #ccc;" @change="checkboxChange($event, row)" type="checkbox"
              v-model="row._XID" />
          </template>

          <template #clearanceTypeDesc="{ row }">
            <div class="qzlx_type" :class="'qzlx_type' + row.clearanceType">{{ row.clearanceTypeDesc }}</div>
          </template>

          <template #rescueTypeDesc="{ row }">
            <div>{{ row.rescueTypeDesc }}{{ row.isDelayedRescue == '1' ? '-延后' : '' }}</div>
          </template>
          <template #departureDate="{ row }">
            <div>{{ row.rescueType == 1 ? row.departureDate : row.yksTime }}</div>
          </template>
          <template #auditTime="{ row }">
            <div>{{ row.status == 6 ? Math.ceil((new Date(row.approvalTime).getTime() - new
              Date(row.approvalSubmitTime).getTime()) / 1000 / 60) + '分钟' : '-' }}</div>
          </template>
          <template #rescuedWreckerNumber="{ row }">
            <div v-for="(item, index) in row.rescueVehicleList" :key="index">
              {{ item.rescuedWreckerNumber }}
            </div>
          </template>
          <template #sumConsumeTime="{ row }">
            <span>
              {{ row.rescueType == 1 ? timeToMinutes(row.endWorkTime, row.inWorkTime) : timeToMinutes(row.endWorkTime,
                row.yddTime) }}
              <!-- {{ row.sumConsumeTime ? row.sumConsumeTime  : '0' }} -->
            </span>
          </template>
          <template #option="{ row }">
            <el-row>

              <!-- <el-col :span="8" v-if="row.status == '4' && row.isMendData == 0">
                <el-button @click="toSupplementary(row.id)" type="text">补录</el-button>
              </el-col> -->

              <el-col :span="8">
                <el-button type="text" @click="handleDetail(row, 'info')">查看</el-button>
              </el-col>
              <el-col :span="8">
                <el-button v-if="[6].includes(Number(row.status))" type="text" @click="handlePrint(row)">打印</el-button>
              </el-col>


              <el-col :span="8" v-if="row.status == '6' && row.rescueType != 3">
                <el-button type="text" @click="handleFallback(row)"
                  v-hasPermi="['clearanceRescue:query:return']">回退</el-button>
              </el-col>

              <el-col :span="8" v-if="[0, 1, 2, 3, 4, 7,].includes(Number(row.status)) && row.rescueType != 3">
                <el-button type="text" @click="handleEdit(row)">修改</el-button>
              </el-col>
              <el-col :span="8" v-if="[0].includes(Number(row.status)) && row.rescueType != 3">
                <el-button type="text" @click="toDel(row)" v-hasPermi="['clearanceRescue:query:cancel']">取消</el-button>
              </el-col>


              <!-- 清障中队 副中队审核 -->
              <el-col :span="8" v-if="row.status == '5'">
                <!-- <el-button v-hasrole="['qz_zz', 'qz_fzz']" v-hasPermi="['clearanceRescue:query:approval']" type="text" -->
                <el-button v-hasPermi="['clearanceRescue:query:approval']" type="text"
                  @click="handleDetail(row, 'edit')">审核</el-button>
              </el-col>

              <!-- 大队长审核 -->
              <el-col :span="8" v-if="row.status == '13'">
                <!-- <el-button v-hasrole="['ddz_qz']" v-hasPermi="['clearanceRescue:query:approval']" type="text" -->
                <el-button v-hasPermi="['clearanceRescue:query:approval']" type="text"
                  @click="handleDetail(row, 'edit')">审核</el-button>
              </el-col>

              <!-- 延后救援审核 -->
              <el-col :span="8" v-if="row.status == '10'">
                <el-button v-hasPermi="['clearanceRescue:query:delayedRescue']" type="text"
                  @click="handleDetail(row, 'edit')">延后救援审核</el-button>
              </el-col>


              <el-col :span="8"
                v-if="row.status == '6' && row.rescueType == 1 && row.clearanceRescueInvoice && row.clearanceRescueInvoice.status == 0 && Number(row.qzfwfTotal) > 0">
                <el-button type="text" @click="handleInvoicing(row)"
                  v-hasPermi="['clearanceRescue:query:payment']">开票</el-button>
              </el-col>

              <el-col :span="8"
                v-if="(row.status == '6' || row.status == '5') && row.isChargeFees == 2 && Number(row.qzfwfTotal) > 0">
                <el-button type="text" @click="handleUpdateFree(row)">更新费用</el-button>
              </el-col>
              <el-col :span="8" v-if="row.isOver && (row.status == '6' || row.status == 6) && row.rescueType != 3">
                <el-button @click="toOverTime(row)" type="text">到达超时</el-button>
              </el-col>
              <el-col :span="8" v-if="row.isStart && (row.status == '6' || row.status == 6) && row.rescueType != 3">
                <el-button @click="toStartTime(row)" type="text">出发超时</el-button>
              </el-col>
              <el-col :span="8"
                v-if="(row.arrivalReviewStatus == 1 || row.departureReviewStatus == 1 || row.mendDataReviewStatus == 1) && isJtSh">
                <el-button @click="handleDetail(row, 'overTimeAudit')" type="text">超时审核</el-button>
              </el-col>
              <el-col :span="8"
                v-if="row.isMendData == 1 && (row.status == '6' || row.status == 6) && (!row.mendDataReviewStatus || row.mendDataReviewStatus == 3)">
                <el-button @click="toRecord(row)" type="text">补录材料</el-button>
              </el-col>
              <el-col :span="8" v-if="row.hfStatus != 1 && row.status == '6'">
                <el-button @click="toEdit(row, 'hf')" type="text">回访</el-button>
              </el-col>
              <el-col :span="8" v-if="row.appealStatus == 1">
                <el-button @click="toEdit(row, 'yy')" type="text">异议回复</el-button>
              </el-col>
              <el-col :span="8" v-if="row.updateTimeStatus == 1">
                <el-button @click="openChangeDialog(row)" type="text">时间修改</el-button>
              </el-col>
            </el-row>
          </template>

          <template #status="{ row }">
            <el-tag :color="statusColorArr[row.status]" style="border: none;" effect="dark">{{ row.statusName
            }}</el-tag>
          </template>
          <!-- 清障车信息 -->
          <template #wreckerNumber="{ row }">
            {{ row.driver }}-{{ row.wreckerNumber }}
            <!-- {{ row.clearanceVehicleList.map(t => t.driverName + '-' + t.licensePlate).join('') }} -->
          </template>
          <!-- 是否收取费用 -->
          <template #free="{ row }">

            <p v-for="t in row.rescueCostList" :key="t.id + t.carOwnerPlate">
              <span v-if="t.carOwnerPlate">
                {{ t.carOwnerPlate }}:{{ t.isChargeFees == 1 ? '是' : t.isChargeFees == 2 ? '否' : '-' }}
              </span>
            </p>

            <p v-if="!row.rescueCostList || row.rescueCostList.length == 0">-</p>
          </template>

          <!-- 是否补录 -->
          <template #isMendData="{ row }">
            {{ row.isMendData == 0 ? '否' : row.isMendData == 1 ? '是' : '-' }}
          </template>
          <template #change="{ row }">
            <el-switch v-if="(row.status == 6 || row.status == 5) && (row.rescueType ==1  || row.rescueType == 2)" v-model="row.updateTimeStatus" :active-value="1" :inactive-value="0"
              @change="(val) => switchChange(val, row)">
            </el-switch>
          </template>
        </vxe-grid>
        <VxePager align="left" background :loading="table.loading" :current-page="table.page.currentPage"
          :page-size="table.page.pageSize" :total="table.page.total"
          :layouts="['Sizes', 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Total']" @page-change="handlePageChange">
        </VxePager>

        <!-- 发票弹窗 -->
        <el-dialog :title="'新增发票'" width="550px" :visible.sync="dialogFormVisible">

          <div style="display: flex;justify-content: flex-end">
            <el-button type="primary" size="mini" @click="addInvoiceFn">添加</el-button>
          </div>

          <el-form ref="formList" :model="formList" label-width="120px">

            <div
              style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);padding: 20px 15px; margin-top: 15px;position: relative;"
              v-for="(form, index) in formList.childList" :key="form.fpId">

              <div v-if="formList.childList.length != 1" class="del_invoice"
                style="position: absolute;right: 8px;top: 8px;cursor: pointer;">
                <i class="el-icon-close" @click="delInvoice(form)"></i>
              </div>

              <el-form-item label="被清障车牌号" :prop="'childList.' + index + '.bRescueLicensePlate'" :rules="[
                {
                  required: true,
                  message: '被清障车牌号不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-select v-model="form.bRescueLicensePlate" placeholder="请选择车牌号">
                  <el-option v-for="item in bRescueLicensePlateList" :key="item" :label="item" :value="item">
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="发票号" :prop="'childList.' + index + '.invoiceNum'" :rules="[
                {
                  required: true,
                  message: '发票号不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input v-model="form.invoiceNum" placeholder="请输入发票号"></el-input>
              </el-form-item>
              <el-form-item label="开票时间" :prop="'childList.' + index + '.invoiceTime'" :rules="[
                {
                  required: true,
                  message: '开票时间不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-date-picker v-model="form.invoiceTime" type="datetime" placeholder="请选择开票时间"
                  value-format="yyyy-MM-dd HH:mm" />
              </el-form-item>
              <el-form-item label="发票金额" :prop="'childList.' + index + '.invoiceAmount'" :rules="[
                {
                  required: true,
                  message: '发票金额不能为空',
                  trigger: 'blur',
                },
              ]">
                <el-input v-model="form.invoiceAmount" placeholder="请输入金额"></el-input>
              </el-form-item>

              <el-form-item label="状态" prop="status">
                <el-radio :disabled="form.disabledRadio" v-model="form.status" label="0">未开票</el-radio>
                <el-radio :disabled="form.disabledRadio" v-model="form.status" label="1">已开票</el-radio>
              </el-form-item>

              <el-form-item v-show="form.status == 1" label="发票照片" prop="invoicePic" :rules="rules.invoicePic">
                <upload :isChange="true" :different="form.fpId" v-model="form.invoicePic" :filesList="form.filesList"
                  @returnRes="_returnRes($event)" @returnResDel="_returnResDel($event)" />
              </el-form-item>


              <el-form-item label="备注：" prop="remark">
                <el-input v-model="form.remark" type="textarea" placeholder="请输入" />
              </el-form-item>
            </div>

          </el-form>


          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="handleSave">确 定</el-button>
          </div>
        </el-dialog>
        <!-- 修改费用弹窗 -->
        <el-dialog :title="'修改清障救援费用'" width="750px" :visible.sync="dialogFreeVisible">

          <el-form ref="FreeArr" :model="FreeArr" label-width="140px">


            <div v-for="(item, index) in FreeArr.rescueCostList" :key="index">
              <div class="B_R_title">被救援车辆 | {{ item.carOwnerPlate }}</div>
              <el-form-item label="是否收取费用">
                <el-radio v-model="item.isChargeFees" :label="Number(1)">是</el-radio>
                <el-radio v-model="item.isChargeFees" :label="Number(2)">否</el-radio>
              </el-form-item>
              <el-form-item label="未收取费用原因：" :prop="'rescueCostList[' + index + '].notChargeFeesReason'"
                :rules="{ required: true, message: '请输入未收取费用原因', trigger: 'blur' }" v-if="item.isChargeFees == 2"
                key="notChargeFeesReason">
                <el-input v-model="item.notChargeFeesReason" type="textarea" placeholder="请输入" />
              </el-form-item>
              <el-form-item label="清障救援费用" :prop="'rescueCostList[' + index + '].baseCost'"
                :rules="{ required: true, message: '请输入清障救援费用', trigger: 'blur' }">
                <el-input style="width: 450px;" v-model="item.baseCost" @input="clearFreeChange(index)"><i slot="suffix"
                    style="font-style:normal;margin-right: 10px;">元</i></el-input>
              </el-form-item>
              <el-form-item label="修改金额原因" v-if="item.changeFreeReason" :prop="'rescueCostList[' + index + '].remark'"
                :rules="{ required: true, message: '请输入修改金额原因', trigger: 'blur' }"
                :key="'rescueCostList[' + index + '].remark'">
                <el-input style="width: 450px;" v-model="item.remark" placeholder="请输入修改金额原因"></el-input>
              </el-form-item>
              <el-form-item label="其他救援费用">
                <el-input style="width: 450px;" v-model="item.otherCost" @input="otherCostChange(index)"><i slot="suffix"
                    style="font-style:normal;margin-right: 10px;">元</i></el-input>
              </el-form-item>
              <el-form-item label="当前车辆总计">
                <el-input style="width: 450px;" v-model="item.totalCost" placeholder="自动计算无需填写" disabled><i slot="suffix"
                    style="font-style:normal;margin-right: 10px;">元</i></el-input> (实收金额)
              </el-form-item>
            </div>
            <div>
              <div class="B_R_title" style="width: 44px;">合计</div>
              <el-form-item label="总计(实收金额)">
                <el-input style="width: 450px;" v-model="FreeArr.qzfwf" placeholder="自动计算无需填写" disabled><i slot="suffix"
                    style="font-style:normal;margin-right: 10px;">元</i></el-input> (实收金额)
              </el-form-item>
            </div>
          </el-form>


          <div slot="footer" class="dialog-footer">
            <el-button @click="cancelChangeFree">返回</el-button>
            <el-button type="primary" @click="cofirmChangeFree('FreeArr')">确 定</el-button>
          </div>
        </el-dialog>
        <!-- 到达超时原因弹窗 -->
        <el-dialog title="超时原因" :visible.sync="overTimedialog" width="30%">
          <el-form :model="overTimeObj">
            <el-row>
              <el-col :span="24">
                <el-form-item label="超时原因">
                  <el-input placeholder="" v-model="overTimeObj.arrivalTimoutReason"></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="24">
                <el-form-item label="超时证明材料" prop="name">
                  <uploadfile :attachName="'overTime'" :objParams="{ replaceBtn: true, newStyleClass: true }"
                    :atmLimit="999" :filesList="overTimeObj.arrivalTimoutAttachList" @returnRes="_returnOverRes"
                    @returnResDel="_returnOverResDel">
                    <div class="attach_btn">
                      上传附件
                    </div>
                  </uploadfile>
                </el-form-item>
              </el-col>
              <el-col>

                <div style="padding: 20px 20px 20px 0;"
                  v-if="overTimeObj.arrivalReviewRecordList && overTimeObj.arrivalReviewRecordList.length > 0">
                  <el-table border :data="overTimeObj.arrivalReviewRecordList" style="width: 100%"
                    :header-cell-style="{ 'text-align': 'center' }">
                    <!-- <el-table-column prop="userName" label="审核人员" align="center">
                    </el-table-column> -->
                    <el-table-column prop="processStatus" label="审核状态" align="center">
                    </el-table-column>
                    <el-table-column prop="systemMsg" label="审核意见" align="center">
                    </el-table-column>
                    <el-table-column prop="processTime" label="审核时间" align="center">
                    </el-table-column>
                  </el-table>
                </div>
              </el-col>
            </el-row>
          </el-form>
          <span slot="footer" class="dialog-footer">
            <!-- <el-button type="danger" v-if="isAdmin" @click="deleteOver">删除</el-button> -->
            <el-button @click="overTimedialog = false">取 消</el-button>
            <el-button type="primary" @click="confirmOverTime">确 定</el-button>
          </span>
        </el-dialog>
        <!-- 出发超时原因弹窗 -->
        <el-dialog title="超时原因" :visible.sync="startTimeDialog" width="30%">
          <el-form :model="startTimeObj">
            <el-row>
              <el-col :span="24">
                <el-form-item label="超时原因">
                  <el-input placeholder="" v-model="startTimeObj.departureTimoutReason"></el-input>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row>
              <el-col :span="24">
                <el-form-item label="超时证明材料" prop="name">
                  <uploadfile :attachName="'startTime'" :objParams="{ replaceBtn: true, newStyleClass: true }"
                    :atmLimit="999" :filesList="startTimeObj.departureTimeoutAttachList" @returnRes="_returnOverRes"
                    @returnResDel="_returnOverResDel">
                    <div class="attach_btn">
                      上传附件
                    </div>
                  </uploadfile>
                </el-form-item>
              </el-col>
              <el-col>

                <div style="padding: 20px 20px 20px 0;"
                  v-if="startTimeObj.departureReviewRecordList && startTimeObj.departureReviewRecordList.length > 0">
                  <el-table border :data="startTimeObj.departureReviewRecordList" style="width: 100%"
                    :header-cell-style="{ 'text-align': 'center' }">
                    <!-- <el-table-column prop="userName" label="审核人员" align="center">
                    </el-table-column> -->
                    <el-table-column prop="processStatus" label="审核状态" align="center">
                    </el-table-column>
                    <el-table-column prop="systemMsg" label="审核意见" align="center">
                    </el-table-column>
                    <el-table-column prop="processTime" label="审核时间" align="center">
                    </el-table-column>
                  </el-table>
                </div>
              </el-col>
            </el-row>
          </el-form>
          <span slot="footer" class="dialog-footer">
            <!-- <el-button type="danger" v-if="isAdmin" @click="deleteOver">删除</el-button> -->
            <el-button @click="startTimeDialog = false">取 消</el-button>
            <el-button type="primary" @click="confirmStartTime">确 定</el-button>
          </span>
        </el-dialog>
        <!-- 补录附件弹窗 -->
        <el-dialog title="补录附件" :visible.sync="addRecordDialog" width="30%">
          <el-form :model="mendDataObj">
            <el-row>
              <el-col :span="24">
                <el-form-item label="补录证明材料" prop="name">
                  <uploadfile :attachName="'mend'" :objParams="{ replaceBtn: true, newStyleClass: true }" :atmLimit="999"
                    :filesList="mendDataObj.mendDataAttachList" @returnRes="_returnOverRes"
                    @returnResDel="_returnOverResDel">
                    <div class="attach_btn">
                      上传附件
                    </div>
                  </uploadfile>
                </el-form-item>
              </el-col>

            </el-row>
          </el-form>
          <span slot="footer" class="dialog-footer">
            <!-- <el-button type="danger" v-if="isAdmin" @click="deleteOver">删除</el-button> -->
            <el-button @click="addRecordDialog = false">取 消</el-button>
            <el-button type="primary" @click="confirmRecord">确 定</el-button>
          </span>
        </el-dialog>

        <!-- 时间修改弹窗 -->
        <el-dialog title="时间修改" :visible.sync="ChangeDialog" width="50%">
          <el-form :model="mendDataObj" label-width="150px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="调度时间" prop="name">
                  <el-date-picker v-model="changeObj.schedulingTaskTime" type="datetime"
                    value-format="yyyy-MM-dd HH:mm:ss" placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="changeObj.type == 2">
                <el-form-item label="出车时间" prop="name">
                  <el-date-picker v-model="changeObj.yksTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="changeObj.type == 1">
                <el-form-item label="出车时间" prop="name">
                  <el-date-picker v-model="changeObj.departureDate" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="!changeObj.startEmpty">
                <el-form-item label="到达时间" prop="name">
                  <el-date-picker v-model="changeObj.yddTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="changeObj.type == 2 && !changeObj.startEmpty">
                <el-form-item label="驶离时间" prop="name">
                  <el-date-picker v-model="changeObj.slTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="changeObj.type == 1 && !changeObj.startEmpty && !changeObj.arriveEmpty">
                <el-form-item label="开始作业时间" prop="name">
                  <el-date-picker v-model="changeObj.inWorkTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="changeObj.type == 1 && !changeObj.startEmpty">
                <el-form-item label="作业结束时间" prop="name">
                  <el-date-picker v-model="changeObj.endWorkTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="changeObj.type == 2 && !changeObj.startEmpty">
                <el-form-item label="结束时间" prop="name">
                  <el-date-picker v-model="changeObj.endWorkTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12" v-if="changeObj.type == 1">
                <el-form-item label="收车时间" prop="name">
                  <el-date-picker v-model="changeObj.collectionDate" value-format="yyyy-MM-dd HH:mm:ss" type="datetime"
                    placeholder="选择日期时间">
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <span slot="footer" class="dialog-footer">
            <!-- <el-button type="danger" v-if="isAdmin" @click="deleteOver">删除</el-button> -->
            <el-button @click="ChangeDialog = false">取 消</el-button>
            <el-button type="primary" @click="confirmChangeTime">确 定</el-button>
          </span>
        </el-dialog>
      </div>
      <!--  -->
      <template v-if="isVideoPreview">
        <video-preview :show.sync="isVideoPreview" :videoMap="videoMap"></video-preview>
      </template>

      <el-row style="padding-top: 15px" v-show="isDel">
        <div class="btn-group" style="display: flex; justify-content: center">
          <el-button type="primary" @click="delTabData">删除</el-button>
          <el-button @click="changeTabDelState">取消</el-button>
        </div>
      </el-row>


      <el-dialog class="process_orders_dialog" :visible.sync="detailsDialog" size="full" width="40%" :title="'工单详情页'"
        top="20vh">

        <el-form ref="detailsDialog" :model="detailsDialogData" label-width="auto">

          <div class="details_dialog_head">
            <img src="../../assets/icons/wendang.jpg" alt="">
            <div class="work_order_num">
              工单编号：{{ detailsDialogData.workNumber }}
            </div>

            <div class="status_text" :class="'status_text' + detailsDialogData.status">
              {{ detailsDialogData.statusName }}
            </div>
          </div>


          <div class="info">

            <div class="work_info">
              <div class="item">
                信息来源：{{ detailsDialogData.sourceValue }}
              </div>
              <div class="item">
                单位名称：{{ detailsDialogData.company }}
              </div>
              <div class="item">
                创建时间：{{ detailsDialogData.createTime }}
              </div>
            </div>

            <div class="details_info">
              <el-row style="margin-bottom: 15px;">
                <el-col :span="10">
                  <span style="color:#999;"> 清障位置：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.section }} K{{ detailsDialogData.locationKm }}+{{ detailsDialogData.locationM
                    }}
                  </span>
                </el-col>

                <el-col :span="10">
                  <span style="color: #999;">
                    清障类型：
                  </span>
                  <span
                    style="font-size: 12px; display: inline-block; text-align: center;color: #eee; transform: skew(-20deg);background-color: #222;padding: 0px 8px;">
                    {{ detailsDialogData.clearanceTypeDesc }}
                  </span>
                </el-col>
              </el-row>



              <el-row style="margin-bottom: 15px;">
                <el-col :span="10">
                  <span style="color:#999;"> 报警人信息：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.callPolice }}-{{ detailsDialogData.policePhone }}
                  </span>
                </el-col>
                <el-col :span="10" v-if="detailsDialogData.status != 0">
                  <span style="color:#999;"> 预计等待时间：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.expectWaitTime }}
                  </span>
                </el-col>

                <el-col :span="10" v-else>
                  <span style="color:#999;"> 清障形式：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.rescueTypeDesc }}
                  </span>
                </el-col>

              </el-row>

              <el-row style="margin-bottom: 15px;"
                v-if="detailsDialogData.status == 0 && detailsDialogData.rescueType == 1">
                <el-col :span="10">
                  <span style="color:#999;"> 清障机构：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.thirdPartyOrgName }}
                  </span>
                </el-col>

                <el-col :span="10">
                  <span style="color:#999;"> 联系方式：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.thirdPartyOrgPhone }}
                  </span>
                </el-col>

              </el-row>




              <el-row v-if="detailsDialogData.status == 0">

                <el-row style="margin-bottom: 15px;" v-for="t in detailsDialogData.clearanceVehicleList" :key="t.id">
                  <el-col :span="10">
                    <span style="color:#999;"> 清障人员：</span>
                    <span style="color:#111;">
                      {{ t.clearancePersonList.length > 0 ? t.clearancePersonList.map(p => p.name).join(',') : '' }}
                    </span>
                  </el-col>

                  <el-col :span="10">
                    <span style="color:#999;"> 清障车号：</span>
                    <span style="background: #F2F2FD;border-radius: 2px 2px 2px 2px;color: #2F7EF5;padding: 3px 6px;">
                      {{ t.licensePlate }}
                    </span>
                  </el-col>

                  <el-col :span="4" style="margin-top: 10px;" v-if="detailsDialogData.rescueType == 1">
                    <span style="color:#999;"> 清障司机：</span>
                    <span style="color:#111;">
                      {{ t.driverName }}
                    </span>
                  </el-col>

                </el-row>
              </el-row>

              <el-row style="margin-bottom: 15px;" v-if="detailsDialogData.status == 11">
                <el-col :span="10">
                  <span style="color:#999;"> 情况说明：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.waitReason }}
                  </span>
                </el-col>

              </el-row>

              <el-row style="margin-bottom: 15px;">
                <el-col :span="10">
                  <span style="color:#999;"> 事件描述：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.note }}
                  </span>
                </el-col>

              </el-row>

              <el-row style="margin-bottom: 15px;" v-if="detailsDialogData.status == 8">
                <el-col :span="10">
                  <span style="color:#999;"> 取消原因：</span>
                  <span style="color:#111;">
                    {{ detailsDialogData.cancelReason }}
                  </span>
                </el-col>

              </el-row>


            </div>


            <div class="rescue_Vehicle_info">

              <div class="title">
                被救援车辆信息
              </div>

              <el-row style="margin: 15px 0; " v-for="item in detailsDialogData.rescueVehicleList" :key="item.id">
                <el-col :span="10">
                  <span style="color:#999;"> 被救援人员姓名：</span>
                  <span style="color:#111;">
                    {{ item.rescuedName }}
                  </span>
                </el-col>
                <el-col :span="10">
                  <span style="color:#999;"> 被救援人员电话：</span>
                  <span style="color:#111;">
                    {{ item.rescuedPhone }}
                  </span>
                </el-col>
                <el-col :span="10" style="margin-top: 10px;">
                  <span style="color:#999;"> 被救援车牌号：</span>
                  <span style="background: #F2F2FD;border-radius: 2px 2px 2px 2px;color: #2F7EF5;padding: 3px 6px;">
                    {{ item.rescuedWreckerNumber }}
                  </span>
                </el-col>

              </el-row>


            </div>

          </div>


        </el-form>



        <div class="dialog_footer" style="display: flex;justify-content: center;align-items: center;margin-top: 35px;">
          <el-button @click="detailsDialog = false">关闭</el-button>
        </div>

      </el-dialog>
    </div>
    <div v-if="activeName == 'qzyb'">
      <MonthReport></MonthReport>
    </div>

    <div v-if="activeName == 'qzrb'">
      <Daily></Daily>
    </div>

    <div v-if="activeName == 'qzmx'">
      <ClearDetailed :ClearanceType="clearanceType" :CompanyId="companyId" />
    </div>

  </div>
</template>

<script>
import {
  getClearanceRescueQuery,
  delClearanceRescueList,
  delClearanceRescueList1,
  addInvoice,
  cancelClearanceRescueList,
  editHF,
  getInfo,
  changeReCord,
  uploadOverTime,
  deleteOverTime,
  uploadRecord,
  uploadStartTime,
  updateTime,
  changeTimeSwitch
} from "@/api/clearanceRescue/index.js";
import { mapGetters } from 'vuex';
import {
  getDictList,
  getDeptListByUser,
  workOrderFallback,
  getDepartmentTree,
  getMainRoadInfoList
} from "@/api/common.js";
import { getDicts } from '@/api/system/dict/data'
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import upload from "@/components/upload/upload";
const uploadfile = () => import("@/components/upload/uploadFile");
import ParamsCard from '@/components/ParamsCard';
import moment from 'moment'
import MonthReport from './MonthReport/newMothReport.vue'
// import MonthReport from './MonthReport/index.vue'
import Daily from "./MonthReport/daily.vue";
import ClearDetailed from './MonthReport/clearDetailed.vue'
import { uuid, deepClone } from '@/utils/utils';
export default {

  dicts: ['source_type'],

  components: { VideoPreview, upload, uploadfile, ParamsCard, MonthReport, Daily, ClearDetailed },
  name: 'Query',
  watch: {
    // 'formInline.timeType': {
    //   handler(n, o) {
    //     if (n != 'CUSTOM') {
    //       this.formInline.departureBeginTime = undefined
    //       this.formInline.departureEndTime = undefined
    //     }
    //   },
    //   deep: true
    // },
    '$route.query': {
      handler(n, o) {

        // 我的工作传值
        if (n.jtYsh) this.formInline.params.jtYsh = true
        if (n.jtYth) this.formInline.params.jtYth = true
        // if (n.timeType) this.formInline.timeType = n.timeType
        if (!n.userId) this.formInline.userId = null
        if (n.label) this.activeName = n.label
        if (n.clearanceType) this.clearanceType = n.clearanceType
        if (n.companyId) this.companyId = n.companyId

        if (n.anaysis) {
          this.analsis = n.anaysis
        } else {
          this.analsis = null
        }
      },
      immediate: true
    }
  },
  data() {
    return {
      ChangeDialog: false,//修改时间弹窗
      changeObj: {
        id: null,
        type: null,//为自主救援或者社会救援
        schedulingTaskTime: null,
        yksTime: null,
        departureDate: null,
        yddTime: null,
        slTime: null,
        inWorkTime: null,
        endWorkTime: null,
        collectionDate: null,
        startEmpty: false,//出发空驶
        arriveEmpty: false,//到达空驶
      },//修改时间对象
      isJtSh: false,
      overTimeObj: {
        id: null,
        arrivalTimoutReason: null,
        arrivalTimeoutAttachIds: null,
        arrivalTimoutAttachList: [],
      },//到达超时数据对象
      overTimedialog: false,//到达超时弹窗
      addRecordDialog: false,//补录材料弹窗
      mendDataObj: {
        id: null,
        mendDataAttachIds: null,
        mendDataAttachList: []
      },//补录材料数据对象
      startTimeObj: {
        id: null,
        departureTimeoutAttachIds: null,
        departureTimoutReason: null,
        departureTimeoutAttachList: []
      },//出发超时弹窗
      startTimeDialog: false,//出发超时弹窗

      clearanceType: null,
      companyId: null,
      footerData: [
        ['', '合计', '', '', '', '', '', '', '', '', '', '']
      ],
      // 补录查询条件集合
      mendList: [
        {
          label: '是',
          val: 1
        },
      ],
      activeName: 'qzlb',
      // 详情弹窗
      detailsDialog: false,
      // 详情弹窗数据绑定
      detailsDialogData: {},

      // 清障类型列表
      qzlxTypeList: [],
      fromRouterName: '',
      tableHeight: 500,
      analsis: 0,
      flag: false,
      statusColorArr: ['#FFC656', '#2F7EF5', '#2F7EF5', '#2F7EF5', '#2F7EF5', '#E78911', '#33B388', '#EE2626', '#D0D0D0', '#FF0A1D', '#FFC656', '#2F7EF5', '#2F7EF5', '#2F7EF5', '#2F7EF5', '#E78911', '#33B388', '#EE2626', '#D0D0D0', '#FF0A1D'],
      // 修改费用对象
      FreeArr: {
        workNumber: null,
        isChargeFees: null,
        notChargeFeesReason: null,
        rescueCostList: null,
        qzfwf: null,
        id: null
      },
      // 费用判断数组
      ComfirmfreeArr: [],
      // 修改费用弹窗
      dialogFreeVisible: false,
      // 判断是否是 我的工作 跳过来调查询方法
      isMyView: false,
      qzdate: null,
      // 路段列表
      roadList: [],
      // 部门列表
      DWList: [],
      // 删除的id数组
      deleteList: [],
      cascaderKey: 0,
      //<发票操作>
      // 车牌列表
      bRescueLicensePlateList: [],
      // 是否展示窗口
      dialogFormVisible: false,
      // 发票数据
      formList: {
        childList: [{
          status: "1",
          bRescueLicensePlate: '',
          invoiceNum: '',
          invoiceTime: '',
          invoiceAmount: '',
          remark: '',
          // 单选框是否禁用
          disabledRadio: false,
          fpId: Date.now(),
          imgsList: [],
          filesList: []
        }]
      },
      imgsList: [],
      filesList: [],
      // 用来存储详情
      param: {},
      rules: {
        bRescueLicensePlate: [{ required: true, message: "请输入车牌号", trigger: "blur" }],
        invoiceNum: [{ required: true, message: "请输入发票号", trigger: "blur" }],
        invoiceTime: [{ required: true, message: "请选择开票时间", trigger: "blur" }],
        invoiceAmount: [{ required: true, message: "请输入金额", trigger: "blur" }],
        status: [{ required: true, message: "请选择状态", trigger: "blur" }],
      },
      //<发票操作/>
      // 删除按钮样式切换
      isDel: false,
      isVideoPreview: false,
      videoDate: [],
      videoMap: {},
      formInline: {
        // timeType: 'CUSTOM',
        id: undefined,
        // companyId: "",
        // orgId: "",
        // roadId: "",
        // wreckerNumber: "",
        // clearingVehicle: "",
        // qzdate: "",
        // status: "",
        // isEmptyDriving: "",
        // isChargeFees: "",
        // departureBeginTime: null,
        // departureEndTime: null,
        // createBy: undefined,
        // optReturn: undefined,
        // createBeginTime: undefined,
        // createEndTime: undefined,
        // statusList: [],
        params: {
          jtYsh: false,
          jtYth: false,
        }
      },
      // 是否空驶选择列表
      isEmptyList: [
        {
          id: 0,
          label: '否',
          val: false
        },
        {
          id: 1,
          label: '是',
          val: true
        },
      ],
      // 是否收取费用
      isChargeFeesList: [
        {
          id: 0,
          label: '否',
          val: false
        },
        {
          id: 1,
          label: '是',
          val: true
        },
      ],
      // 清障救援类型
      qzlxRescueList: [
        {
          dictValue: 1,
          dictLabel: '自主救援'
        },
        {
          dictValue: 2,
          dictLabel: '社会救援'
        },
        // {
        //   dictValue: 3,
        //   dictLabel: '救援协会'
        // },
      ],
      // 状态
      status: "",
      //  状态下拉框数据
      statusList: [],
      depList: [],
      stateList: [],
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
            'Home',
            "PrevJump",
            "PrevPage",
            "Number",
            "NextPage",
            "NextJump",
            'End',
            "FullJump",
            "Total",
          ],
          perfect: true,
        },
        datas: [],
      },
      // columns: [
      //   { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
      //   {
      //     title: "单位名称",
      //     field: "company",
      //     align: "center",
      //     fixed: "left",
      //     width: 150,
      //   },
      //   {
      //     title: "部门名称",
      //     field: "orgDesc",
      //     align: "center",
      //     fixed: "left",
      //     width: 120,
      //   },
      //   {
      //     title: "清障类型",
      //     slots: { default: 'clearanceTypeDesc' },
      //     align: "center",
      //     width: 120,
      //   },

      //   // {
      //   //   title: "清障形式",
      //   //   slots: { default: 'rescueTypeDesc' },
      //   //   align: "center",
      //   //   width: 120,
      //   // },

      //   {
      //     title: "清障路段",
      //     field: "section",
      //     align: "center",
      //     width: 200,
      //   },
      //   {
      //     title: "桩号",
      //     slots: { default: "zh" },
      //     align: "center",
      //     width: 120,
      //   },
      //   {
      //     title: "清障人员",
      //     field: "personnel",
      //     align: "center",
      //     width: 180,
      //   },
      //   {
      //     title: "中队联络人",
      //     field: "deptContactName",
      //     align: "center",
      //     width: 180,
      //   },
      //   {
      //     title: "清障车信息",
      //     // field: "wreckerNumber",
      //     slots: { default: 'wreckerNumber' },
      //     align: "center",
      //     width: 160,
      //   },


      //   {
      //     title: "被清理车辆",
      //     slots: { default: "rescuedWreckerNumber" },
      //     // field: "rescuedWreckerNumber",
      //     align: "center",
      //     width: 120,
      //   },

      //   {
      //     title: "工单创建时间",
      //     field: "createTime",
      //     align: "center",
      //     width: 150,
      //   },
      //       {
      //     title: "工单审核时长",
      //        slots: { default: "auditTime" },
      //     // field: "createTime",
      //     align: "center",
      //     width: 150,
      //   },
      //   {
      //     title: "清障出车时间",
      //     // field: "departureDate",
      //     slots: { default: "departureDate" },
      //     align: "center",
      //     width: 150,
      //   },

      //   {
      //     title: "清障用时(分钟)",
      //     // field: "sumConsumeTime",
      //     slots: { default: "sumConsumeTime" },
      //     align: "center",
      //     width: 80,
      //   },
      //   {
      //     title: "清障服务费(元)",
      //     field: "qzfwfTotal",
      //     align: "center",
      //     width: 90,
      //   },
      //   {
      //     title: "是否空驶",
      //     field: "emptyDrivingNodeDesc",
      //     //  field:emptyDrivingNodeDesc,
      //     align: "center",
      //     width: 100,
      //   },
      //   {
      //     title: "是否收取费用",
      //     slots: { default: "free" },
      //     align: "center",
      //     width: 110,
      //   },
      //   {
      //     title: "是否补录",
      //     slots: { default: "isMendData" },
      //     align: "center",
      //     width: 110,
      //   },
      //   {
      //     title: "状态",
      //     field: "statusName",
      //     slots: { default: "status" },
      //     align: "center",
      //     fixed: "right",
      //     width: 120,
      //   },
      //   {
      //     title: "操作",
      //     slots: { default: "option" },
      //     align: "center",
      //     fixed: "right",
      //     width: 200
      //   },
      // ],
      isOverList: [
        {
          label: '否',
          value: 0
        },
        {
          label: '是',
          value: 1
        },
      ],
      isAuditList: [
        {
          label: '否',
          value: '0'
        },
        {
          label: '是',
          value: '1'
        },
      ],
      checkedRows: "",
      isAdmin: false,
    };
  },
  mounted() {
    if (this.$store.state.user.userInfo.admin) {
      this.isJtSh = true
      this.isAdmin = true
      this.columns.unshift({ width: 50, align: "center", fixed: "left", slots: { default: 'checkbox' } })
    }
    if (this.$store.state.user.roles.includes('jt_sh')) this.isJtSh = true



    this.getParams()
    this.tableHeight = window.innerHeight - 290
    this.flag = true
    this.getDptData();
    this.getData();
    this.getstateList();
    getDicts('qzjy_status', { status: 0 }).then(res => {
      this.statusList = res.data
    })

    getDicts('qzjy_qzlx').then(res => {
      this.qzlxTypeList = res.data
    })

  },
  beforeRouteEnter(to, from, next) {
    next((vn) => {
      vn.fromRouterName = from.name
    })
  },
  activated() {
    this.getParams()
    // }
    if (!this.flag) {
      !this.table.loading && this.getData();
    }
    console.log(this.$store.state.user.userInfo.admin);
  },
  methods: {
    async confirmChangeTime() {
      const obj = { ...this.changeObj }
      // 自主救援
      if (obj.type == 1) {
        delete obj.yksTime
        delete obj.slTime
        // 出发空驶
        if (obj.startEmpty) {
          delete obj.yddTime
          delete obj.inWorkTime
          delete obj.endWorkTime
        }
        // 到达空驶
        if (obj.arriveEmpty) {
          delete obj.inWorkTime
        }
      } else {
        delete obj.departureDate
        delete obj.inWorkTime
        delete obj.collectionDate
        if (obj.startEmpty) {
          delete obj.yddTime
          delete obj.slTime
          delete obj.endWorkTime
        }
      }
      delete obj.type
      delete obj.startEmpty
      delete obj.arriveEmpty
      try {
        const res = await updateTime({ ...obj })
        if (res.code == 200) this.$message.success('修改成功')
      } catch (error) {
        this.$message.erroe('修改失败')
      }
      this.changeObj = {
        id: null,
        type: null,//为自主救援或者社会救援
        schedulingTaskTime: null,
        yksTime: null,
        departureDate: null,
        yddTime: null,
        slTime: null,
        inWorkTime: null,
        endWorkTime: null,
        collectionDate: null,
        startEmpty: false,//出发空驶
        arriveEmpty: false,//到达空驶
      }
      this.getData()
      this.ChangeDialog = false
    },
    openChangeDialog(e) {
      this.changeObj.id = e.id
      this.changeObj.type = e.rescueType
      this.changeObj.schedulingTaskTime = e.schedulingTaskTime
      this.changeObj.yksTime = e.yksTime
      this.changeObj.departureDate = e.departureDate
      this.changeObj.yddTime = e.yddTime
      this.changeObj.inWorkTime = e.inWorkTime
      this.changeObj.endWorkTime = e.endWorkTime
      this.changeObj.collectionDate = e.collectionDate
      this.changeObj.slTime = e.slTime
      if (e.emptyDrivingNode == 1) this.changeObj.startEmpty = true
      if (e.emptyDrivingNode == 2) this.changeObj.arriveEmpty = true
      this.ChangeDialog = true
    },
    async switchChange(e, n) {
      const res = await changeTimeSwitch(n.id)
      this.getData()
    },
    async deleteOver() {
      await deleteOverTime({ id: this.overTimeObj.id }).then(res => {
        this.$message.success("删除成功")
        this.overTimedialog = false
      }).catch((reason) => {
        this.$message.error("删除失败")
        this.overTimedialog = false
      })
    },
    // 到达弹窗确定
    async confirmOverTime() {
      if (this.overTimeObj.arrivalTimoutAttachList && this.overTimeObj.arrivalTimoutAttachList.length > 0) {
        let arr = this.overTimeObj.arrivalTimoutAttachList.map(i => i.attachId)
        this.overTimeObj.arrivalTimeoutAttachIds = arr.join(',')
      }
      await uploadOverTime({ id: this.overTimeObj.id, arrivalTimoutReason: this.overTimeObj.arrivalTimoutReason, arrivalTimeoutAttachIds: this.overTimeObj.arrivalTimeoutAttachIds }).then(res => {
        this.$message.success("填报成功")
        this.overTimedialog = false
      }).catch((reason) => {
        this.$message.console.error("填报失败");
        this.overTimedialog = false
      })
      this.getData()
    },
    // 附件上传
    _returnOverRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
      };
      switch (row.attachName) {
        case 'mend':
          this.mendDataObj.mendDataAttachList.push(obj)
          break;
        case 'overTime':
          this.overTimeObj.arrivalTimoutAttachList.push(obj);
          break;
        default:
        case 'startTime':
          this.startTimeObj.departureTimeoutAttachList.push(obj);
          break;
      }
    },
    // 附件删除
    _returnOverResDel(items) {
      const obj = {
        name: items.name,
        attachId: items.attachId
      };
      switch (items.attachName) {
        case 'mend':
          this.mendDataObj.mendDataAttachList = this.mendDataObj.mendDataAttachList.filter(t => t.attachId != obj.attachId)
          break;
        case 'overTime':
          this.overTimeObj.arrivalTimoutAttachList = this.overTimeObj.arrivalTimoutAttachList.filter(t => t.attachId != obj.attachId)
          break;
        default:
        case 'startTime':
          this.startTimeObj.departureTimeoutAttachList = this.startTimeObj.departureTimeoutAttachList.filter(t => t.attachId != obj.attachId)
          break;
      }

    },
    // 到达超时原因弹窗
    async toOverTime(row) {
      const res = await getInfo(row.id)
      const arrNode = res.data.nodeList?.find(i => i.rStatus == 2)
      this.overTimeObj.arrivalTimoutReason = arrNode.timeoutReason
      this.overTimeObj.arrivalTimoutAttachList = res.data.arrivalTimeoutAttachList || []
      this.overTimeObj.arrivalReviewRecordList = row.arrivalReviewRecordList
      if (this.overTimeObj.arrivalTimoutAttachList && this.overTimeObj.arrivalTimoutAttachList.length > 0) {
        this.overTimeObj.arrivalTimoutAttachList.forEach(i => {
          i.name = i.fileName
          i.attachId = i.id
        })
      }
      this.overTimeObj.arrivalTimeoutAttachIds = res.data.arrivalTimeoutAttachIds
      this.overTimeObj.id = row.id
      this.overTimedialog = true
    },
    // 出发超时弹窗
    async toStartTime(row) {
      const res = await getInfo(row.id)
      const arrNode = res.data.nodeList?.find(i => i.rStatus == 1)
      this.startTimeObj.departureTimoutReason = arrNode.timeoutReason
      this.startTimeObj.departureReviewRecordList = row.departureReviewRecordList
      this.startTimeObj.departureTimeoutAttachList = res.data.departureTimeoutAttachList || []
      if (this.startTimeObj.departureTimeoutAttachList && this.startTimeObj.departureTimeoutAttachList.length > 0) {
        this.startTimeObj.departureTimeoutAttachList.forEach(i => {
          i.name = i.fileName
          i.attachId = i.id
        })
      }
      this.startTimeObj.departureTimeoutAttachIds = res.data.departureTimeoutAttachIds
      this.startTimeObj.id = row.id
      this.startTimeDialog = true
    },
    // 出发弹窗确定
    async confirmStartTime() {
      if (this.startTimeObj.departureTimeoutAttachList && this.startTimeObj.departureTimeoutAttachList.length > 0) {
        let arr = this.startTimeObj.departureTimeoutAttachList.map(i => i.attachId)
        this.startTimeObj.departureTimeoutAttachIds = arr.join(',')
      }
      await uploadStartTime({ id: this.startTimeObj.id, departureTimoutReason: this.startTimeObj.departureTimoutReason, departureTimeoutAttachIds: this.startTimeObj.departureTimeoutAttachIds }).then(res => {
        this.$message.success("填报成功")
        this.startTimeDialog = false
      }).catch((reason) => {
        this.$message.console.error("填报失败");
        this.startTimeDialog = false
      })
      this.getData()

    },
    // 补录材料弹窗
    async toRecord(row) {
      const res = await getInfo(row.id)
      this.mendDataObj.mendDataAttachList = res.data.mendDataAttachList || []
      if (this.mendDataObj.mendDataAttachList && this.mendDataObj.mendDataAttachList.length > 0) {
        this.mendDataObj.mendDataAttachList.forEach(i => {
          i.name = i.fileName
          i.attachId = i.id
        })
      }
      this.mendDataObj.mendDataAttachIds = res.data.mendDataAttachIds
      this.mendDataObj.id = row.id
      this.addRecordDialog = true
    },
    // 补录材料确定
    async confirmRecord() {
      if (this.mendDataObj.mendDataAttachList && this.mendDataObj.mendDataAttachList.length > 0) {
        let arr = this.mendDataObj.mendDataAttachList.map(i => i.attachId)
        this.mendDataObj.mendDataAttachIds = arr.join(',')
      }
      await uploadRecord({ id: this.mendDataObj.id, mendDataAttachIds: this.mendDataObj.mendDataAttachIds }).then(res => {
        this.$message.success("填报成功")
        this.addRecordDialog = false
      }).catch((reason) => {
        this.$message.console.error("填报失败");
        this.addRecordDialog = false
      })
      this.getData()
    },
    // 添加多个发票
    addInvoiceFn() {
      let obj = {
        status: "1",
        bRescueLicensePlate: '',
        invoiceNum: '',
        invoiceTime: '',
        invoiceAmount: '',
        remark: '',
        // 单选框是否禁用
        disabledRadio: false,
        fpId: uuid(),
        imgsList: [],
        filesList: []
      }
      this.formList.childList.push(obj)
    },

    // 删除某个发票
    delInvoice(row) {
      this.formList.childList = this.formList.childList.filter(t => t.fpId != row.fpId)
    },

    footerMethod() {
      // 接收二维数组
      return this.footerData
    },

    toSupplementary(id) {
      this.$router.push({
        path: '/clearanceRescue/supplementary',
        query: {
          id
        }
      })
    },

    // 导航栏改变
    handleClick(tab, e) {
      this.activeName = tab.name
    },
    getParams() {
      if (Object.keys(this.$route.query).length > 0) {
        // this.formInline = {}
        const filteredObj = Object.entries(this.formInline).reduce((acc, [key, value]) => {
          if (value !== undefined && value !== null) {
            acc[key] = value;
          }
          return acc;
        }, {});
        if (!this.$route.query.qzlxType) {
          filteredObj.qzlxType = undefined
        }
        if (this.$route.query.companyId) {
          filteredObj.companyId = Number(this.$route.query.companyId)
          this.companyChange(this.$route.query.companyId)
        }
        if (this.$route.query.orgId) {
          filteredObj.orgId = Number(this.$route.query.orgId)
          this.deptChange(this.$route.query.orgId)
        }
        // 跳转到日报
        if (this.$route.query.tabName) {
          this.activeName = this.$route.query.tabName
        }

        // 从调度任务跳过来
        if (this.$route.query.id) {
          this.formInline.id = this.$route.query.id
        }

        this.formInline = { ...this.$route.query, ...filteredObj, statusList: this.$route.query?.statusList?.split(',') }
      }
    },
    // 取消修改清障救援费用
    cancelChangeFree() {
      this.dialogFreeVisible = false
      this.FreeArr = {
        workNumber: null,
        isChargeFees: null,
        notChargeFeesReason: null,
        rescueCostList: null,
        qzfwf: null,
        id: null
      }
      this.ComfirmfreeArr = []
    },
    // 确定修改清障救援费用
    cofirmChangeFree(formName) {
      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          // 判断是否选择了收取费用
          if (this.FreeArr.isChargeFees == 1) {
            // 获取详情里面的清障记事数据
            const res = await getInfo(this.FreeArr.id)
            let clearanceRecordList = res.data.clearanceRecordList
            let nowTime = moment(new Date()).format('YYYY-MM-DD HH:mm:ss')
            let node = {
              businessId: this.FreeArr.workNumber,
              businessType: "QZ_JS",
              hasNext: "0",
              id: null,
              processId: 7,
              processStatus: null,
              processTime: null,
              processType: "其他",
              rId: this.FreeArr.id,
              status: null,
              systemMsg: null,
              userId: null,
              userName: null,
            }
            // 判断是1辆救援车还是多辆救援车
            if (this.FreeArr.rescueCostList.length == 1) {
              node.systemMsg = `${nowTime}由${this.userInfo.nickName}收回被救援车辆${this.FreeArr.rescueCostList[0].carOwnerPlate}剩余应收${this.FreeArr.qzfwf}元`
            } else if (this.FreeArr.rescueCostList.length > 1) {
              let msg = ''
              this.FreeArr.rescueCostList.map((item) => {
                msg = msg + '被救援车辆' + item.carOwnerPlate + '剩余应收' + item.totalCost + '元,'
              })
              node.systemMsg = `${nowTime}由${this.userInfo.nickName}收回${msg}应收总计${this.FreeArr.qzfwf}元`
            }
            clearanceRecordList.push(node)
            await changeReCord(clearanceRecordList)
          }
          await editHF(this.FreeArr).then(res => {
            if (res.code == 200) {
              this.$message.success('操作成功！')
              this.cancelChangeFree()
              this.getData()
            }
          })

        }
      })
    },
    // 清障费用修改
    clearFreeChange(index) {
      if (Number(this.FreeArr.rescueCostList[index].baseCost) != this.ComfirmfreeArr[index]) {
        this.FreeArr.rescueCostList[index].changeFreeReason = true
      } else {
        this.FreeArr.rescueCostList[index].changeFreeReason = false
      }
      this.FreeArr.rescueCostList[index].totalCost = Number(this.FreeArr.rescueCostList[index].baseCost) + Number(this.FreeArr.rescueCostList[index].otherCost)
      this.getTotalFwf()
    },
    //其他费用修改
    otherCostChange(index) {
      this.FreeArr.rescueCostList[index].totalCost = Number(this.FreeArr.rescueCostList[index].baseCost) + Number(this.FreeArr.rescueCostList[index].otherCost)
      this.getTotalFwf()
    },
    // 清障服务费总计
    getTotalFwf() {
      let num = 0
      this.FreeArr.rescueCostList.map((item) => {
        num += Number(item.totalCost)
      })
      this.FreeArr.qzfwf = num
    },
    // 更新费用按钮点击事件
    handleUpdateFree(row) {
      this.FreeArr.workNumber = row.workNumber
      this.FreeArr.id = row.id
      this.FreeArr.isChargeFees = row.isChargeFees
      this.FreeArr.notChargeFeesReason = row.notChargeFeesReason
      this.FreeArr.rescueCostList = JSON.parse(JSON.stringify(row.rescueCostList))
      this.FreeArr.rescueCostList.map((item) => {
        this.ComfirmfreeArr.push(Number(item.baseCost))
      })
      this.FreeArr.qzfwf = row.qzfwfTotal || row.qzfwf
      this.dialogFreeVisible = true
    },
    // 出车时间改变
    dateChange(e) {
      this.formInline.departureBeginTime = moment(e[0]).format('yyyy-MM-DD HH:mm:ss')
      this.formInline.departureEndTime = moment(e[1]).format('yyyy-MM-DD HH:mm:ss')
    },
    // 新增按钮跳转
    addNew() {
      this.$router.push('/clearanceRescue/clearanceReport')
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
    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
        id: row.id
      };
      // this.imgsList.push(obj);
      this.formList.childList.map(t => {
        if (t.fpId == row.different) {
          t.imgsList.push(obj)
        }
      })
    },
    _returnResDel(row) {
      let items = { ...row, ...row.response?.data }
      this.formList.childList.map(t => {
        if (t.fpId == items.different) {
          t.imgsList = t.imgsList.filter(img => img.id != items.id)
        }
      })
      // this.imgsList = this.imgsList.filter(t => t.attachId != items.id)
    },
    // 取消
    toDel(row) {
      this.$confirm(`此操作将取消${row.workNumber}该工单, 是否继续?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.$prompt(`请填写取消原因?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            inputValidator: (value) => {
              if (!value) {
                return '取消原因不能为空'
              }
            },
          })
            .then(({ value }) => {
              this.setDel(row, value)
            })
            .catch(() => { })
        })
        .catch(() => { })
    },
    async setDel(row, cancelReason) {
      // let res = await delClearanceRescueList(row.id);
      let res = await cancelClearanceRescueList({ id: row.id, cancelReason })
      console.log(res)
      if (res.code == 200) {
        this.$message({
          type: 'success',
          message: '已取消!',
        })
        this.getData()
      }
    },
    // 添加发票
    async handleSave() {
      this.$refs['formList'].validate(async (valid) => {
        if (valid) {
          this.param.childList = []

          this.formList.childList.map(invoice => {
            let param = deepClone(invoice)

            // let { data } = await invoiceInfo(param.id)
            // console.log(data);
            // return


            param.invoicePic = ''
            param.picList = []
            // 处理图片和图片id
            if (param.imgsList?.length > 0) {
              param.invoicePic = param.imgsList.map(t => t.attachId).join(',')

              // 由于传id后端不处理了 所以也得传图片列表
              param.picList = param.imgsList.map(t => {
                t.fileName = t.name
                t.id = t.attachId
                t.fileUrl = t.fileUrl
                return deepClone(t)
              })


            }

            // delete param.fpId
            // delete param.imgsList

            this.param.childList.push(param)
            // this.param.childList = this.param.childList.filter(i => i.status != 0)
          })

          let res = await addInvoice(this.param)
          if (res.code == 200) {
            this.$message.success('操作成功！')
            this.dialogFormVisible = false
            // this.resetForm('formList')
            this.imgsList = []
            this.filesList = []

            this.getData()
            // setTimeout(() => {
            //   this.getData()
            // }, 1000)
          }
        }
      })
    },
    // 回访
    toEdit(data, type) {
      this.$router.push({
        path: `/clearanceRescue/clearanceDetails`,
        query: {
          id: data.id,
          type
        },
      });
    },
    // 点击开票 打开开票弹窗
    handleInvoicing(data) {
      // 存储开票详情
      this.param = data.clearanceRescueInvoice
      if (this.param?.childList?.length > 0) {
        this.formList.childList = this.param.childList.map(t => {
          t.fpId = uuid()
          // 默认值
          t.imgsList = []
          t.filesList = []
          if (t.picList && t.picList.length > 0) {
            t.imgsList = t?.picList?.map(img => {
              img.url = process.env.VUE_APP_BASE_API + img.fileUrl
              img.attachId = img.id
              return img
            })
            t.filesList = t?.picList?.map(img => {
              img.url = process.env.VUE_APP_BASE_API + img.fileUrl
              img.attachId = img.id
              return img
            })
          }
          t.status = t.status ? String(t.status) : '0'
          return t
        })

      } else {
        this.formList = {
          childList: [{
            status: "1",
            bRescueLicensePlate: '',
            invoiceNum: '',
            invoiceTime: '',
            invoiceAmount: '',
            remark: '',
            // 单选框是否禁用
            disabledRadio: false,
            fpId: Date.now(),
            imgsList: [],
            filesList: []
          }]
        }
      }
      this.dialogFormVisible = true
      this.bRescueLicensePlateList = data?.rescueVehicleList?.map(t => t.rescuedWreckerNumber)
    },
    // 导出列表数据
    exportDoc() {
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      // times版本已经舍弃 statusList
      if (param.statusList && param.statusList.length > 0) {
        param.status = param.statusList.join(',')
      }
      delete param.statusList
      this.download('/roadProducts/clearanceRescue/export', {
        ...param
      }, `清障救援信息.xlsx`)
    },
    // 改变编辑状态
    changeTabDelState() {
      this.isDel = !this.isDel;
      // 清除上一次选中的复选框
      this.$refs.table.clearCheckboxRow();
      this.$set(this.columns, 0, {
        type: "checkbox",
        width: 50,
        visible: this.isDel,
      });
    },
    // 复选框选中方法
    checkboxChange(event, row) {
      let e = event.target
      e.row = row
      if (e.checked) {
        this.deleteList.push(e.row.id)
      } else {
        this.deleteList = this.deleteList.filter(item => item != e.row.id)
      }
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
    },
    // 删除选中的工单
    delTabData() {
      this.$confirm(`是否确认删除?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then((res) => {
        let ids = this.checkedRows.map((t) => t.id).join(",");

        delClearanceRescueList(ids).then((res) => {
          this.$message({
            message: "删除成功",
            type: "success",
          });
          this.getData();
          this.changeTabDelState();
        });
      });
    },
    // /表单编辑事件》

    toLaneVideoMap(row) {
      console.log(this.videoDate);
      if (this.videoDate.length != 2) {
        this.$notify({
          title: "警告",
          message: "请选择回放日期！",
          type: "warning",
        });
        return;
      }
      this.videoMap = {
        vehcli: row.wreckerNumber,
        startTimeStamp: this.videoDate[0] / 1000,
        endTimeStamp: this.videoDate[1] / 1000,
        playTimeStamp: this.videoDate[0] / 1000,
      };
      this.isVideoPreview = true;
    },
    toLaneRouteMap(row) {
      // console.log(row);
      this.$router.push({
        path: "/interface/laneRouteMap",
        query: {
          type: 2,
          id: row.id,
        },
      });
    },
    handlePrint(data, type) {
      this.$router.push({
        path: "print",
        query: {
          id: data.id,
          type,
        },
      });
    },
    async getDptData() {
      const res = await getDeptListByUser();
      this.depList = res.data;
    },
    async getstateList() {
      const res = await getDictList({ dictType: "qzjy_status" });
      this.stateList = res.rows;
    },
    handleDetail(data, type) {
      // if (!type && ['0', '10', '8'].includes(data.status)) {
      //   this.detailsDialog = true
      //   this.detailsDialogData = data
      //   return
      // }

      this.$router.push({
        path: '/clearanceRescue/clearanceDetails',
        query: {
          id: data.id,
          type
        }
      })
    },
    // 删除方法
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
      }).then(() => {

        this.$prompt(`请填写删除原因?`, "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          inputValidator: (value) => {
            if (!value) {
              return "回退原因不能为空";
            }
          },
        }).then(({ value }) => {
          delClearanceRescueList1({ ids: data, reason: value }).then((res) => {
            this.getData();
            this.$message({
              message: "已删除",
              type: "success",
            });
            this.deleteList = []
          });
        })


      })
    },
    // 回退方法
    handleFallback(data) {
      this.$confirm(`此操作将回退${data.workNumber}该工单, 是否继续?`, "提示", {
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
              // console.log({ businessId: data.workNumber, returnReason: value ,businessType:'QZ'});
              workOrderFallback({
                businessId: data.workNumber,
                returnReason: value,
                businessType: "QZ",
                rId: data.id
              }).then((res) => {
                this.getData();
                this.$message({
                  message: "已回退",
                  type: "success",
                });
              });
            })
            .catch(() => { });
        })
        .catch(() => { });
    },
    // 修改
    handleEdit(data) {
      this.$router.push({
        path: data.rescueType == 2 ? '/clearanceRescue/socialAssistanceEdit' : "/clearanceRescue/clearanceReport",
        // path: "/clearanceRescue/clearanceReport",
        query: {
          id: data.id,
        },
      });
    },
    resetForm(formName) {
      this.qzdate = null
      this.$refs[formName].resetFields();
      this.formInline = {
        companyId: "",
        orgId: "",
        roadId: "",
        wreckerNumber: "",
        clearingVehicle: "",
        qzdate: "",
        status: "",
        isEmptyDriving: "",
        isChargeFees: "",
        departureBeginTime: "",
        departureEndTime: "",
        createBy: undefined,
        optReturn: undefined,
        createBeginTime: undefined,
        createEndTime: undefined,
        isMendData: undefined,
        workNumber: undefined,
      }
      this.getData()
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData(propsObj) {
      // if (this.formInline.departureEndTime && !this.formInline.departureBeginTime) {
      //   this.$message.warning('请选择开始时间')
      //   return
      // }
      // if (this.formInline.departureBeginTime && !this.formInline.departureEndTime) {
      //   this.$message.warning('请选择结束时间')
      //   return
      // }
      this.table.loading = true;

      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };

      if (this.status == 8) {
        param.status = this.status;
      }

      // times 版本后端已经将statusList删掉了  只能转成status
      if (param.statusList && param.statusList.length > 0) {
        param.status = param.statusList.join(',')
      }
      delete param.statusList

      const res = await getClearanceRescueQuery(param);
      res.rows.forEach((item) => {
        // 处理清障救援费用
        item.qzfwfTotal = 0
        item.isChargeFees = 1
        item.rescueCostList.map(t => {
          item.qzfwfTotal += t.totalCost ? Number(t.totalCost) : 0
          if (t.isChargeFees == 2) {
            item.isChargeFees = 2
          }
        })

        // 社会救援的rescueCostList金额计算会没有车牌号码 需要转换一下
        if (item.rescueType == 2 || item.rescueType == 3) {

          item.personnel = '-'

          item.rescueVehicleList.map(t => {

            item.rescueCostList.map(j => {
              if (t.rescueCost && t.rescueCost.id && j.id == t.rescueCost.id) {

                j.carOwnerPlate = j.carOwnerPlate || t.rescuedWreckerNumber

              }
            })

          })
        } else {
          item.deptContactName = '-'
        }

        // if (item.rescueType != 2) {
        //   // 处理清障人员
        //   item.personList = item.clearanceVehicleList.map(t => t.clearancePersonList).flat().filter(t => t != null).map(item2 => item2.name).join(',') //flat:将二维数组转成一维 再用map函数返回清障人名 最后用 , 切割开
        // } else {
        //   item.personList = item.clearanceVehicleList[0].clearancePersonList.map(t => t.name).join(',')
        // }

        if (item.nodeList && item.nodeList.length > 0) {
          item.nodeList.map((item1) => {
            if (item1.rStatus == 1 && item1.optNotDrive) {
              item.optNotDriveName = '是(出发空驶)'
            } else if (item1.rStatus == 2 && item1.optNotDrive) {
              item.optNotDriveName = '是(到达空驶)'
            } else if (!item.optNotDriveName) {
              item.optNotDriveName = '否'
            }
          })
        } else {
          item.optNotDriveName = '-'
        }
      })




      this.table.datas = []
      res.rows.forEach((item) => {
        if ((item.schedulingTaskTime && item.yddTime && (new Date(item.yddTime) - new Date(item.schedulingTaskTime)) / 1000 / 60 > 40) && (!item.arrivalReviewStatus || item.arrivalReviewStatus == 3)) item.isOver = true
        if ((item.schedulingTaskTime && item.departureDate && item.rescueType == 1 && (new Date(item.departureDate) - new Date(item.schedulingTaskTime)) / 1000 / 60 > 10) && (!item.departureReviewStatus || item.departureReviewStatus == 3)) item.isStart = true
        if ((item.schedulingTaskTime && item.yksTime && item.rescueType == 2 && (new Date(item.yksTime) - new Date(item.schedulingTaskTime)) / 1000 / 60 > 10) && (!item.departureReviewStatus || item.departureReviewStatus == 3)) item.isStart = true

      })
      this.table.datas = res.rows;

      this.table.datas.map((d) => {

        d?.nodeList?.map((t) => {
          if ((t.optNotDrive == 1) & (t.rStatus == 1)) {
            d.qzfwf = 0;
          }
        });

      });
      // console.log(this.table.datas);
      this.table.page.total = res.total;
      this.table.loading = false;
      this.isMyView = false
      this.flag = false

      // 如果是从调度任务页跳过来的 用完之后就删掉
      // if (this.$route.query.id) {

      //   this.formInline.id = undefined
      // }

    },
  },
  computed: {
    ...mapGetters(["userInfo"]),
    timeToMinutes() {
      return function (yjs, incomingCallDate) {
        if (!yjs || !incomingCallDate) return '-'
        let incomingCallDateStamp = new Date(incomingCallDate).getTime()
        let yjsStamp = new Date(yjs).getTime()
        return Math.floor((yjsStamp - incomingCallDateStamp) / 60 / 1000) > 0 ? Math.floor((yjsStamp - incomingCallDateStamp) / 60 / 1000) + '分钟' : '-'
        // let hours = data.split(':')[0]
        // let minutes = data.split(':')[1]
        // return (hours ? Number(hours) * 60 + Number(minutes) : Number(minutes)) + '分钟'
      };

    },
    columns() {
      if (this.$store.state.user.userInfo.admin) {
        return [
{ width: 50, align: "center", fixed: "left", slots: { default: 'checkbox' } },
          { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
          {
            title: "单位名称",
            field: "company",
            align: "center",
            fixed: "left",
            width: 150,
          },
          {
            title: "部门名称",
            field: "orgDesc",
            align: "center",
            fixed: "left",
            width: 120,
          },
          {
            title: "清障类型",
            slots: { default: 'clearanceTypeDesc' },
            align: "center",
            width: 120,
          },

          // {
          //   title: "清障形式",
          //   slots: { default: 'rescueTypeDesc' },
          //   align: "center",
          //   width: 120,
          // },

          {
            title: "清障路段",
            field: "section",
            align: "center",
            width: 200,
          },
          {
            title: "桩号",
            slots: { default: "zh" },
            align: "center",
            width: 120,
          },
          {
            title: "清障人员",
            field: "personnel",
            align: "center",
            width: 180,
          },
          {
            title: "中队联络人",
            field: "deptContactName",
            align: "center",
            width: 180,
          },
          {
            title: "清障车信息",
            // field: "wreckerNumber",
            slots: { default: 'wreckerNumber' },
            align: "center",
            width: 160,
          },


          {
            title: "被清理车辆",
            slots: { default: "rescuedWreckerNumber" },
            // field: "rescuedWreckerNumber",
            align: "center",
            width: 120,
          },

          {
            title: "工单创建时间",
            field: "createTime",
            align: "center",
            width: 150,
          },
          {
            title: "工单审核时长",
            slots: { default: "auditTime" },
            // field: "createTime",
            align: "center",
            width: 150,
          },
          {
            title: "清障出车时间",
            // field: "departureDate",
            slots: { default: "departureDate" },
            align: "center",
            width: 150,
          },

          {
            title: "清障用时(分钟)",
            // field: "sumConsumeTime",
            slots: { default: "sumConsumeTime" },
            align: "center",
            width: 80,
          },
          {
            title: "清障服务费(元)",
            field: "qzfwfTotal",
            align: "center",
            width: 90,
          },
          {
            title: "是否空驶",
            field: "emptyDrivingNodeDesc",
            //  field:emptyDrivingNodeDesc,
            align: "center",
            width: 100,
          },
          {
            title: "是否收取费用",
            slots: { default: "free" },
            align: "center",
            width: 110,
          },
          {
            title: "是否补录",
            slots: { default: "isMendData" },
            align: "center",
            width: 110,
          },
          {
            title: "补录修改",
            slots: { default: "change" },
            align: "center",
            fixed: "right",
            width: 120,
          },
          {
            title: "状态",
            field: "statusName",
            slots: { default: "status" },
            align: "center",
            fixed: "right",
            width: 120,
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
            fixed: "right",
            width: 200
          },
        ]
      } else {
        return [
        { width: 50, align: "center", fixed: "left", slots: { default: 'checkbox' } },
          { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
          {
            title: "单位名称",
            field: "company",
            align: "center",
            fixed: "left",
            width: 150,
          },
          {
            title: "部门名称",
            field: "orgDesc",
            align: "center",
            fixed: "left",
            width: 120,
          },
          {
            title: "清障类型",
            slots: { default: 'clearanceTypeDesc' },
            align: "center",
            width: 120,
          },

          // {
          //   title: "清障形式",
          //   slots: { default: 'rescueTypeDesc' },
          //   align: "center",
          //   width: 120,
          // },

          {
            title: "清障路段",
            field: "section",
            align: "center",
            width: 200,
          },
          {
            title: "桩号",
            slots: { default: "zh" },
            align: "center",
            width: 120,
          },
          {
            title: "清障人员",
            field: "personnel",
            align: "center",
            width: 180,
          },
          {
            title: "中队联络人",
            field: "deptContactName",
            align: "center",
            width: 180,
          },
          {
            title: "清障车信息",
            // field: "wreckerNumber",
            slots: { default: 'wreckerNumber' },
            align: "center",
            width: 160,
          },


          {
            title: "被清理车辆",
            slots: { default: "rescuedWreckerNumber" },
            // field: "rescuedWreckerNumber",
            align: "center",
            width: 120,
          },

          {
            title: "工单创建时间",
            field: "createTime",
            align: "center",
            width: 150,
          },
          {
            title: "工单审核时长",
            slots: { default: "auditTime" },
            // field: "createTime",
            align: "center",
            width: 150,
          },
          {
            title: "清障出车时间",
            // field: "departureDate",
            slots: { default: "departureDate" },
            align: "center",
            width: 150,
          },

          {
            title: "清障用时(分钟)",
            // field: "sumConsumeTime",
            slots: { default: "sumConsumeTime" },
            align: "center",
            width: 80,
          },
          {
            title: "清障服务费(元)",
            field: "qzfwfTotal",
            align: "center",
            width: 90,
          },
          {
            title: "是否空驶",
            field: "emptyDrivingNodeDesc",
            //  field:emptyDrivingNodeDesc,
            align: "center",
            width: 100,
          },
          {
            title: "是否收取费用",
            slots: { default: "free" },
            align: "center",
            width: 110,
          },
          {
            title: "是否补录",
            slots: { default: "isMendData" },
            align: "center",
            width: 110,
          },
          {
            title: "状态",
            field: "statusName",
            slots: { default: "status" },
            align: "center",
            fixed: "right",
            width: 120,
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
            fixed: "right",
            width: 200
          },
        ]
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.process_orders_dialog ::v-deep .el-dialog__body {
  padding: 15px 35px;
  border-top: 1px solid #ccc;
  box-sizing: border-box;
}

.process_orders_dialog {
  .details_dialog_head {
    display: flex;
    align-items: center;
    font-size: 16px;
    font-weight: 700;
    color: #333333;

    img {
      width: 18px;
      height: 18px;
    }

    .status_text {
      font-family: Source Han Sans, Source Han Sans;
      font-weight: 400;
      font-size: 14px;
      color: #FFFFFF;
      line-height: 22px;
      text-align: left;
      font-style: normal;
      text-transform: none;
      background: #2F7EF5;
      border-radius: 255px 255px 255px 255px;
      padding: 2px 8px;
      margin-left: 15px;

      // 已取消
      &.status_text8 {
        background: #D0D0D0;
      }


      // 待信息中心确认
      &.status_text11 {
        background: #F7BD49;
      }

    }


  }

  .info {

    width: 94%;
    margin: 0 auto;

    .work_info {
      display: flex;
      margin: 10px 0;

      .item {

        &:nth-child(2) {
          padding: 0 13px;
          margin: 0 13px;
          // border: 2px solid #ccc;
          // border-top: transparent;
          // border-bottom: transparent;
          box-sizing: border-box;
          position: relative;

          &::after {
            display: inline-block;
            content: '';
            position: absolute;
            right: 0;
            top: 50%;
            transform: translateY(-40%);
            width: 2px;
            background-color: #888;
            height: 80%;
          }

          &::before {
            display: inline-block;
            content: '';
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-40%);
            width: 2px;
            background-color: #888;
            height: 80%;
          }

        }
      }
    }

    .details_info {
      padding-top: 10px;
      border-top: 1px solid #ccc;
    }

    .rescue_Vehicle_info {
      .title {
        color: #000;
        font-weight: bold;
        position: relative;

        &::before {
          display: inline-block;
          position: absolute;
          content: '';
          left: -7px;
          top: 50%;
          transform: translateY(-42%);
          height: 65%;
          width: 4px;
          background-color: #2F7EF5;
        }
      }
    }
  }
}


.qzlx_type {
  color: #fff;
  border-radius: 255px 255px 255px 255px;
  padding: 4px 12px;
  display: inline-block;

  &.qzlx_typenull {
    background-color: #66b1ff;
  }

  &.qzlx_type1 {
    background-color: #d01d1d;
  }

  &.qzlx_type2 {
    background-color: #ff7d00;
  }

  &.qzlx_type3 {
    background-color: #67c23a;
  }

}


.app-container {
  background-color: #fff;
}

.params {
  display: flex;
}

.B_R_title {
  position: relative;
  font-weight: 900;
  width: 190px;
  height: 32px;
  line-height: 32px;
  text-align: center;
  color: #333333;
  margin-left: 12px;

  &::before {
    position: absolute;
    content: '';
    width: 3px;
    height: 14px;
    left: 0;
    top: 30%;
    display: block;
    background-color: #349DFF;
    border-radius: 1px;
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