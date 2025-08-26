<!-- 无人机统计列表 -->
<template>
  <div class="app-container" v-loading="table.loading || table1.loading">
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
        <el-table :data="table.datas"  row-key="id" border lazy :load="numLoad" max-height="700"  style="width: 100%; overflow-x: hidden;"
          :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"  class="mytable-scrollbar">
          <el-table-column prop="deptName" label="所属公司" align="center" width="160">
          </el-table-column>
            <el-table-column align="center" label="无人机数量(架)">
              <el-table-column align="center" prop="slZyCnt" label="在用"  >
              </el-table-column>
              <el-table-column align="center" prop="slWxCnt" label="维修维保"  >
              </el-table-column>
              <el-table-column align="center" prop="slTyCnt" label="停用"  >
              </el-table-column>
              <el-table-column align="center" prop="totalCnt" label="合计"  >
              </el-table-column>
            </el-table-column>
            <el-table-column align="center" label="无人机类型">
              <el-table-column align="center" prop="lxWxCnt" label="微型"  >
              </el-table-column>
              <el-table-column align="center" prop="lxQxCnt" label="轻型"  >
              </el-table-column>
              <el-table-column align="center" prop="lxXxCnt" label="小型"  >
              </el-table-column>
              <el-table-column align="center" prop="lxZxCnt" label="中型"  >
              </el-table-column>
            </el-table-column>
              <el-table-column align="center" prop="fxCnt" label="具备自动飞行功能个数"  >
              </el-table-column>
              <el-table-column align="center" prop="jcCnt" label="配备机场个数"  >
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
import {droneDataList} from '@/api/propertyInfo'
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
      columns: [],
      column1s: [],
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
        path: '/propertyInfo/droneLst',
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
    // 表格合并咧方法
    async companyChange(value, type) {
      if (type == 'type') {
        this.formInline.companyType = value
        // const res = await getDeptList({ parentId: value, status: 0 });
        const res = await getDeptListByUser({ orgType: value })
        this.formInline.companyId = null
        this.formInline.deptId = null
        this.departList = res.data;
        this.departmentList = []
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
        companyType: this.companyType
      };
        this.download('/roadProducts/businessReport/statDroneCountExport', {
          ...param
        }, `统计无人机信息报表_${new Date().getTime()}.xlsx`)
        this.table.loading = false;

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
      const res = await droneDataList(param);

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
      const res = await droneDataList({companyId:tree.deptId});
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
  },
};
</script>

<style lang="scss" scoped>
.params {
  display: flex;
  justify-content: space-between;
}
</style>