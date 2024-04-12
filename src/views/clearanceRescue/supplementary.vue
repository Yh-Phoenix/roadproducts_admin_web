<template>
    <div class="supplementary" v-loading="loading">

        <div class="content">

            <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="auto">

                <div class="content_card">
                    <div class="card_title">
                        补录原因
                    </div>

                    <el-form-item class="textarea_input" label="补录原因" prop="mendDataReason" style="width: 100%;">
                        <el-input type="textarea" placeholder="请输入内容" v-model="ruleForm.mendDataReason">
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
                                <div :data-unit="'km'" class="departure_mileage">
                                    <el-input v-model="ruleForm.departureMileage" placeholder="请输入内容"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="是否空驶" prop="" :rules="{
                                required: true,
                                message: '请输入',
                                trigger: 'blur'
                            }">
                                <el-radio v-model="nodeList[0].optNotDrive" label="1">是</el-radio>
                                <el-radio v-model="nodeList[0].optNotDrive" label="0">否</el-radio>
                            </el-form-item>
                        </el-col>

                    </el-row>

                    <el-row>
                        <el-form-item class="textarea_input" label="备注" prop="" style="width: 100%;" >
                            <el-input type="textarea" placeholder="请输入备注" v-model="nodeList[0].remark">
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
                                <div :data-unit="'km'" class="departure_mileage">

                                    <el-input v-model="ruleForm.arrivedMileage" placeholder="请输入内容"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="是否空驶" prop="" :rules="{
                                required: true,
                                message: '请输入',
                                trigger: 'blur'
                            }">
                                <el-radio v-model="nodeList[1].optNotDrive" label="1">是</el-radio>
                                <el-radio v-model="nodeList[1].optNotDrive" label="0">否</el-radio>
                            </el-form-item>
                        </el-col>

                    </el-row>

                    <el-row style="padding:0 15px;">
                        <el-col :span="6">
                            <el-form-item label="路段" prop="sectionId">
                                <el-select clearable @change="changeRoad" v-model="ruleForm.sectionId" placeholder="请选择路段">
                                    <el-option v-for=" (item, i)  in  roadList " :key="i" :label="item.roadDesc"
                                        :value="item.id">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="路段方向" prop="direction">
                                <el-select clearable v-model="ruleForm.direction" placeholder="请选择路段方向">
                                    <el-option v-for="(t, i)  in  directionList " :key="i" :label="t.key" :value="t.value">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>


                        <el-col :span="12">

                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="桩号" prop="locationType">
                                        <el-radio v-model="ruleForm.locationType" label="1">默认</el-radio>
                                        <el-radio v-model="ruleForm.locationType" label="2">起止桩号</el-radio>
                                        <el-radio v-model="ruleForm.locationType" label="3">无桩号</el-radio>
                                    </el-form-item>
                                </el-col>


                                <el-col :span="6" v-if="ruleForm.locationType == 1">
                                    <el-row>
                                        <el-col :span="12">
                                            <el-input placeholder="公里" oninput="value=value.replace(/[^0-9]/g,'')"
                                                v-model="ruleForm.locationKm" class="x_w_l">
                                                <template slot="prepend">k</template>
                                            </el-input>
                                        </el-col>
                                        <el-col :span="12">
                                            <el-input class="x_w_l" placeholder="米"
                                                oninput="value=value.replace(/[^0-9\.]/g,'')" v-model="ruleForm.locationM">
                                                <template slot="prepend">+</template>
                                            </el-input>
                                        </el-col>
                                    </el-row>
                                </el-col>

                                <el-col :span="12" v-if="ruleForm.locationType == 2">
                                    <el-row>

                                        <el-col :span="10">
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
                                        <el-col :span="2">

                                            <div
                                                style="display: flex;justify-content: center;align-items: center;height: 36px;">
                                                -
                                            </div>
                                        </el-col>
                                        <el-col :span="10">
                                            <el-row>
                                                <el-col :span="12">
                                                    <el-input placeholder="公里" oninput="value=value.replace(/[^0-9]/g,'')"
                                                        v-model="ruleForm.endLocationKm" class="x_w_l">
                                                        <template slot="prepend">k</template>
                                                    </el-input>
                                                </el-col>
                                                <el-col :span="12">
                                                    <el-input class="x_w_l" placeholder="米"
                                                        oninput="value=value.replace(/[^0-9\.]/g,'')"
                                                        v-model="ruleForm.endLocationM">
                                                        <template slot="prepend">+</template>
                                                    </el-input>
                                                </el-col>
                                            </el-row>
                                        </el-col>

                                    </el-row>

                                </el-col>

                            </el-row>

                        </el-col>

                    </el-row>

                    <el-row style="padding:0 15px;">

                        <el-col :span="12">
                            <el-form-item label="现场照片" prop="departureDate">

                                <div style="display:flex;flex-direction:column;">
                                    <div>
                                        <uploadPhotoVIdeo v-if="nodeList[1].id" :filesList="nodeList[1].photoList"
                                            :objParams="{ type: 1, newStyle: true, beforeContent: '上传照片', rId: nodeList[1].id }"
                                            @returnRes="_returnRes" @returnResDel="_returnResDel" />

                                        <uploadPhotoVIdeo v-if="nodeList[1].id" style="margin-left:15px;"
                                            :filesList="nodeList[1].videoList"
                                            :objParams="{ type: 2, atmLimit: 1, newStyle: true, beforeContent: '上传视频', rId: nodeList[1].id }"
                                            @returnRes="_returnRes" @returnResDel="_returnResDel" />
                                    </div>
                                    <p style="color:#D01D1D;font-weight:bold;">请上传到达照片，至少上传一张</p>
                                </div>

                            </el-form-item>

                        </el-col>

                        <el-col :span="12">
                            <el-form-item class="textarea_input" label="备注" prop="reason" style="width: 100%;">
                                <el-input type="textarea" placeholder="如有其他救援情况，请在备注处填写" v-model="nodeList[1].remark">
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
                        <el-col :span="6">

                            <el-form-item label="作业时间" prop="zyzTime">
                                <el-date-picker clearable v-model="ruleForm.zyzTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                        <el-col :span="18">

                            <el-form-item label="现场照片" prop="departureDate">

                                <div style="display:flex;flex-direction:column;">
                                    <div>
                                        <uploadPhotoVIdeo v-if="nodeList[2].id" :filesList="nodeList[2].photoList"
                                            :objParams="{ type: 1, newStyle: true, beforeContent: '上传照片', rId: nodeList[2].id }"
                                            @returnRes="_returnRes" @returnResDel="_returnResDel" />

                                        <uploadPhotoVIdeo v-if="nodeList[2].id" style="margin-left:15px;"
                                            :filesList="nodeList[2].videoList"
                                            :objParams="{ type: 2, atmLimit: 1, newStyle: true, beforeContent: '上传视频', rId: nodeList[2].id }"
                                            @returnRes="_returnRes" @returnResDel="_returnResDel" />
                                    </div>
                                    <p style="color:#D01D1D;font-weight:bold;">注意：本照片需要包含三要素：清障车辆、救援车辆、安控设施</p>
                                </div>
                            </el-form-item>
                        </el-col>

                    </el-row>

                    <el-row>
                        <el-col :span="24">

                            <el-form-item class="textarea_input" label="备注" prop="reason" style="width: 100%;">
                                <el-input type="textarea" placeholder="如有其他救援情况，请在备注处填写" v-model="nodeList[2].remark">
                                </el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </div>


                <div class="content_card">
                    <div class="card_title">
                        结束
                    </div>


                    <el-row style="padding:0 15px;">

                        <el-col :span="6">

                            <el-form-item label="作业结束时间" prop="yjsTime">
                                <el-date-picker clearable v-model="ruleForm.yjsTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="结束里程" prop="endMileage">
                                <div :data-unit="'km'" class="departure_mileage">

                                    <el-input v-model="ruleForm.endMileage" placeholder="请输入内容"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <!-- 结束里程-到达里程 -->
                            <el-form-item label="拖行里程" prop="trailerMileage">
                                <div :data-unit="'km'" class="departure_mileage">
                                    <el-input disabled v-model="ruleForm.trailerMileage" placeholder="自动计算无需填写"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <!-- 结束里程-到达里程-基价公里数(字典:qzjy_base_price,值：10) -->
                            <el-form-item label="超出里程" prop="exceedingKm">
                                <div :data-unit="'km'" class="departure_mileage">
                                    <el-input disabled v-model="ruleForm.exceedingKm" placeholder="自动计算无需填写"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                    </el-row>

                    <el-row style="padding:0 15px;">

                        <el-col :span="12">
                            <el-form-item label="现场照片" prop="departureDate">

                                <div style="display:flex;flex-direction:column;">
                                    <div>
                                        <uploadPhotoVIdeo v-if="nodeList[3].id" :filesList="nodeList[3].photoList"
                                            :objParams="{ type: 1, newStyle: true, beforeContent: '上传照片', rId: nodeList[3].id }"
                                            @returnRes="_returnRes" @returnResDel="_returnResDel" />

                                        <uploadPhotoVIdeo v-if="nodeList[3].id" style="margin-left:15px;"
                                            :filesList="filesList"
                                            :objParams="{ type: 2, atmLimit: 1, newStyle: true, beforeContent: '上传视频', rId: nodeList[3].id }"
                                            @returnRes="_returnRes" @returnResDel="_returnResDel" />
                                    </div>
                                    <p style="color:#D01D1D;font-weight:bold;">请上传结束照片，至少上传一张</p>
                                </div>

                            </el-form-item>

                        </el-col>

                        <el-col :span="12">
                            <el-form-item class="textarea_input" label="备注" prop="reason" style="width: 100%;">
                                <el-input type="textarea" placeholder="如有其他救援情况，请在备注处填写" v-model="nodeList[3].remark">
                                </el-input>
                            </el-form-item>
                        </el-col>


                    </el-row>

                </div>

                <div class="content_card">
                    <div class="card_title">
                        收车
                    </div>


                    <el-row style="padding:0 15px;">

                        <el-col :span="6">

                            <el-form-item label="收车时间" prop="collectionDate">
                                <el-date-picker clearable v-model="ruleForm.collectionDate" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="收车里程" prop="collectionMileage">
                                <div :data-unit="'km'" class="departure_mileage">
                                    <el-input v-model="ruleForm.collectionMileage" placeholder="请输入内容"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="行驶里程" prop="endMileage">
                                <div :data-unit="'km'" class="departure_mileage">
                                    <el-input disabled v-model="ruleForm.endMileage" placeholder="自动计算无需填写"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="加油" prop="refuel">
                                <div :data-unit="'升'" class="departure_mileage">
                                    <el-input v-model="ruleForm.refuel" placeholder="请输入内容"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                    </el-row>


                    <el-row style="padding:0 15px;">

                        <el-col :span="6">

                            <el-form-item label="通行费" prop="tollFee">
                                <div :data-unit="'元'" class="departure_mileage">
                                    <el-input v-model="ruleForm.tollFee" placeholder="请输入内容"></el-input>
                                </div>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item class="textarea_input" label="备注" prop="" style="width: 100%;">
                                <el-input type="textarea" placeholder="如有其他救援情况，请在备注处填写" v-model="nodeList[4].remark">
                                </el-input>
                            </el-form-item>
                        </el-col>




                    </el-row>



                </div>

            </el-form>

        </div>
    </div>
