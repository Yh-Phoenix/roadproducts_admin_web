<template>
    <div class="daily">
        <div class="parmas">
            <el-form :inline="true" :model="formInline" class="demo-form-inline">
                <el-form-item label="年份" prop="">
                    <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择" @change="yearChange">
                    </el-date-picker>
                </el-form-item>
                <el-form-item label="月份" prop="">
                    <el-select v-model="month" placeholder="请选择月份">
                        <el-option v-for="item in monthList" :key="item.id" :label="item.month" :value="item.id">
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="清障单位" prop="orgId">
                    <el-cascader v-model="formInline.orgId" placeholder="请选择" popper-class="cascader" ref="cascader"
                        :key="cascaderKey" :options="DWList" @change="deptChange"
                        :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="getData">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script>
import { getDepartmentTree } from '@/api/common.js'

export default {

    data() {
        return {
            formInline: {},
            year: undefined,
            month: undefined,
            DWList: [],
            monthList: [
                {
                    month: '一月',
                    id: '01'
                },
                {
                    month: '二月',
                    id: '02'
                },
                {
                    month: '三月',
                    id: '03'
                },
                {
                    month: '四月',
                    id: '04'
                },
                {
                    month: '五月',
                    id: '05'
                },
                {
                    month: '六月',
                    id: '06'
                },
                {
                    month: '七月',
                    id: '07'
                },
                {
                    month: '八月',
                    id: '08'
                },
                {
                    month: '九月',
                    id: '09'
                },
                {
                    month: '十月',
                    id: '10'
                },
                {
                    month: '十一月',
                    id: '11'
                },
                {
                    month: '十二月',
                    id: '12'
                },
            ],

        };
    },

    mounted() {
        getDepartmentTree({ ancestors: 1, isFilter: true }).then(res1 => {

            this.DWList = res1.data;
        })
    },

    methods: {
        yearChange() {
            this.month = undefined
        },
        getData() {

        },
        reset() { },
    },
};
</script>