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
            </el-form>
            <el-tabs v-model="tabs" @tab-click="handleClick">
                <el-tab-pane label="全部" name="all"></el-tab-pane>
                <el-tab-pane label="正常路赔" name="0"></el-tab-pane>
                <el-tab-pane label="逃逸事件" name="1"></el-tab-pane>
            </el-tabs>
        </div>
        <div class="content">
            <div class="content_left">
                <div class="content_title">路赔处理方式</div>
                <div class="content_box">
                    <div :class="formInline.compensationMethod == '' ? 'c_b_chioce' : 'c_b_item'"
                        @click="changeDeal('')">合计</div>
                    <div :class="formInline.compensationMethod.split(',').includes('1') && !formInline.compensationMethod.split(',').includes('3') ? 'c_b_chioce' : 'c_b_item'"
                        @click="changeDeal('1')">缴费</div>
                    <div :class="formInline.compensationMethod.split(',').includes('2') && !formInline.compensationMethod.split(',').includes('3') ? 'c_b_chioce' : 'c_b_item'"
                        @click="changeDeal('2')">自行恢复</div>
                    <div :class="formInline.compensationMethod.split(',').includes('3') && !formInline.compensationMethod.split(',').includes('1') && !formInline.compensationMethod.split(',').includes('2') ? 'c_b_chioce' : 'c_b_item'"
                        @click="changeDeal('3')">缴费及自行恢复</div>
                    <div :class="formInline.compensationMethod.split(',').includes('1') && formInline.compensationMethod.split(',').includes('3') ? 'c_b_chioce' : 'c_b_item'"
                        @click="changeDeal('1,3')">缴费小计</div>
                    <div :class="formInline.compensationMethod.split(',').includes('2') && formInline.compensationMethod.split(',').includes('3') ? 'c_b_chioce' : 'c_b_item'"
                        @click="changeDeal('2,3')">自行恢复小计</div>
                </div>
            </div>
            <div class="content_right">
                <div class="content_title">具体明细</div>
                <el-table :data="tableData" style="width: 100%" :span-method="objectSpanMethod">
                    <el-table-column prop="order" label="序号" align="center" width="50" type="index">
                    </el-table-column>
                    <el-table-column prop="companyName" label="公司名称" align="center">
                    </el-table-column>
                    <el-table-column label="事件情况" align="center">
                        <el-table-column prop="totalCount" label="事件总数" align="center">
                        </el-table-column>
                        <el-table-column prop="ywjCount" label="已完结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="wwjCount" label="未完结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="wjRate" label="完结率(%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="办结情况" align="center">
                        <el-table-column prop="ybjCount" label="已办结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="wbjCount" label="未办结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="bjRate" label="办结率 (%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="赔付情况" align="center">
                        <el-table-column prop="totalAmount" label="路产损失总金额 (万元)" align="center">
                        </el-table-column>
                        <el-table-column prop="ysAmount" label="应收总金额 (万元)" align="center">
                        </el-table-column>
                        <el-table-column prop="ssAmount" label="已赔付总金额 (万元)" align="center">
                        </el-table-column>
                        <el-table-column prop="wsAmount" label="未收赔付总金额 (万元)" align="center">
                        </el-table-column>
                        <el-table-column prop="pfRate" label="赔付率 (%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="事件路产恢复情况" align="center">
                        <el-table-column prop="yhfCount" label="已恢复事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="whfCount" label="未恢复事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="hfRate" label="路产恢复率 (%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column prop="" label="操作" align="center" width="50">
                        <template slot-scope="scope" >
                            <el-button @click="handleDetail(scope.row)" type="text" size="small" v-if="scope.row.order !='还贷性小计' && scope.row.order !='还贷性小计'&& scope.row.order !='总计'">详情</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>
    </div>
</template>
<script>
import ParamsCard from '@/components/ParamsCard';
import { basicInfoAnalysis } from '@/api/compensation/anaysis'
import { getDeptList, getDeptListByUser, getDepartmentList } from '@/api/common.js'
export default {
    components: { ParamsCard },
    data() {
        return {
            cascaderKey: 1,
            isPower: true,
            formInline: {
                isEscape: '',
                companyType: '',//公司类型id
                timeType: 'MONTH',
                companyId: '', //公司id
                deptId: '', //中队id
                compensationMethod: '',
            },
            tabs: 'all',//tab页切换值
            deptmentList: [],
            //公司类型数据 
            companyTypeList: null,
            depList: [],
            tableData: [],
            loading: false,
        }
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
    methods: {
        handleDetail(e){
            this.$router.push(`/compensationManagement/list?companyId=${e.companyId}&isStatistics=true`)
        },
        objectSpanMethod({ row, column, rowIndex, columnIndex }) {
            if(columnIndex ==0){
                if(row.order === row.companyName)return{
                    rowspan: 1,
                    colspan: 2
                }
            }
            if(columnIndex ==1){
                if(row.order === row.companyName)return{
                    rowspan: 1,
                    colspan: 0
                }
            }
        },
        changeDeal(e) {
            if (this.formInline.compensationMethod == e) return
            this.formInline.compensationMethod = e
            this.getData()
        },
        handleClick(tab, e) {
            switch (tab.name) {
                case 'all':
                    this.formInline.isEscape = ''
                    break;
                case '0':
                    this.formInline.isEscape = '0'
                    break;
                case '1':
                    this.formInline.isEscape = '1'
                    break;
                default:
                    break;
            }
            this.getData()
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
                param.statDateStr = propsObj.statDateStr || null
            }
            param.companyType = param.companyType == 102 ? 2 : param.companyType == 101 ? 1 : '';

            this.formInline.timeType = propsObj?.timeType || this.formInline.timeType
            const res = await basicInfoAnalysis({ ...param })
            // 循环为了合并单元格
            res.data.forEach((item, index) => {
                let num = 1
                if (item.companyName == '还贷性小计') {
                    item.order = '还贷性小计'
                } else if (item.companyName == '经营性小计') {
                    item.order = '经营性小计'
                } else if (item.companyName == '总计') {
                    item.order = '总计'
                } else {
                    item.order = num
                    num++
                }
            })
            this.tableData = res.data
            this.loading = false
        },
    },
}
</script>
<style lang="scss" scoped>
.content {
    display: flex;

    .content_left {
        height: 600px;
        border-right: 2px solid #D8D8D8;
        width: 130px;

        .c_b_item {
            width: 100%;
            padding: 14px 0px 4px 10px;
            background: #F6F7F8;
            border-radius: 2px 2px 2px 2px;
            font-size: 14px;
            color: #999999;
            margin-top: 6px;
            cursor: pointer;
        }

        .c_b_chioce {
            width: 100%;
            padding: 14px 0px 4px 10px;
            background: #E4EEFF;
            border-radius: 2px 2px 2px 2px;
            font-size: 14px;
            color: #2F7EF5;
            margin-top: 6px;
            cursor: pointer;
        }
    }

    .content_right {
        margin-left: 16px;
        flex: 1;
    }

    .content_title {
        margin-bottom: 8px;
        font-weight: 700;
        font-size: 14px;
        color: #333333;
        position: relative;
        padding-left: 6px;

        &::before {
            position: absolute;
            content: "";
            width: 4px;
            height: 14px;
            background-color: #2F7EF5;
            left: 0;
            top: 4px;
        }
    }
}
</style>