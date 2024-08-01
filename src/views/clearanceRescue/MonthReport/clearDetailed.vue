<template>
    <div class="clear_detailed">

        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-row>
                    <el-form-item label="" prop="companyId">
                        <el-select v-model="formInline.companyId" clearable placeholder="请选择运营公司"
                            @change="companyChange">
                            <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                :value="item.deptId"></el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="" prop="orgId">
                        <el-cascader placeholder="请选择部门名称" v-model="formInline.orgId" popper-class="cascader"
                            ref="cascader" :key="cascaderKey" :options="DWList" @change="deptChange"
                            :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                            expand-trigger="hover"></el-cascader>
                    </el-form-item>

                    <el-form-item label="" prop="qzlxType">
                        <el-select v-model="formInline.qzlxType" clearable placeholder="请选择清障类型">
                            <el-option v-for="item in dict.type.qzjy_qzlx" :key="item.value" :label="item.label"
                                :value="item.value">
                            </el-option>
                        </el-select>
                    </el-form-item>


                    <el-form-item label="创建时间" prop="">

                        <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                            style="width: 150px;margin-right: 8px;" v-model="formInline.createBeginTime" type="datetime"
                            placeholder="开始日期">
                        </el-date-picker>
                        <el-date-picker value-format="yyyy-MM-dd HH:mm:ss" format="yyyy-MM-dd HH:mm:ss"
                            style="width: 150px;margin-right: 8px;" v-model="formInline.createEndTime" type="datetime"
                            placeholder="结束日期">
                        </el-date-picker>

                    </el-form-item>

                </el-row>





                <el-row style="width: 50%;margin-bottom: 10px;">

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
export default {
    dicts: ["qzjy_qzlx"],
    data() {
        return {
            depList: [],
            DWList: [],
            formInline: {},
            cascaderKey: 0,
        };
    },

    mounted() {

    },

    methods: {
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

        getData(){
            this.getDptData()
        },
    },
};
</script>


<style lang="scss" scoped>
.clear_detailed {
    padding: 15px;
}
</style>