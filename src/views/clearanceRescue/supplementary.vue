<template>
    <div class="supplementary">

        <div class="content">

            <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="100px">

                <div class="content_card">
                    <div class="card_title">
                        补录原因
                    </div>

                    <el-form-item class="textarea_input" label="补录原因" prop="reason" style="width: 100%;">
                        <el-input type="textarea" placeholder="请输入内容" v-model="ruleForm.reason">
                        </el-input>
                    </el-form-item>
                </div>

                <div class="content_card">
                    <div class="card_title">
                        流程
                    </div>

                    <div class="steps_list">
                        <el-steps :active="1">
                            <el-step title="出发"></el-step>
                            <el-step title="到达"></el-step>
                            <el-step title="作业"></el-step>
                            <el-step title="结束"></el-step>
                            <el-step title="收车"></el-step>
                        </el-steps>
                    </div>

                </div>

                <div class="content_card">
                    <div class="card_title">
                        出发
                    </div>

                    <el-row>

                        <el-form-item label="出车时间" prop="departureDate">
                            <el-date-picker clearable v-model="ruleForm.departureDate" type="datetime"
                                value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                            </el-date-picker>
                        </el-form-item>


                        <el-form-item label="出车里程" prop="departureMileage">
                            <el-input class="departure_mileage" v-model="ruleForm.departureMileage"
                                placeholder="请输入内容"></el-input>
                        </el-form-item>

                        <el-form-item label="是否空驶" prop="optNotDrive">
                            <el-radio v-model="ruleForm.optNotDrive" label="1">是</el-radio>
                            <el-radio v-model="ruleForm.optNotDrive" label="0">否</el-radio>
                        </el-form-item>

                    </el-row>

                    <el-row>
                        <el-form-item class="textarea_input" label="备注" prop="reason" style="width: 100%;">
                            <el-input type="textarea" placeholder="请输入内容" v-model="ruleForm.remark">
                            </el-input>
                        </el-form-item>
                    </el-row>

                </div>


                <div class="content_card">
                    <div class="card_title">
                        作业
                    </div>


                    <el-row>
                        <el-form-item label="作业时间" prop="departureDate">
                            <el-date-picker clearable v-model="ruleForm.departureDate" type="datetime"
                                value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                            </el-date-picker>
                        </el-form-item>

                        <el-form-item label="现场照片" prop="departureDate">
                            <upload v-model="ruleForm.vehiclePic" :filesList="filesList" :objParams="{ atmLimit: 1 }"
                                @returnRes="_returnRes" @returnResDel="_returnResDel" />
                        </el-form-item>

                    </el-row>

                </div>


            </el-form>

        </div>
    </div>
</template>

<script>
import upload from "@/components/upload/upload";

export default {
    components: { upload, },

    data() {
        return {
            ruleForm: {
                // 补录原因
                reason: undefined,
                // 出车时间
                departureDate: undefined,
                // 出车里程
                departureMileage: undefined,
                // 是否空驶
                optNotDrive: '0',
                // 备注
                remark: undefined,
            },
            rules: {
                departureDate: [{ required: true, message: "请选择", trigger: "change" }],
                departureMileage: [{ required: true, message: "请输入", trigger: "blur" }],

            }
        };
    },

    mounted() {

    },

    methods: {

    },
};
</script>

<style lang="scss" scoped>
.textarea_input ::v-deep .el-form-item__content {
    width: 90%;
}

.departure_mileage {
    position: relative;

    &::after {
        display: inline-block;
        content: 'km';
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
    }
}

.supplementary {
    min-height: 100vh;
    background-color: #f8f8f8;
    padding: 25px;

    .content {
        .content_card {
            background-color: #fff;
            margin-bottom: 20px;

            .card_title {
                width: 130px;
                height: 34px;
                background: #E1F1FF;
                border-radius: 0px 20px 255px 0px;
                padding-left: 6px;
                box-sizing: border-box;
                font-family: Source Han Sans, Source Han Sans;
                font-weight: 700;
                font-size: 14px;
                color: #333333;
                line-height: 34px;
                text-align: left;
                font-style: normal;
                text-transform: none;
                position: relative;
                margin-bottom: 15px;

                &::before {
                    display: inline-block;
                    content: '';
                    width: 3px;
                    height: 16px;
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-50%);
                    background-color: #349DFF;
                }
            }

            .steps_list {
                width: 90%;
                margin: 0 auto 15px;
            }
        }
    }
}
</style>