<!-- 路网巡查查询 -->
<template>
  <div class="app-container">

    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="常规巡查" name="xclb"></el-tab-pane>
      <el-tab-pane label="专项巡查" name="zxxc" v-if="hasAddAuthority"></el-tab-pane>
      <el-tab-pane label="机动巡查" name="jdxc" v-if="hasAddAuthority"></el-tab-pane>
      <el-tab-pane label="调度巡查" name="ddxc" v-if="hasAddAuthority"></el-tab-pane>
      <el-tab-pane label="巡查月报" name="xcyb" v-if="hasMonthReport"></el-tab-pane>
      <el-tab-pane label="巡查异常情况明细" name="abnormal" v-if="hasMonthReport"></el-tab-pane>
    </el-tabs>

    <div v-show="activeName == 'xclb'">
      <div class="params" style="display: flex;justify-content: space-between;margin-bottom: 10px;">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
          <el-row>

            <el-col :span="3">
              <el-form-item label="" prop="businessId">
                <el-input v-model="formInline.businessId" placeholder="请输入工单编号" clearable />
              </el-form-item>
            </el-col>

            <el-col :span="3">
              <el-form-item label="" prop="companyId">
                <el-select v-model="formInline.companyId" clearable placeholder="请选择单位名称" @change="deptTreeChange">
                  <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="orgId">
                <el-cascader :show-all-levels="false" placeholder="请选择部门名称" :key="cascaderKey" :options="orgList" @change="handleChange"
                  :props="{ value: 'id' }" ref="cascader"></el-cascader>
              </el-form-item>
            </el-col>

            <el-col :span="3">
              <el-form-item label="" prop="patrolRoadId">
                <el-select v-model="formInline.patrolRoadId" clearable placeholder="请选择巡查路段">
                  <el-option v-for="item in lxList" :key="item.id" :label="item.roadDesc" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="3">
              <el-form-item label="" prop="optReturn">
                <el-input v-model="formInline.patrolNub" placeholder="请输入巡查车号"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="patrolPerson">
                <el-input v-model="formInline.patrolPerson" placeholder="请输入巡查人员"></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="3">
              <el-form-item label="" prop="status">
                <el-select v-model="formInline.status" clearable placeholder="请选择任务状态" @change="statusChange">
                  <el-option v-for="item in statusOpt" :key="item.dictValue" :label="item.dictLabel" :value="item.dictValue"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="3">
              <el-form-item label="" prop="hasAbnormal">
                <el-select v-model="formInline.hasAbnormal" clearable placeholder="请选择是否有异常情况">
                  <el-option v-for="item in abnormalList" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

                   <el-col :span="3">
              <el-form-item label="" prop="isFloodSeason">
                <el-select v-model="formInline.isFloodSeason" clearable placeholder="请选择是否汛期推送">
                  <el-option v-for="item in abnormalList" :key="item.value" :label="item.label" :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>


            <el-col :span="3">
              <el-form-item label="" prop="isMendData">
                <el-select v-model="formInline.isMendData" clearable placeholder="是否补录">
                  <el-option v-for="item in mendList" :key="item.val" :label="item.label" :value="item.val
                    "></el-option>
                </el-select>

              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="isMendData">
                <el-select v-model="formInline.submitMaintenanceSystem" clearable placeholder="是否推送养护">
                  <el-option label="是" :value="1"></el-option>
                  <el-option label="否" :value="0"></el-option>
                </el-select>

              </el-form-item>
            </el-col>
            <el-col :span="3">
              <el-form-item label="" prop="isMendData">
                <el-select v-model="formInline.processingStatus" clearable placeholder="养护状态">
                  <el-option label="无" :value="0"></el-option>
                  <el-option label="开始实施" :value="1"></el-option>
                  <el-option label="已完工" :value="2"></el-option>
                  <el-option label="已验收" :value="3"></el-option>
                </el-select>

              </el-form-item>
            </el-col>
            <el-col :span="11">
              <el-form-item label="巡查时间" prop="xcdate">
                <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>

                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" style="width: 150px;margin-right: 8px;" v-model="xcdate[0]" type="datetime"
                  placeholder="开始日期">
                </el-date-picker>
                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" style="width: 150px;margin-right: 8px;" v-model="xcdate[1]" type="datetime"
                  placeholder="结束日期">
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

          <el-row style="width: 50%;margin-bottom: 10px;">
            <el-col :span="3">
              <el-button type="primary" @click="addNew" v-hasPermi="['roadSecurity:query:add']">添加</el-button>
            </el-col>
            <el-col :span="3">
              <el-button type="primary" @click="handleDelete(deleteList)" v-hasPermi="['roadSecurity:query:delete']">删除</el-button>
            </el-col>
            <el-col :span="3">
              <el-button type="primary" @click="exportDoc" v-hasPermi="['roadSecurity:query:export']">导出</el-button>
            </el-col>
            <el-col :span="3" v-hasPermi="['roadSecurity:ratio']">
              <el-button type="primary" @click="openRatio(true)">巡查率提交</el-button>
            </el-col>
            <el-col :span="3">
              <el-button type="primary" @click="$router.back()" v-if="analsis">返回</el-button>
            </el-col>
          </el-row>
        </el-form>
        <el-form :inline="true" style="width: 200px;text-align: center;">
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
        <vxe-grid highlight-hover-row stripe border max-height="700" :loading="table.loading" :columns="columns" :data="table.datas" @sort-change="sortChange"
          :sort-config="{ remote: true }" @checkbox-change="checkboxChange" @checkbox-all="selectAllCheckboxChange" class="mytable-scrollbar">
          <template #endMileage="{ row }">
            {{ row.status == 1 || row.status == 2 ? '-' : row.endMileage }}
          </template>
          <template #zh="{ row }">
            {{ row.zh || '-' }}
          </template>

          <template #hasConserve="{ row }">
            {{ row.hasConserve ? '是' : '-' }}
          </template>
          <template #conserveStatus="{ row }">
            {{ row.conserveStatus || '-' }}
          </template>
          <template #patrolNubId="{ row }">
            {{
              cllist.filter((e) => e.id == row.patrolNubId)[0] &&
              cllist.filter((e) => e.id == row.patrolNubId)[0].vehicleNo
            }}
          </template>
          <template #option="{ row }">
            <el-row>
              <el-col :span="6">
                <el-button type="text" @click="handleDetail(row, 'info')">查看</el-button>
              </el-col>
              <el-col :span="6" v-if="[0, 1, 2, 5].includes(Number(row.status))">
                <el-button v-hasPermi="['roadSecurity:query:edit']" type="text" @click="handleEdit(row)">修改</el-button>
              </el-col>
              <el-col :span="6" v-if="[0].includes(Number(row.status))">
                <el-button type="text" @click="handleDel(row)" v-hasPermi="['roadSecurity:query:cancel']">取消</el-button>
              </el-col>
              <el-col :span="6" v-if="[4].includes(Number(row.status))">
  <!-- <div class="el-button--text el-button" @click="handlePrint(row)" >打印</div> -->
   <el-button type="text" @click="handlePrint(row)" >打印</el-button>
              </el-col>
            
              <el-col :span="6" v-if="row.status == '4' && isReturnBtn">
                <el-button type="text" @click="handleFallback(row)">回退</el-button>
              </el-col>

              <el-col :span="6" v-if="row.status == '4' && row.isMendData == 1 && (!row.mendDataReviewStatus || row.mendDataReviewStatus == 3)">
                <el-button @click="toRecord(row)" type="text">补录材料</el-button>
              </el-col>
              <el-col :span="6" v-if="row.isMendData && row.mendDataReviewStatus == 1 && isJtSh">
                <el-button @click="handleDetail(row, 'audit')" type="text">补录审核</el-button>
              </el-col>
              <el-col :span="6" v-if="row.updateTimeStatus == 1">
                <el-button @click="openChangeDialog(row)" type="text">时间修改</el-button>
              </el-col>

              <el-col :span="6" v-if="row.status == '4'&&roles=='admin'">            
                <el-button @click="handleFlood(row)" type="text">汛期推送</el-button>
              </el-col>

              <!-- <el-col :span="8" v-if="row.status == '3'">
                <el-button v-hasPermi="['roadSecurity:query:approval']" type="text"
                  @click="handleDetail(row, 'edit')">审核</el-button>
              </el-col> -->
              <div class="el-button--medium el-button--text el-button" @click="handleDetail(row, 'edit')" v-hasPermi="['roadSecurity:query:approval']" v-if="[3].includes(Number(row.status))">
                <div >审批</div>
              </div>

            </el-row>
          </template>
          <template #change="{ row }">
            <el-switch v-if="(row.status == 3 || row.status == 4)" v-model="row.updateTimeStatus" :active-value="1" :inactive-value="0"
              @change="(val) => switchChange(val, row)">
            </el-switch>
          </template>
          <template #status="{ row }">
            <el-tag :color="statusColorArr[row.status]" style="border: none;" effect="dark">{{ row.statusName
            }}</el-tag>
          </template>
          <template #rwksTime="{ row }">
            {{ row.rwksTime + "~" + row.rwjsTime }}
            <!-- {{ row.patrolDate }} -->
          </template>
          <template v-slot:pager>
            <div class="app-table-pager">
              <VxePager align="left" background :loading="table.loading" :current-page="table.page.currentPage" :page-size="table.page.pageSize"
                :total="table.page.total" :layouts="['Sizes', 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Total']" @page-change="handlePageChange">
              </VxePager>
            </div>
          </template>
        </vxe-grid>
        <!-- <VxePager align="left" background :loading="table.loading" :current-page="table.page.currentPage"
          :page-size="table.page.pageSize" :total="table.page.total"
          :layouts="['Sizes', 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Total']"
          @page-change="handlePageChange">
        </VxePager> -->
      </div>
      <!--  -->
      <template v-if="isVideoPreview">
        <video-preview :show.sync="isVideoPreview" :videoMap="videoMap"></video-preview>
      </template>
    </div>
    <div v-if="activeName == 'zxxc'">
      <SpecialPatrol></SpecialPatrol>
    </div>
    <div v-if="activeName == 'jdxc'">
      <FlexiblePatrol></FlexiblePatrol>
    </div>
    <div v-if="activeName == 'ddxc'">
      <DispatchPatrol></DispatchPatrol>
    </div>
    <div v-if="activeName == 'xcyb'">
      <MonthReport></MonthReport>
    </div>
    <div v-if="activeName == 'abnormal'">
      <AbnormalDetail></AbnormalDetail>
    </div>
    <recordDialog :show="addRecordDialog" :mendData="mendDataObj" @updateData="changeDialog"></recordDialog>
    <ratioDialog :show="addRatioDialog" @updateData="openRatio" v-if="addRatioDialog"></ratioDialog>
    <timeDialog :show="timeShowDialog" :dataObj="timeObj" @updateData="closeTimeDialog" @getNewList="getData" v-if="timeShowDialog"></timeDialog>
  </div>
