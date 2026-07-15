<template>
  <el-dialog :title="title" :close-on-click-modal="false" :visible.sync="visible">
    <el-form :model="inputForm" ref="inputForm" v-loading="loading" :class="method==='view'?'readonly':''" :disabled="method==='view'" label-width="120px">
      <el-row :gutter="15">

        <el-col :span="24">
          <el-form-item label="部门名称" prop="companyDesc">
            <el-cascader v-model="inputForm.pushOrgIds" clearable multiple collapse-tags ref="cascader" :key="cascaderKey" :options="DWList" style="width: 100%;"
              @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false,multiple:true }" expand-trigger="hover"></el-cascader>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="开始日期" prop="beginTime" :rules="[{
            required: true,
            message: '不能为空',
            trigger: '必选',
          }
                 ]">
            <el-date-picker style="width: 100%;" v-model="inputForm.beginTime" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始日期">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结束日期" prop="endTime" :rules="[
                 ]">
            <el-date-picker style="width: 100%;" v-model="inputForm.endTime" type="date" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开结束日期">
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="visible = false" icon="circle-close">关闭</el-button>
        <el-button type="primary" @click="doSubmit()" icon="circle-check">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script>
import { updateDailyInspection, addDailyInspection,queryById } from '@/api/floodSeason/index'
import { getDeptListByUser, workOrderFallback, getDictList, getDepartmentTree } from '@/api/common.js'
export default {
  data() {
    return {
      // 部门列表
      DWList: [],

      cascaderKey: 0,
      title: '',
      method: '',
      visible: false,
      loading: false,
      inputForm: {
        id: '',
        beginTime: '',
        endTime: '',
        pushOrgIds: [],
        pushOrgNames: '',
      }
    }
  },
  components: {
  },
  async mounted() {

  },
  methods: {
    async init(method, id) {
      const res1 = await getDepartmentTree({ ancestors: this.$store.getters.userInfo.companyId, isFilter: true })
      this.cascaderKey++
      this.DWList = res1.data;
      this.disableNonLeaf(this.DWList);


      this.method = method
      this.inputForm.id = id
      if (method === 'add') {
        this.title = `新建汛期巡查`
      } else if (method === 'edit') {
        this.title = '修改汛期巡查'
      } else if (method === 'view') {
        this.title = '查看汛期巡查'
      }
      this.visible = true
      this.loading = false
      this.$nextTick(() => {
        this.$refs.inputForm.resetFields()
        if (method === 'edit' || method === 'view') { // 修改或者查看
          this.loading = true
          queryById(this.inputForm.id).then((data) => {
        
            this.inputForm = data.data
if(data.data.pushOrgIds){
  this.inputForm.pushOrgIds=data.data.pushOrgIds.split(",")
}


            this.loading = false
          })
        }
      })
    },
    // 部门级联选择器
    handleChange(ids) {
      if (!ids || ids.length === 0) {
        this.inputForm.pushOrgIds = []
        this.inputForm.pushOrgNames = ''
      } else {
        const nodes = this.$refs.cascader.getCheckedNodes()
        this.inputForm.pushOrgNames = nodes.map(n => n.label).join(',')
      }
    },
    // 表单提交
    doSubmit() {
      this.$refs['inputForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          const submitData = { ...this.inputForm }
          if (submitData.beginTime) submitData.beginTime = submitData.beginTime + ' 00:00:00'
          if (submitData.endTime) submitData.endTime = submitData.endTime + ' 00:00:00'

          if (this.inputForm.id) {
            updateDailyInspection({...submitData,pushOrgIds:submitData.pushOrgIds.join(',')}).then((data) => {
              this.visible = false
              this.$message.success(data)
              this.$emit('refreshDataList')
              this.loading = false
            }).catch(() => {
              this.loading = false
            })
          } else {
            addDailyInspection({...submitData,pushOrgIds:submitData.pushOrgIds.join(',')}).then((data) => {
              this.visible = false
              this.$message.success(data)
              this.$emit('refreshDataList')
              this.loading = false
            }).catch(() => {
              this.loading = false
            })
          }


        }
      })
    },
    companyChange() {
      // 1. 清空站区选择
      this.inputForm.officeId = []
      this.inputForm.officeName = ''
    },
    disableNonLeaf(nodes) {
      if (!nodes) return
      nodes.forEach(node => {
        if (node.children && node.children.length > 0) {
          node.disabled = true
          this.disableNonLeaf(node.children)
        }
      })
    },
  }
}
</script>

  
