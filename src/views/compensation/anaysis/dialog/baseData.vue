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
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="全部" name="first"></el-tab-pane>
                <el-tab-pane label="正常路赔" name="second"></el-tab-pane>
                <el-tab-pane label="逃逸事件" name="third"></el-tab-pane>
            </el-tabs>
        </div>
        <div class="content">
            <div class="content_left">
                <div class="content_title">路赔处理方式</div>
                <div class="content_box">
                    <div :class="formInline.type == 1 ?'c_b_chioce':'c_b_item'">合计</div>
                    <div :class="formInline.type == 2 ?'c_b_chioce':'c_b_item'">缴费</div>
                    <div :class="formInline.type == 3 ?'c_b_chioce':'c_b_item'">自行恢复</div>
                    <div :class="formInline.type == 4 ?'c_b_chioce':'c_b_item'">缴费及自行恢复</div>
                    <div :class="formInline.type == 5 ?'c_b_chioce':'c_b_item'">缴费小计</div>
                    <div :class="formInline.type == 6 ?'c_b_chioce':'c_b_item'">自行恢复小计</div>
                </div>
            </div>
            <div class="content_right">
                <div class="content_title">具体明细</div>
                <el-table :data="tableData" style="width: 100%">
                    <el-table-column prop="date" label="序号" align="center">
                    </el-table-column>
                    <el-table-column prop="date" label="公司名称" align="center">
                    </el-table-column>
                    <el-table-column label="事件情况" align="center">
                        <el-table-column prop="date" label="事件总数" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="已完结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="未完结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="完结率(%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="办结情况" align="center">
                        <el-table-column prop="date" label="已办结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="未办结事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="办结率 (%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="赔付情况" align="center">
                        <el-table-column prop="date" label="应收总金额 (万元)" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="已赔付总金额 (万元)" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="未收赔付总金额 (万元)" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="赔付率 (%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="事件路产恢复情况" align="center">
                        <el-table-column prop="date" label="已恢复事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="未恢复事件数" align="center">
                        </el-table-column>
                        <el-table-column prop="date" label="路产恢复率 (%)" align="center">
                        </el-table-column>
                    </el-table-column>
                    <el-table-column prop="date" label="详情" align="center">
                    </el-table-column>
                </el-table>
            </div>
        </div>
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
                type:1,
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
<style lang="scss" scoped>
.content{
    display: flex;
    .content_left{
        height: 600px;
        border-right: 2px solid #D8D8D8;
        width: 130px;
        .c_b_item{
            width: 100%;
            padding:14px 0px 4px 10px;
            background: #F6F7F8;
            border-radius: 2px 2px 2px 2px;
            font-size: 14px;
            color: #999999;
            margin-top: 6px;
            cursor: pointer;
        }
        .c_b_chioce{
            width: 100%;
            padding:14px 0px 4px 10px;
            background: #E4EEFF;
            border-radius: 2px 2px 2px 2px;
            font-size: 14px;
            color: #2F7EF5;
            margin-top: 6px;
            cursor: pointer;
        }
    }
    .content_right{
        margin-left: 16px;
    }
    .content_title{
        margin-bottom: 8px;
        font-weight: 700;
        font-size: 14px;
        color: #333333;
        position: relative;
        padding-left: 6px;
        &::before{
            position: absolute;
            content:"";
            width: 4px;
            height: 14px;
            background-color: #2F7EF5;
            left:0;
            top:4px;
        }
    }
}
</style>