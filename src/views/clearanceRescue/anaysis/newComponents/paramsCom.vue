<template>
    <div class="params">
        <el-form :inline="true" :model="formInline" ref="formInline">
            <el-row>
                <el-col :span="21">
                    <el-row>
                        <el-col :span="3">
                            <el-form-item label-width="" label="" prop="companyType" v-if="isPower">
                                <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                    placeholder="请选择公司类型">
                                    <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                                        :value="item.deptId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="3">
                            <el-form-item label="" prop="companyId">
                                <el-select v-model="formInline.companyId" clearable placeholder="请选择所属公司">
                                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                        :value="item.deptId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="3">
                            <el-form-item label="" prop="orgId">
                                <el-cascader clearable placeholder="请选择部门名称" v-model="formInline.orgId"
                                    popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
                                    :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                    expand-trigger="hover"></el-cascader>
                            </el-form-item>
                        </el-col>



                        <el-col :span="14">
                            <el-form-item label="统计时间" prop="timeType">
                                <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                                <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                                <el-radio v-model="formInline.timeType" label="CUSTOM">自定义</el-radio>
                                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'"
                                    value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                    style="width: 150px;margin-right: 8px;" v-model="formInline.createBeginTime"
                                    type="datetime" placeholder="开始日期">
                                </el-date-picker>
                                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'"
                                    value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                    style="width: 150px;margin-right: 8px;" v-model="formInline.createEndTime"
                                    type="datetime" placeholder="结束日期">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                    </el-row>

                    <el-row>
                        <el-col :span="4">
                            <el-form-item label="延后救援" prop="isDelayRescue">
                                <el-radio v-model="formInline.isDelayRescue" label="1">是</el-radio>
                                <el-radio v-model="formInline.isDelayRescue" label="2">否</el-radio>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-col>

                <el-col :span="3">
                    <el-button type="primary" @click="getData">查询</el-button>
                    <el-button @click="resetForm('formInline')">重置</el-button>
                </el-col>

            </el-row>

        </el-form>
        <el-tabs v-model="activeName">
            <el-tab-pane label="全部" name="all"></el-tab-pane>
            <el-tab-pane label="事故" name="sg"></el-tab-pane>
            <el-tab-pane label="故障" name="gz"></el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import { getDeptList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
export default {
    props: {
        handerQuery: {
            type: Function,
        }
    },
    data() {
        return {
            depList: [],
            DWList: [],
            cascaderKey: 0,
            //公司类型数据 
            companyTypeList: [],
            formInline: {
                isDelayRescue: '2',
                timeType: 'MONTH'
            },
            isPower: false,
            activeName: 'all',
        };
    },

    mounted() {
        // 判断是否是中队账号
        let flag = [100, 101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
        if (flag == -1) {
            this.getDptData();
            this.isPower = true
        }

        getDeptListByUser().then(
            res => {
                this.depList = res.data
            }
        )
    },

    methods: {
        // 重置筛选条件
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.formInline.createBeginTime = ''
            this.formInline.createEndTime = ''
            this.formInline.statDateStr = null
            this.getData()
        },
        // 公司类型选择方法
        async selectOrgType(v) {
            this.formInline.companyId = null
            const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
            this.depList = data;
        },

        // 获取公司类型列表
        async getDptData() {
            const res = await getDeptList({ parentId: 100, status: 0 });
            this.companyTypeList = res.data;
        },

        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.formInline.companyId = undefined
                this.formInline.orgId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },

        getData() {
            this.handerQuery(this.formInline)
        },

    },
};
</script>


<style lang="scss" scoped>
.params {
    padding: 15px 15px 0;
    background-color: #fff;
}
</style>