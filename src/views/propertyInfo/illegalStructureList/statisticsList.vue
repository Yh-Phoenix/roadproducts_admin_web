<!-- 清障救援报表 -->
<template>
  <div class="app-container" v-loading="table.loading">
    <!-- <el-button @click="returnData" v-show="!typeShow || !mileageShow" style="margin: 10px 0;">返回</el-button> -->
 
    <div >
      <div class="params">
        <el-form :inline="true" ref="ruleForm" :model="formInline">
          <el-form-item label="公司类型" prop="companyId" v-show="typeShow">
            <el-select v-model="companyType" clearable placeholder="请选择"
              @change="value => companyChange(value, 'type')">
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
          <el-table-column prop="deptDesc" label="所属公司" align="center">
          </el-table-column>
          <el-table-column prop="illegalStructureCount" label="违建数量" align="center">
           
          </el-table-column>
          <el-table-column prop="submitLawEnforcementCount" label="抄送综合执法数量" align="center">
            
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
    import {
 statIllegalStructureCount
} from "@/api/propertyInfo";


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
     
      columns: [
      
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
  
  },

  methods: {

    goDetails(data) {
      console.log(data,111)
      this.$router.push({
        path: '/propertyInfo/illegalStructureDetails',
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


 
    async cellClickEvent(value) {
      if (!this.isCompany) {
        return
      }
    //   if (value.$columnIndex == 0 && this.typeShow && this.activeName == 'first' && value.row.companyDesc != '总计') {
        const res = await getDeptListByOurSelf({ deptId: value.row.companyId, status: 0 });
        this.companyType = res.data[0].parentId
        if (this.companyType == 10137) {
          this.formInline.companyType = 2
        } else {
          this.formInline.companyType = 1
        }
        this.formInline.companyId = value.row.companyId
        const res1 = await getDeptList({ parentId: this.companyType, status: 0 });
        console.log(111,res1)
        this.departList = res1.data;
        this.table.loading = true;
        this.typeShow = false
        this.deptShow = true
    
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
          title: "违建数量",
          align: "center",
            field: "illegalStructureCount",
        },
        {
          title: "抄送综合执法数量",
          align: "center",
          field: "submitLawEnforcementCount",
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
    //   }
    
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
   
      } else {
       const res = await getSystemDeptListsByAncest({ ancestors: value, status: 0 });
          this.formInline.deptId = null
          this.departmentList = res.data;
      }
    },
    exportReport(value) {
      const param = {
        ...this.formInline,
        // pageNum: this.table.page.currentPage,
        // pageSize: this.table.page.pageSize,
        companyType: this.companyType
      };
     this.download('/roadProducts/businessReport/exportStatIllegalStructureCount', {
          ...param
        }, `统计违建报表_${new Date().getTime()}.xlsx`)
        this.table1.loading = false;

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
      this.depList = new_res.data;


        //  const res1 = await getDeptList({ parentId: this.companyType, status: 0 });      
        // this.departList = res1.data;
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
      const res = await statIllegalStructureCount(param);

      // 用来做数据过滤 选择了公司时(选择框状态下 不是点击表格中的公司从而选中的公司) 只显示一个数据 而不是显示全部部门
    //   if (param.companyId && !this.deptShow) {

    //     let obj = { ...res.data[res.data.length - 1] }
    //     let arr = ['companyDesc', 'companyId', 'deptDesc', 'deptId']
    //     arr.map(t => {
    //       obj[t] = res.data[0][t]
    //     })

    //     res.data = [
    //       { ...obj }
    //     ]

    //   }
    //   res.data.forEach(item=>{
    //     if(item.deptDesc!='总计') {
    //       item.hasChildren = true
    //       item.id = uuid()
    //     }
    //   })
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
        this.typeShow = true
        this.deptShow = false
        this.columns = [{
          title: "所属公司",
          field: "companyDesc",
          align: "center",
        },
      
        {
          title: "违建数量",
          align: "center",
            field: "illegalStructureCount",
        },
        {
          title: "抄送综合执法数量",
          align: "center",
          field: "submitLawEnforcementCount",
        },
        {
          title: "操作",
          slots: { default: 'operation' },
          align: "center",
        },]
        this.getData()
      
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