</template>

<script>
import upload from "@/components/upload/upload";
import uploadPhotoVIdeo from "@/components/upload/uploadPhotoVIdeo";
import generateID from '@/utils/generateID'

import { clearanceRescue_v1Edit, addClearanceRescue, updateStatus, getInfo, addInvoice, getCompanyList, getDepartmentAndSquadron } from "@/api/clearanceRescue/index.js";
import {

    getMainRoadInfoList,

} from "@/api/common.js";
export default {
    dicts: ['qzjy_base_price'],
    components: { upload, uploadPhotoVIdeo },
    watch: {
        'ruleForm.locationType': {
            deep: true,
            handler: function (newV, oldV) {
                // 第一次发请求获取详情数据时 不需要赋空
                if (this.isWatch) {
                    this.ruleForm.locationKm = undefined
                    this.ruleForm.locationM = undefined
                    this.ruleForm.startLocationKm = undefined
                    this.ruleForm.startLocationM = undefined
                    this.ruleForm.endLocationKm = undefined
                    this.ruleForm.endLocationM = undefined
                }

                // 当有id后 代表已经请求数据回来了 下一次再进监听就是手动选择的 所以就需要开启监听
                if (this.ruleForm.id) {
                    this.isWatch = true
                }

            }
        }
    },

    data() {
        return {
            unitKm: 'km',
            fileSrc: process.env.VUE_APP_BASE_API,
            isWatch: false,
            loading: false,

            // 路段集合
            roadList: [],
            // 路段方向集合
            directionList: [],


            // 清障救援状态 rStatus: 1-已开始、2-已到达、3-作业中、4-已结束、5-收车
            nodeList: [
                // 开始节点
                {
                    optNotDrive: '0',
                    remark: undefined,
                    // 关联工单的id
                    rId: undefined,
                    rStatus: 1,
                },

                // 到达节点
                {
                    optNotDrive: '0',
                    remark: undefined,
                    // 文件列表里需要有一个rId关联外面节点的id
                    fileList: [],
                    videoList: [],
                    photoList: [],
                    rId: undefined,
                    rStatus: 2,
                },
                // 作业中节点
                {
                    remark: undefined,
                    // 文件列表里需要有一个rId关联外面节点的id
                    fileList: [],
                    videoList: [],
                    photoList: [],
                    rId: undefined,
                    rStatus: 3,
                },
                // 结束节点
                {
                    remark: undefined,
                    // 文件列表里需要有一个rId关联外面节点的id
                    fileList: [],
                    videoList: [],
                    photoList: [],
                    rId: undefined,
                    rStatus: 4,
                },
                // 收车节点
                {
                    remark: undefined,
                    rId: undefined,
                    rStatus: 4,
                },
            ],



            ruleForm: {
                // 补录原因
                mendDataReason: undefined,
                reason: undefined,
                // 出车时间
                departureDate: undefined,
                // 出车里程
                departureMileage: undefined,
                // 到达里程
                arrivedMileage: undefined,
                // 结束里程
                endMileage: undefined,
                // 拖行里程: 结束里程-到达里程
                trailerMileage: undefined,
                // 是否空驶
                optNotDrive: '0',
                // 备注
                remark: undefined,

                clearanceType: undefined,

                // 到达路段方向
                direction: undefined,
                // 到达路段
                sectionId: undefined,
                // 桩号位置类型
                locationType: '1',
                locationKm: undefined,
                locationM: undefined,
                startLocationKm: undefined,
                startLocationM: undefined,
                endLocationKm: undefined,
                endLocationM: undefined,

                // 到达时间
                yddTime: undefined,

                // 作业时间
                zyzTime: undefined,
                // 结束时间
                yjsTime: undefined,

                collectionDate: undefined,
                collectionMileage: undefined,
                endMileage: undefined,
                refuel: undefined,
                tollFee: undefined,

                





            },
            rules: {
                departureDate: [{ required: true, message: "请选择", trigger: "change" }],
                departureMileage: [{ required: true, message: "请输入", trigger: "blur" }],
                arrivedMileage: [{ required: true, message: "请输入", trigger: "blur" }],
                clearanceType: [{ required: true, message: "请选择", trigger: "change" }],
                yddTime: [{ required: true, message: "请选择", trigger: "change" }],
                optNotDrive: [{ required: true, message: "请选择", trigger: "change" }],
                sectionId: [{ required: true, message: "请选择", trigger: "change" }],
                direction: [{ required: true, message: "请选择", trigger: "change" }],
                zyzTime: [{ required: true, message: "请选择", trigger: "change" }],
                yjsTime: [{ required: true, message: "请选择", trigger: "change" }],
                collectionDate: [{ required: true, message: "请选择", trigger: "change" }],
                endMileage: [{ required: true, message: "请输入", trigger: "blur" }],
                collectionMileage: [{ required: true, message: "请输入", trigger: "blur" }],
                tollFee: [{ required: true, message: "请输入", trigger: "blur" }],
                
            },

            filesList: []
        };
    },

    mounted() {

        // 等路段方向集合返回才请求工单详情数据
        new Promise((resolve, reject) => {
            this.loading = true
            this.getList(resolve)
        }).then(() => {
            this.getData()
            this.loading = false

        })
    },

    methods: {

        // 改变路段
        changeRoad(e) {
            // 清空路段方向
            this.ruleForm.direction = undefined

            // 如果选择了路段 就需要获取路段方向集合
            if (e) {
                this.directionList = this.roadList.filter((t) => t.id == e)[0]?.ldfxList;
            }

        },

        _returnResDel(file) {
            this.nodeList.map(t => {
                if (t.id == file.rId) {
                    t.fileList = t.fileList.filter(item => file.id != item.id)

                }
            })
        },
        _returnRes(file) {
            this.nodeList.map(t => {
                if (t.id == file.rId) {
                    t.fileList.push(file)

                    console.log(t);

                }
            })

        },

        async getList(resolve) {
            const res = await getMainRoadInfoList({
                orgId: "",
                pageNum: 1,
                pageSize: 1000
            });

            // 添加路段方向集合 方便对应路段
            res.rows.forEach((e) => {
                e.ldfxList = [
                    {
                        key: e.startDirection,
                        value: e.startDirection,
                    },
                    {
                        key: e.endDirection,
                        value: e.endDirection,
                    },
                ];
            });
            this.roadList = res.rows;

            resolve && resolve()

            // console.log(this.roadList);
        },

        async getData() {
            let { data } = await getInfo(this.$route.query.id)
            this.ruleForm = data
            this.nodeList.map(t => {
                t.rId = this.ruleForm.id
                t.id = generateID()
            })


            if (this.ruleForm.sectionId) {
                let e = this.ruleForm.sectionId
                this.directionList = this.roadList.filter((t) => t.id == e)[0]?.ldfxList;
            }
        },
    },
};
</script>

<style lang="scss" scoped>
// 备注输入框的长度
.textarea_input ::v-deep .el-form-item__content {
    width: 85%;
}

.departure_mileage {
    position: relative;

    &::after {
        display: inline-block;
        content: attr(data-unit);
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