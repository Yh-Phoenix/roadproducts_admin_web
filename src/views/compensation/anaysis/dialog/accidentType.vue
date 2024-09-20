<template>
    <div v-loading="loading">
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
                            <el-select v-model="formInline.companyId" clearable placeholder="请所属选择公司"
                                @change="selectcompany">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="3">
                        <el-form-item label="">
                            <el-cascader v-model="formInline.deptId" placeholder="请选择部门名称" popper-class="cascader"
                                ref="cascader" :key="cascaderKey" :options="deptmentList"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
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
            <el-table-column type="index" label="排名" align="center" width="120">
            </el-table-column>
            <el-table-column prop="name" label="事故类型" align="center">
            </el-table-column>
            <el-table-column prop="count" label="事件总数" align="center">
            </el-table-column>
            <el-table-column prop="receivableAmount" label="赔偿应收金额(元)" align="center">
            </el-table-column>
            <el-table-column prop="receivedAmount" label="赔偿实收金额(元)" align="center">
            </el-table-column>
        </el-table>
    </div>
</template>
<script>
import ParamsCard from '@/components/ParamsCard';
import { accidentTypeList } from '@/api/compensation/anaysis'
import { getDeptList, getDeptListByUser, getDepartmentList } from '@/api/common.js'
export default {
    components: { ParamsCard },
    data() {
        return {
            cascaderKey: 1,
            isPower: true,
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                deptId: '', //中队id
                compensationMethod: '',
            },
            deptmentList: [],
            //公司类型数据 
            companyTypeList: null,
            depList: [],
            tableData: [],
            loading:false,
            tableData: []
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
                // 公司改变
                async selectcompany(e) {
            const res = await getDepartmentList(e)
            this.deptmentList = res.data
        },
        // 公司类型选择方法
        async selectOrgType(v) {
            this.formInline.companyId = null
            const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
            this.depList = data;
        },
        async getDptData() {
            const res = await getDeptList({ parentId: 100, status: 0 })
            this.companyTypeList = res.data
        },
        // 传的值是筛选数据 只做筛选
        async getData(propsObj) {
            this.loading = true
            const param = { ...this.formInline }
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.beginTime = propsObj.startTime + ' 00:00:00'
                param.endTime = propsObj.endTime + ' 23:59:59'
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                param.timeType = propsObj.timeType
            }
            param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

            this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
            const res = await accidentTypeList({ ...param })
            // res.data = res.data.sort((a,b) =>b.count - a.count)
            this.tableData = res.data
            this.loading = false
        },
    },
    mounted() {
        this.getDptData()
        this.getData()
        getDeptListByUser().then(
            res => {
                this.depList = res.data
            }
        )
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