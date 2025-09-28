<!-- 无人机查询 -->
<template>
  <div class="app-container">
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
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-form-item label="" prop="orgId">
              <el-cascader :show-all-levels="false" placeholder="请选择部门名称" :key="cascaderKey" :options="orgList"
                @change="handleChange" :props="{ value: 'id' }" ref="cascader"></el-cascader>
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
              <el-input v-model="formInline.droneName" placeholder="请输入无人机名称"></el-input>
            </el-form-item>
          </el-col>

          <!-- <el-col :span="3">
              <el-form-item label="" prop="status">
                <el-select v-model="formInline.status" clearable placeholder="请选择任务状态" @change="statusChange">
                  <el-option v-for="item in statusOpt" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
                </el-select>
              </el-form-item>
            </el-col> -->


          <!-- <el-col :span="3">
              <el-form-item label="" prop="hasAbnormal">
                <el-select v-model="formInline.hasAbnormal" clearable placeholder="请选择是否有异常情况">
                  <el-option v-for="item in abnormalList" :key="item.value" :label="item.label"
                    :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col> -->
          <el-col :span="24">
            <el-form-item label="桩号" prop="startLocationK">
              <el-row style="width:400px;">
                <el-col :span="12">
                  <el-input placeholder="公里" v-model="formInline.stakeK">
                    <template slot="prepend">K</template>
                  </el-input>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="" prop="startLocationM">
                    <el-input placeholder="米" v-model="formInline.stakeM">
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
            <el-button type="primary" @click="addNew">添加</el-button>
          </el-col>
          <el-col :span="3" v-hasPermi="['drone:delete']">
            <el-button type="primary" @click="handleDelete(deleteList)">删除</el-button>
          </el-col>
          <el-col :span="3">
            <el-button type="primary" @click="exportDoc">导出</el-button>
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
      <vxe-grid highlight-hover-row stripe border max-height="700" :loading="table.loading" :columns="columns"
        :data="table.datas" @sort-change="sortChange" :sort-config="{ remote: true }" @checkbox-change="checkboxChange"
        @checkbox-all="selectAllCheckboxChange" class="mytable-scrollbar">
        <template #zh="{ row }">
          {{ row.zh || '-' }}
        </template>
        <template #option="{ row }">
          <el-row>
            <el-col :span="8">
              <el-button type="text" @click="handleDetail(row, 'info')">查看</el-button>
            </el-col>
            <!-- <el-col :span="8" v-if="[0, 1, 2, 3, 4].includes(Number(row.status))">
              <el-button type="text" @click="handleEdit(row)">修改</el-button>
            </el-col> -->
            <el-col :span="8" v-if="((row.pfStatus == 1 && (type ==101 || type ==102 || type ==103 || type ==105 || type ==106 || type ==107)) || (row.pfStatus == 0 && (type ==1 || type ==100 || type ==104 || type ==108|| type ==109))) && row.status == 0">
              <el-button type="text" @click="handleQf(row)">签发</el-button>
            </el-col>
            <el-col :span="8" v-if="[0].includes(Number(row.status))">
              <el-button type="text" @click="handleDel(row)">取消</el-button>
            </el-col>
            <!-- <el-col :span="8" v-if="row.status == '4' && isReturnBtn">
                <el-button type="text" @click="handleFallback(row)">回退</el-button>
              </el-col> -->
            <div class="el-button--medium el-button--text el-button" @click="handleDetail(row, 'edit')"
              v-if="row.status == '5' || row.status == 5 " v-hasPermi="['drone:audit']">审批</div>
          </el-row>
        </template>
        <template #status="{ row }">
          <el-tag :color="statusColorArr[row.status]" style="border: none;" effect="dark">{{ row.statusDesc
          }}</el-tag>
        </template>
        <template #rwksTime="{ row }">
          {{ row.rwksTime + "~" + row.rwjsTime }}
          <!-- {{ row.patrolDate }} -->
        </template>
      </vxe-grid>
      <VxePager align="left" background :loading="table.loading" :current-page="table.page.currentPage"
        :page-size="table.page.pageSize" :total="table.page.total"
        :layouts="['Sizes', 'PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Total']" @page-change="handlePageChange">
      </VxePager>
    </div>

    <!-- 签发弹窗 -->
    <el-dialog title="签发" :visible.sync="dialogVisible" width="40%">
      <el-form :model="ruleForm" label-width="100px" :rules="rules" ref="queryForm" :inline="true">
        <el-row>
        <el-form-item label-width="100px" label="部门名称" prop="orgDesc"   v-if="ruleForm.pfStatus == 0">
          <el-cascader  :show-all-levels="false" popper-class="cascader" ref="cascader" :key="cascaderKey"
            :options="DWList" @change="handlePfChange" :props="{ value: 'id' }"
            expand-trigger="hover"></el-cascader>
        </el-form-item>
        </el-row>
           <el-row>
        <el-form-item label-width="100px" label="路线" prop="roadId"   v-if="ruleForm.pfStatus == 0">
          <el-select clearable v-model="ruleForm.roadId" @change="changeRoad" placeholder="请选择">
            <el-option v-for="(item, i) in pFlxList" :key="item.id + '-' + i" :label="item.roadDesc"
              :value="item.id"></el-option>
          </el-select>
        </el-form-item>
       </el-row>
           <el-row>
        <el-form-item label="桩号位置" :prop="'stakeK'" :rules="{
          required: true,
          message: '不能为空',
          trigger: 'change',
        }"
          v-if="ruleForm.pfStatus == 0"
        >

          <div style="display: flex">
            <el-input placeholder="公里" v-model="ruleForm.stakeK" style="width: 150px">
              <template slot="prepend">{{ ruleForm.locationType == 2 ? ruleForm.patrolDirection : '' }}K</template>

            </el-input>
            <el-input placeholder="米" v-model="ruleForm.stakeM" style="width: 150px">
              <template slot="prepend">+</template>
            </el-input>
          </div>

        </el-form-item>
         </el-row>
           <el-row>
        <el-form-item label-width="100px" label="操作人员" prop="operUserId" v-if="ruleForm.pfStatus == 1">
          <el-select v-model="ruleForm.operUserId" placeholder="请选择" @change="userChange">
            <el-option v-for="item in xcbzList" :key="item.userId" :label="item.nickName"
              :value="item.userId"></el-option>
          </el-select>
        </el-form-item>
         </el-row>
           <el-row>
        <el-form-item label-width="100px" label="无人机号" prop="droneId"  v-if="ruleForm.pfStatus == 1">
          <el-select v-model="ruleForm.droneId" placeholder="请选择" @change="changeDrone">
            <el-option v-for="item in cllist" :key="item.id" :label="item.deviceName" :value="item.id"></el-option>
          </el-select>

        </el-form-item>
         </el-row>
      </el-form>

      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="comfirmQf">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  gettVehicleInfo,
  getMainRoadInfoList,
  getDeptListByUser,
  workOrderFallback,
  getDepartmentList,
  getUserList,
    getDepartmentTree,
} from "@/api/common.js";

