<!-- 清障救援报表 -->
<template>
  <div class="app-container" v-loading="table.loading || table1.loading">
    <el-button @click="returnData" v-show="!typeShow || !mileageShow" style="margin: 10px 0;">返回</el-button>
    <div style="margin: 10px 0;" v-show="typeShow && mileageShow">
      <el-button :type="activeName == 'first' ? 'primary' : ''" @click="handleClick('first')">车辆数量</el-button>
      <el-button :type="activeName == 'second' ? 'primary' : ''" @click="handleClick('second')">使用年限和行驶里程数</el-button>
    </div>
    <div v-show="activeName == 'first'">
      <div class="params">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
          <el-form-item label="公司类型" prop="companyId" v-show="typeShow">
            <el-select v-model="companyType" clearable placeholder="请选择"
              @change="value => companyChange(value, 'type')">
              <!-- <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option> -->
              <el-option v-for="(item, index) in depList" :key="index" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="公司名称" prop="companyId">
            <el-select v-model="formInline.companyId" :disabled="!typeShow" clearable placeholder="请选择"
              @change="value => companyChange(value, 'other')">
              <el-option v-for="item in departList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="所属部门" prop="companyId" v-show="deptShow">
            <el-select v-model="formInline.deptId" clearable placeholder="请选择">
              <el-option v-for="item in departmentList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="车辆能源类型" prop="companyId">
            <el-select v-model="formInline.energyType" clearable placeholder="请选择">
              <el-option v-for="item in careEnergyTypeList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item>
            <el-button type="primary" @click="getData">查询</el-button>
          </el-form-item>
          <el-form-item>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
        </el-form>
        <el-row>
          <el-button type="primary" @click="exportReport('num')">导出报表<i class="el-icon-arrow-right"></i></el-button>
        </el-row>
      </div>
      <!-- 表格数据 -->
      <div>
        <!-- :pager-config="table.page" 分页功能(暂时不要) -->
        <!-- <vxe-grid border :cell-style="tableCellStyle" :span-method="colspanMethod" resizable auto-resize max-height="700"
          @page-change="handlePageChange" :loading="table.loading" :columns="columns" :data="table.datas"
          :row-config="{ isHover: true }" @cell-click="cellClickEvent" class="mytable-scrollbar">
          <template #operation="{ row }">
            <span v-if="row.companyDesc != '总计'" @click="goDetails(row)" style="cursor: pointer;color: #1890ff;">详情</span>
          </template>
