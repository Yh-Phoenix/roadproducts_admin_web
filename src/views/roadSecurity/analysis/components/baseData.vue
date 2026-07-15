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
            </el-form>
        </div>
        <el-table :data="tableData" style="width: 100%" v-loading="loading">
            <el-table-column prop="type" label="工单类型" align="center">
            </el-table-column>
            <el-table-column prop="totalCount" label="工单总数" align="center">
            </el-table-column>
            <el-table-column label="已完结工单数" align="center">
                <el-table-column prop="ywjCount" label="工单总数" align="center">
                </el-table-column>
                <el-table-column prop="ywjAbnormalCount" label="发现异常问题工单数" align="center">
                </el-table-column>
            </el-table-column>
            <el-table-column prop="wwjCount" label="未完结工单数" align="center">
            </el-table-column>
            <el-table-column prop="yksCount" label="已开始工单数" align="center">
            </el-table-column>
            <!-- <el-table-column prop="wjRate" label="完成率" align="center">
            </el-table-column> -->
            <el-table-column prop="xcPate" label="巡查率" align="center">
            </el-table-column>
            <!-- <el-table-column prop="totalMileage" label="巡查总里程 (公里)" align="center">
            </el-table-column> -->
            <el-table-column prop="ywcMileage" label="已完成巡查里程 (公里)" align="center">
            </el-table-column>
            <!-- <el-table-column prop="wwcMileage" label="未完成巡查里程 (公里)" align="center">
                <template slot-scope="scope" >
                    <div>{{ scope.row.wwcMileage>0?scope.row.wwcMileage:0 }}</div>
                </template>
            </el-table-column> -->
        </el-table>
    </div>
</template>
<script>
import ParamsCard from '@/components/ParamsCard';
import { getDeptList, getDeptListByUser, getDepartmentList } from '@/api/common.js'
import { basicInfoAnalysis } from '@/api/roadSecurity/anaysis.js'
export default {
    components: { ParamsCard },
    data() {
        return {
            loading:false,
            isPower: true,
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                deptId: '', //中队id
            },
            depList: [],
            deptmentList: [],
            cascaderKey: 1,
            //公司类型数据 
            companyTypeList: null,
            tableData: []
        }
    },
    mounted() {
        this.getDptData()
        getDeptListByUser().then(
            res => {
                this.depList = res.data
            }
        )
        this.getData()
    },
    methods: {
        async getDptData() {
            const res = await getDeptList({ parentId: 100, status: 0 })
            this.companyTypeList = res.data
        },
        // 公司类型选择方法
        async selectOrgType(v) {
            this.formInline.companyId = null
            const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
            this.depList = data;
        },
        // 公司改变
        async selectcompany(e) {
            const res = await getDepartmentList(e)
            this.deptmentList = res.data
        },
        // 传的值是筛选数据 只做筛选
        async getData(propsObj) {
            this.loading = true
            const param = { ...this.formInline }
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.beginTime = propsObj.startTime 
                param.endTime = propsObj.endTime 
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                param.timeType = propsObj.timeType
                param.statDateStr = propsObj.statDateStr
            }
            param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

            this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
            const res = await basicInfoAnalysis({ ...param })
            const { cg, jd, zx, subtotal, dd, total } = res.data
            cg.type = '常规巡查'
            jd.type = '机动巡查'
            zx.type = '专项巡查'
            subtotal.type = '小计'
            dd.type = '调度巡查'
            total.type = '总计'
            this.tableData = [cg, jd, zx, subtotal, dd, total]
            this.loading = false
        },
    },
}
</script>
<style lang="scss" scoped></style>
<style>
.cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}
</style>