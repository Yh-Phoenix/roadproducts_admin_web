<!-- 涉路施工查询 -->
<template>
    <div class="app-container" v-loading="loading">
  
      <el-tabs v-hasPermi="['roadRelatedConstuction:monthReport']" v-model="activeName" @tab-click="handleClick">
        <el-tab-pane label="涉路施工信息" name="sllb"></el-tab-pane>
        <el-tab-pane label="涉路施工月报" name="slyb"></el-tab-pane>
      </el-tabs>
  
      <div v-show="activeName == 'sllb'">
        <div class="params">
          <el-form :inline="true" ref="ruleForm" :model="formInline">
            <el-form-item label="" prop="companyId">
              <el-select @change="companyChange" v-model="formInline.companyId" clearable placeholder="请选择单位名称">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
  
            <el-form-item label="" prop="regulatoryDeptId">
              <el-cascader placeholder="请选择监管中队" v-model="formInline.regulatoryDeptId" popper-class="cascader"
                ref="cascader" :key="cascaderKey" :options="DWList"
                :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
            </el-form-item>
  
            <el-form-item label="" prop="projectName">
              <el-input v-model="formInline.projectName" clearable placeholder="请输入项目名称"></el-input>
            </el-form-item>
            <el-form-item label="" prop="type">
              <el-select v-model="formInline.type" clearable placeholder="请选择项目类型">
                <el-option v-for="item in dict.type.road_construct_type" :key="item.value" :label="item.label"
                  :value="item.value"></el-option>
              </el-select>
            </el-form-item>
  
            <el-form-item label="" prop="status">
              <el-select v-model="formInline.status" placeholder="请选择工单状态" clearable>
                <el-option v-for="item in dict.type.road_construct_status" :key="item.value" :label="item.label"
                  :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
  
            <el-form-item label="" prop="item">
              <el-select v-model="formInline.phaseType" placeholder="请选择所属阶段" clearable>
                <el-option v-for="item in itemList" :key="item.id" :label="item.label" :value="item.id">
                </el-option>
              </el-select>
            </el-form-item>
  
  
            <el-form-item label="创建时间：" prop="establishDate">
              <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
              <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
              <el-radio v-model="formInline.timeType" label="CUSTOM" @change="radioChange"  >自定义</el-radio>
  
              <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;" v-model="formInline.establishDate[0]"
                type="datetime" placeholder="开始日期">
              </el-date-picker>
              <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                format="yyyy-MM-dd HH:mm:ss" style="width: 150px;margin-right: 8px;" v-model="formInline.establishDate[1]"
                type="datetime" placeholder="结束日期">
              </el-date-picker>
            </el-form-item>
            <el-row>
              <el-form-item>
                <el-button v-hasPermi="['roadRelatedConstuction:report']" type="primary" @click="handleAdd">添加</el-button>
              </el-form-item>
              <el-form-item>
                <el-button v-hasPermi="['roadRelatedConstuction:delete']" type="primary"
                  @click="handleDelete(deleteList)">删除</el-button>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleExport">导出</el-button>
              </el-form-item>
            </el-row>
  
          </el-form>
          <!-- 查询 -->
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
          <!-- <el-row style="margin-bottom: 20px"><el-button @click="toAdd()" type="primary">新增</el-button></el-row> -->
          <vxe-grid @checkbox-change="checkboxChange" @checkbox-all="selectAllCheckboxChange" :cell-style="cellStyle"
            highlight-hover-row stripe border max-height="700" @page-change="handlePageChange" :pager-config="table.page"
            :loading="table.loading" :columns="columns" :data="table.datas" class="mytable-scrollbar">
            <template #status="{ row }">
              <el-tag :color="statusColorArr[row.status]" style="border: none;" effect="dark">{{ row.statusDesc
              }}</el-tag>
            </template>
            <template #date="{ row }">
              {{ row.constructStartTime }}-{{ row.constructEndTime }}
            </template>
            <template #option="{ row }">
              <el-col :span="6">
                <span v-hasPermi="['roadRelatedConstuction:roadConstructionList:details']"
                  @click="handleDetail(row, 'info')" class="click-sapn">详情</span>
              </el-col>
              <el-col :span="6">
                <span v-if="row.status == 0 || row.status == 1" v-hasPermi="['roadRelatedConstuction:report']"
                  @click="toEdit(row)" class="click-sapn">修改</span>
              </el-col>
              <el-col :span="12">
                <span v-if="[0, 1].includes(Number(row.status))"
                  v-hasPermi="['roadRelatedConstuction:projectMaterialReportingList:materialUpload']"
                  @click="toMaterialUploadDetails(row)" class="click-sapn">待材料上传</span>
              </el-col>
  
              <!-- 集团审核 -->
              <el-col :span="6">
                <span v-if="[3].includes(Number(row.status))"
                  v-hasPermi="['roadRelatedConstuction:roadConstructionApprovalList']" @click="handleDetail(row, 'edit')"
                  class="click-sapn">审核</span>
              </el-col>
  
              <!-- 子集团审核 -->
              <el-col :span="6">
                <span v-if="[2].includes(Number(row.status))"
                  v-hasPermi="['roadRelatedConstuction:roadConstructionApprovalList2']" @click="handleDetail(row, 'edit')"
                  class="click-sapn">审核</span>
              </el-col>
  
              <el-col :span="6">
                <span v-if="row.status == 5" v-hasPermi="['roadRelatedConstuction:fallback']" @click="handleFallback(row)"
                  class="click-sapn">回退</span>
              </el-col>
              <el-col :span="12">
                <span v-if="row.status == 4"
                  v-hasPermi="['roadRelatedConstuction:projectMaterialReportingList:licenseUpload']"
                  @click="toLicenseUploadDetails(row)" class="click-sapn">待许可上传</span>
              </el-col>
              <el-col :span="6">
                <span v-if="row.status == 4" v-hasPermi="['roadRelatedConstuction:return']" @click="handleReturn(row)"
                  class="click-sapn">撤回</span>
              </el-col>
            </template>
  
          </vxe-grid>
        </div>
  
        <el-dialog class="process_orders_dialog" :visible.sync="detailsDialog" size="full" width="40%" :title="'涉路施工创建'"
          top="20vh">
          <el-form :model="ruleForm" :rules="rules" ref="ruleForm2" label-width="100px" class="demo-ruleForm">
  
            <el-row>
              <el-col :span="24">
                <el-form-item label="项目名称：" prop="projectName">
                  <el-input v-model="ruleForm.projectName" placeholder="请输入"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
  
            <el-row>
              <el-col :span="24">
                <el-form-item label="监管部门：" prop="regulatoryDeptId">
                  <el-cascader style="width: 100% !important;" placeholder="请选择监管中队" v-model="ruleForm.regulatoryDeptId"
                    popper-class="cascader" ref="cascader" :key="cascaderKey" :options="regulatoryDeptList"
                    :props="{ value: 'id', checkStrictly: true, emitPath: false, multiple: true }"
                    expand-trigger="hover"></el-cascader>
                </el-form-item>
              </el-col>
            </el-row>
  
            <el-row>
              <el-col :span="12">
                <el-form-item label="项目类型：" prop="type">
                  <el-select v-model="ruleForm.type" clearable placeholder="请选择">
                    <el-option v-for="item in dict.type.road_construct_type" :key="item.value" :label="item.label"
                      :value="item.value"></el-option>
                  </el-select>
  
                </el-form-item>
              </el-col>
  
              <el-col :span="12">
                <el-form-item label="建设单位：" prop="buildOrgName">
                  <el-input style="width: 217px !important;" v-model="ruleForm.buildOrgName" placeholder="请输入"></el-input>
                </el-form-item>
              </el-col>
  
            </el-row>
  
            <el-row v-if="ruleForm.type == 6">
              <el-col :span="12">
                <el-form-item label="具体类型：" prop="typeDesc">
                  <el-input style="width: 217px !important;" v-model="ruleForm.typeDesc" placeholder="请输入"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
  
            <el-row>
              <el-col :span="12">
                <el-form-item label="施工单位：" prop="constructOrgName">
                  <el-input style="width: 217px !important;" v-model="ruleForm.constructOrgName"
                    placeholder="请输入"></el-input>
                </el-form-item>
              </el-col>
  
              <el-col :span="12">
                <el-form-item label="所属公司：" prop="companyId">
                  <el-select @change="companyChange2" v-model="ruleForm.companyId" clearable placeholder="请选择单位名称">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
  
            </el-row>
  
  
            <el-row v-for="(item, i) in ruleForm.placeList" :key="i">
              <el-col :span="12">
                <el-form-item class="place_item" label="施工地点：" :prop="'placeList.' + i + '.place'" :rules="{
                  required: true,
                  message: '施工地点不能为空',
                  trigger: 'blur',
                }">
                  <el-input style="width: 217px !important;" v-model="item.place" placeholder="请输入"></el-input>
  
                  <div @click="addPlace" class="place_btn btn1" v-if="i == 0">
                    +
                  </div>
                  <div @click="delPlace(item.id)" class="place_btn" v-if="i != 0">
                    -
                  </div>
  
                </el-form-item>
              </el-col>
            </el-row>
  
  
  
  
          </el-form>
          <div class="btn-group" style="display: flex;justify-content: center;margin-top: 100px;">
            <el-button @click="detailsDialog = false">取消</el-button>
            <el-button type="primary" @click="submitForm('ruleForm2')">提交</el-button>
          </div>
        </el-dialog>
  
        <el-dialog class="process_orders_dialog" :visible.sync="licenseDialog" size="full" width="40%" :title="'许可证上传'"
          top="20vh">
          <div class="hftzd_add"><el-button @click="addNew" type="primary">新增</el-button></div>
          <el-form :model="licenseForm">
            <div v-for="(item, index) in licenseForm.data" :key="index">
              <div class="hftzd_add" v-if="index > 0"><el-button @click="deleteNew(index)" type="danger">删除</el-button>
              </div>
              <el-row>
                <el-col :span="9">
                  <el-form-item label="施工日期" :prop="`data[${index}].date`" :rules="{
                    required: true,
                    message: '施工日期不能为空',
                    trigger: 'change',
                  }">
                    <el-date-picker v-model="item.date" type="daterange" range-separator="至" start-placeholder="开始日期"
                      end-placeholder="结束日期">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
  
              <el-row>
                <el-col :span="9">
                  <el-form-item label="行政许可决定书" prop="name">
                    <upload :objParams="{ replaceBtn: true, newStyleClass: true }" :atmLimit="999"
                      :filesList="item.filesList" @returnRes="_returnRes" @returnResDel="_returnResDel" :Index="index">
                      <div class="attach_btn" v-if="item.imgsList && item.imgsList.length<1">
                        上传附件
                      </div>
                    </upload>
                  </el-form-item>
                </el-col>
  
              </el-row>
            </div>
            <div class="btn-group" style="display: flex;justify-content: center;margin-top: 100px;">
              <el-button @click="licenseDialog = false">取消</el-button>
              <el-button type="primary" @click="licenseSubmitForm(0)">保存</el-button>
              <el-button type="primary" @click="licenseSubmitForm(1)">提交审核</el-button>
            </div>
  
  
          </el-form>
  
        </el-dialog>
  
  
      </div>
  
      <div v-if="activeName == 'slyb'">
        <MonthReport></MonthReport>
      </div>
  
    </div>
  </template>
  
  <script>
  import { materialSubmit, saveRoadConstruct, getRoadConstructList, removeWorkOrder, returnRoadConstuction, getRoadInfo } from "@/api/roadRelatedConstuction/index.js";
  import { getDeptList, getDeptListByUser, workOrderFallback, getDepartmentTree, noFilterDepartmentList } from "@/api/common.js";
  import moment from 'moment';
  import MonthReport from '../MonthReport/index'
  const upload = () => import("@/components/upload/uploadFile");
  
  export default {
    components: { MonthReport, upload },
    name: 'RoadConstructionList',
    dicts: ['road_construct_status', 'road_construct_type'],
    watch: {
      'formInline.timeType': {
        handler(n, o) {
          if (n != 'CUSTOM') {
            this.formInline.establishDate = []
          }
        },
        deep: true
      },
      '$route.query': {
        handler(n) {
            console.log(this.$route.name);
            
          if ((!n.statusList && !n.createBy && !n.startTime) || this.$route.name != 'RoadConstructionList/workEnter') {
            return
          }
          n.userId ? this.formInline.userId = n.userId : this.formInline.userId = null
          this.formInline.statusList = n.statusList ? n.statusList.split(',') : undefined
          this.formInline.createBy = n.createBy || undefined
          this.formInline.optReturn = n.optReturn || undefined
          // 非我的工作跳转
          if (!n.isRoad) {
            this.formInline.timeType = n.timeType || undefined
            if (n.timeType == 'CUSTOM') this.formInline.establishDate = [moment(n.startTime).format('yyyy-MM-DD HH:mm:ss'), moment(n.endTime).format('yyyy-MM-DD HH:mm:ss')]
            // 我的工作跳转
          } else {
            // 清除原先的查询条件
            this.formInline = {
              timeType: 'MONTH',
  
              companyId: undefined,
              // 监管中队
              regulatoryDeptId: undefined,
              businessType: undefined,
              statusList: undefined,
              status: undefined,
              optReturn: undefined,
              // 创建日期
              establishDate: [],
              // 项目类型
              type: undefined,
              createBy: undefined,
              optReturn: undefined
  
            }
            this.formInline.statusList = n.statusList ? n.statusList.split(',') : undefined
            switch (n.timeType) {
              case 'MONTH':
                let firstDayOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
                let lastDayOfMonth = new Date();
                this.formInline.updateStartTime = moment(firstDayOfMonth).format('yyyy-MM-DD 00:00:00')
                this.formInline.updateEndTime = moment(lastDayOfMonth).format('yyyy-MM-DD HH:mm:ss')
                break;
              case 'YEAR':
                let firstDayOfYear = new Date(new Date().getFullYear(), 0, 1);
                let lastDayOfYear = new Date();
                this.formInline.updateStartTime = moment(firstDayOfYear).format('yyyy-MM-DD 00:00:00')
                this.formInline.updateEndTime = moment(lastDayOfYear).format('yyyy-MM-DD HH:mm:ss')
                break;
              case 'CUSTOM':
                this.formInline.updateStartTime = moment(n.startTime).format('yyyy-MM-DD HH:mm:ss')
                this.formInline.updateEndTime = moment(n.endTime).format('yyyy-MM-DD HH:mm:ss')
                break;
              default:
                break;
            }
          }
          this.isMyView = true
          // 如果已经发送请求了 就不需要再发一次
          // !this.table.loading && this.getData()
  
        },
        immediate: true
      }
    },
    data() {
      return {
        businessId: null,
        loading: false,
        // 许可上传弹窗
        licenseDialog: false,
        // 许可上传弹窗绑定的数据
        licenseForm: {
          data: [{
            businessId: '',
            status: 4,
            license: '',
            constructStartTime: '',
            constructEndTime: '',
            date: [],
            filesList: []
          }]
        },
        //许可上传文件
        filesList: [],
        imgsList: [],
  
        // 监管部门列表
        regulatoryDeptList: [],
  
        // 创建工单弹窗
        detailsDialog: false,
  
        // 创建工单弹窗数据绑定
        ruleForm: {
          projectName: undefined,
          regulatoryDeptId: undefined,
          type: undefined,
          buildOrgName: undefined,
          constructOrgName: undefined,
          companyId: undefined,
          placeList: [
            {
              place: undefined,
              id: Date.now()
            },
  
          ],
  
        },
        rules: {
          regulatoryDeptId: [{ required: true, message: "请选择", trigger: "change" }],
          constructTime: [
            { required: true, message: "请选择", trigger: "change" },
          ],
          companyName: [{ required: true, message: "请填写", trigger: "change" }],
          projectName: [{ required: true, message: "请填写", trigger: "blur" }],
          buildOrgName: [{ required: true, message: "请填写", trigger: "blur" }],
          place: [{ required: true, message: "请填写", trigger: "blur" }],
          typeDesc: [{ required: true, message: "请填写", trigger: "blur" }],
          constructOrgName: [
            { required: true, message: "请填写", trigger: "blur" },
          ],
          type: [{ required: true, message: "请选择", trigger: "change" }],
          date: [{ required: true, message: "请选择", trigger: "change" }],
          companyId: [{ required: true, message: "请选择", trigger: "change" }],
          acceptanceTime: [
            { required: true, message: "请选择", trigger: "change" },
          ],
        },
  
        activeName: 'sllb',
        statusColorArr: ['#ee2626', '#ffc656', '#e78911', '#e78911', '#2f7ef5', '#33b388'],
        // 判断是否是 我的工作 跳过来调查询方法
        isMyView: false,
        // 当前复选框选中数据的id
        deleteList: [],
        // 部门列表
        DWList: [],
        cascaderKey: 0,
  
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
  
        // 项目类型集合
        projectTypeList: [
          {
            label: '立交枢纽',
            value: 1
          },
          {
            label: '电力上跨',
            value: 2
          },
          {
            label: '桥梁上跨',
            value: 3
          },
          {
            label: '道路下穿',
            value: 4
          },
          {
            label: '管道穿越',
            value: 5
          },
        ],
  
        itemList: [
          {
            label: '立项阶段',
            id: 1
          },
          {
            label: '评审阶段',
            id: 2
          },
          {
            label: '许可证书阶段',
            id: 3
          },
          {
            label: '完结',
            id: 4
          },
        ],
  
        formInline: {
          timeType: 'MONTH',
  
          companyId: undefined,
          // 监管中队
          regulatoryDeptId: undefined,
          businessType: undefined,
          statusList: undefined,
          status: undefined,
          optReturn: undefined,
          // 创建日期
          establishDate: [],
          // 项目类型
          type: undefined,
          createBy: undefined,
          optReturn: undefined
  
        },
        businessTypeList: [],
  
        depList: [],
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
          datas: [{ businessId: "1" }],
        },
        columns: [
          { type: 'checkbox', width: 50, align: "center", fixed: "left", },
          { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
          {
            title: "单位名称",
            field: "companyName",
            align: "center",
            fixed: "left",
            width: 150,
          },
          {
            title: "监管中队",
            field: "regulatoryDeptName",
            align: "center",
            // fixed: "left",
            width: 200,
          },
          {
            title: "项目名称",
            field: "projectName",
            align: "center",
            fixed: "left",
            width: 240,
          },
          {
            title: "项目类型",
            field: "typeDesc",
            align: "center",
            fixed: "left",
            width: 120,
          },
          {
            title: "赔(补)偿收入（万元）",
            field: "totalCost",
            align: "center",
            width: 160,
          },
          {
            title: "建设单位",
            field: "buildOrgName",
            align: "center",
            width: 220,
          },
          {
            title: "施工单位",
            field: "constructOrgName",
            align: "center",
            width: 220,
          },
  
          {
            title: "施工日期",
            // field: "constructStartTime",
            slots: { default: "date" },
            align: "center",
            width: 220,
          },
  
          {
            title: "创建时间",
            field: "createTime",
            align: "center",
            width: 160,
          },
          // {
          //   title: "施工地点",
          //   field: "place",
          //   align: "center",
          // },
          {
            title: "办结时间",
            field: "completeTime",
            align: "center",
            width: 160,
          },
  
  
          {
            title: "状态",
            field: "statusDesc",
            slots: { default: "status" },
            align: "center",
            fixed: "right",
            width: 120,
          },
          {
            title: "所属阶段",
            field: "phaseTypeDesc",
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
        ],
  
        // 回退权限
        fallbackAuthority: false
      };
    },
    // 路由被keep-alive缓存时 返回该页面触发
    activated() {
      
        this.getData();
    },
    mounted() {
      // admin或者大队长显示回退按钮
      this.$store.state.user.roles.map(t => {
        if (t == 'admin' || t == 'jtld') {
          this.fallbackAuthority = true
        }
      })
  
      // 从 我的工作  跳转过来
      // if (this.$route.query.statusList) {
      //   this.formInline.statusList = this.$route.query.statusList
      // }
      this.getDptData();
      this.getData();
  
    },
    methods: {
      // 选择自定义时间清除我的工作带过来的时间筛选
      radioChange(e){
        this.formInline.updateStartTime = null
        this.formInline.updateEndTime = null
        
      },
      // 重置许可上传表单
      resetLicenseForm() {
        this.licenseForm = {
          data: [
            {
              businessId: '',
              status: 1,
              license: '',
              constructStartTime: '',
              constructEndTime: '',
              date: [],
              imgsList: [],
              filesList: []
            }
          ],
        }
      },
  
      _returnRes(row) {
        const obj = {
          name: row.fileName,
          attachId: row.id,
        };
        if (this.licenseForm.data[row.Index].imgsList) {
          this.licenseForm.data[row.Index].imgsList.push(obj);
        } else {
          this.licenseForm.data[row.Index].imgsList = []
          this.licenseForm.data[row.Index].imgsList.push(obj);
        }
      },
      _returnResDel(items) {
        const obj = {
          name: items.fileName || items.response.data.fileName,
          attachId: items.id || items.response.data.id,
        };
        this.licenseForm.data[items.Index].imgsList = this.licenseForm.data[items.Index].imgsList.filter(t => t.attachId != obj.attachId)
  
      },
  
      async licenseSubmitForm(status) {
        let bool = false
        this.licenseForm.data.map((item) => {
          if (item.imgsList.length <= 0) {
            this.$message.warning('行政许可决定书不能为空！')
            bool = true
          }
          if (!item.date[0] || !item.date[1]) {
            this.$message.warning('施工日期不能为空！')
            bool = true
          }
        })
        if (bool) return
  
        this.licenseForm.data.forEach((item) => {
          item.license = item.imgsList.map(e => e.attachId).join(',')
          item.constructStartTime = moment(item.date[0]).format("YYYY-MM-DD")
          item.constructEndTime = moment(item.date[1]).format("YYYY-MM-DD")
        })
  
        const res = await materialSubmit({ licenseList: this.licenseForm.data, businessId: this.businessId, status })
        if (res.code == 200) {
          this.$message.success('提交成功！')
          this.getData()
          this.licenseDialog = false
        }
      },
  
      // 工单创建-添加施工地点
      addPlace() {
        this.ruleForm.placeList.push({ place: undefined, id: Date.now() })
      },
      // 工单创建-删除施工地点
      delPlace(id) {
        this.ruleForm.placeList = this.ruleForm.placeList.filter(t => t.id != id)
      },
  
      // 工单创建
      handleAdd() {
        // 由于打开弹窗是异步操作 在detailsDialog赋值为true后 会先执行表单重置的方法 然后在打开弹窗 这样执行表单重置方法时会找不到ref绑定的元素
        new Promise((resolve, reject) => {
          this.detailsDialog = true
          this.getRegulatoryDeptList()
          resolve()
        }).then(res => {
          this.$refs['ruleForm2'].resetFields();
          // 默认所属公司为当前用户所在的公司
  
          let companyId = this.$store.state.user.userInfo.companyId
          let obj = this.depList.find(t => t.deptId == companyId);
          if (obj) {
            this.ruleForm.companyId = obj.deptId
            this.ruleForm.companyName = obj.deptName
          }
  
        })
  
  
      },
  
      // 工单创建提交
      submitForm(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
  
  
            let params = JSON.parse(JSON.stringify(this.ruleForm))
  
            params.place = params.placeList.map(t => t.place).join(',')
            params.regulatoryDeptId = params.regulatoryDeptId.map(t => t).join(',')
            delete params.placeList
            console.log(params);
  
  
            const res = await saveRoadConstruct(params);
            if (res.code == 200) {
              this.$message.success("数据填报成功");
              this.$refs[formName].resetFields();
              this.getData();
              this.detailsDialog = false
            }
          } else {
            console.log("error submit!!");
            return false;
          }
        });
      },
  
      // 导航栏改变
      handleClick(tab, e) {
        this.activeName = tab.name
      },
  
      handleReturn(e) {
        // console.log(e);
        this.$confirm('此操作将撤回该工单, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          returnRoadConstuction(e.id).then(res => {
            if (res.code == 200) {
              this.$message({
                type: 'success',
                message: '撤回成功!'
              });
              this.getData()
            }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          });
        });
      },
      cellStyle(data) {
        // console.log(data);
        // console.log(col); 
      },
  
      // 导出按钮
      handleExport() {
        if (this.formInline.establishDate[1] && !this.formInline.establishDate[0]) {
          this.$message.warning('请选择开始时间')
          return
        }
        if (this.formInline.establishDate[0] && !this.formInline.establishDate[1]) {
          this.$message.warning('请选择结束时间')
          return
        }
  
        const param = {
          ...this.formInline,
          pageNum: this.table.page.currentPage,
          pageSize: this.table.page.pageSize,
          // timeType: this.formInline.establishDate && this.formInline.establishDate.length > 0 ? 'CUSTOM' : undefined,
          beginTime: this.formInline.establishDate && this.formInline.establishDate[0] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[0] : undefined,
          endTime: this.formInline.establishDate && this.formInline.establishDate[1] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[1] : undefined,
          // statusList: this.formInline.statusList || this.formInline.statusList === '0' ? [this.formInline.statusList] : undefined
        };
        delete param.establishDate
        // times版本已经舍弃 statusList
        if (param.statusList && param.statusList.length > 0) {
          param.status = param.statusList.join(',')
        }
        delete param.statusList
  
        this.download('/roadProducts/roadConstruct/export', {
          ...param
        }, `涉路施工信息.xlsx`)
  
      },
  
      // 材料上传
      toMaterialUploadDetails(data) {
        this.$router.push({
          path: "materialUploadDetails",
          query: {
            id: data.id,
          },
        });
      },
      // 许可上传按钮
      async toLicenseUploadDetails(data) {
        this.loading = true;
  
        const res = await getRoadInfo(data.id);
  
        this.resetLicenseForm()
        this.licenseDialog = true
        if (res.data.licenseList) this.licenseForm.data = res.data.licenseList
        this.licenseForm.data.forEach((item, index) => {
          if (!item.imgsList) item.imgsList = []
          if (item.licenseAttachList) {
            item.filesList = item.licenseAttachList?.map(t => {
              t.name = t.fileName
              t.url = process.env.VUE_APP_BASE_API + t.fileUrl
              item.imgsList.push({
                name: t.fileName,
                attachId: t.id,
              })
              return t
            })
          }
          if (!item.date) item.date = []
          // 将日期date变成响应式数据
          this.$set(this.licenseForm.data, index, {
            ...this.licenseForm.data[index],
            date: [item.constructStartTime || '', item.date[1] = item.constructEndTime || '']
          });
          // this.$nextTick(()=>{
          //     item.date[0] = item.constructStartTime || ''
          //     item.date[1] = item.constructEndTime || ''
          // })
  
  
        })
        this.businessId = data.businessId
        this.loading = false;
        // this.filesList = res.data.licenseList?.map(t => {
        //   t.name = t.fileName
        //   t.url = process.env.VUE_APP_BASE_API + t.fileUrl
        //   this.imgsList.push({
        //     name: t.fileName,
        //     attachId: t.id,
        //   });
        //   return t
        // })
  
  
  
        // this.licenseForm.businessId = data.businessId
  
        // this.licenseForm.date[0] = res.data.constructStartTime || ''
        // this.licenseForm.date[1] = res.data.constructEndTime || ''
        // this.loading = false;
  
  
  
      },
      addNew() {
        this.licenseForm.data.push({
          businessId: '',
          status: 4,
          license: '',
          constructStartTime: '',
          constructEndTime: '',
          date: [],
          filesList: [],
          imgsList: [],
        })
      },
      deleteNew(index) {
        this.licenseForm.data = this.licenseForm.data.filter((i, index1) => index != index1)
      },
      // 修改按钮操作
      toEdit(data) {
        localStorage.setItem('project', JSON.stringify(data))
        this.$router.push({
          path: "roadRelatedConstuctionReport",
          query: {
            businessId: data.id,
            type: true
          },
        });
      },
  
      // 复选框选中方法
      checkboxChange(e) {
        if (e.checked) {
          this.deleteList.push(e.row.id)
        } else {
          this.deleteList = this.deleteList.filter(item => item != e.row.id)
        }
        // console.log(this.deleteList);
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
  
      //删除按钮操作
      handleDelete(ids) {
        if (ids.length == 0) {
          this.$message({
            message: '未选中要删除的数据',
            type: 'warning'
          });
          return
        }
  
        //  ids = ids.map(t=>t).join(',')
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
  
                removeWorkOrder({ ids: ids, reason: value, }).then((res) => {
                  this.getData();
                  this.$message({
                    message: "已删除",
                    type: "success",
                  });
                });
              })
          })
      },
  
  
      // 涉路施工创建弹窗所属公司改变
      async companyChange2(e) {
        // this.ruleForm.regulatoryDeptId = undefined
        if (!e) {
          this.ruleForm.companyId = undefined
          this.ruleForm.companyName = undefined
          // this.regulatoryDeptList = []
          return
        }
        // 根据选中的公司id找到公司名称
        this.ruleForm.companyName = this.depList.find(t => t.deptId == e).deptName;
      },
  
      // 获取监管部门集合
      async getRegulatoryDeptList() {
        const res1 = await noFilterDepartmentList(this.$store.state.user.userInfo.companyId)
        this.cascaderKey++
        this.regulatoryDeptList = res1.data
      },
  
  
      // 公司选择
      async companyChange(e) {
        if (!e) {
          this.formInline.companyId = undefined
          this.formInline.regulatoryDeptId = undefined
          this.DWList = []
          return
        }
        const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
        this.cascaderKey++
        this.DWList = res1.data;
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
              workOrderFallback({ businessId: data.businessId, returnReason: value, businessType: 'SL', rId: data.id }).then((res) => {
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
  
      async getDptData() {
        const res = await getDeptListByUser({});
        this.depList = res.data;
  
  
  
      },
      handleDetail(data, type) {
        this.$router.push({
          path: '/roadRelatedConstuction/roadConstructionDetails',
          query: {
            id: data.id,
            type
          }
        })
      },
      resetForm(formName) {
        this.$refs[formName].resetFields();
        this.formInline.updateStartTime = null
        this.formInline.updateEndTime = null
        this.formInline.timeType = "MONTH"
        this.table.page.currentPage = 1;
        this.table.page.pageSize = 10;
        this.formInline.status = null
        this.formInline.statusList = null
        this.getData()
      },
      handlePageChange({ currentPage, pageSize }) {
        this.table.page.currentPage = currentPage;
        this.table.page.pageSize = pageSize;
        this.getData();
      },
      async getData() {
        // if (!this.isMyView) {
        //   this.formInline.statusList = undefined
        // }
        if (this.formInline.status || this.formInline.status == '0') {
          this.formInline.statusList = [this.formInline.status]
        }
  
        console.log(this.formInline.statusList);
        
        if (this.formInline.establishDate[1] && !this.formInline.establishDate[0]) {
          this.$message.warning('请选择开始时间')
          return
        }
        if (this.formInline.establishDate[0] && !this.formInline.establishDate[1]) {
          this.$message.warning('请选择结束时间')
          return
        }
        const param = {
          ...this.formInline,
          pageNum: this.table.page.currentPage,
          pageSize: this.table.page.pageSize,
          // timeType: this.formInline.establishDate && this.formInline.establishDate.length > 0 ? 'CUSTOM' : undefined,
          beginTime: this.formInline.establishDate && this.formInline.establishDate[0] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[0] : undefined,
          endTime: this.formInline.establishDate && this.formInline.establishDate[1] && this.formInline.establishDate.length > 0 ? this.formInline.establishDate[1] : undefined,
          // statusList: this.formInline.statusList || this.formInline.statusList === '0' ? [this.formInline.statusList] : undefined
        };
        console.log(param);
        
  
  
  
        delete param.establishDate
  
        // times版本已经舍弃 statusList
        if (param.statusList && param.statusList.length > 0) {
          param.status = param.statusList.join(',')
        }
        delete param.statusList
  
        this.table.loading = true;
        const res = await getRoadConstructList(param);
        this.table.page.total = res.total;
        this.table.loading = false;
        this.table.datas = res.rows
        this.isMyView = false
      },
    },
  };
  </script>
  <style>
  .cascader .el-cascader-panel .el-checkbox,
  .cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
  }
  
  .cascader .el-cascader-panel .el-checkbox__inner,
  .cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
  }
  
  .cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
  }
  </style>
  <style lang="scss" scoped>
  // .process_orders_dialog ::v-deep .el-input__inner {
  //   width: 217px !important;
  // }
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
  
  
  .attach_btn {
    width: 88px;
    height: 32px;
    line-height: 2;
    color: #2F7EF5;
    border-radius: 2px 2px 2px 2px;
    border: 1px solid #2F7EF5;
  }
  
  .place_item {
    position: relative;
  
    .place_btn {
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      line-height: 16px;
      border-radius: 50%;
      color: #fff;
      background-color: #d01d1d;
      font-weight: 800;
      cursor: pointer;
      box-sizing: border-box;
      text-align: center;
      font-size: 14px;
  
      &.btn1 {
        background-color: #2f7ef5;
      }
  
  
    }
  
  
  
  
  }
  
  .hftzd_add {
    display: flex;
    justify-content: flex-end;
  }
  
  .params {
    display: flex;
  }
  
  .app-container {
    background-color: #fff;
  
    .click-sapn {
      color: #3783F5;
      cursor: pointer;
    }
  }
  </style>