</vxe-grid> -->
        <el-table :data="table.datas"  row-key="id" border lazy :load="numLoad" max-height="700"  style="width: 100%; overflow-x: hidden;"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"  class="mytable-scrollbar">
          <el-table-column prop="deptDesc" label="所属公司" align="center">
          </el-table-column>
          <el-table-column prop="name" label="巡查车辆情况" align="center">
            <el-table-column align="center" label="车辆数量(辆)">
              <el-table-column align="center" prop="xcInUseCount" label="在用" width="74">
              </el-table-column>
              <el-table-column align="center" prop="xcMaintainCount" label="维修维保" width="74">
              </el-table-column>
              <el-table-column align="center" prop="xcDeactivateCount" label="停用" width="74">
              </el-table-column>
              <el-table-column align="center" prop="xcTotalCount" label="合计" width="74">
              </el-table-column>
            </el-table-column>
            <el-table-column  align="center" label="车辆类型(辆)">
              <el-table-column align="center" prop="xcJCCount" label="轿车" width="74">
              </el-table-column>
              <el-table-column align="center" prop="xcPKCCount" label="皮卡车" width="74">
              </el-table-column>
              <el-table-column align="center" prop="xcQTCount" label="其他" width="74">
              </el-table-column>
            </el-table-column>
            <el-table-column align="center" label="车辆设备安装情况">
              <el-table-column align="center" prop="xcDWDeviceCnt" label="定位设备个数" width="74">
              </el-table-column>
              <el-table-column align="center" prop="xcYTDeviceCnt" label="云台个数" width="74">
              </el-table-column>
            </el-table-column>
          </el-table-column>
          <el-table-column prop="name" label="清障车辆情况" align="center">
            <el-table-column label="车辆数量(辆)" align="center">
              <el-table-column align="center" prop="qzInUseCount" label="在用" width="74">
              </el-table-column>
              <el-table-column align="center" prop="qzMaintainCount" label="维修维保" width="74">
              </el-table-column>
              <el-table-column align="center" prop="qzDeactivateCount" label="停用" width="74">
              </el-table-column>
              <el-table-column align="center" prop="qzTotalCount" label="合计" width="74">
              </el-table-column>
            </el-table-column>
            <el-table-column align="center" label="车辆类型(辆)">
              <el-table-column align="center" prop="qzPBCCount" label="平板车" width="74">
              </el-table-column>
              <el-table-column align="center" prop="qzTDCCount" label="拖吊车" width="74">
              </el-table-column>
              <el-table-column align="center" prop="qzDCCount" label="旋转型（吊车）" width="74">
              </el-table-column>
              <el-table-column align="center" prop="qzQTCount" label="其他" width="74">
              </el-table-column>
            </el-table-column>
            <el-table-column align="center" label="车辆设备安装情况">
              <el-table-column align="center" prop="qzDWDeviceCnt" label="定位设备个数" width="74">
              </el-table-column>
              <el-table-column align="center" prop="qzYTDeviceCnt" label="云台个数" width="74">
              </el-table-column>
            </el-table-column>
          </el-table-column>
          <el-table-column  label="操作" align="center" width="100">
            <template slot-scope="scope">
                <div v-if="scope.row.deptDesc != '总计'" @click="goDetails(scope.row)" style="cursor: pointer;color: #1890ff;">详情</div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <div v-show="activeName == 'second'">
      <div class="params">
        <el-form :inline="true" ref="ruleForm1" :model="formInline">
          <el-form-item label="公司类型" prop="companyId">
            <el-select v-model="companyType" :disabled="!mileageShow" clearable placeholder="请选择"
              @change="value => companyChange(value, 'type')">
              <!-- <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option> -->
              <el-option v-for="(item, index) in depList" :key="index" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="公司名称" prop="companyId">
            <el-select v-model="formInline.companyId" :disabled="!mileageShow" clearable placeholder="请选择">
              <el-option v-for="item in departList" :key="item.deptId" :label="item.deptName"
                :value="item.deptId"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="车辆类型" prop="companyId">
            <el-select v-model="formInline.type" clearable placeholder="请选择">
              <el-option v-for="item in carTypeList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="车辆能源类型" prop="companyId">
            <el-select v-model="formInline.energyType" clearable placeholder="请选择">
              <el-option v-for="item in careEnergyTypeList" :key="item.dictValue" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item> -->
          <el-form-item>
            <el-button type="primary" @click="getData1">查询</el-button>
          </el-form-item>
          <el-form-item>
            <el-button @click="resetForm('ruleForm1')">重置</el-button>
          </el-form-item>
        </el-form>
        <el-row>
          <el-button type="primary" @click="exportReport('exportMeleage')">导出报表<i
              class="el-icon-arrow-right"></i></el-button>
        </el-row>
      </div>
      <div>
        <!-- <vxe-grid border :span-method="colspanMethod" resizable auto-resize max-height="700"
          @page-change="handlePageChange" :loading="table1.loading" :columns="column1s" :data="table1.datas"
          @cell-click="cellClickEvent" class="mytable-scrollbar">

          <template #operation="{ row }">
            <span v-if="row.companyDesc != '总计'" @click="goDetails(row)"
              style="cursor: pointer;color: #1890ff;">详情</span>
          </template>
        </vxe-grid> -->
        <el-table :data="table1.datas"  row-key="id" border lazy :load="yearLoad" max-height="700"  style="width: 100%; overflow-x: hidden;"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"  class="mytable-scrollbar">
          <el-table-column prop="deptDesc" label="所属公司" align="center" width="180">
          </el-table-column>
          <el-table-column  label="巡查车辆情况" align="center">
            <el-table-column align="center" label="使用年限">
              <el-table-column align="center" prop="xcVehicleLifeWithin3Years" label="3年以内" >
              </el-table-column>
              <el-table-column align="center" prop="xcVehicleLife3To5Years" label="3-5年" >
              </el-table-column>
              <el-table-column align="center" prop="xcVehicleLife6To10Years" label="6-10年" >
              </el-table-column>
              <el-table-column align="center" prop="xcVehicleLifeMoreThan10Years" label="10年以上" >
              </el-table-column>
            </el-table-column>
            <el-table-column  align="center" label="行驶里程数">
              <el-table-column align="center" prop="xcVehicleMileageWithin10" label="10万以内" >
              </el-table-column>
              <el-table-column align="center" prop="xcVehicleMileage10To20" label="10-20万" >
              </el-table-column>
              <el-table-column align="center" prop="xcVehicleMileage20To30" label="20-30万" >
              </el-table-column>
              <el-table-column align="center" prop="xcVehicleMileageThan30" label="30万以上" >
              </el-table-column>
            </el-table-column>
          </el-table-column>
          <el-table-column prop="name" label="清障车辆情况" align="center">
            <el-table-column label="使用年限" align="center">
              <el-table-column align="center" prop="qzVehicleLifeWithin3Years" label="3年以内" >
              </el-table-column>
              <el-table-column align="center" prop="qzVehicleLife3To5Years" label="3-5年" >
              </el-table-column>
              <el-table-column align="center" prop="qzVehicleLife6To10Years" label="6-10年" >
              </el-table-column>
              <el-table-column align="center" prop="qzVehicleLifeMoreThan10Years" label="10年以上">
              </el-table-column>
            </el-table-column>
            <el-table-column align="center" label="行驶里程数">
              <el-table-column align="center" prop="qzVehicleMileageWithin10" label="10万以内">
              </el-table-column>
              <el-table-column align="center" prop="qzVehicleMileage10To20" label="10-20万" >
              </el-table-column>
              <el-table-column align="center" prop="qzVehicleMileage20To30" label="20-30万">
              </el-table-column>
              <el-table-column align="center" prop="qzVehicleMileageThan30" label="30万以上">
              </el-table-column>
            </el-table-column>
          </el-table-column>
          <el-table-column  label="操作" align="center" width="100">
            <template slot-scope="scope">
                <div v-if="scope.row.deptDesc != '总计'" @click="goDetails(scope.row)" style="cursor: pointer;color: #1890ff;">详情</div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script>
