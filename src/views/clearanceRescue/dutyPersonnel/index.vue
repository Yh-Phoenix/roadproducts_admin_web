<template>
  <div class="duty_personnel">

    <vxe-grid stripe border resizable auto-resize max-height="730" :columns="columns" :data="table.datas">
      <template #clearanceTypeDesc="{ row }">
        <!-- {{ row.qzlxType }} -->
      </template>

      <!-- <template #rescueVehicleList="{ row }">
        {{ row.rescueVehicleList ? row.rescueVehicleList.map(t => rescuedWreckerNumber).join(',') : '' }}
      </template> -->

      <template #operation="{ row }">
        <el-button type="text" @click="handleDetails(row)">查看</el-button>
        <el-button type="text" @click="handleProcessOrder(row)">处理工单</el-button>
      </template>


    </vxe-grid>


    <el-dialog class="process_orders_dialog" :visible.sync="processOrdersDialog" size="full" width="50%" :title="'处理工单'"
      top="20vh">
      <el-form ref="form" :model="processOrdersData" :rules="rules" label-width="auto">

        <div class="section_title">{{ processOrdersData.section }}</div>

        <el-row>
          <div class="dialog_item">

            <div class="left_item">
              <div class="lable">
                <svg t="1710396584564" class="icon" viewBox="0 0 1024 1024" version="1.1"
                  xmlns="http://www.w3.org/2000/svg" p-id="2408" width="14" height="14">
                  <path
                    d="M512 254.5a27 27 0 0 0 27-27v-132a27 27 0 0 0-54 0v132a27 27 0 0 0 27 27zM641.2 289.08a27 27 0 0 0 36.88-9.88l66-114.28a27 27 0 1 0-46.77-27l-66 114.28a27 27 0 0 0 9.89 36.88zM896.83 290.68a27 27 0 0 0-36.88-9.88l-114.28 66a27 27 0 1 0 27 46.77l114.28-66a27 27 0 0 0 9.88-36.89zM345.92 279.2a27 27 0 0 0 46.77-27l-66-114.28a27 27 0 0 0-46.77 27zM251.34 393.54a27 27 0 1 0 27-46.77l-114.28-66a27 27 0 0 0-27 46.77zM790.75 754H745V554.85a231.22 231.22 0 0 0-68.29-164.58c-44.12-44.12-102.51-68.42-164.51-68.42a231.58 231.58 0 0 0-164.68 68.42C303.4 434.39 279 492.84 279 554.85V754h-45.75c-55.62 0-100.87 45.38-100.87 101s45.25 101 100.87 101h557.5c55.62 0 100.87-45.38 100.87-101s-45.25-101-100.87-101zM333 554.85c0-47.58 18.81-92.47 52.73-126.4a177.86 177.86 0 0 1 126.46-52.6c47.58 0 92.38 18.68 126.3 52.6A177.61 177.61 0 0 1 691 554.85V754H333zM790.75 902h-557.5a47 47 0 0 1 0-94h557.5a47 47 0 0 1 0 94z"
                    p-id="2409" fill="#999999"></path>
                </svg>
                <span>报警人：</span>
              </div>
              <div class="item_content">
                {{ processOrdersData.callPolice }} {{ processOrdersData.callPolice && processOrdersData.policePhone && '-'
                }}
                {{ processOrdersData.policePhone }}
              </div>
            </div>

            <div class="right_item">
              <div class="lable">
                故障车牌号：
              </div>
              <div class="item_content">
                {{ processOrdersData.wreckerNumber }}
              </div>
            </div>

          </div>
        </el-row>

        <el-row>
          <el-form-item label="是否有可用资源：" prop="isAvailable">
            <el-radio v-model="processOrdersData.isAvailable" label="1">是</el-radio>
            <el-radio v-model="processOrdersData.isAvailable" label="0">否</el-radio>
          </el-form-item>
        </el-row>

        <el-row>
          <el-form-item label="救援形式：" prop="rescueType">
            <el-radio v-model="processOrdersData.rescueType" label="1">自主救援</el-radio>
            <el-radio v-model="processOrdersData.rescueType" label="2">社会救援</el-radio>
          </el-form-item>
        </el-row>


        <el-row>
          <el-col :span="12">
            <el-form-item label="签发人员：" prop="signerId">
              <el-select v-model="processOrdersData.signerId" clearable placeholder="请选择签发人">
                <el-option v-for="item in qfrList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>


        </el-row>


        <el-row style="position: relative;" v-for="(t, i) in processOrdersData.clearanceResourceList" :key="i">

          <el-col :span="8">
            <el-form-item label="清障车辆：" :prop="'clearanceResourceList.' + i + '.clearanceVehicle'" :rules="{
              required: true,
              message: '清障车辆不能为空',
              trigger: 'change',
            }">
              <el-select v-model="t.clearanceVehicle" :placeholder="'请选择'">
                <el-option v-for="(item, index) in cllist" :key="index" :label="item.vehicleNo"
                  :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="清障司机：" :prop="'clearanceResourceList.' + i + '.clearanceDriverId'" :rules="{
              required: true,
              message: '清障司机不能为空',
              trigger: 'change',
            }">
              <el-select ref="selectLabel" v-model="t.clearanceDriverId" clearable placeholder="请选择清障司机">
                <el-option v-for="item in qzryList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="8">
            <el-form-item label="清障人员：" :prop="'clearanceResourceList.' + i + '.personnelIds'" :rules="{
              required: true,
              message: '清障人员不能为空',
              trigger: 'change',
            }">
              <el-select ref="selectLabel" v-model="t.personnelIds" clearable placeholder="请选择清障人员">
                <el-option v-for="item in qzryList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <div class="clearance_resource_list_btns">
            <div class="btn" v-if="i == 0" @click="addClearanceResourceList">+</div>
            <div class="btn btn2" v-else @click="delClearanceResourceList(i)">-</div>
          </div>


        </el-row>



      </el-form>

    </el-dialog>

  </div>
