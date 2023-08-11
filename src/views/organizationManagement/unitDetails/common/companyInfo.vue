<template>
  <div class="r_pages">
    <el-collapse v-model="activeNames">
      <el-collapse-item title="基本信息" name="1">
        <el-form ref="ruleForm" label-width="120px" :model="formInline">
          <el-row>
            <el-col :span="8">
              <el-form-item label="单位名称：">
                <el-input
                  v-model="formInline.orgName"
                  disabled
                  placeholder="请输入"
                ></el-input> </el-form-item
            ></el-col>
            <el-col :span="8">
              <el-form-item label="分管领导：">
                <el-input
                  v-model="formInline.userName"
                  disabled
                  placeholder="请输入"
                ></el-input> </el-form-item
            ></el-col>
            <el-col :span="8"
              ><el-form-item label="联系方式：">
                <el-input
                  v-model="formInline.mobile"
                  disabled
                  placeholder="请输入"
                ></el-input> </el-form-item
            ></el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="路产保护大队：">
                <el-input
                  v-model="formInline.childOrgName"
                  disabled
                  placeholder="请输入"
                ></el-input> </el-form-item
            ></el-col>
            <el-col :span="8">
              <el-form-item label="大队长：">
                <el-input
                  v-model="formInline.childUserName"
                  disabled
                  placeholder="请输入"
                ></el-input> </el-form-item
            ></el-col>
            <el-col :span="8">
              <el-form-item label="联系方式：">
                <el-input
                  v-model="formInline.childMobile"
                  disabled
                  placeholder="请输入"
                ></el-input> </el-form-item
            ></el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="办公驻地：">
                <el-input
                  v-model="formInline.location"
                  disabled
                  placeholder="请输入"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="所辖中队数：">
                <el-input
                  v-model="formInline.midCnt"
                  disabled
                  placeholder="请输入"
                ></el-input> </el-form-item
            ></el-col>
          </el-row>
          <el-row>
            <el-form-item label="备注：">
              <el-input
                type="textarea"
                disabled
                :autosize="{ minRows: 4, maxRows: 4 }"
                v-model="formInline.remark"
              ></el-input>
            </el-form-item>
          </el-row>
        </el-form>
      </el-collapse-item>
      <el-collapse-item title="中队概览" name="2">
        <el-row>
          <el-button type="primary" v-show="!editStatus" @click="setEditFrom">
            编辑
          </el-button>
          <el-button type="primary" v-show="editStatus" @click="setSaveForm">
            保存
          </el-button>
        </el-row>
        <br />
        <el-table
          :data="midInfoData"
          border
          row-key="id"
          :header-cell-style="{ background: '#eef6fa', color: '#000' }"
          :span-method="objectSpanMethod"
        >
          <el-table-column prop="orgDesc" label="所辖中队" />
          <el-table-column prop="location" label="办公驻地">
            <!-- 自定义表项/单元格内容 -->
            <template slot-scope="scope">
              <p v-show="!editStatus">
                {{ scope.row.location }}
              </p>
              <el-input v-show="editStatus" @blur='setFocus(scope.row)' v-model="scope.row.location" />
            </template>
          </el-table-column>
          <el-table-column
            prop="midUserName"
            label="中队长"
            show-overflow-tooltip
          />
          <el-table-column
            prop="phone"
            label="联系方式"
            show-overflow-tooltip
          />
          <el-table-column prop="roadDesc" label="管辖路线编号及名称" show-overflow-tooltip>
            <template slot-scope="scope">
              <span>{{ renLX(scope.row.roadCode,scope.row.roadDesc)}}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="controlCaseDesc"
            label="管辖起点名称"
            show-overflow-tooltip
          />
          <el-table-column prop="startLineKmLevel" label="管辖起点桩号" show-overflow-tooltip>
            <template slot-scope="scope">
              <span>{{ renZH(scope.row.startLineKmLevel,scope.row.startLineMLevel)}}</span>
            </template>
          </el-table-column>
          <el-table-column prop="startLineKmLevel" label="管辖终点桩号" show-overflow-tooltip>
            <template slot-scope="scope">
              <span>{{ renZH(scope.row.endLineKmLevel,scope.row.endLineMLevel)}}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="sumManagerRoadDistance"
            label="管辖总里程(km)"
            show-overflow-tooltip
          />
          <el-table-column
            prop="mainRoadDistance"
            label="主线里程(km)"
            show-overflow-tooltip
          />
          <el-table-column
            prop="rampLineDistance"
            label="匝道、连接线里程(km)"
            show-overflow-tooltip
          />
          <el-table-column prop="remark" label="备注" show-overflow-tooltip>
            <!-- 自定义表项/单元格内容 -->
            <template slot-scope="scope">
              <p v-show="!editStatus">
                {{ scope.row.remark }}
              </p>
              <el-input v-show="editStatus" v-model="scope.row.remark" />
            </template>
          </el-table-column>
        </el-table>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<script >
