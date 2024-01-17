<!-- 路赔月报 -->
<template>
    <el-form :inline="true" ref="ruleForm" :model="formInline">
        <el-form-item label="单位名称" prop="companyDesc">
            <el-select v-model="formInline.companyId" placeholder="请选择单位名称">
                <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                </el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="审核状态" prop="companyDesc">
            <el-select v-model="formInline.companyId" placeholder="请选择">
                <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                </el-option>
            </el-select>
        </el-form-item>
        <el-form-item label="年份" prop="companyDesc">
              <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择">
              </el-date-picker>
            </el-form-item>
            <el-form-item label="月份" prop="companyDesc">
              <el-date-picker v-model="month" type="month" value-format="yyyy-MM" placeholder="请选择">
              </el-date-picker>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleQuery">查询</el-button>
            </el-form-item>
            <el-form-item>
              <el-button @click="resetForm('ruleForm')">重置</el-button>
            </el-form-item>
    </el-form>
</template>
<script>
import { getDeptListByUser } from '@/api/common.js'
export default {
    data() {
        return {
            // 查询条件
            formInline: {
                companyId: null
            },
            // 单位列表
            deplist: [],
            year:null,
            month:null
        }
    },
    mounted() {
        getDeptListByUser().then(
            res => {
                this.deplist = res.data
            }
        )
    },
}
</script>
<style scoped lang="scss"></style>