import { getCarNumReport, getCarMileage } from '@/api/businessReport/index.js'
import { getDeptList, getDeptListByOurSelf, getSystemDeptListsByAncest, getDeptListByUser } from "@/api/common.js";
import { getDicts } from '@/api/system/dict/data'
import { uuid } from '@/utils/utils'
export default {
  data() {
    return {
      typeShow: true,
      deptShow: false,
      mileageShow: true,
      formInline: {
        companyType: null,
        companyId: null,
        type: null,
        deptId: null,
        energyType: null,
      },
      companyType: null,
      depList: [],
      departList: [],
      departmentList: [],
      careEnergyTypeList: [],
      carTypeList: [],
      activeName: 'first',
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
      // 表格配置
      table1: {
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
        // {
        //   title: "所属公司",
        //   field: "companyDesc",
        //   align: "center",
        // },
        // {
        //   title: "巡查车辆情况",
        //   align: "center",
        //   children: [{
        //     title: "车辆数量(辆)",
        //     align: "center",
        //     children: [
        //       { field: 'xcInUseCount', title: '在用', align: "center", },
        //       { field: 'xcMaintainCount', title: '维修维保', align: "center", },
        //       { field: 'xcDeactivateCount', title: '停用', align: "center", },
        //       { field: 'xcTotalCount', title: '合计', align: "center", },
        //     ]
        //   },
        //   {
        //     title: "车辆类型(辆)",
        //     align: "center",
        //     children: [
        //       { field: 'xcJCCount', title: '轿车', align: "center", },
        //       { field: 'xcPKCCount', title: '皮卡车', align: "center", },
        //       { field: 'xcQTCount', title: '其他', align: "center", },
        //     ]
        //   },
        //   {
        //     title: "车辆设备安装情况",
        //     align: "center",
        //     children: [
        //       { field: 'xcDWDeviceCnt', title: '定位设备个数', align: "center", },
        //       { field: 'xcYTDeviceCnt', title: '云台个数', align: "center", },
        //     ]
        //   }
        //   ]
        // },
        // {
        //   title: "清障车辆情况",
        //   align: "center",
        //   children: [{
        //     title: "车辆数量(辆)",
        //     align: "center",
        //     children: [
        //       { field: 'qzInUseCount', title: '在用', align: "center", },
        //       { field: 'qzMaintainCount', title: '维修维保', align: "center", },
        //       { field: 'qzDeactivateCount', title: '停用', align: "center", },
        //       { field: 'qzTotalCount', title: '合计', align: "center", },
        //     ]
        //   },
        //   {
        //     title: "车辆类型(辆)",
        //     align: "center",
        //     children: [
        //       { field: 'qzPBCCount', title: '平板车', align: "center", },
        //       { field: 'qzTDCCount', title: '拖吊车', align: "center", },
        //       { field: 'qzDCCount', title: '旋转型（吊车）', align: "center", },
        //       { field: 'qzQTCount', title: '其他', align: "center", },
        //     ]
        //   },
        //   {
        //     title: "车辆设备安装情况",
        //     align: "center",
        //     children: [
        //       { field: 'qzDWDeviceCnt', title: '定位设备个数', align: "center", },
        //       { field: 'qzYTDeviceCnt', title: '云台个数', align: "center", },
        //     ]
        //   }
        //   ]
        // },
        // {
        //   title: "操作",
        //   slots: { default: 'operation' },
        //   align: "center",
        // },
      ],
      column1s: [
        // {
        //   title: "所属公司",
        //   field: "companyDesc",
        //   align: "center",
        // },
        // {
        //   title: "巡查车辆情况",
        //   align: "center",
        //   children: [
        //     {
        //       title: "使用年限",
        //       align: "center",
        //       children: [
        //         {
        //           title: "3年以内",
        //           field: "xcVehicleLifeWithin3Years",
        //           align: "center",
        //         },
        //         {
        //           title: "3-5年",
        //           field: "xcVehicleLife3To5Years",
        //           align: "center",
        //         },
        //         {
        //           title: "6-10年",
        //           field: "xcVehicleLife6To10Years",
        //           align: "center",
        //         },
        //         {
        //           title: "10年以上",
        //           field: "xcVehicleLifeMoreThan10Years",
        //           align: "center",
        //         },
        //       ]
        //     },
        //     {
        //       title: "行驶里程数",
        //       align: "center",
        //       children: [
        //         {
        //           title: "10万以内",
        //           field: "xcVehicleMileageWithin10",
        //           align: "center",
        //         },
        //         {
        //           title: "10-20万",
        //           field: "xcVehicleMileage10To20",
        //           align: "center",
        //         },
        //         {
        //           title: "20-30万",
        //           field: "xcVehicleMileage20To30",
        //           align: "center",
        //         },
        //         {
        //           title: "30万以上",
        //           field: "xcVehicleMileageThan30",
        //           align: "center",
        //         },
        //       ]
        //     },
        //   ]
        // },
        // {
        //   title: "清障车辆情况",
        //   align: "center",
        //   children: [
        //     {
        //       title: "使用年限",
        //       align: "center",
        //       children: [
        //         {
        //           title: "3年以内",
        //           field: "qzVehicleLifeWithin3Years",
        //           align: "center",
        //         },
        //         {
        //           title: "3-5年",
        //           field: "qzVehicleLife3To5Years",
        //           align: "center",
        //         },
        //         {
        //           title: "6-10年",
        //           field: "qzVehicleLife6To10Years",
        //           align: "center",
        //         },
        //         {
        //           title: "10年以上",
        //           field: "qzVehicleLifeMoreThan10Years",
        //           align: "center",
        //         },
        //       ]
        //     },
        //     {
        //       title: "行驶里程数",
        //       align: "center",
        //       children: [
        //         {
        //           title: "10万以内",
        //           field: "qzVehicleMileageWithin10",
        //           align: "center",
        //         },
        //         {
        //           title: "10-20万",
        //           field: "qzVehicleMileage10To20",
        //           align: "center",
        //         },
        //         {
        //           title: "20-30万",
        //           field: "qzVehicleMileage20To30",
        //           align: "center",
        //         },
        //         {
        //           title: "30万以上",
        //           field: "qzVehicleMileageThan30",
        //           align: "center",
        //         },
        //       ]
        //     },
        //   ]
        // },
        // {
        //   title: "操作",
        //   slots: { default: 'operation' },
        //   align: "center",
        // },
      ],

      // 判断是否是公司
      isCompany: true,


    };
  },

  computed: {
    filteredData() {
      return this.formInline.companyId ? this.table.datas.filter(item => item.companyId == this.formInline.companyId) : this.table.datas;
    }
  },

  watch: {
    'formInline.resource': {
      handler(news) {
        if (news != 3) {
          this.formInline.date = []
        }
      }
    },


  },
  mounted() {

    let type = this.$store.getters.userInfo.dept.type
    // 如果能找到 那就是中队部门 
    this.isCompany = [101, 102, 103].find(t => t == type) ? false : true

    this.getDptData();
    this.getData()
    getDicts('energy_type').then(
      res => {
        this.careEnergyTypeList = res.data
      }
    )
    getDicts('vehicle_type').then(
      res => {
        this.carTypeList = res.data
      }
    )
  },

  methods: {

    goDetails(data) {
      this.$router.push({
        path: '/organizationManagement/information/vehicleDetails',
        query: {
          companyId: data.companyId?data.companyId:data.deptId,
          orgId: data.companyId?data.deptId:''
        }
      })
    },

    // 列表单元格样式
    tableCellStyle({ row, column, rowIndex, columnIndex }) {

      if (!this.isCompany) {
        return
      }

      let rowStyle = {}
      if (columnIndex == 0 && column.field == "companyDesc" && this.typeShow && row.companyDesc != '总计') {
        rowStyle.color = '#1890ff'
        rowStyle.cursor = 'pointer'
      }
      return rowStyle
    },


    handleClick(value) {
      this.activeName = value
      if (value.name == 'first') {
        this.getData()
      } else {
        this.getData1()
      }
    },
    async cellClickEvent(value) {
      if (!this.isCompany) {
        return
      }
      if (value.$columnIndex == 0 && this.typeShow && this.activeName == 'first' && value.row.companyDesc != '总计') {
        const res = await getDeptListByOurSelf({ deptId: value.row.companyId, status: 0 });
        this.companyType = res.data[0].parentId
        if (this.companyType == 10137) {
          this.formInline.companyType = 2
        } else {
          this.formInline.companyType = 1
        }
        this.formInline.companyId = value.row.companyId
        const res1 = await getDeptList({ parentId: this.companyType, status: 0 });
        this.departList = res1.data;
        this.table.loading = true;
        this.typeShow = false
        this.deptShow = true
        // this.columns.splice(1, 0, {
        //   title: "单位名称",
        //   field: "deptDesc",
        //   align: "center",
        // })
        this.columns = [
          {
            title: "所属公司",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "单位名称",
            field: "deptDesc",
            align: "center",
          },
          {
            title: "巡查车辆情况",
            align: "center",
            children: [{
              title: "车辆数量(辆)",
              align: "center",
              children: [
                { field: 'xcInUseCount', title: '在用', align: "center", },
                { field: 'xcMaintainCount', title: '维修维保', align: "center", },
                { field: 'xcTotalCount', title: '合计', align: "center", },
              ]
            },
            {
              title: "车辆类型(辆)",
              align: "center",
              children: [
                { field: 'xcJCCount', title: '轿车', align: "center", },
                { field: 'xcPKCCount', title: '皮卡车', align: "center", },
                { field: 'xcQTCount', title: '合计', align: "center", },
              ]
            }]
          },
          {
            title: "清障车辆情况",
            align: "center",
            children: [{
              title: "车辆数量(辆)",
              align: "center",
              children: [
                { field: 'qzInUseCount', title: '在用', align: "center", },
                { field: 'qzMaintainCount', title: '维修维保', align: "center", },
                { field: 'qzTotalCount', title: '合计', align: "center", },
              ]
            },
            {
              title: "车辆类型(辆)",
              align: "center",
              children: [
                { field: 'qzPBCCount', title: '平板车', align: "center", },
                { field: 'qzTDCCount', title: '拖吊车', align: "center", },
                { field: 'qzDCCount', title: '旋转型（吊车）', align: "center", },
                { field: 'qzQTCount', title: '其它', align: "center", },
              ]
            }]
          },
          {
            title: "操作",
            slots: { default: 'operation' },
            align: "center",
          },
        ]
        const res2 = await getSystemDeptListsByAncest({ ancestors: this.formInline.companyId, status: 0 });
        this.departmentList = res2.data
        this.getData()
      }
      if (value.$columnIndex == 0 && this.mileageShow && this.activeName == 'second') {
        const res = await getDeptListByOurSelf({ deptId: value.row.companyId, status: 0 });
        this.companyType = res.data[0].parentId
        if (this.companyType == 10137) {
          this.formInline.companyType = 2
        } else {
          this.formInline.companyType = 1
        }
        this.formInline.companyId = value.row.companyId
        const res1 = await getDeptList({ parentId: this.companyType, status: 0 });
        this.departList = res1.data;
        this.mileageShow = false
        this.table1.loading = true;
        // this.column1s.splice(1, 0, {
        //   title: "单位名称",
        //   field: "deptDesc",
        //   align: "center",
        // })
        this.column1s = [
          {
            title: "所属公司",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "单位名称",
            field: "deptDesc",
            align: "center",
          },
          {
            title: "巡查车辆情况",
            align: "center",
            children: [
              {
                title: "使用年限",
                align: "center",
                children: [
                  {
                    title: "3年以内",
                    field: "xcVehicleLifeWithin3Years",
                    align: "center",
                  },
                  {
                    title: "3-5年",
                    field: "xcVehicleLife3To5Years",
                    align: "center",
                  },
                  {
                    title: "6-10年",
                    field: "xcVehicleLife6To10Years",
                    align: "center",
                  },
                  {
                    title: "10年以上",
                    field: "xcVehicleLifeMoreThan10Years",
                    align: "center",
                  },
                ]
              },
              {
                title: "行驶里程数",
                align: "center",
                children: [
                  {
                    title: "10万以内",
                    field: "xcVehicleMileageWithin10",
                    align: "center",
                  },
                  {
                    title: "10-20万",
                    field: "xcVehicleMileage10To20",
                    align: "center",
                  },
                  {
                    title: "20-30万",
                    field: "xcVehicleMileage20To30",
                    align: "center",
                  },
                  {
                    title: "30万以上",
                    field: "xcVehicleMileageThan30",
                    align: "center",
                  },
                ]
              },
            ]
          },
          {
            title: "清障车辆情况",
            align: "center",
            children: [
              {
                title: "使用年限",
                align: "center",
                children: [
                  {
                    title: "3年以内",
                    field: "qzVehicleLifeWithin3Years",
                    align: "center",
                  },
                  {
                    title: "3-5年",
                    field: "qzVehicleLife3To5Years",
                    align: "center",
                  },
                  {
                    title: "6-10年",
                    field: "qzVehicleLife6To10Years",
                    align: "center",
                  },
                  {
                    title: "10年以上",
                    field: "qzVehicleLifeMoreThan10Years",
                    align: "center",
                  },
                ]
              },
              {
                title: "行驶里程数",
                align: "center",
                children: [
                  {
                    title: "10万以内",
                    field: "qzVehicleMileageWithin10",
                    align: "center",
                  },
                  {
                    title: "10-20万",
                    field: "qzVehicleMileage10To20",
                    align: "center",
                  },
                  {
                    title: "20-30万",
                    field: "qzVehicleMileage20To30",
                    align: "center",
                  },
                  {
                    title: "30万以上",
                    field: "qzVehicleMileageThan30",
                    align: "center",
                  },
                ]
              },
            ]
          },
          {
            title: "操作",
            slots: { default: 'operation' },
            align: "center",
          },
        ]
        this.getData1()
      }
    },
    // 表格合并咧方法
    colspanMethod({ row, $rowIndex, column, data }) {
      // console.log(row);
      let fields = ['companyDesc', 'orgDesc']
      let cellValue = row[column.property]
      if (cellValue && fields.includes(column.property)) {
        let prevRow = data[$rowIndex - 1]
        let nextRow = data[$rowIndex + 1]
        if (prevRow && prevRow[column.property] == cellValue) {
          return { rowspan: 0, colspan: 0 }
        } else {
          let countRowspan = 1
          while (nextRow && nextRow[column.property] == cellValue) {
            nextRow = data[++countRowspan + $rowIndex]
          }
          if (countRowspan > 1) {
            return { rowspan: countRowspan, colspan: 1 }
          }
        }
      }
    },
    async companyChange(value, type) {
      if (type == 'type') {
        this.formInline.companyType = value
        // const res = await getDeptList({ parentId: value, status: 0 });
        const res = await getDeptListByUser({ orgType: value })
        this.formInline.companyId = null
        this.formInline.deptId = null
        this.departList = res.data;
        this.departmentList = []
        return
        if (typeof (value) == 'number') {
          if (value == 102) {
            this.formInline.companyType = 2
          } else {
            this.formInline.companyType = 1
          }
          const res = await getDeptList({ parentId: value, status: 0 });
          this.formInline.companyId = null
          this.formInline.deptId = null
          this.departList = res.data;
          this.departmentList = []
        } else {
          this.formInline.companyType = null
          this.formInline.companyId = null
          this.formInline.deptId = null
          this.departList = []
          this.departmentList = []
        }
      } else {
        if (typeof (value) == 'number') {
          const res = await getSystemDeptListsByAncest({ ancestors: value, status: 0 });
          this.formInline.deptId = null
          this.departmentList = res.data;
        } else {
          this.formInline.companyId = null
          this.formInline.deptId = null
          this.departmentList = []
        }
      }
    },
    exportReport(value) {
      const param = {
        ...this.formInline,
        // pageNum: this.table.page.currentPage,
        // pageSize: this.table.page.pageSize,
        companyType: this.companyType
      };
      if (value == 'num') {
        this.download('/roadProducts/businessReport/exportStatVehicleCount', {
          ...param
        }, `统计车辆信息报表_${new Date().getTime()}.xlsx`)
        this.table.loading = false;
      } else {
        this.download('/roadProducts/businessReport/exportStatVehicleAgeAndMileage', {
          ...param
        }, `统计车辆使用年限和行驶里程数报表_${new Date().getTime()}.xlsx`)
        this.table1.loading = false;
      }

    },
    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = [];
      }
    },
    async getDptData() {
      // const res = await getDeptList({ parentId: 100, status: 0 });
      // this.depList = res.data;
      const new_res = await getDicts('company_type')
      this.depList = new_res.data
    },
    resetForm(formName) {
      this.returnData()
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
      };
      const res = await getCarNumReport(param);

      // 用来做数据过滤 选择了公司时(选择框状态下 不是点击表格中的公司从而选中的公司) 只显示一个数据 而不是显示全部部门
      if (param.companyId && !this.deptShow) {

        let obj = { ...res.data[res.data.length - 1] }
        let arr = ['companyDesc', 'companyId', 'deptDesc', 'deptId']
        arr.map(t => {
          obj[t] = res.data[0][t]
        })

        res.data = [
          { ...obj }
        ]

      }
      res.data.forEach(item=>{
        if(item.deptDesc!='总计') {
          item.hasChildren = true
          item.id = uuid()
        }
      })
      this.table.datas = res.data;
      this.table.loading = false;
      // const res2 = await getDictList({ dictType: "vehicle_class" });
      // this.CLFLList = res2.rows;
    },
    // 下拉数据
    async numLoad(tree, treeNode, resolve){
      const res = await getCarNumReport({companyId:tree.deptId});
      res.data.forEach(i =>{
         i.id = uuid()
      })
      resolve(res.data)
    },
    async getData1() {
      this.table1.loading = true;
      const param = {
        ...this.formInline,
      };
      const res1 = await getCarMileage(param)

      // 用来做数据过滤 选择了公司时(选择框状态下 不是点击表格中的公司从而选中的公司) 只显示一个数据 而不是显示全部部门
      if (param.companyId) {
        let obj = { ...res1.data[res1.data.length - 1] }
        let arr = ['companyDesc', 'companyId', 'deptDesc', 'deptId']
        arr.map(t => {
          obj[t] = res1.data[0][t]
        })

        res1.data = [
          { ...obj }
        ]

      }
      res1.data.forEach(item=>{
        if(item.deptDesc!='总计') {
          item.hasChildren = true
          item.id = uuid()
        }
      })
      this.table1.datas = res1.data;
      this.table1.loading = false;
    },
    async yearLoad(tree, treeNode, resolve){
      const res = await getCarMileage({companyId:tree.deptId});
      res.data.forEach(i =>{
         i.id = uuid()
      })
      resolve(res.data)
    },
    returnData() {
      this.companyType = null
      this.formInline.companyType = null
      this.formInline.companyId = null
      this.departList = [],
        this.departmentList = [],
        this.formInline.type = null
      this.formInline.deptId = null
      if (this.activeName == 'first') {
        this.typeShow = true
        this.deptShow = false
        // this.columns.splice(1, 1)
        this.columns = [{
          title: "所属公司",
          field: "companyDesc",
          align: "center",
        },
        // {
        //   title: "单位名称",
        //   field: "orgDesc",
        //   align: "center",
        // },
        {
          title: "巡查车辆情况",
          align: "center",
          children: [{
            title: "车辆数量(辆)",
            align: "center",
            children: [
              { field: 'xcInUseCount', title: '在用', align: "center", },
              { field: 'xcMaintainCount', title: '维修维保', align: "center", },
              { field: 'xcDeactivateCount', title: '停用', align: "center", },
              { field: 'xcTotalCount', title: '合计', align: "center", },
            ]
          },
          {
            title: "车辆类型(辆)",
            align: "center",
            children: [
              { field: 'xcJCCount', title: '轿车', align: "center", },
              { field: 'xcPKCCount', title: '皮卡车', align: "center", },
              { field: 'xcQTCount', title: '其他', align: "center", },
            ]
          },
          {
            title: "车辆设备安装情况",
            align: "center",
            children: [
              { field: 'xcDWDeviceCnt', title: '定位设备个数', align: "center", },
              { field: 'xcYTDeviceCnt', title: '云台个数', align: "center", },
            ]
          }
          ]
        },
        {
          title: "清障车辆情况",
          align: "center",
          children: [{
            title: "车辆数量(辆)",
            align: "center",
            children: [
              { field: 'qzInUseCount', title: '在用', align: "center", },
              { field: 'qzMaintainCount', title: '维修维保', align: "center", },
              { field: 'qzDeactivateCount', title: '停用', align: "center", },
              { field: 'qzTotalCount', title: '合计', align: "center", },
            ]
          },
          {
            title: "车辆类型(辆)",
            align: "center",
            children: [
              { field: 'qzPBCCount', title: '平板车', align: "center", },
              { field: 'qzTDCCount', title: '拖吊车', align: "center", },
              { field: 'qzDCCount', title: '旋转型（吊车）', align: "center", },
              { field: 'qzQTCount', title: '其他', align: "center", },
            ]
          },
          {
            title: "车辆设备安装情况",
            align: "center",
            children: [
              { field: 'qzDWDeviceCnt', title: '定位设备个数', align: "center", },
              { field: 'qzYTDeviceCnt', title: '云台个数', align: "center", },
            ]
          }
          ]
        },
        {
          title: "操作",
          slots: { default: 'operation' },
          align: "center",
        },]
        this.getData()
      } else {
        this.mileageShow = true
        this.column1s.splice(1, 1)
        this.getData1()
      }
    }
  },
};
</script>

<style lang="scss" scoped>
.params {
  display: flex;
  justify-content: space-between;
}
</style>