</template>

<script>
import moment from "moment";
import {
  getQueryList,
  reqTReportRoadInfoRemove,
  cancelTReportRoadInfoRemove,
  gettReportRoadInfo,
  updateTime,
  pushFloodSeason
} from "@/api/roadSecurity/index.js";
import {
  gettVehicleInfo,
  getMainRoadInfoList,
  getDeptListByUser,
  workOrderFallback,
  getDepartmentList,
} from "@/api/common.js";
import { getDicts } from '@/api/system/dict/data'
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import DeptTree from "@/components/DeptTree/index.vue";
const FlexiblePatrol = () => import("./patrolType/flexiblePatrol.vue");
const SpecialPatrol = () => import("./patrolType/specialPatrol.vue");
const DispatchPatrol = () => import("./patrolType/dispatchPatrol.vue");
const MonthReport = () => import("./MonthReport/index.vue");
const AbnormalDetail = () => import("./abnormalDetail/index.vue")
const recordDialog = () => import('./recordDialog.vue')
const ratioDialog = () => import('./ratioDialog.vue')
const timeDialog = () => import('./timeDialog.vue')
export default {
  components: { VideoPreview, DeptTree, MonthReport, FlexiblePatrol, SpecialPatrol, DispatchPatrol, AbnormalDetail, recordDialog, ratioDialog, timeDialog },
  name: 'RoadSecurityQuery',
  watch: {
    '$route.query': {
      handler(n, o) {
        if (n.anaysis) {
          this.analsis = n.anaysis
        } else {
          this.analsis = null
        }
        if (n.timeType) {
          this.formInline.timeType = n.timeType
        }
        if (!n.userId) this.formInline.userId = null
        if (n.partolType || n.partolType == 0) {
          switch (n.partolType) {
            case '0':
              this.activeName = 'xclb'
              break;
            case '1':
              this.activeName = 'jdxc'
              break;
            case '2':
              this.activeName = 'zxxc'
              break;
            case '3':
              this.activeName = 'ddxc'
              break;
            default:
              break;
          }
        }
        if (n.mendDataReviewStatus) {
          this.formInline.mendDataReviewStatus = n.mendDataReviewStatus
        }
      },
      immediate: true
    },

    'formInline.timeType': {
      handler(n, o) {
        if (n != 'CUSTOM') {
          this.xcdate = []
        }
      },
      deep: true
    },
  },
  data() {
    return {
      roles:'',
      timeObj: {
        id: null,
        qfrqTime: null,
        startTime: null,
        xczTime: null,
        endTime: null,
      },
      timeShowDialog: false, //时间修改弹窗
      // 补录查询条件集合
      mendList: [
        {
          label: '是',
          val: '1'
        },
      ],
      isJtSh: false,
      mendDataObj: {
        id: null,
        mendDataAttachIds: null,
        mendDataAttachList: []
      },//补录材料数据对象
      addRecordDialog: false,
      addRatioDialog: false,
      isReturnBtn: false,// 是否有回退按钮
      // 是否有添加权限 如果有就显示专项巡查 机动巡查
      hasAddAuthority: false,
      // 月报权限
      hasMonthReport: false,
      activeName: 'xclb',
      flag: false,
      fromRouterName: '',
      analsis: 0,
      statusColorArr: ['#FFC656', '#2F7EF5', '#2F7EF5', '#E78911', '#33B388', '#EE2626', '#D0D0D0'],
      // 判断是否是 我的工作 跳过来调查询方法
      isMyView: false,
      // 存放复选框选中数据的id
      deleteList: [],
      //工单是否回退筛选条件
      optReturnList: [
        {
          label: "否",
          value: 0,
        },
        {
          label: "是",
          value: 1,
        },
      ],

      // 是否有异常说明集合
      abnormalList: [
        {
          label: '是',
          value: 1
        },
        {
          label: '否',
          value: 0
        },
      ],

      // 联级选择器的key
      cascaderKey: 0,
      // 状态
      status: "",
      fallbackAuthority: "",
      //  状态下拉框数据
      statusOpt: [],
      visible: false,
      isVideoPreview: false,
      videoDate: [],
      cllist: [],
      videoMap: {},
      formInline: {
        id: undefined,
        timeType: 'MONTH',
        companyId: "",
        orgId: "",
        status: "",
        isComplete: null,
        patrolRoadId: "",
        beginCreateTime: undefined,
        endCreateTime: undefined,
        // 巡查日期-开始
        patrolBeginTime: undefined,
        // 巡查日期-结束
        patrolEndTime: undefined,
        patrolNub: "",
        createBy: undefined,
        optReturn: undefined,
        createBeginTime: undefined,
        createEndTime: undefined,
        statusList: undefined,
        //  是否有巡查异常 0-无、1-有
        hasAbnormal: undefined,
        isFloodSeason: undefined,
      },
      xcdate: [],
      businessTypeList: [],
      depList: [],
      orgList: [],
      lxList: [],
      statusList: [
        {
          type: 0,
          name: "已指派",
        },
        {
          type: 1,
          name: "已开始",
        },
        {
          type: 2,
          name: "巡查中",
        },
        {
          type: 3,
          name: "已结束",
        },
        {
          type: 4,
          name: "完结",
        },
        {
          type: 5,
          name: "终止",
        },
        {
          type: 9,
          name: "忽略",
        },
      ],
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
            "Home",
            "PrevJump",
            "PrevPage",
            "Number",
            "NextPage",
            "NextJump",
            "End",
            "FullJump",
            "Total",
          ],
          perfect: true,
        },
        datas: [],
      },
    };
  },
  computed: {
    columns() {
      if (this.$store.state.user.userInfo.admin) {
        return [
          { type: 'checkbox', width: 50, align: "center", fixed: "left", },
          { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
            width: 150,
            fixed: "left"
          },
          {
            title: "部门名称",
            field: "orgDesc",
            align: "center",
            fixed: "left",
            width: 120,
          },
          {
            title: "巡查路段",
            field: "patrolRoadName",
            align: "center",
            width: 240,
          },
          {
            title: "巡查车号",
            field: "patrolNub",
            align: "center",
            width: 100,
          },
          {
            title: "签发领导",
            field: "signer",
            align: "center",
            width: 80,
          },
          {
            title: "趟次名称",
            field: "patrolTimesName",
            align: "center",
            width: 100,
          },
          {
            title: "出车里程",
            field: "startMileage",
            align: "center",
            width: 120,
          },
          {
            title: "收车里程",
            // field: "endMileage",
            slots: { default: "endMileage" },
            align: "center",
            width: 120,
          },
          {
            title: "是否有异常情况",
            field: "hasAbnormal",
            align: "center",
            width: 120,
          },
          {
            title: "桩号",
            slots: { default: "zh" },
            align: "center",
            width: 120,
          },
          {
            title: "巡查人员",
            field: "patrolUserName",
            align: "center",
            width: 180,
          },
          {
            title: "巡查时间",
            field: "rwksTime",
            slots: { default: "rwksTime" },
            align: "center",
            width: 200,
            sortable: true,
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
            width: 120,
            fixed: "right"
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
            width: 300,
            fixed: "right"
          },
        ]
      } else {
        return [
          { type: 'checkbox', width: 50, align: "center", fixed: "left", },
          { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
          {
            title: "单位名称",
            field: "companyDesc",
            align: "center",
            width: 150,
            fixed: "left"
          },
          {
            title: "部门名称",
            field: "orgDesc",
            align: "center",
            fixed: "left",
            width: 120,
          },
          {
            title: "巡查路段",
            field: "patrolRoadName",
            align: "center",
            width: 240,
          },
          {
            title: "巡查车号",
            field: "patrolNub",
            align: "center",
            width: 100,
          },
          {
            title: "签发领导",
            field: "signer",
            align: "center",
            width: 80,
          },
          {
            title: "趟次名称",
            field: "patrolTimesName",
            align: "center",
            width: 100,
          },
          {
            title: "出车里程",
            field: "startMileage",
            align: "center",
            width: 120,
          },
          {
            title: "收车里程",
            // field: "endMileage",
            slots: { default: "endMileage" },
            align: "center",
            width: 120,
          },
          {
            title: "是否有异常情况",
            field: "hasAbnormal",
            align: "center",
            width: 120,
          },
          //  {
          //    title: "是否推送养护",
          //    slots: { default: "hasConserve" },
          //    align: "center",
          //    width: 120,
          // },
          //  {
          //    title: "养护进度",
          //    slots: { default: "conserveStatus" },
          //    align: "center",
          //    width: 120,
          //  },
          {
            title: "桩号",
            slots: { default: "zh" },
            align: "center",
            width: 120,
          },
          {
            title: "巡查人员",
            field: "patrolUserName",
            align: "center",
            width: 180,
          },
          {
            title: "巡查时间",
            field: "rwksTime",
            slots: { default: "rwksTime" },
            align: "center",
            width: 200,
            sortable: true,
          },
          {
            title: "状态",
            field: "statusName",
            slots: { default: "status" },
            align: "center",
            width: 120,
            fixed: "right"
          },
          {
            title: "操作",
            slots: { default: "option" },
            align: "center",
            width: 300,
            fixed: "right"
          },
        ]
      }
    }
  },
  mounted() {
    this.roles = this.$store.getters.roles[0]
  
    // 判断是否有回退按钮
    if (this.$store.state.user.userInfo.admin) {
      this.isReturnBtn = true
      this.isJtSh = true
    }
    if (this.$store.state.user.roles.includes('jt_sh')) this.isJtSh = true
    // 权限判断
    // 添加权限(专项巡查、机动巡查)
    if (this.$store.state.user.permissions.includes('*') || this.$store.state.user.permissions.includes('roadSecurity:report')) {
      this.hasAddAuthority = true
    }

    // 月报权限
    if (this.$store.state.user.permissions.includes('*') || this.$store.state.user.permissions.includes('roadSecurity:query:monthReport')) {
      this.hasMonthReport = true
    }


    this.getParams()
    this.getDptData();
    if (this.$route.query.isComplete) {
      this.formInline.isComplete = this.$route.query.isComplete
    } else if (this.$route.query.isComplete == '0') {
      this.formInline.isComplete = this.$route.query.isComplete
    }
    this.flag = true
    this.getData();
    this.gettVehicleInfoList();
    // this.getMainRoadInfoData();
    getDicts('report_road_info_status').then(res => {
      this.statusOpt = res.data
    })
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
    closeTimeDialog() {
      this.timeShowDialog = false
    },
    openChangeDialog(row) {
      this.timeObj.id = row.id
      this.timeObj.qfrqTime = row.qfrqTime
      this.timeObj.startTime = row.startTime
      this.timeObj.xczTime = row.xczTime
      this.timeObj.endTime = row.endTime
      this.timeShowDialog = true
    },
    async switchChange(e, n) {
      const res = await updateTime(n.id)
      this.getData()
    },
    openRatio(value) {
      this.addRatioDialog = value
    },
    changeDialog(value) {
      this.addRecordDialog = value
      this.getData()
    },
    async toRecord(row) {
      const res = await gettReportRoadInfo(row.id)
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

        if (this.$route.query.companyId) {
          filteredObj.companyId = Number(this.$route.query.companyId)
          this.deptTreeChange(this.$route.query.companyId)
        }

        if (this.$route.query.id) {
          this.formInline.id = this.$route.query.id
        }

        this.formInline = { ...this.$route.query, ...filteredObj, statusList: this.$route.query?.statusList?.split(',') }
      }
    },
    // 任务状态改变
    statusChange() {
      this.formInline.isComplete = null
    },
    // 出车时间改变
    dateChange(e) {
      this.formInline.patrolBeginTime = moment(e[0]).format('yyyy-MM-DD HH:mm:ss')
      this.formInline.patrolEndTime = moment(e[1]).format('yyyy-MM-DD HH:mm:ss')
    },
    // 导出列表数据
    exportDoc() {
      if (this.xcdate.length > 0 && this.xcdate[1] && !this.xcdate[0]) {
        this.$message.warning('请选择开始时间')
        return
      }

      if (this.xcdate.length > 0 && this.xcdate[0] && !this.xcdate[1]) {
        this.$message.warning('请选择结束时间')
        return
      }
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };

      if (this.xcdate.length > 0) {
        param.patrolBeginTime = this.xcdate[0] ? moment(this.xcdate[0]).format("YYYY-MM-DD HH:mm:ss") : undefined;
        param.patrolEndTime = this.xcdate[1] ? moment(this.xcdate[1]).format("YYYY-MM-DD HH:mm:ss") : undefined;
      }



      // times版本已经舍弃 statusList
      if (param.statusList && param.statusList.length > 0) {
        param.status = param.statusList.join(',')
      }
      delete param.statusList
      this.download('/roadProducts/tReportRoadInfo/export', {
        ...param
      }, `路网巡查信息.xlsx`)
    },
    // 修改
    handleEdit(data) {
      this.$router.push({
        // path: "roadSecurityReport",
        path: "/roadSecurity/editPatrol",
        query: {
          id: data.id,
        },
      });
    },
    // 取消
    handleDel(row) {
      this.$confirm(`此操作将取消${row.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$prompt(`请填写取消原因?`, "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            inputValidator: (value) => {
              if (!value) {
                return "取消原因不能为空";
              }
            },
          })
            .then(({ value }) => {
              cancelTReportRoadInfoRemove({
                id: row.id,
                cancelReason: value,
              }).then((res) => {
                console.log(res);
                if (res.code == 200) {
                  this.$message({
                    type: "success",
                    message: "已取消!",
                  });
                  this.getData();
                }
              });
            })
            .catch(() => { });
        })
        .catch(() => { });
    },
    // 新增按钮跳转
    addNew() {
      this.$router.push('/roadSecurity/roadSecurityReport?type=CG')
    },
    // 排序
    sortChange(e) {
      this.formInline.isAsc = e.order
      this.getData()
    },
    // 部门级联选择器
    handleChange(ids) {
      // console.log(ids);
      this.formInline.orgId = ids[ids.length - 1];

      this.getMainRoadInfoData(this.formInline.orgId)
    },

    // 单位名称选择方法
    async deptTreeChange() {
      this.cascaderKey++;
      let { data } = await getDepartmentList(this.formInline.companyId);
      this.orgList = data;
    },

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
        vehcli: row.patrolNub,
        startTimeStamp: this.videoDate[0] / 1000,
        endTimeStamp: this.videoDate[1] / 1000,
        playTimeStamp: this.videoDate[0] / 1000,
      };
      this.visible = false;
      this.isVideoPreview = true;
    },
    toLaneRouteMap(row) {
      console.log(row);
      this.$router.push({
        path: "/roadSecurity/laneRouteMap",
        query: {
          type: 1,
          id: row.id,
        },
      });
    },
    async getMainRoadInfoData(orgId) {
      const res = await getMainRoadInfoList({ orgId });
      this.lxList = res.rows;
    },
    async gettVehicleInfoList() {
      const user = this.$store.getters.userInfo;
      const res = await gettVehicleInfo({ orgId: user.deptId });
      this.cllist = res.rows;
    },
    async getDptData() {
      const res = await getDeptListByUser();
      this.depList = res.data;
    },
    handlePrint(data, type) {
      this.$router.push({
        path: "roadSecurityPrint",
        query: {
          id: data.id,
          type,
        },
      });
    },
    handleDetail(data, type) {
      this.$router.push({
        path: "roadSecurityDetails",
        query: {
          id: data.id,
          type,
        },
      });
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
              return "回退删除不能为空";
            }
          },
        }).then(({ value }) => {

          reqTReportRoadInfoRemove({ ids: this.deleteList, reason: value }).then((res) => {
            this.getData();
            this.$message({
              message: "已删除",
              type: "success",
            });
            this.deleteList = []
          });

        })


      })
      // reqTReportRoadInfoRemove({ids:this.deleteList}).then((res) => {
      //   this.getData();
      // });
    },
    // 回退方法
    handleFallback(data) {


      this.$confirm(`此操作将回退${data.businessId}该工单, 是否继续?`, "提示", {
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
              workOrderFallback({
                businessId: data.businessId,
                returnReason: value,
                businessType: "XC",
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
    resetForm(formName) {
      this.formInline = {
        timeType: 'MONTH',
        companyId: "",
        orgId: "",
        status: "",
        patrolRoadId: "",
        beginCreateTime: undefined,
        endCreateTime: undefined,
        // 巡查日期-开始
        patrolBeginTime: undefined,
        // 巡查日期-结束
        patrolEndTime: undefined,
        patrolNub: "",
        createBy: undefined,
        optReturn: undefined,
        createBeginTime: undefined,
        createEndTime: undefined
      }
      // this.$refs[formName].resetFields();
      this.cascaderKey = 0;
      this.$refs.cascader.checkedValue = [];
      this.xcdate = []
      this.getData();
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

      // // 如果不是从 我的工作 跳过来的 用完带过来的参数之后就把他清空
      // if (!this.isMyView && !this.analsis) {
      //   this.formInline.createBeginTime = undefined
      //   this.formInline.createEndTime = undefined
      //   this.formInline.statusList = undefined
      // }

      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
        xcdate: this.xcdate,
        patrolType: 0
      };
      if (this.status == 6) {
        param.status = this.status;
      }
      if (param.xcdate?.length > 0) {

        param.patrolBeginTime = param.xcdate[0] ? moment(param.xcdate[0]).format("YYYY-MM-DD HH:mm:ss") : undefined;
        param.patrolEndTime = param.xcdate[1] ? moment(param.xcdate[1]).format("YYYY-MM-DD HH:mm:ss") : undefined;
      }

      if (param.date?.length > 0) {
        param.beginReportTime = moment(param.date[0]).format("YYYY-MM-DD");
        param.beginReportTime = moment(param.date[1]).format("YYYY-MM-DD");
      }

      delete param.xcdate

      // times版本已经舍弃 statusList
      if (param.statusList && param.statusList.length > 0) {
        param.status = param.statusList.join(',')
      }
      delete param.statusList

      const res = await getQueryList(param);

      // 手动拼接桩号数据和判断是否有养护
      res.rows.forEach((item) => {
        if (item.childList && item.childList.length > 0) {
          let arr = []
          let conserList = []
          if (item.childList[0].nodeList && item.childList[0].nodeList.length > 0) {
            item.childList[0].nodeList.map((item1) => {
              // if (item1.eventType == 4) {
              //   item.hasConserve = true
              //   conserList.push(`${item1.inspectionIssues.problemName}:${item1.processingStatus == 0 ? '无' : item1.processingStatus == 1 ? '开始实施' : item1.processingStatus == 2 ? '已完工' :item1.processingStatus == 3?'已验收': ''}`)
              // }

              arr.push(`K${item1.locationKm ? item1.locationKm : ''}+${item1.locationM ? item1.locationM : '000'}`)
            })
          }


          item.zh = arr.join(',')
          // item.conserveStatus = conserList.join(',')
        }
      })
      this.table.datas = [];
      this.table.datas = res.rows;
      // this.table.datas = [1];
      this.table.page.total = res.total;
      this.table.loading = false;
      this.isMyView = false
      this.flag = false
    },
    // 复选框选中方法
    checkboxChange(e) {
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
    handleFlood(data) {
   
      this.$confirm(`此操作将推送${data.businessId}该工单, 是否继续?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          pushFloodSeason(JSON.stringify(data.id).trim()).then((res) => {
            this.getData();
            this.$message({
              message: "操作成功",
              type: "success",
            });
          });
        })
        .catch(() => { });
    }
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #fff;
}

::v-deep .el-input--medium .el-input__inner {
  width: 155px;
}

::v-deep
  .vxe-table--render-default
  .col--last.col--ellipsis:not(.col--active)
  > .vxe-cell {
  overflow: visible !important;
  white-space: normal !important;
}
</style>