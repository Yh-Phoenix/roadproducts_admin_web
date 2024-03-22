<template>
    <div class="supplementary">

        <div class="content">

            <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="auto">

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

                    <el-row style="padding:0 15px;">

                        <el-col :span="6">
                            <el-form-item label="出车时间" prop="departureDate">
                                <el-date-picker clearable v-model="ruleForm.departureDate" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="出车里程" prop="departureMileage">
                                <el-input class="departure_mileage" v-model="ruleForm.departureMileage"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="是否空驶" prop="optNotDrive">
                                <el-radio v-model="cfNode.optNotDrive" label="1">是</el-radio>
                                <el-radio v-model="cfNode.optNotDrive" label="0">否</el-radio>
                            </el-form-item>
                        </el-col>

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
                        到达
                    </div>

                    <el-row style="padding:0 15px;">
                        <el-col :span="6">
                            <el-form-item label="清障类型" prop="clearanceType">
                                <el-radio v-model="ruleForm.clearanceType" label="1">事故</el-radio>
                                <el-radio v-model="ruleForm.clearanceType" label="0">故障</el-radio>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="到达时间" prop="yddTime">
                                <el-date-picker clearable v-model="ruleForm.yddTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="请选择时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="到达里程" prop="arrivedMileage">
                                <el-input class="departure_mileage" v-model="ruleForm.arrivedMileage"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="是否空驶" prop="optNotDrive">
                                <el-radio v-model="ruleForm.optNotDrive" label="1">是</el-radio>
                                <el-radio v-model="ruleForm.optNotDrive" label="0">否</el-radio>
                            </el-form-item>
                        </el-col>

                    </el-row>

                    <el-row style="padding:0 15px;">
                        <el-col :span="6">
                            <el-form-item label="路段" prop="roadId">
                                <el-select v-model="ruleForm.roadId" placeholder="请选择路段">
                                    <el-option v-for="item in roadList" :key="item.id" :label="item.roadDesc"
                                        :value="item.id">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="路段方向" prop="roadId">
                                <el-select v-model="ruleForm.roadId" placeholder="请选择路段方向">
                                    <el-option v-for="item in roadList" :key="item.id" :label="item.roadDesc"
                                        :value="item.id">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>


                        <el-col :span="12">

                            <el-row>
                                <el-col :span="11">
                                    <el-form-item label="桩号" prop="optNotDrive">
                                        <el-radio v-model="ruleForm.optNotDrive" label="0">默认</el-radio>
                                        <el-radio v-model="ruleForm.optNotDrive" label="1">起止桩号</el-radio>
                                        <el-radio v-model="ruleForm.optNotDrive" label="2">无桩号</el-radio>
                                    </el-form-item>
                                </el-col>


                                <el-col :span="6">
                                    <el-row>
                                        <el-col :span="12">
                                            <el-input placeholder="公里" oninput="value=value.replace(/[^0-9]/g,'')"
                                                v-model="ruleForm.startLocationKm" class="x_w_l">
                                                <template slot="prepend">k</template>
                                            </el-input>
                                        </el-col>
                                        <el-col :span="12">
                                            <el-input class="x_w_l" placeholder="米"
                                                oninput="value=value.replace(/[^0-9\.]/g,'')"
                                                v-model="ruleForm.startLocationM">
                                                <template slot="prepend">+</template>
                                            </el-input>
                                        </el-col>
                                    </el-row>
                                </el-col>

                            </el-row>

                        </el-col>

                    </el-row>

                    <el-row style="padding:0 15px;">

                        <el-col :span="12">
                            <el-form-item label="现场照片" prop="departureDate">
                                <upload v-model="ruleForm.vehiclePic" :filesList="filesList"
                                    :objParams="{ type:1, atmLimit: 1, newStyle: true, beforeContent: '上传照片' }"
                                    @returnRes="_returnRes" @returnResDel="_returnResDel" />

                                <upload style="margin-left:15px;" v-model="ruleForm.vehiclePic" :filesList="filesList"
                                    :objParams="{type:2, atmLimit: 1, newStyle: true, beforeContent: '上传视频' }"
                                    @returnRes="_returnRes" @returnResDel="_returnResDel" />
                            </el-form-item>

                        </el-col>

                        <el-col :span="12">
                            <el-form-item class="textarea_input" label="备注" prop="reason" style="width: 100%;">
                                <el-input type="textarea" placeholder="请输入内容" v-model="ruleForm.remark">
                                </el-input>
                            </el-form-item>
                        </el-col>


                    </el-row>

                </div>


                <div class="content_card">
                    <div class="card_title">
                        作业
                    </div>


                    <el-row style="padding:0 15px;">
                        <el-form-item label="作业时间" prop="departureDate">
                            <el-date-picker clearable v-model="ruleForm.departureDate" type="datetime"
                                value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                            </el-date-picker>
                        </el-form-item>

                        <el-form-item label="现场照片" prop="departureDate">
                            <upload v-model="ruleForm.vehiclePic" :filesList="filesList"
                                :objParams="{ atmLimit: 1, newStyle: true, beforeContent: '上传视频' }" @returnRes="_returnRes"
                                @returnResDel="_returnResDel" />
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
            roadList: [],

            cfNode:{
                optNotDrive:'0',
                remark: undefined,

            },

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

                clearanceType: undefined,
            },
            rules: {
                departureDate: [{ required: true, message: "请选择", trigger: "change" }],
                departureMileage: [{ required: true, message: "请输入", trigger: "blur" }],
                arrivedMileage: [{ required: true, message: "请输入", trigger: "blur" }],
                clearanceType: [{ required: true, message: "请选择", trigger: "change" }],
                yddTime: [{ required: true, message: "请选择", trigger: "change" }],
                optNotDrive: [{ required: true, message: "请选择", trigger: "change" }],
                roadId: [{ required: true, message: "请选择", trigger: "change" }],
            },

            filesList: []
        };
    },

    mounted() {

    },

    methods: {
        _returnResDel() { },
        _returnRes() { },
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