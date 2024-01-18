<!-- 月统计表 -->
<template>
    <div class="container">
        <h1 style="text-align: center;">集团辖区高速公路路产赔偿情况统计表</h1>
        <div>单位名称:大同公司</div>
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
            <el-form-item label="单位名称" prop="companyDesc">
            <el-select v-model="formInline.companyId" placeholder="请选择单位名称">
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
    </div>
</template>
<script>
export default {
    data() {
        return {
            formInline:{},
            year:null,
            month:null
        }
    },
    mounted() {
    },
    methods: {
    },
}
</script>
<style scoped lang="scss"></style>