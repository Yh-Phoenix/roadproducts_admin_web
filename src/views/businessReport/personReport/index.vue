<!-- 清障救援报表 -->
<template>
  <div class="app-container" v-loading="table.loading">
    <el-button @click="returnData" v-show="isShow" style="margin: 10px 0;">返回</el-button>
    <div class="params">
      <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="公司类型" prop="companyId" v-show="!isShow">
          <el-select v-model="companyType" clearable placeholder="请选择" :disabled="isShow"
            @change="value => depTypeChange(value, 'type')">
            <!-- <el-option v-for="item in depType" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option> -->
            <el-option v-for="(item, index) in depType" :key="index" :label="item.dictLabel"
              :value="item.dictValue"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="公司名称" prop="companyId">
          <el-select v-model="formInline.companyId" clearable placeholder="请选择" :disabled="isShow"
            @change="value => depTypeChange(value, 'other')">
            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属部门" prop="companyId" v-show="isShow">
          <el-select v-model="formInline.deptId" clearable placeholder="请选择">
            <el-option v-for="item in departList" :key="item.deptId" :label="item.deptName"
              :value="item.deptId"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getData">查询</el-button>
        </el-form-item>
        <el-form-item>
          <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
      <!-- <el-row>
        <el-button type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
      </el-row> -->
    </div>
    <!-- 表格数据 -->
    <div>
      <!-- :pager-config="table.page" 分页功能(暂时不要) -->
      <!-- <vxe-grid border :cell-style="tableCellStyle" :span-method="colspanMethod" resizable auto-resize max-height="800"
        @page-change="handlePageChange" @cell-click="cellClickEvent" :columns="columns" :data="table.datas"
        class="mytable-scrollbar">
        <template #operation="{ row }">
          <span @click="goInformationView(row)" style="cursor: pointer;color: #1890ff;">详情</span>
        </template>
      </vxe-grid> -->
      <el-table :data="table.datas"  row-key="id" border lazy :load="numLoad" max-height="700"  style="width: 100%; overflow-x: hidden;"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"  class="mytable-scrollbar">
          <el-table-column prop="deptDesc" label="公司名称" align="center">
          </el-table-column>
          <el-table-column prop="totalPersonCount" label="人员总数" align="center">
          </el-table-column>
          <el-table-column prop="qzPersonCount" label="清障人员数量" align="center">
          </el-table-column>
          <el-table-column prop="xcPersonCount" label="巡查人员数量" align="center">
          </el-table-column>
          <el-table-column  label="队长人员信息" align="center">
            <el-table-column align="center" prop="ddCnt" label="大队长人数">
            </el-table-column>
            <el-table-column align="center" prop="fddCnt" label="副大队长人数">
            </el-table-column>
            <el-table-column align="center" prop="zdCnt" label="中队长人数">
            </el-table-column>
            <el-table-column align="center" prop="fzdCnt" label="副中队长人数">
            </el-table-column>
          </el-table-column>
          <el-table-column  label="内勤人员信息" align="center">
            <el-table-column align="center" prop="ddnqCnt" label="大队内勤人员人数">
            </el-table-column>
            <el-table-column align="center" prop="zdnqCnt" label="中队内勤人员人数">
            </el-table-column>
          </el-table-column>
          <el-table-column  label="性别分布" align="center">
            <el-table-column align="center" prop="man" label="男">
            </el-table-column>
            <el-table-column align="center" prop="women" label="女">
            </el-table-column>
          </el-table-column>
          <el-table-column  label="操作" align="center" width="100">
            <template slot-scope="scope">
                <div v-if="scope.row.deptDesc != '总计'" @click="goInformationView(scope.row)" style="cursor: pointer;color: #1890ff;">详情</div>
            </template>
          </el-table-column>
        </el-table>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { gerPersonReport } from '@/api/businessReport/index.js'
