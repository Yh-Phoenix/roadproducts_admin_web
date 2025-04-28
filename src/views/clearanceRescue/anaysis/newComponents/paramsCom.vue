<template>
    <div class="params">
        <el-form label-width="0" :inline="true" :model="formInline" ref="formInline">
            <el-row>
                <el-col :span="22">
                    <el-row>
                        <el-col :span="3">
                            <el-form-item label-width="0" label="" prop="companyType" v-if="isPower">
                                <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                    placeholder="请选择公司类型">
                                    <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                                        :value="item.deptId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="3">
                            <el-form-item label-width="0" label="" prop="companyId">
                                <el-select @change="companyChange" v-model="formInline.companyId" clearable
                                    placeholder="请选择所属公司">
                                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                        :value="item.deptId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="3">
                            <el-form-item label-width="0" label="" prop="deptId">
                                <el-cascader clearable placeholder="请选择部门名称" v-model="formInline.deptId"
                                    popper-class="cascader" ref="cascader" :key="cascaderKey" :options="DWList"
                                    :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                    expand-trigger="hover"></el-cascader>
                            </el-form-item>
                        </el-col>



                        <el-col :span="14">
                            <el-form-item class="timeType_radio" label-width="100px" label="统计时间" prop="timeType">
                                <el-radio v-model="formInline.timeType" label="MONTH">本月</el-radio>
                                <el-radio v-model="formInline.timeType" label="YEAR">本年</el-radio>
                                <el-radio v-model="formInline.timeType" label="CUSTOM" @input="changeRadio">自定义</el-radio>
                                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                                    format="yyyy-MM-dd HH:mm:ss" style="width: 120px;margin-right: 4px;" type="datetime"
                                    v-model="formInline.beginTime" placeholder="开始日期">
                                </el-date-picker>
                                <el-date-picker :disabled="formInline.timeType != 'CUSTOM'" value-format="yyyy-MM-dd HH:mm:ss"
                                    format="yyyy-MM-dd HH:mm:ss" style="width: 120px;margin-right: 4px;" type="datetime"
                                    v-model="formInline.endTime" placeholder="结束日期">
                                </el-date-picker>
                                <el-date-picker
                                    style="width: 130px;"
                                    v-if="hasDelayRescue && formInline.timeType == 'MONTH'"
                                    v-model="formInline.statDateStr"
                                    type="month"
                                    value-format="yyyy-MM"
                                    placeholder="选择月">
                                    </el-date-picker>
                                <el-date-picker
                                   style="width: 130px;"
                                    v-if="hasDelayRescue && formInline.timeType == 'YEAR'"
                                    v-model="formInline.statDateStr"
                                    type="year"
                                    value-format="yyyy"
                                    placeholder="选择年">
                                    </el-date-picker>
                                </el-form-item>
                        </el-col>

                        <el-col v-if="hasDelayRescue" :span="8">
                            <el-form-item :label-width="!hasDelayRescue ? '0' : '90px'" label="延后救援"
                                prop="isDelayedRescue">
                                <el-radio v-model="formInline.isDelayedRescue" label="1">是</el-radio>
                                <el-radio v-model="formInline.isDelayedRescue" label="0">否</el-radio>
                            </el-form-item>
                        </el-col>

                    </el-row>

                </el-col>

                <el-col :span="2">
                    <el-button size="small" type="primary" @click="getData">查询</el-button>
                    <el-button size="small" @click="resetForm('formInline')">重置</el-button>
                    <slot></slot>
                </el-col>

            </el-row>

        </el-form>
        <el-tabs @tab-click="getData" v-model="formInline.clearanceType" v-if="isShowClearanceType">
            <el-tab-pane label="全部" name="0"></el-tab-pane>
            <el-tab-pane label="事故" name="1"></el-tab-pane>
            <el-tab-pane label="故障" name="2"></el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
import { getDeptList, getDeptListByUser, getDepartmentTree } from "@/api/common.js";
export default {
    props: {
        handerQuery: {
            type: Function,
        },
        isShowClearanceType: {
            type: Boolean,
            default: true,
        },
        // 是否显示延后救援
        hasDelayRescue: {
            type: Boolean,
            default: true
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
                isDelayedRescue: undefined,
                timeType: 'MONTH',
                companyType: undefined,
                companyId: undefined,
                deptId: undefined,
                beginTime: undefined,
                endTime: undefined,
                clearanceType: '0',
            },
            isPower: false,
        };
    },

    mounted() {
        this.getDptData()
        // 判断是否是中队账号
        let flag = [0, 1, 2].indexOf(this.$store.getters.userInfo.dept.type)
        if (flag != -1) {
            this.isPower = true
            return
        }
            getDeptListByUser().then(
            res => {
                this.depList = res.data
            }
            )
    },

    methods: {
        changeRadio(e){
            this.formInline.statDateStr = null
        },
        // 重置筛选条件
        resetForm(formName) {
            this.$nextTick(() => {
                this.$refs[formName].resetFields();
                this.formInline.beginTime = ''
                this.formInline.endTime = ''
                this.formInline.statDateStr = null
                this.formInline.clearanceType = '0'
                this.getData()
            })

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
                this.formInline.companyName = undefined
                this.formInline.deptId = undefined
                this.DWList = []
                return
            }
            this.formInline.companyName = this.depList.find(i =>i.deptId == e).deptName
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },

        getData() {
            console.log(this.formInline);
            
            let params = { ...this.formInline}
            if (this.formInline.timeType != 'CUSTOM') {
                this.formInline.beginTime = ''
                this.formInline.endTime = ''
                params.beginTime = undefined
                params.endTime = undefined
            }
            params.clearanceType = params.clearanceType == 0 ? undefined : params.clearanceType
            params.companyType = params.companyType == 102 ? 2 : params.companyType == 101 ? 1 : undefined
            !this.hasDelayRescue && delete params.isDelayedRescue
            this.handerQuery(params)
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
.timeType_radio ::v-deep .el-radio {
    margin-right: 15px;
}

.params {
    padding: 15px 15px 0;
    background-color: #fff;
}
</style>