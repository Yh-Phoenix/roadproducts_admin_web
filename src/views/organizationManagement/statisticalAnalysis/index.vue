<!-- 组织机构管理/统计分析 -->
<template>
    <div class="statistical-analysis">

        <div class="params">

            <el-form>
                <el-row>
                    <el-col :span="3">
                        <el-form-item label-width="100px" label="公司名称" prop="companyId">
                            <el-select v-model="value" clearable placeholder="选择公司">
                                <el-option v-for="item in options" :key="item.value" :label="item.label"
                                    :value="item.value"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="4">
                        <el-form-item label-width="100px" label="部门名称" prop="companyId">
                            <el-select v-model="value" clearable placeholder="选择部门">
                                <el-option v-for="item in options" :key="item.value" :label="item.label"
                                    :value="item.value"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="3">
                        <el-button type="primary">主要按钮</el-button>
                        <el-button>默认按钮</el-button>
                    </el-col>

                </el-row>
            </el-form>

        </div>

        <div class="card-list">
          <ChartCard :title="'人员年龄统计'"></ChartCard>
          <ChartCard :title="'人员年龄统计'"></ChartCard>
          <ChartCard :title="'人员年龄统计'"></ChartCard>

          <ChartCard :title="'人员年龄统计'"></ChartCard>
          <ChartCard :title="'人员年龄统计'"></ChartCard>
          <ChartCard :title="'人员年龄统计'"></ChartCard>

        </div>

    </div>
</template>

<script>
import ChartCard from '@/components/ChartCard'
export default {
    data() {
        return {
            options: [{
                value: '选项1',
                label: '黄金糕'
            }, {
                value: '选项2',
                label: '双皮奶'
            }, {
                value: '选项3',
                label: '蚵仔煎'
            }, {
                value: '选项4',
                label: '龙须面'
            }, {
                value: '选项5',
                label: '北京烤鸭'
            }],
            value: ''
        };
    },

    components:{ChartCard}
}
</script>

<style lang="scss" scoped>
.statistical-analysis {
    min-height: 1036px;
    background-color: #ecf0f4;
    padding: 15px;

    .params {
        height: 65px;
        box-sizing: border-box;
        background-color: #fff;
        padding: 15px 0 0px;
    }

    .card-list {
        width: 100%;
        min-height: 100vh;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        margin-top: 25px;
    }
}
</style>