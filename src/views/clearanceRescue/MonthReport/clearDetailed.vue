<template>
    <div class="clear_detailed">

        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-row>
                    <el-col :span="21">

                        <el-row>
                            <el-col :span="4">
                                <el-form-item label="" prop="companyId">
                                    <el-select v-model="formInline.companyId" clearable placeholder="请选择单位"
                                        @change="companyChange">
                                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                            :value="item.deptId"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="orgId">
                                    <el-cascader placeholder="请选择部门名称" v-model="formInline.orgId"
                                        popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
                                        @change="deptChange"
                                        :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                        expand-trigger="hover"></el-cascader>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="qzlxType">
                                    <el-select v-model="formInline.qzlxType" clearable placeholder="请选择清障类型">
                                        <el-option v-for="item in dict.type.qzjy_qzlx" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="sourceId">
                                    <el-select multiple v-model="formInline.sourceId" clearable placeholder="请选择信息来源">
                                        <el-option v-for="item in dict.type.qzjy_xxly" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="clearanceType">
                                    <el-select multiple v-model="formInline.clearanceType" clearable
                                        placeholder="请选择救援形式">
                                        <el-option v-for="item in clearanceTypeList" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="4">
                                <el-form-item label="" prop="isChargeFees">
                                    <el-select v-model="formInline.isChargeFees" clearable placeholder="是否收取费用">
                                        <el-option v-for="item in isChargeFeesList" :key="item.id" :label="item.label"
                                            :value="item.val"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                        </el-row>

                        <el-row>
                            <el-col :span="9">
                                <el-form-item label="调度任务创建时间" prop="">

                                    <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.createBeginTime"
                                        type="datetime" placeholder="开始日期">
                                    </el-date-picker>
                                    <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.createEndTime"
                                        type="datetime" placeholder="结束日期">
                                    </el-date-picker>

                                </el-form-item>
                            </el-col>

                            <el-col :span="9">
                                <el-form-item label="清障救援工单创建时间" prop="">

                                    <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.createBeginTime"
                                        type="datetime" placeholder="开始日期">
                                    </el-date-picker>
                                    <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                                        style="width: 150px;margin-right: 8px;" v-model="formInline.createEndTime"
                                        type="datetime" placeholder="结束日期">
                                    </el-date-picker>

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
        </div>

    </div>
</template>

<script>
import {
    getDictList,
    getDeptListByUser,
    workOrderFallback,
    getDepartmentTree,
    getMainRoadInfoList
} from "@/api/common.js";
import { monthTotalList } from '@/api/clearanceRescue/anaysis'
import lineBarCharTwo from '@/views/echartsComponents/lineBarCharTwo'

export default {
    dicts: ["qzjy_qzlx", 'qzjy_xxly'],
    data() {
        return {
            depList: [],
            DWList: [],
            formInline: {},
            cascaderKey: 0,
            clearanceTypeList: [
                {
                    label: '事故',
                    value: 1
                },
                {
                    label: '故障',
                    value: 2
                },
            ],
            // 是否收取费用
            isChargeFeesList: [
                {
                    id: 0,
                    label: '否',
                    val: false
                },
                {
                    id: 1,
                    label: '是',
                    val: true
                },
            ],
        };
    },

    mounted() {
        this.getDptData()
        this.getData()
    },

    methods: {

        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.getData()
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
        // 部门改变
        deptChange(e) {
            // getMainRoadInfoList({ orgId: e }).then(res => {
            //     this.roadList = res.rows
            // })
        },
        // 获取公司列表
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },

        // 金额统计
        async getQuantityAndAmountStat(parmas) {
            // let { data } = await quantityAndAmountStat(parmas)
            let quantity = []
            let amountStat = []
            let xData = []
            data.map(t => {
                quantity.push(t.totalCount)
                amountStat.push(t.totalAmount)
                xData.push(t.date)
            })
            let el = document.querySelector('.quantity_amount_chart')

            let yData = [
                {
                    name: '清障数量',
                    data: quantity
                },
                {
                    name: '清障金额',
                    data: amountStat
                },
            ]
            lineBarCharTwo.init(el)
            lineBarCharTwo.setData(xData, yData)
            lineBarCharTwo.show()

        },

        async getData() {
            let params = JSON.parse(JSON.stringify(this.formInline))
            params.timeType = 'YEAR'
            let data = await monthTotalList(params)

            // console.log(data);
        },
    },
};
</script>


<style lang="scss" scoped>
.clear_detailed {
    padding: 15px;
}
</style>