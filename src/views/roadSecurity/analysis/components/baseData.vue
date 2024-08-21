<template>
    <div>
        <div class="params">

            <el-form :inline="true" :model="formInline">
                <el-row>

                    <el-col :span="3" v-if="isPower">
                        <el-form-item label-width="100px" label="" prop="companyType">
                            <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                placeholder="请选择公司类型">
                                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="3">
                        <el-form-item label="">
                            <el-select v-model="formInline.companyId" clearable placeholder="请所属选择公司">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="3">
                        <el-form-item label="">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择部门">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="14">

                        <ParamsCard @parentQueryFn="getData"></ParamsCard>
                    </el-col>

                </el-row>
            </el-form>
        </div>
        <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="date" label="工单类型" align="center">
            </el-table-column>
            <el-table-column prop="date" label="工单总数" align="center">
            </el-table-column>
            <el-table-column label="已完结工单数" align="center">
                <el-table-column prop="date" label="工单总数" align="center">
                </el-table-column>
                <el-table-column prop="date" label="发现异常问题工单数" align="center">
                </el-table-column>
            </el-table-column>
            <el-table-column prop="date" label="未完结工单数" align="center">
            </el-table-column>
            <el-table-column prop="date" label="已开始工单数" align="center">
            </el-table-column>
            <el-table-column prop="date" label="完成率" align="center">
            </el-table-column>
            <el-table-column prop="date" label="巡查率" align="center">
            </el-table-column>
            <el-table-column prop="date" label="巡查总里程 (公里)" align="center">
            </el-table-column>
            <el-table-column prop="date" label="已完成巡查里程 (公里)" align="center">
            </el-table-column>
            <el-table-column prop="date" label="未完成巡查里程 (公里)" align="center">
            </el-table-column>
        </el-table>
    </div>
</template>
<script>
import ParamsCard from '@/components/ParamsCard';
export default {
    components: { ParamsCard },
    data() {
        return {
            isPower: true,
            formInline: {
                companyType: null,
            },
            tableData: [{
                date: '2016-05-03',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-02',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-04',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-01',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-08',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-06',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }, {
                date: '2016-05-07',
                name: '王小虎',
                province: '上海',
                city: '普陀区',
                address: '上海市普陀区金沙江路 1518 弄',
                zip: 200333
            }]
        }
    },
}
</script>
<style lang="scss" scoped></style>