</template>

<script>
import { workOrderList } from '@/api/dutyPersonnel'
import { getUserList, noFilterPersonnelVehicles } from "@/api/common.js";

export default {

  data() {
    return {
      // 表格配置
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
        {
          title: "公司名称",
          field: "company",
          align: "center",
          width: 200,
        },
        {
          title: "部门名称",
          field: "orgDesc",
          align: "center",
          width: 200,
        },
        {
          title: "清障类型",
          // slots: { default: 'clearanceTypeDesc' },
          field: "clearanceTypeDesc",
          align: "center",
          width: 130,
        },
        {
          title: "路线+路段",
          field: "routeSection",
          align: "center",
        },
        {
          title: "被救援车辆信息",
          // slots: { default: 'rescueVehicleList' },
          field: "wreckerNumber",
          align: "center",
        },
        {
          title: "事件描述",
          field: "note",
          align: "center",
        },
        {
          title: "创建时间",
          field: "createTime",
          align: "center",
          width: 150,
        },
        {
          title: "操作",
          slots: { default: 'operation' },
          align: "center",
          width: 160,
        },
      ],

      queryData: {

      },

      // 签发人列表
      qfrList: [],
      // 清障人员列表
      qzryList: [],
      // 清障车牌
      cllist: [],

      // 处理工单弹窗
      processOrdersDialog: false,
      // 处理工单弹窗绑定的数据
      processOrdersData: {
        // 路段
        section: undefined,
        // 报警人
        callPolice: undefined,
        // 清障车号
        wreckerNumber: undefined,
        // 是否有可用资源
        isAvailable: '1',
        // 救援形式
        rescueType: '1',

        // 清障人员和车辆信息
        clearanceResourceList: [
          {
            clearanceVehicle: undefined,//清障车辆
            clearanceDriverId: undefined,//清障司机用户id
            clearanceDriver: undefined,//清障司机
            personnelIds: undefined,//清障人员
            clearancePersonList: undefined,//清障人员集合
          }
        ],

        orgId: undefined,
        companyId: undefined,
        callPolice: undefined,
        policePhone: undefined,
        wreckerNumber: undefined,
      },
      // 已选择清障人员列表
      personnelIds: [],

      // 弹窗显示
      isShow: false,

      // 表单校验
      rules: {
        isAvailable: [
          { required: true, message: "请选择是否有可用资源", trigger: "change" }
        ],
        rescueType: [
          { required: true, message: "请选择救援形式", trigger: "change" }
        ],

        signerId: [
          { required: true, message: "请选择签发人员", trigger: "change" }
        ],

        clearanceResourceList: {
          clearanceVehicle: [{ required: true, message: '请选择清障车辆', trigger: 'blur' }],
          clearanceDriverId: [{ required: true, message: '请选择清障司机', trigger: 'blur' }],
        }
      }

    };
  },

  mounted() {
    this.getData()
  },

  methods: {

    // 删除数据
    delClearanceResourceList(index) {
      this.processOrdersData.clearanceResourceList = this.processOrdersData.clearanceResourceList.filter((t, i) => i != index)
    },

    // 添加数据
    addClearanceResourceList() {
      this.processOrdersData.clearanceResourceList.push({
        clearanceVehicle: undefined,//清障车辆
        clearanceDriverId: undefined,//清障司机用户id
        clearanceDriver: undefined,//清障司机
        personnelIds: undefined,//清障人员
        clearancePersonList: undefined,//清障人员集合
      })
    },

    // 重置
    reset() {
    },

    // 获取签发人 清障人员 清障司机列表
    async getList() {
      const user = this.$store.getters.userInfo;

      // 签发人列表请求
      const { rows } = await getUserList({
        pageNum: 1,
        pageSize: 100,
        secondDeptId: user.dept.deptId,
        isFilter: false
      });
      this.qfrList = rows

      // 清障人员列表获取
      const res2 = await noFilterPersonnelVehicles(this.processOrdersData.orgId);
      this.qzryList = res2?.data.users
      this.cllist = res2?.data.vehicles.filter(t => t.vehicleNo);
    },

    // 处理工单
    handleProcessOrder(data) {
      this.reset()
      this.processOrdersDialog = true

      // 从列表拿的数据赋值给弹窗用
      for (const key in this.processOrdersData) {
        // 判断列表数据某个值是否有 如果没有就不需要赋值  且这个key在弹窗数据里要有
        if (data[key] && key in this.processOrdersData) {
          this.processOrdersData[key] = data[key]
        }
      }

      this.getList()
    },

    handleDetails() {


    },

    async getData() {
      let data = await workOrderList(this.queryData)

      data.rows.map(t => {
        t.routeSection = t.section + '+' + t.direction
      })
      this.table.datas = data.rows
      // console.log(data);
    },
  },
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