import { droneList, droneDelete, updateDispatch, cancelDroneWork } from '@/api/drone'
import { droneMachineList } from '@/api/propertyInfo.js'
export default {
  name: 'DroneQuery',
  data() {
    return {
      type:null,
      xcbzList: [],
      dialogVisible: false,
      ruleForm: {
        operUserId: null,
        orgId: null,
        roadId: null,
        stakeK: null,
        stakeM: null,
        droneId: null
      },
      DWList: [],
      pFlxList: [],
      cllist: [],
      rules: {},
      isJtSh: false,
      addRecordDialog: false,
      isReturnBtn: false,// 是否有回退按钮
      flag: false,
      fromRouterName: '',
      analsis: 0,
      statusColorArr: ['#FFC656', '#2F7EF5', '#2F7EF5', '#E78911', '#33B388', '#E78911', '#33B388'],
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
      // 联级选择器的key
      cascaderKey: 0,
      // 状态
      status: "",
      //  状态下拉框数据
      statusOpt: [],
      visible: false,
      isVideoPreview: false,
      videoDate: [],
      cllist: [],
      videoMap: {},
      formInline: {
        id: undefined,
        companyId: "",
        orgId: "",
        status: "",
        droneName: null,
        routeId: null,
        roadId: null,
        pfStatus: null,
        stakeK: null,
        stakeM: null
      },
      xcdate: [],
      businessTypeList: [],
      depList: [],
      orgList: [],
      lxList: [],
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
      columns: [
        { type: 'checkbox', width: 50, align: "center", fixed: "left", },
        { type: 'seq', width: 50, title: "序号", align: "center", fixed: "left", },
        {
          title: "单位名称",
          field: "companyName",
          align: "center",
          width: 150,
          fixed: "left"
        },
        {
          title: "部门名称",
          field: "orgName",
          align: "center",
          fixed: "left",
          width: 120,
        },
        {
          title: "巡查路段",
          field: "roadName",
          align: "center",
        },
        {
          title: "无人机名称",
          field: "droneName",
          align: "center",
        },
        {
          title: "任务",
          field: "taskDesc",
          align: "center",
        },
        {
          title: "任务时间",
          field: "taskTime",
          align: "center",
        },
        {
          title: "桩号",
          slots: { default: "zh" },
          align: "center",
          width: 120,
        },
        {
          title: "状态",
          // field: "statusDesc",
          slots: { default: "status" },
          align: "center",
          width: 120,
          fixed: "right"
        },
        {
          title: "操作",
          slots: { default: "option" },
          align: "center",
          width: 200,
          fixed: "right"
        },
      ],
    };
  },
  mounted() {
    // // 判断是否有回退按钮
    // if (this.$store.state.user.userInfo.admin) {
    //   this.isReturnBtn = true
    //   this.isJtSh = true
    // }
    this.type = this.$store.state.user.userInfo.dept.type
    this.getDptData();
    this.getData();
    this.gettVehicleInfoList();
  },

  activated() {
    if (!this.flag) {
      !this.table.loading && this.getData();
    }
  },
  methods: {
    // 签发弹窗部门选择
    async handlePfChange(ids){
       this.ruleForm.orgId = ids[ids.length - 1];
      const res = await getMainRoadInfoList({ orgId:this.ruleForm.orgId });
      this.pFlxList = res.rows;
    },
    changeRoad(value) {
      const res = this.pFlxList.find((e) => e.id == value)
      this.ruleForm.routeId = res.routeId
      this.ruleForm.roadName = res.roadDesc
    },
    changeDrone(value) {
      const res = this.cllist.find((e) => e.id == value)
      this.ruleForm.droneName = res.deviceName
    },
    userChange(e) {
      const obj = this.xcbzList.find(i => i.userId == e)
      this.ruleForm.operUserName = obj.nickName
    },
    async comfirmQf() {
      const res = await updateDispatch({
        id: this.ruleForm.id,
        operUserId: this.ruleForm.operUserId,
        operUserName: this.ruleForm.operUserName,
        stakeK:this.ruleForm.stakeK,
        stakeM:this.ruleForm.stakeM,
        orgId:this.ruleForm.orgId,
        roadId:this.ruleForm.roadId,
        roadName:this.ruleForm.roadName,
        routeId:this.ruleForm.routeId,
        droneId:this.ruleForm.droneId,
        droneName:this.ruleForm.droneName
      })
      if (res.code == 200) {
        this.$message.success('派发成功')
        this.getData()
        this.dialogVisible = false
      }

    },
    async handleQf(e) {

      const user = this.$store.getters.userInfo;
      // 获取部门列表
      const res1 = await getDepartmentTree({ ancestors: e.companyId || user.companyId, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
      this.getxcbzData(e.orgId)
      this.ruleForm = JSON.parse(JSON.stringify(e))
      this.dialogVisible = true
    },
    // 巡查人员列表
    async getxcbzData(id) {
      const user = this.$store.getters.userInfo;
      const res = await getUserList({
        pageNum: 1,
        pageSize: 100,
        // roleKey: "lwxc",
        roleKeyStr: "lwxc,xcbz",
        deptId: id || user.dept.deptId,
      });
      this.xcbzList = res.rows;
    },
    changeDialog(value) {
      this.addRecordDialog = value
      this.getData()
    },

    // 导出列表数据
    exportDoc() {
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      this.download('/roadProducts/droneTask/export', {
        ...param
      }, `无人机任务信息.xlsx`)
    },
    // 修改
    handleEdit(data) {
      this.$router.push({
        // path: "roadSecurityReport",
        path: "/drone/report",
        query: {
          id: data.id,
        },
      });
    },
    // 取消
    handleDel(row) {
      this.$confirm(`此操作将取消该工单, 是否继续?`, "提示", {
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
              cancelDroneWork({
                ids: [row.id],
                reason: value,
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
      this.$router.push('/drone/report')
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
    async getMainRoadInfoData(orgId) {
      const res = await getMainRoadInfoList({ orgId });
      this.lxList = res.rows;
    },
        async gettVehicleInfoList(Id) {
            const user = this.$store.getters.userInfo;
            const res = await droneMachineList({ orgId: Id })
            this.cllist = res.rows;
        },
    async getDptData() {
      const res = await getDeptListByUser();
      this.depList = res.data;
    },
    handleDetail(data, type) {
      this.$router.push({
        path: "droneDetail",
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

          droneDelete({ ids: this.deleteList, reason: value }).then((res) => {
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
        id: undefined,
        companyId: "",
        orgId: "",
        status: "",
        droneName: null,
        routeId: null,
        roadId: null,
        pfStatus: null,
        stakeK: null,
        stakeM: null
      }
      this.getData();
    },
    handlePageChange({ currentPage, pageSize }) {
      this.table.page.currentPage = currentPage;
      this.table.page.pageSize = pageSize;
      this.getData();
    },
    async getData() {

      this.table.loading = true;
      const param = {
        ...this.formInline,
        pageNum: this.table.page.currentPage,
        pageSize: this.table.page.pageSize,
      };
      const res = await droneList(param);
      // 手动拼接桩号数据
      res.rows.forEach((item) => {
        item.zh = 'K' + item.stakeK + '+' + item.stakeM
      })
      this.table.datas = res.rows;
      this.table.page.total = res.total;
      this.table.loading = false;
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
</style>