import { getDeptList, getDictList } from "@/api/common.js";
import { reqCompanyOperationsCount ,getUpdList} from "@/api/organizationManagement";
export default {
  components: {},
  props: {
    currentData: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  watch: {
    currentData: {
      handler(newName, oldName) {
        this.crow = newName;
        this.initData();
        this.getData();
      },
      immediate: true,
    },
  },
  name: "unitDetailsList",
  data() {
    return {
      editStatus: false,
      activeNames: ["1", "2"],
      formInline: {},
      crow: {},
      midInfoData: [],
    };
  },

  created() {},
  methods: {
    setFocus(row){
      for(let i=0;i<this.midInfoData.length;i++){
        if(this.midInfoData[i].orgId == row.orgId) this.midInfoData[i].location = row.location;
      }
    },
    setUpData(){
      this.editStatus = false;

       this.$confirm('确定提交吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          
           getUpdList(this.midInfoData).then((res) => {
              this.$modal.msgSuccess("成功");
              this.editStatus = false;
              this.getData();
            });
        }).catch(() => {
                  
        });

      
    },
  
    renLX(ss,jj){
      let s = '',j = '';
      if(ss) s = ss;
      if(jj) j = `(${jj})`;
      return s+j;
    },
    renZH(ss,jj){
      let s = '',j = '';
      if(ss) s = `k${ss}`;
      if(jj) j = `+${jj}`;
      return s+j;
    },
    async initData() {
      let obj = {
        101: {
          orgName: this.crow.deptName,
          childOrgName: "晋中高速公路分公司路网运行保障大队",
          midCnt: 7,
        },
        102: {
          orgName: this.crow.deptName,
          childOrgName: "太旧高速公路分公司路网运行保障大队",
          midCnt: 7,
        },
        203: {
          orgName: this.crow.deptName,
          childOrgName: "长治高速公路分公司路网运行保障大队",
          midCnt: 5,
        },
      };
      console.log(this.crow);
      this.formInline.orgName = obj[this.crow.deptId]?.orgName;
      this.formInline.childOrgName = obj[this.crow.deptId]?.childOrgName;
      this.formInline.midCnt = obj[this.crow.deptId]?.midCnt;
      // const res1 = await getDeptList({ companyId: this.crow.deptId });
      // this.depList = res2.data;
    },
    setEditFrom() {
      this.editStatus = true;
    },
    setSaveForm() {
      this.setUpData();
      
    },
    async getData() {
      const res1 = await reqCompanyOperationsCount({ companyId: this.crow.deptId });
      console.log(res1)
      let res = {};
      res = res1;
      let arr = [];
      if (res.data) {
        res.data.map((item) => {
          if (item.roadList) {
            item.roadList.map((cItem, index) => {
              const obj = {
                ...cItem,
                location: item.location,
                midId: item.midId,
                midMobile: item.midMobile,
                midName: item.midName,
                phone: item.phone,
                midUserName: item.midUserName,
                controlCaseDesc: item.startLocationDesc, 
                flage: false,
              };
              if (index === 0) {
                obj.flage = item.roadList.length;
              }
              arr.push(obj);
            });
          } else {
            arr.push({
              ...item,
              flage: 1,
            });
          }
        });
        console.log(arr)
        this.midInfoData = arr;
      }
    },
    objectSpanMethod({ row, columnIndex }) {
      if (columnIndex <= 3) {
        if (row.flage) {
          return {
            rowspan: row.flage,
            colspan: 1,
          };
        } else {
          return {
            rowspan: 0,
            colspan: 0,
          };
        }
      }
    },
  },
};
</script>
<style scoped lang="scss">
.r_pages {
  padding: 20px;
}
</style>
