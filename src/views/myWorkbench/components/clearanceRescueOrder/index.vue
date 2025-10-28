<!-- 我的工作-调度任务列表-处理调度任务-清障救援工单签发 -->
<template>
    <div class="clearance_order" v-loading="loading">
        <el-form :model="formInline" ref="formInline" label-width="120px">
            <!-- <el-row>
                <el-form-item label="是否延后救援：" prop="isDelayed" :rules="[
                    {
                        required: true,
                        message: '请选择',
                        trigger: 'change',
                    },
                ]">
                    <el-radio v-model="formInline.isDelayed" label="1">是</el-radio>
                    <el-radio v-model="formInline.isDelayed" label="0">否</el-radio>
                </el-form-item>
            </el-row> -->

            <!-- 延后救援 -->
            <el-row v-if="formInline.isDelayed == 1">
                <el-col :span="24">
                    <el-form-item label-width="120px" label="延后救援原因" prop="delayedReason" :rules="[
        {
            required: true,
            message: '请输入',
            trigger: 'blur',
        },
    ]">

                        <el-select v-model="formInline.delayedReason" clearable placeholder="请选择">
                            <el-option v-for="item in delayedReasonList" :key="item.value" :label="item.label"
                                :value="item.label"></el-option>
                        </el-select>

                    </el-form-item>
                </el-col>

                <el-col :span="24">
                    <el-form-item label-width="120px" label="" prop="delayedReasonDesc">

                        <el-input type="textarea" :rows="4" placeholder="补充说明（非必填）"
                            v-model="formInline.delayedReasonDesc" />

                    </el-form-item>
                </el-col>

            </el-row>



            <div v-else>
                <el-row>
                    <el-form-item label="清障资源：" prop="isAvailable" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                        <el-radio v-model="formInline.isAvailable" label="1">有</el-radio>
                        <el-radio v-model="formInline.isAvailable" label="0">无</el-radio>
                    </el-form-item>
                </el-row>

                <!-- 有资源 -->
                <el-row v-if="formInline.isAvailable == 1">
                    <el-form-item label="救援形式：" prop="rescueType" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                        <el-radio v-model="formInline.rescueType" label="1">自主救援</el-radio>
                        <el-radio v-model="formInline.rescueType" label="2">社会救援</el-radio>
                        <!-- <el-radio v-model="formInline.rescueType" label="3">救援协会</el-radio> -->
                    </el-form-item>
                </el-row>

                <!-- 无资源 -->
                <el-row v-if="formInline.isAvailable == 0">
                    <el-form-item label="救援形式：" prop="rescueType" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                        <el-radio v-model="formInline.rescueType" label="1">等待救援</el-radio>
                        <el-radio v-model="formInline.rescueType" label="2">转派至临近中队</el-radio>
                    </el-form-item>
                </el-row>

                <!-- 无资源 且 等待救援-->
                <el-row v-if="formInline.isAvailable == 0 && formInline.rescueType == 1">
                    <el-form-item label-width="120px" label="预计等待时间" prop="expectWaitTime" :rules="[
        {
            required: true,
            message: '请输入',
            trigger: 'blur',
        },
    ]">
                        <div style="width: 38%" :data-unit="'分钟'" class="after_unit">
                            <el-input placeholder="请输入" :maxlength="3" oninput="value=value.replace(/[^0-9]/g,'')"
                                v-model="formInline.expectWaitTime" />
                        </div>
                    </el-form-item>
                </el-row>
                <!-- 无资源 且 等待救援-->
                <el-row v-if="formInline.isAvailable == 0 && formInline.rescueType == 1">
                    <el-form-item label-width="120px" label="等待原因" prop="expectWaitTime" :rules="[
        {
            required: true,
            message: '请输入',
            trigger: 'blur',
        },
    ]">
                        <el-input placeholder="请输入" v-model="formInline.waitReason" />
                    </el-form-item>
                </el-row>


                <!-- 自主救援 或 等待救援 -->
                <div class="car_list" v-if="formInline.rescueType == 1">
                    <div class="car_item" v-for="(t, index) in formInline.clearanceResourceList" :key="t.id">
                        <div class="title  before_title">
                            <div>清障车辆# {{ index + 1 }}</div>
                            <div class="btns add_btn" @click="addClearanceResource">+</div>
                            <div v-if="index != 0" @click="delClearanceResource(t.id)" class="btns del_btn">-</div>
                        </div>


                        <!-- 预签发(不做状态过滤-可以选择执行中的人员和车辆) -->
                        <div
                            v-if="formInline.isDelayed == 0 && formInline.isAvailable == 0 && formInline.rescueType == 1">
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="清障车辆"
                                        :prop="'clearanceResourceList.' + index + '.clearanceVehicle'" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                        <el-select @change="vehicleChange2($event, index)" v-model="t.clearanceVehicle"
                                            clearable placeholder="请选择">
                                            <el-option :disabled="item.isDisabled" v-for="item in vehiclesList2"
                                                :key="item.id" :label="item.vehicleNo"
                                                :value="item.vehicleNo"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="清障司机"
                                        :prop="'clearanceResourceList.' + index + '.clearanceDriverId'" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                        <el-select @change="patrolUserChange2($event, index, 1)"
                                            v-model="t.clearanceDriverId" clearable placeholder="请选择">
                                            <el-option :disabled="item.isDisabled" v-for="item in userList2"
                                                :key="item.userId" :label="item.nickName"
                                                :value="item.userId"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>

                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="清障人员"
                                        :prop="'clearanceResourceList.' + index + '.clearancePerson'" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                        <el-select multiple @change="clearancePersonChange($event, index, 1)"
                                            v-model="t.clearancePerson" clearable placeholder="请选择">
                                            <el-option :disabled="item.isDisabled" v-for=" item
                                                in userList2" :key="item.userId" :label="item.nickName"
                                                :value="item.userId"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </div>
                        <div v-else>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="清障车辆 "
                                        :prop="'clearanceResourceList.' + index + '.clearanceVehicle'" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                        <el-select @change="vehicleChange($event, index)" v-model="t.clearanceVehicle"
                                            clearable placeholder="请选择">
                                            <el-option :disabled="item.isDisabled && formInline.isAvailable != 0"
                                                v-for="item in vehiclesList" :key="item.id" :label="item.vehicleNo"
                                                :value="item.vehicleNo"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="清障司机"
                                        :prop="'clearanceResourceList.' + index + '.clearanceDriverId'" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                        <el-select @change="patrolUserChange($event, index, 1)"
                                            v-model="t.clearanceDriverId" clearable placeholder="请选择">
                                            <el-option :disabled="item.isDisabled && formInline.isAvailable != 0" v-for="
                                            item in userList" :key="item.userId" :label="item.nickName"
                                                :value="item.userId"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>

                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="清障人员"
                                        :prop="'clearanceResourceList.' + index + '.clearancePerson'" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                        <el-select multiple @change="clearancePersonChange($event, index)"
                                            v-model="t.clearancePerson" clearable placeholder="请选择">
                                            <el-option
                                                :disabled="item.isDisabled && formInline.isAvailable != 0"" v-for=" item
                                                in userList" :key="item.userId" :label="item.nickName"
                                                :value="item.userId"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </div>

                    </div>
                </div>

                <!-- 社会救援 且 有可用资源 -->
                <div class="car_list" v-if="formInline.rescueType == 2 && formInline.isAvailable == 1">
                    <el-row>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="公司" prop="">
                                <el-input disabled v-model="userInfo.companyName" />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="部门" prop="">
                                <el-input disabled v-model="userInfo.dept.deptName" />
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="签发人" prop="">
                                <el-input disabled v-model="userInfo.nickName" />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="签发时间" prop="">
                                <el-date-picker v-model="formInline.createTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm:ss" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row>
                        <el-col :span="12">
                            <el-form-item label-width="120px" label="联络人" prop="deptContact" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                <el-select v-model="formInline.deptContact" clearable placeholder="请选择">
                                    <el-option v-for="item in userList3" :key="item.userId" :label="item.nickName"
                                        :value="item.userId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="清障机构" prop="thirdPartyOrgId" :rules="[
        {
            required: true,
            message: '请输入',
            trigger: 'blur',
        },
    ]">
                                <!-- <el-input v-model="formInline.thirdPartyOrgName" placeholder="请输入清障机构" /> -->
                                <el-select v-model="formInline.thirdPartyOrgId" clearable placeholder="请选择">
                                    <el-option v-for="item in socialData" :key="item.orgCode" :label="item.orgName"
                                        :value="item.id"></el-option>
                                </el-select>

                            </el-form-item>
                        </el-col>
                        <!-- <el-col :span="12">
                            <el-form-item label-width="100px" label="联系方式" prop="thirdPartyOrgPhone" :rules="[
                                {
                                    required: true,
                                    message: '请输入',
                                    trigger: 'blur',
                                },
                            ]">
                                <el-input v-model="formInline.thirdPartyOrgPhone" placeholder="请输入联系方式" />
                            </el-form-item>
                        </el-col> -->
                    </el-row>


                </div>
                <!-- 救援协会 且 有可用资源 -->
                <div class="car_list" v-if="formInline.rescueType == 3 && formInline.isAvailable == 1">
                    <el-row>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="公司" prop="">
                                <el-input disabled v-model="userInfo.companyName" />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="部门" prop="">
                                <el-input disabled v-model="userInfo.dept.deptName" />
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="签发人" prop="">
                                <el-input disabled v-model="userInfo.nickName" />
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label-width="100px" label="签发时间" prop="">
                                <el-date-picker v-model="formInline.createTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm:ss" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row>
                        <el-col :span="12">
                            <el-form-item label-width="120px" label="联络人" prop="deptContact" :rules="[
        {
            required: true,
            message: '请选择',
            trigger: 'change',
        },
    ]">
                                <el-select v-model="formInline.deptContact" clearable placeholder="请选择">
                                    <el-option v-for="item in userList3" :key="item.userId" :label="item.nickName"
                                        :value="item.userId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                    </el-row>


                </div>


                <!-- 无资源 且 转派 -->
                <el-row v-if="formInline.isAvailable == 0 && formInline.rescueType == 2">
                    <el-form-item label="转派部门" prop="transferDeptId">
                        <el-cascader @change="changeTransferDeptId" placeholder="请转派部门"
                            v-model="formInline.transferDeptId" popper-class="cascader" ref="cascader"
                            :options="orgList" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                            expand-trigger="hover"></el-cascader>

                    </el-form-item>
                </el-row>
                <!-- 无资源 且 转派 -->
                <el-row v-if="formInline.isAvailable == 0 && formInline.rescueType == 2">
                    <el-form-item label="转派原因" prop="transferReason">
                        <el-input placeholder="请输入" v-model="formInline.transferReason" />
                    </el-form-item>
                </el-row>
            </div>


            <el-row
                style="margin: 40px auto 20px;width: 80%;display: flex;justify-content: center;align-items: center;">
                <el-button @click="handlerClose">取消</el-button>
                <el-button type="primary" @click="submitForm('formInline')">
                    {{ (formInline.isDelayed == 0 && formInline.isAvailable == 0 &&
        formInline.rescueType == 1) ? '预签发' : (formInline.isDelayed == 0 && formInline.isAvailable == 0 &&
            formInline.rescueType == 2) ? '转单' : '签发' }}</el-button>
            </el-row>
        </el-form>
    </div>
