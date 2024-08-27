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
                <el-row>
                    <el-col>
                        <span class="order_type">处理方式</span>
                        <el-button :type="!formInline.compensationMethod ? 'primary' : ''" size="small"
                            @click="changeDeal('')">全部</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('1') ? 'primary' : ''"
                            size="small" @click="changeDeal('1')">缴费</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('4') ? 'primary' : ''"
                            size="small" @click="changeDeal('4')">逃逸</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('2') ? 'primary' : ''"
                            size="small" @click="changeDeal('2')">自行恢复</el-button>
                        <el-button :type="formInline.compensationMethod.split(',').includes('3') ? 'primary' : ''"
                            size="small" @click="changeDeal('3')">缴费及自行恢复</el-button>
                    </el-col>

                </el-row>
            </el-form>
        </div>
        <el-table :data="tableData" style="width: 100%;margin-top: 20px;">
            <el-table-column prop="date" label="排名" align="center" width="120">
            </el-table-column>
            <el-table-column prop="date" label="事故类型" align="center">
            </el-table-column>
            <el-table-column prop="date" label="事件总数" align="center">
            </el-table-column>
            <el-table-column prop="date" label="赔偿应收金额(元)" align="center">
            </el-table-column>
            <el-table-column prop="date" label="赔偿实收金额(元)" align="center">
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
                type: 1,
                compensationMethod: '',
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
    methods: {
        // 处理方式
        changeDeal(e) {
            if (!e) {
                this.formInline.compensationMethod = ''
            } else {
                !this.formInline.compensationMethod ? this.formInline.compensationMethod = e : this.formInline.compensationMethod.split(',').includes(e) ? this.formInline.compensationMethod = this.formInline.compensationMethod.split(',').filter(i => i != e).join(',') : this.formInline.compensationMethod = this.formInline.compensationMethod + ',' + e
            }
        },
    },
}
</script>
<style lang="scss" scoped>
.order_type {
    margin-right: 13px;
    font-weight: 400;
    font-size: 14px;
    color: #333333;
}
</style>