<template>
    <div class="params-card">


        <el-form :inline="true" :model="formInline">
            <el-form-item>
                <!-- <div class="my-radio" style="display: flex;flex-direction: column; justify-content: ;"> -->
                <el-radio v-model="radio" label="1" style="margin-bottom: 5px;">按年</el-radio>
                <el-radio v-model="radio" label="2">按月</el-radio>
                <!-- </div> -->
            </el-form-item>

            <el-form-item label="年" v-if="radio == 1">
                <el-date-picker v-model="formInline.year" value-format="yyyy" type="year" placeholder="选择年">
                </el-date-picker>
            </el-form-item>

            <el-form-item label="月" v-else>
                <el-date-picker v-model="formInline.month" value-format="MM" type="month" placeholder="选择月">
                </el-date-picker>
            </el-form-item>

            <el-form-item>
                <el-button type="primary" @click="queryFn">查询</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script>
import moment from "moment";
export default {
    data() {
        return {
            formInline: {
                year: moment(new Date()).format("YYYY"),
                month: moment(new Date()).format("MM"),
            },

            radio: '1'
        };
    },

    methods: {
        queryFn() {
            this.radio == '1' ? this.$emit('parentQueryFn', radio == '1'?this.formInline.year:this.formInline.month) : this.$emit('parentQueryFn', this.formInline.month)
        },
    },

}
</script>

<style lang="scss" scoped>
.my-radio {
    width: 100%;
    height: 100%;
}
</style>