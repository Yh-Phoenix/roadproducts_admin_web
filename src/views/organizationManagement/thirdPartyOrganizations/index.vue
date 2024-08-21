<template>
    <div class="third_party_organizations">
        <header>
            <div class="card parmas" style="margin: 0 auto;">
                <el-form :inline="true" ref="ruleForm" :model="formInline">

                    <el-row :gutter="24">
                        <el-col :span="20">
                            <el-form-item class="w_1" style="width: 100%;" label="" prop="wreckerNumber">
                                <el-input v-model="formInline.wreckerNumber" placeholder="请输入机构编号/名称/电话" clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="4">
                            <el-button type="primary" @click="getData">搜索</el-button>
                        </el-col>
                    </el-row>

                    <el-row :gutter="24">
                        <el-col :span="8">
                            <el-form-item class="w_1" label="" prop="companyId">
                                <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司"
                                    @change="companyChange">
                                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                        :value="item.deptId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="8">
                            <el-form-item class="w_1" label="" prop="orgId">
                                <el-cascader placeholder="请选择部门名称" v-model="formInline.orgId" popper-class="cascader"
                                    ref="cascader" :key="cascaderKey" :options="DWList"
                                    :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                    expand-trigger="hover"></el-cascader>
                            </el-form-item>
                        </el-col>
                        <el-col :span="8">
                            <el-form-item style="width: 100%;" label-width="115px" label="机构状态：" prop="">
                                <el-radio v-model="formInline.timeType" label="MONTH">启用</el-radio>
                                <el-radio v-model="formInline.timeType" label="YEAR">未用</el-radio>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row :gutter="24">
                        <el-col :span="16">
                            <el-button type="primary" @click="getData">新增机构</el-button>
                            <el-button type="primary" @click="getData">导出</el-button>
                            <el-button type="primary" @click="getData">筛选</el-button>
                            <el-button type="primary" @click="getData">重置</el-button>
                        </el-col>

                        <el-col :span="6" style="margin-left: 30px;">
                            <el-button type="primary" @click="getData" style="margin-right: 15px;">状态变更</el-button>
                            <el-button type="primary" @click="getData">批量删除</el-button>
                        </el-col>
                    </el-row>

                </el-form>

            </div>
            <div class="card">
                <div class="state_pie" style="width: 100%;height: 100%;"></div>
            </div>
        </header>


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
import * as echarts from 'echarts'
export default {
    data() {
        return {
            formInline: {},
            depList: [],
            DWList: [],
            cascaderKey: 0
        };
    },

    mounted() {
        this.getDptData()
        this.setStatePie()
    },

    methods: {

        setStatePie() {
            let dom = document.querySelector('.state_pie')

            let curOption = {
                backgroundColor: '#fff',
                tooltip: {

                },
                label: {
                    show: false
                },
                labelLine: {
                    show: false
                },
                series: [
                    {
                        name: '',
                        type: 'pie',
                        radius: ['30%', '80%'],
                        data: [
                            {
                                value: 22,
                                name: '百分比',
                                itemStyle: {
                                    color: '#bebebe'
                                }
                            },
                            { value: 100 - 22, name: '百分比', itemStyle: { color: '#6685de' } }
                        ],
                    },
                ],
            };
            echarts.init(dom).clear()
            echarts.init(dom).setOption(curOption);
        },

        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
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

        },
    },
};
</script>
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

<style lang="scss" scoped>
::v-deep .w_1 {
    width: 100%;
}

::v-deep .w_1 .el-form-item__content {
    width: 100%;
}

::v-deep .w_1 .el-select,
.w_1 .el-cascader {
    width: 100%;
}

.third_party_organizations {
    background-color: #f7f8fa;
    padding: 25px;
    min-height: 100vh;



    .card {
        background-color: #fff;
        padding: 15px;
    }


    header {
        display: flex;

        .card {
            flex: 1 1 65%;
            padding: 20px 15px 40px;

            &:last-child {
                flex: 1 1 30%;
                margin-left: 15px;
                padding: 15px;
            }
        }
    }
}
</style>