</template>

<script>
import { noFilterPersonnelVehicles, noFilterDepartmentList, reqRoadProductsList } from '@/api/common'
import { availableResource, transferOrder, editOrder } from '../../api/index'

import { socialList } from '@/views/organizationManagement/thirdPartyOrganizations/api.js'

export default {
    props: {
        dataList: {
            type: Object,
            default: () => {
                return {};
            },
        },
        // 关闭页面
        close: {
            type: Function
        }
    },
    watch: {
        dataList: {
            handler(n) {
                this.userInfo = this.$store.state.user.userInfo
                if (this.userInfo.companyId == 99) {
                    this.userInfo.companyId = n.companyId
                }
                this.propList = n;
                this.init()
            },
            immediate: true
        },
        'formInline.isDelayed': {
            handler(n) {
                this.userList2.map(t => {
                    t.isDisabled = false
                })
                this.userList.map(t => {
                    t.isDisabled = false
                })
                this.vehiclesList.map(t => {
                    t.isDisabled = false
                })
                this.vehiclesList2.map(t => {
                    t.isDisabled = false
                })

                this.formInline.clearanceResourceList = [
                    {
                        clearanceVehicle: undefined,
                        clearanceDriverId: undefined,
                        clearanceDriver: undefined,
                        clearancePerson: undefined,
                        id: Date.now(),
                    }
                ]

            },
            immediate: true


        },
        'formInline.isAvailable': {
            handler(n) {
                this.userList2.map(t => {
                    t.isDisabled = false
                })
                this.userList.map(t => {
                    t.isDisabled = false
                })
                this.vehiclesList.map(t => {
                    t.isDisabled = false
                })
                this.vehiclesList2.map(t => {
                    t.isDisabled = false
                })


                this.formInline.clearanceResourceList = [
                    {
                        clearanceVehicle: undefined,
                        clearanceDriverId: undefined,
                        clearanceDriver: undefined,
                        clearancePerson: undefined,
                        id: Date.now(),
                    }
                ]
            },
            immediate: true


        },
        'formInline.rescueType': {
            handler(n) {
                this.userList2.map(t => {
                    t.isDisabled = false
                })
                this.userList.map(t => {
                    t.isDisabled = false
                })
                this.vehiclesList.map(t => {
                    t.isDisabled = false
                })
                this.vehiclesList2.map(t => {
                    t.isDisabled = false
                })
                this.formInline.clearanceResourceList = [
                    {
                        clearanceVehicle: undefined,
                        clearanceDriverId: undefined,
                        clearanceDriver: undefined,
                        clearancePerson: undefined,
                        id: Date.now(),
                    }
                ]
            },
            immediate: true

        },
    },
    data() {
        return {
            delayedReasonList: [
                {
                    label: "天气不良",
                    value: 1
                },
                {
                    label: "驶出路外",
                    value: 2
                },
                {
                    label: "节日高峰",
                    value: 3
                },
                {
                    label: "车辆机械原因",
                    value: 4
                },
                {
                    label: "其他",
                    value: 5
                },
            ],
            // 默认数据-(不延后-有资源-自主救援)
            formInline: {
                // 是否延后
                isDelayed: '0',
                // 是否有可用资源 true=有可用资源 false=无可用资源
                isAvailable: '1',
                // 救援类型 1-自主救援、2-社会救援
                rescueType: '1',
                // 清障人员和车辆信息
                clearanceResourceList: [
                    {
                        clearanceVehicle: undefined,
                        clearanceDriverId: undefined,
                        clearanceDriver: undefined,
                        clearancePerson: undefined,
                        id: Date.now(),
                    }
                ]
            },

            // 父组件传过来的表格行数据
            propList: {},

            // 车辆列表
            vehiclesList: [],
            vehiclesList2: [],
            // 用户集合
            userList: [],
            // 司机单独处理
            userList2: [],
            userList3: [],
            // 当前登录账号的数据
            userInfo: {},
            // 部门数据
            orgList: [],
            loading: false,

            // 机构集合
            socialData: []

        };
    },

    mounted() {
        // this.userInfo = this.$store.state.user.userInfo
    },

    methods: {

        changeTransferDeptId(e) {
            // 处理转派部门名称
            this.formInline.transferDeptName = ''
            if (e) {
                this.formInline.transferDeptName = this.$refs.cascader.getCheckedNodes()[0].label;

            }
        },

        // 人员选择禁用处理  type-判断是司机触发的还是人员触发的
        patrolUserChange(e, index, type) {
            if (type == 1) {
                this.formInline.clearanceResourceList[index].clearanceDriverId = e || ''
            } else {

                this.formInline.clearanceResourceList[index].clearancePerson = e || []
            }

            this.userList.map(t => {
                t.isDisabled = false
            })

            this.formInline.clearanceResourceList.map(t => {
                if (t.clearancePerson) {
                    this.userList.map(item => {
                        if (t.clearancePerson.includes(item.userId) || t.clearanceDriverId == item.userId) {
                            item.isDisabled = true
                        }
                    })
                }
            })

        },

        // 人员选择禁用处理  type-判断是司机触发的还是人员触发的(预签发)
        patrolUserChange2(e, index, type) {
            if (type == 1) {
                this.formInline.clearanceResourceList[index].clearanceDriverId = e || ''
            } else {

                this.formInline.clearanceResourceList[index].clearancePerson = e || []
            }

            this.userList2.map(t => {
                t.isDisabled = false
            })

            this.formInline.clearanceResourceList.map(t => {
                if (t.clearancePerson || t.clearanceDriverId) {
                    this.userList2.map(item => {
                        if (t.clearancePerson.includes(item.userId) || t.clearanceDriverId == item.userId) {
                            item.isDisabled = true
                        }
                    })
                }
            })


        },


        // 车辆选择禁用处理
        vehicleChange(e, index) {
            this.formInline.clearanceResourceList[index].clearanceVehicle = e || ''
            this.vehiclesList.map(t => {
                t.isDisabled = false
            })

            this.formInline.clearanceResourceList.map(t => {
                if (t.clearanceVehicle) {
                    this.vehiclesList.map(item => {
                        if (item.vehicleNo == t.clearanceVehicle) {
                            item.isDisabled = true
                        }
                    })
                }
            })
        },

        // 车辆选择禁用处理(不过滤数据)
        vehicleChange2(e, index) {
            this.formInline.clearanceResourceList[index].clearanceVehicle = e || ''
            this.vehiclesList2.map(t => {
                t.isDisabled = false
            })

            this.formInline.clearanceResourceList.map(t => {
                if (t.clearanceVehicle) {
                    this.vehiclesList2.map(item => {
                        if (item.vehicleNo == t.clearanceVehicle) {
                            item.isDisabled = true
                        }
                    })
                }
            })
        },


        // 司机选择
        driverChange(e, index) {
            this.formInline.clearanceResourceList[index].clearanceDriverId = e || ''
            this.userList2.map(t => {
                t.isDisabled = false
            })

            this.formInline.clearanceResourceList.map(t => {
                if (t.clearanceDriverId) {
                    this.userList2.map(item => {
                        if (t.clearanceDriverId == item.userId) {
                            item.isDisabled = true
                        }
                    })
                }
            })
        },

        // 重置
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.formInline = {
                // 是否延后
                isDelayed: '0',
                // 是否有可用资源 true=有可用资源 false=无可用资源
                isAvailable: '1',
                // 救援类型 1-自主救援、2-社会救援
                rescueType: '1',
                // 清障人员和车辆信息
                clearanceResourceList: [
                    {
                        clearanceVehicle: undefined,
                        clearanceDriverId: undefined,
                        clearanceDriver: undefined,
                        clearancePerson: undefined,
                        id: Date.now(),
                    }
                ]
            }

        },

        // 关闭弹窗
        handlerClose() {
            this.resetForm('formInline')
            this.$emit('close');
        },

        // 提交
        submitForm(formName) {
            this.$refs[formName].validate((valid) => {
                if (valid) {

                    let params = { ...this.formInline }
                    let newParams = {}
                    this.loading = true

                    // 延后救援
                    if (params.isDelayed == 1) {
                        newParams = {
                            orderId: this.propList.orderId,
                            delayedReason: params.delayedReason,
                            delayedReasonDesc: params.delayedReasonDesc,
                            isDelayed: true,
                            signerId: this.userInfo.userId,
                            signerName: this.userInfo.nickName,

                        }

                        editOrder(newParams).then(res => {
                            if (res.code == 200) {
                                this.$message.success('提交成功')
                                this.resetForm('formInline')
                                this.$emit('close', true);
                            }

                        })
                        return
                    }

                    params.isAvailable = params.isAvailable == 1 ? true : false

                    params.orderId = this.propList.orderId




                    // 有资源
                    if (params.isAvailable) {

                        // 为社会救援时
                        if (params.rescueType == 2) {
                            // 签发人id和签发人名字
                            params.signerId = this.userInfo.userId
                            params.signerName = this.userInfo.nickName
                            params.deptContactName = this.userList3.find(t => t.userId == params.deptContact).nickName
                            params.thirdPartyOrgName = this.socialData.find(t => t.id == params.thirdPartyOrgId).orgName
                            newParams = {
                                orderId: this.propList.orderId,
                                isAvailable: params.isAvailable == 1 ? true : false,
                                rescueType: params.rescueType,
                                clearanceResourceList: [],
                                signerId: this.userInfo.userId,
                                signerName: this.userInfo.nickName,
                                // 联络人
                                deptContact: params.deptContact,
                                deptContactName: params.deptContactName,
                                createTime: params.createTime,
                                // 清障机构
                                thirdPartyOrgName: params.thirdPartyOrgName,
                                thirdPartyOrgId: params.thirdPartyOrgId,
                                // 联系方式
                                thirdPartyOrgPhone: params.thirdPartyOrgPhone,
                            }

                        } else if (params.rescueType == 1) {

                            if (params.clearanceResourceList && params.clearanceResourceList.length > 0) {
                                params.clearanceResourceList.map(t => {
                                    // console.log(this.userList.find(item => item.userId == t.clearanceDriverId));
                                    // 要传司机中文
                                    t.clearanceDriver = this.userList.find(item => item.userId == t.clearanceDriverId).nickName
                                    // 删除不必要传的字段
                                    delete t.clearancePerson
                                    delete t.id
                                })
                            }
                            // 自主救援
                            newParams = {
                                orderId: this.propList.orderId,
                                isAvailable: params.isAvailable == 1 ? true : false,
                                rescueType: params.rescueType,
                                clearanceResourceList: params.clearanceResourceList,
                                signerId: this.userInfo.userId,
                                signerName: this.userInfo.nickName,
                            }
                            // 为救援协会时
                        }else if(params.rescueType == 3){
                               // 签发人id和签发人名字
                               params.signerId = this.userInfo.userId
                            params.signerName = this.userInfo.nickName
                            params.deptContactName = this.userList3.find(t => t.userId == params.deptContact).nickName
                            newParams = {
                                orderId: this.propList.orderId,
                                isAvailable: params.isAvailable == 1 ? true : false,
                                rescueType: params.rescueType,
                                clearanceResourceList: [],
                                signerId: this.userInfo.userId,
                                signerName: this.userInfo.nickName,
                                // 联络人
                                deptContact: params.deptContact,
                                deptContactName: params.deptContactName,
                                createTime: params.createTime,
                               
                            }
                        }



                    } else {
                        // 无资源


                        // 无资源 且 等待救援
                        if (params.rescueType == 1) {
                            if (params.clearanceResourceList && params.clearanceResourceList.length > 0) {
                                params.clearanceResourceList.map(t => {
                                    // console.log(this.userList.find(item => item.userId == t.clearanceDriverId));
                                    // 要传司机中文
                                    t.clearanceDriver = this.userList2.find(item => item.userId == t.clearanceDriverId).nickName
                                    // 删除不必要传的字段
                                    delete t.clearancePerson
                                    delete t.id
                                })
                            }
                            newParams = {
                                orderId: this.propList.orderId,
                                isAvailable: params.isAvailable == 1 ? true : false,
                                clearanceResourceList: params.clearanceResourceList,
                                expectWaitTime: params.expectWaitTime,
                                waitReason: params.waitReason,
                                signerId: this.userInfo.userId,
                                signerName: this.userInfo.nickName,
                                rescueType: 1
                            }


                        } else if (params.rescueType == 2) {
                            // 无资源 且 转派

                            newParams = {
                                orderId: this.propList.orderId,
                                isAvailable: params.isAvailable == 1 ? true : false,
                                waitReason: params.waitReason,
                                transferDeptId: params.transferDeptId,
                                transferDeptName: params.transferDeptName,
                                ability: '@qz',
                                signerId: this.userInfo.userId,
                                signerName: this.userInfo.nickName,

                            }

                            // 转派接口
                            transferOrder(newParams).then(res => {
                                if (res.code == 200) {
                                    this.$message.success('提交成功')
                                    this.resetForm('formInline')
                                    this.$emit('close', true);
                                }

                            })

                            return

                        }


                    }
                    availableResource(newParams).then(res => {
                        if (res.code == 200) {
                            this.$message.success('提交成功')
                            this.resetForm('formInline')
                            this.$emit('close', true);
                        }

                    })
                    this.loading = false

                }
            })
        },

        // 选择清障人员 type-1(预签发)是否过滤数据
        clearancePersonChange(e, index, type) {
            type ? this.patrolUserChange2(e, index) : this.patrolUserChange(e, index)
            // 当选择清障人员时 处理需要传的清障人员对象
            // 默认为空
            this.formInline.clearanceResourceList[index].clearancePersonList = []

            if (e) {
                // 如果有值 需要处理
                e.forEach(t => {
                    let obj = type ? this.userList2.find(item => item.userId == t) : this.userList.find(item => item.userId == t)
                    this.formInline.clearanceResourceList[index].clearancePersonList.push({
                        userId: obj.userId,
                        name: obj.nickName,
                        phone: obj.phonenumber
                    })

                })
            }
        },
        // 添加清障车辆
        addClearanceResource() {
            let obj = {
                clearanceVehicle: undefined,
                clearanceDriverId: undefined,
                clearanceDriver: undefined,
                clearancePerson: undefined,
                id: Date.now(),
            }

            this.formInline.clearanceResourceList.push(obj)
        },
        // 删除车辆
        delClearanceResource(id) {
            this.formInline.clearanceResourceList = this.formInline.clearanceResourceList.filter(t => t.id != id)
        },

        async init() {
            // 获取用户列表和车辆列表
            // let res = await noFilterPersonnelVehicles(this.userInfo.companyId, { VehicleClass: 2 })
            // this.userList = res.data.users.filter(t => t.workStatus != 1)


            // 获取部门列表
            this.orgList = []
            let { data } = await noFilterDepartmentList(this.userInfo.companyId, { typeStr: '102,103' });

            this.orgList = data;



            // 车辆列表接口换这个
            let res2 = await reqRoadProductsList({
                vehicleClass: 2,
                companyId: this.userInfo.companyId
            })
            this.vehiclesList = res2.rows.filter(t => t.dutyStatus != 1)
            // 不过滤的
            this.vehiclesList2 = JSON.parse(JSON.stringify(res2.rows))

            // 本中队联系人列表(只能选本中队的)
            let res3 = await noFilterPersonnelVehicles(this.userInfo.dept.deptId, { VehicleClass: 2, roleKeyStr: 'qzjy,qzbz' })

            // 联络人
            this.userList3 = JSON.parse(JSON.stringify(res3.data.users)).filter(t => t.workStatus != 1)
            // 不过滤数据
            this.userList2 = JSON.parse(JSON.stringify(res3.data.users))
            // 人员选择
            this.userList = JSON.parse(JSON.stringify(res3.data.users)).filter(t => t.workStatus != 1)




            this.vehiclesList.map(t => {
                t.isDisabled = false
            })
            this.userList.map(t => {
                t.isDisabled = false
            })
            this.userList2.map(t => {
                t.isDisabled = false
            })

            let res4 = await socialList({ serveCompanyId: this.userInfo.companyId, serveDeptId: this.userInfo.deptId })

            this.socialData = res4.rows.map(t => {
                t.orgName = t.orgName + '-' + (t.orgPhone || '')
                return t
            })
        },
    },
};
</script>

<style lang="scss" scoped>
.clearance_order {


    .after_unit {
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

    .title {
        display: flex;
        align-items: center;
        margin-bottom: 10px;

        &.before_title {
            position: relative;
            color: #000;
            font-weight: 900;

            &::before {
                position: absolute;
                content: '';
                display: inline-block;
                left: -5px;
                top: 50%;
                transform: translateY(-50%);
                height: 70%;
                width: 3px;
                background-color: #2F7EF5;

            }
        }

        .btns {
            width: 18px;
            height: 18px;
            line-height: 1.2;
            text-align: center;
            border-radius: 255px;
            color: #fff;
            margin-left: 10px;
            cursor: pointer;

            &.add_btn {
                background-color: #2F7EF5;
            }

            &.del_btn {
                background-color: #D01D1D;
            }
        }
    }

}
</style>