.process_orders_dialog {

  .section_title {
    font-family: Source Han Sans, Source Han Sans;
    font-weight: 800;
    font-size: 18px;
    color: #333333;
    line-height: 22px;
    text-align: left;
    font-style: normal;
    text-transform: none;
  }

  .dialog_item {
    display: flex;
    padding: 15px 0;
    border-bottom: 1px solid #bbb;

    .left_item,
    .right_item {
      display: flex;
      align-items: center;
      color: #666666;
      min-width: 20%;

      .lable {
        display: flex;
        align-items: center;
        font-size: 14px;

        svg {
          margin-right: 4px;
        }
      }
    }

    .right_item {
      margin-left: 20px;

      .item_content {
        padding: 4px 8px;
        color: #2f7ef5;
        background: #F2F2FD;
        border-radius: 2px 2px 2px 2px;
      }
    }

  }

  .clearance_resource_list_btns {
    position: absolute;
    top: 50%;
    right: -25px;
    transform: translateY(-80%);

    .btn {
      width: 16px;
      height: 16px;
      line-height: 16px;
      border-radius: 50%;
      color: #fff;
      font-weight: bold;
      background-color: #2f7ef5;
      cursor: pointer;
      box-sizing: border-box;
      text-align: center;

      &.btn2 {
        background-color: #d01d1d;
      }
    }
  }

}

.duty_personnel {

  padding: 15px;

}
</style>