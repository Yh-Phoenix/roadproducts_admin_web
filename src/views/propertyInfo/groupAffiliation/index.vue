<!-- 集团所属 -->
<template>
    <div class="group-affiliation">
        <div class="content">
            <el-tabs v-model="activeName" @tab-click="handleClick">
                <el-tab-pane label="路产里程情况统计" name="路产里程情况统计"></el-tab-pane>
                <el-tab-pane label="路产数量情况统计" name="路产数量情况统计"></el-tab-pane>
                <el-tab-pane label="附属设施情况统计" name="附属设施情况统计"></el-tab-pane>
            </el-tabs>

        <mileage v-if="activeName=='路产里程情况统计'"></mileage>
        <numComp v-if="activeName=='路产数量情况统计'"></numComp>
        <deviceReport v-if="activeName=='附属设施情况统计'"></deviceReport>
    </div>

    </div>
</template>

<script>
import mileage from '@/views/businessReport/roadProReport/mileage'
import numComp from '@/views/businessReport/roadProReport/num'
import deviceReport from '@/views/businessReport/deviceReport'

export default {
    components: {mileage,numComp,deviceReport},
    data() {
        return {
            // 导航栏
            activeName: '路产里程情况统计',
        };
    },

    mounted() {

    },

    methods: {
        // 导航栏改变
        handleClick(tab, e) {
            this.activeName = tab.name
        },
    },
};
</script>

<style lang="scss" scoped>
.group-affiliation {
    width: 100%;
    min-height: 90vh;
    // background-color: #eee;
    padding: 15px;
    box-sizing: border-box;

    .content {
        width: 100%;
        height: 100%;
        // background-color: #fff;
        padding: 15px;


        .app-container {
            background-color: #fff;
        }

    }
}
</style>