import { getDeptList, getDeptListByOurSelf, getSystemDeptListsByAncest, getDeptListByUser } from "@/api/common.js";
import { getDicts } from "@/api/system/dict/data.js";
import { number } from 'echarts';
import { uuid } from '@/utils/utils'
export default {
  data() {
    return {
      isShow: false,
      formInline: {
        companyType: null,
        companyId: null,
        deptId: null,
      },
      companyType: null,
      depType: [],
      depList: [],
      departList: [],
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
          field: "companyDesc",
          align: "center",
        },
        {
          title: "人员总数",
          field: "totalPersonCount",
          align: "center",
        },
        {
          title: "清障人员数量",
          field: "qzPersonCount",
          align: "center",
        },
        {
          title: "巡查人员数量",
          field: "xcPersonCount",
          align: "center",
        },

        {
          title: "队长人员信息",
          align: "center",
          children: [
            { field: 'ddCnt', title: '大队长人数', align: "center", },
            { field: 'fddCnt', title: '副大队长人数', align: "center", },
            { field: 'zdCnt', title: '中队长人数', align: "center", },
            { field: 'fzdCnt', title: '副中队长人数', align: "center", },
          ]
        },
        {
          title: "内勤人员信息",
          align: "center",
          children: [
            { field: 'ddnqCnt', title: '大队内勤人员人数', align: "center", },
            { field: 'zdnqCnt', title: '中队内勤人员人数', align: "center", },
          ]
        },
        {
          title: "性别分布",
          align: "center",
          children: [
            { field: 'man', title: '男', align: "center", },
            { field: 'women', title: '女', align: "center", },
          ]
        },

        {
          title: "操作",
          slots: { default: "operation" },
          align: "center",
        },

      ],

      // 判断是否是公司
      isCompany: true
    };
  },
  watch: {
    'formInline.resource': {
      handler(news) {
        if (news != 3) {
          this.formInline.date = []
        }
      }
    }
  },
  mounted() {
    this.getDptData();
    this.getData()

    let type = this.$store.getters.userInfo.dept.type
    // 如果能找到 那就是q中队部门 
    this.isCompany = [101, 102, 103].find(t => t == type) ? false : true
  },
  methods: {

    goInformationView(data) {
      // return;
      this.$router.push({
        path: '/organizationManagement/information/details',
        query: {
          companyId: data.companyId?data.companyId:data.deptId,
          orgId: data.companyId?data.deptId:''
        }
      })
    },

    async cellClickEvent(value) {

      if (!this.isCompany) {
        return
      }

      if (value.$columnIndex == 0 && !this.isShow && value.row.companyDesc != '总计') {
        this.table.loading = true;
        const res = await getDeptListByOurSelf({ deptId: value.row.companyId, status: 0 });
        this.companyType = res.data[0].parentId
        if (this.companyType == 10137) {
          this.formInline.companyType = 2
        } else {
          this.formInline.companyType = 1
        }
        this.formInline.companyId = Number(value.row.companyId)
        const res1 = await getDeptList({ parentId: this.companyType, status: 0 });
        this.depList = res1.data;
        const res2 = await getSystemDeptListsByAncest({ ancestors: this.formInline.companyId, status: 0 });
        this.departList = res2.data
        this.isShow = true
        // this.columns.splice(1, 0, {
        //   title: "单位名称",
        //   field: "deptDesc",
        //   align: "center",
        // })
        this.columns = [

          {
            title: "公司名称",
            field: "companyDesc",
            align: "center",
          },
          {
            title: "单位名称",
            field: "deptDesc",
            align: "center",
          },
          {
            title: "人员总数",
            field: "totalPersonCount",
            align: "center",
          },
          {
            title: "清障人员数量",
            field: "qzPersonCount",
            align: "center",
          },
          {
            title: "巡查人员数量",
            field: "xcPersonCount",
            align: "center",
          },

          {
            title: "队长人员信息",
            align: "center",
            children: [
              { field: 'ddCnt', title: '大队长人数', align: "center", },
              { field: 'fddCnt', title: '副大队长人数', align: "center", },
              { field: 'zdCnt', title: '中队长人数', align: "center", },
              { field: 'fzdCnt', title: '副中队长人数', align: "center", },
            ]
          },
          {
            title: "内勤人员信息",
            align: "center",
            children: [
              { field: 'ddnqCnt', title: '大队内勤人员人数', align: "center", },
              { field: 'zdnqCnt', title: '中队内勤人员人数', align: "center", },
            ]
          },
          {
            title: "性别分布",
            align: "center",
            children: [
              { field: 'man', title: '男', align: "center", },
              { field: 'women', title: '女', align: "center", },
            ]
          },
          {
            title: "操作",
            slots: { default: "operation" },
            align: "center",
          },
        ],
          this.getData()
      }
    },
    returnData() {
      this.table.loading = true
      this.companyType = null
      this.formInline.companyType = null
      this.formInline.companyId = null
      this.formInline.deptId = null
      if (this.isShow) {
        this.columns.splice(1, 1)
        this.isShow = false
      }
      this.getData()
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


    // 列表单元格样式
    tableCellStyle({ row, column, rowIndex, columnIndex }) {

      if (!this.isCompany) {
        return
      }

      let rowStyle = {}

      if (columnIndex == 0 && column.field == "companyDesc" && !this.isShow && row.companyDesc != '总计') {
        rowStyle.color = '#1890ff'
        rowStyle.cursor = 'pointer'

      }
      return rowStyle
    },


    async depTypeChange(value, name) {
      if (name == 'type') {
        this.formInline.companyId = null
        this.formInline.deptId = null
        this.formInline.companyType = value
        // const res = await getDeptList({ parentId: value, status: 0 });
        const res = await getDeptListByUser({ orgType: value })
        this.depList = res.data;
        this.departList = []
        return
        if (typeof (value) == 'number') {
          if (value == 102) {
            this.formInline.companyType = 2
          } else {
            this.formInline.companyType = 1
          }
          const res = await getDeptList({ parentId: value, status: 0 });
          this.depList = res.data;
          this.departList = []
        } else {
          this.formInline.companyType = null
          this.depList = []
          this.departList = []
        }
      } else {
        this.formInline.deptId = null
        if (typeof (value) == 'number') {
          const res = await getSystemDeptListsByAncest({ ancestors: value, status: 0 });
          this.departList = res.data;
        } else {
          this.formInline.companyId = null
          this.departList = []
        }
      }
    },
    exportReport() {
      this.table.loading = true;
      const param = {
        ...this.formInline,
        // pageNum: this.table.page.currentPage,
        // pageSize: this.table.page.pageSize,
        companyType: this.companyType
      };
      this.download('/roadProducts/businessReport/exportStatPerson', {
        ...param
      }, `人员报表_${new Date().getTime()}.xlsx`)
      this.table.loading = false;
    },
    changeTJSJ(value) {
      if (value != 3) {
        this.formInline.date = [];
      }
    },
    async getDptData() {
      // const res = await getDeptList({ parentId: 100, status: 0 });
      // this.depType = res.data;
      const new_res = await getDicts('company_type')
      this.depType = new_res.data
    },
    resetForm(formName) {
      this.returnData()

      // this.$refs[formName].resetFields();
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
        // pageNum: this.table.page.currentPage,
        // pageSize: this.table.page.pageSize,
      };
      const res = await gerPersonReport(param);

      // 用来做数据过滤 选择了公司时(选择框状态下 不是点击表格中的公司从而选中的公司) 只显示一个数据 而不是显示全部部门
      // if (param.companyId && !this.isShow) {

      //   let obj = { ...res.data[res.data.length - 1] }
      //   let arr = ['companyDesc', 'companyId', 'deptDesc', 'deptId']
      //   arr.map(t => {
      //     obj[t] = res.data[0][t]
      //   })

      //   res.data = [
      //     { ...obj }
      //   ]

      // }
      res.data.forEach(item=>{
        if(item.deptDesc!='总计') {
          item.hasChildren = true
          item.id = uuid()
        }
      })
      // console.log(res);
      // this.table.datas = res.rows;
      // this.table.page.total = res.total;
      this.table.datas = res.data;
      // this.table.page.total = res.data.length;
      this.table.loading = false;
    },
    async numLoad(tree, treeNode, resolve){
      const res = await gerPersonReport({companyId:tree.deptId});
      res.data.forEach(i =>{
         i.id = uuid()
      })
      resolve(res.data)
    },
  },
};
</script>

<style lang="scss" scoped>
.params {
  display: flex;
  justify-content: space-between;
}
</style>