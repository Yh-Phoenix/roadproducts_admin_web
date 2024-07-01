<template>
    <div class="road_security_order" v-loading="loading">
        <el-form :model="formInline" ref="formInline" label-width="120px">
            <el-row>
                <el-form-item label="可巡查资源：" prop="isAvailable" :rules="[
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

            <div class="car_list" v-if="formInline.isAvailable == 1">
                <div class="car_item" v-for="(t, index) in formInline.roadSecurity" :key="t.id">
                    <div class="title  before_title">
                        <div>巡查车辆# {{ index + 1 }}</div>
                        <div class="btns add_btn" @click="addRoadSecurity">+</div>
                        <div v-if="index != 0" @click="delRoadSecurity(t.id)" class="btns del_btn">-</div>
                    </div>

                    <el-row>
                        <el-col :span="12">
                            <el-form-item label="巡查人员" :prop="'roadSecurity.' + index + '.patrolUserId'" :rules="[
                                {
                                    required: true,
                                    message: '请选择',
                                    trigger: 'change',
                                },
                            ]">
                                <el-select @change="patrolUserChange($event, index)" multiple v-model="t.patrolUserId"
                                    clearable placeholder="请选择">
                                    <el-option :disabled="item.isDisabled" v-for="item in userList" :key="item.userId"
                                        :label="item.nickName" :value="item.userId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="巡查车辆" :prop="'roadSecurity.' + index + '.patrolNub'" :rules="[
                                {
                                    required: true,
                                    message: '请选择',
                                    trigger: 'change',
                                },
                            ]">
                                <el-select @change="vehicleChange($event, index)" v-model="t.patrolNub" clearable
                                    placeholder="请选择">
                                    <el-option :disabled="item.isDisabled" v-for="item in vehiclesList" :key="item.id"
                                        :label="item.vehicleNo" :value="item.vehicleNo"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <el-row>
                        <el-form-item label-width="120px" label="注意事项"
                            :prop="'roadSecurity.' + index + '.inspectionPrecautions'" :rules="[
                                {
                                    required: true,
                                    message: '请输入',
                                    trigger: 'blur',
                                },
                            ]">
                            <el-input placeholder="请输入" v-model="t.inspectionPrecautions" />
                        </el-form-item>
                    </el-row>

                </div>
            </div>

            <div v-else>
                <!-- 无资源 -->
                <el-row>
                    <el-form-item label="转派部门" prop="transferDeptId" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                        },
                    ]">
                        <el-cascader @change="changeTransferDeptId" placeholder="请转派部门"
                            v-model="formInline.transferDeptId" popper-class="cascader" ref="cascader"
                            :options="orgList" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                            expand-trigger="hover"></el-cascader>

                    </el-form-item>
                </el-row>
                <el-row>
                    <el-form-item label="转派原因" prop="transferReason" :rules="[
                        {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                        },
                    ]">
                        <el-input placeholder="请输入" v-model="formInline.transferReason" />
                    </el-form-item>
                </el-row>
            </div>

            <el-row
                style="margin: 40px auto 20px;width: 80%;display: flex;justify-content: center;align-items: center;">
                <el-button @click="handlerClose">取消</el-button>
                <el-button type="primary" @click="submitForm('formInline')"> {{ formInline.isAvailable == 1 ? '签发' :
                    '转单' }}
                </el-button>
            </el-row>
        </el-form>
    </div>
</template>

<script>
import { noFilterPersonnelVehicles, noFilterDepartmentList, reqRoadProductsList, getMainRoadInfoList } from '@/api/common'
import { addReportInfo } from '@/api/roadSecurity/index'
import { transferOrder } from '../../api/index'
import {
    reqPatrolTimesNameList,
} from "@/api/organizationManagement.js";
import moment from 'moment';
export default {
    props: {
        dataList: {
            type: Object,
            default: () => {
                return {};
            },
        },
        detailInfo: {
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
                this.propList.signer = this.userInfo.nickName
                this.propList.signerId = this.userInfo.userId
                this.propList.locationTypeDesc = n.roadLocationTypeDesc
                this.propList.locationType = n.roadLocationType
                this.propList.patrolRoadName = n.roadName
                this.propList.patrolDirection = n.roadDirection
                this.propList.locationKm = n.stakeK
                this.propList.locationM = n.stakeM
                this.propList.sourceTypeDesc = n.sourceTypeDesc
                this.propList.locationM = n.stakeM
                this.propList.mileageLocationType = 0
                this.propList.alarmPerson = n.callerName
                this.propList.alarmPersonPhone = n.callerPhone
                this.propList.accidentType = n.orderType


                this.getTimeName()
                this.getMainRoadInfoData()


            },
            immediate: true
        },

        // dataList: {
        //     handler(n) {
        //     },
        //     immediate: true

        // }




    },
    data() {
        return {
            formInline: {
                isAvailable: '1',
                roadSecurity: [
                    {
                        patrolUserId: undefined,
                        patrolUserName: undefined,
                        patrolNub: undefined,
                        patrolNubId: undefined,
                        inspectionPrecautions: undefined,
                        id: Date.now(),
                    }
                ]
            },
            // 父组件传过来的表格行数据
            propList: {},
            // 车辆列表
            vehiclesList: [],
            // 用户集合
            userList: [],
            // 当前登录账号的数据
            userInfo: {},
            orgList: [],
            detailInfoData: {},
            loading:false

        };
    },

    mounted() {
        this.init()

    },

    methods: {
        // 巡查路线
        async getMainRoadInfoData() {
            const { rows } = await getMainRoadInfoList({ companyId: this.propList.companyId })
            let arr = this.propList.roadId.split(',')
            this.propList.roadList =  this.propList.roadList || []
            rows.map(t => {
                if (arr.includes(t.id)) {
                    t.roadId = t.id
                    this.propList.roadList.push(t)
                }
            })
        },

        async getTimeName() {
            let { data } = await reqPatrolTimesNameList({ date: moment(new Date()).format('YYYY-MM-DD') })
            this.propList.patrolTimes = data.length + 1
            this.propList.patrolTimesName = `第${data.length + 1}趟次`
            this.propList.patrolReason = `${this.propList.roadName}K${this.propList.stakeK}+${this.propList.stakeM}处发生交通事故,需前往确认情况。`

        },

        changeTransferDeptId(e) {
            // 处理转派部门名称
            this.formInline.transferDeptName = ''
            if (e) {
                this.formInline.transferDeptName = this.$refs.cascader.getCheckedNodes()[0].label;

            }
        },

        // 人员选择禁用处理
        patrolUserChange(e, index) {
            this.formInline.roadSecurity[index].patrolUserId = e || []
            this.userList.map(t => {
                t.isDisabled = false
            })

            this.formInline.roadSecurity.map(t => {
                if (t.patrolUserId) {
                    this.userList.map(item => {
                        if (t.patrolUserId.includes(item.userId)) {
                            item.isDisabled = true
                        }
                    })
                }
            })

        },
        // 车辆选择禁用处理
        vehicleChange(e, index) {
            this.formInline.roadSecurity[index].patrolNub = e || ''
            this.vehiclesList.map(t => {
                t.isDisabled = false
            })

            this.formInline.roadSecurity.map(t => {
                if (t.patrolNub) {
                    this.vehiclesList.map(item => {
                        if (item.vehicleNo == t.patrolNub) {
                            item.isDisabled = true
                        }
                    })
                }
            })
        },

        // 提交
        submitForm(formName) {
            this.$refs[formName].validate((valid) => {
                if (valid) {
                    let params = JSON.parse(JSON.stringify(this.formInline))
                    let newParams = {}
                    let promisesArr = [];

                    this.loading = true
                    // 有资源
                    if (params.isAvailable == 1) {
                        params.roadSecurity.map(t => {
                            // 处理巡查人员人名
                            t.patrolUserName = []
                            this.userList.map(item => {
                                if (t.patrolUserId.includes(item.userId)) {
                                    t.patrolUserName.push(item.nickName)
                                }
                            })

                            let obj = this.vehiclesList.find(v => v.vehicleNo == t.patrolNub)

                            newParams = {
                                orderId: this.propList.orderId,
                                companyId: this.propList.companyId,
                                companyDesc: this.propList.companyName,
                                orgId: this.propList.orgId,
                                orgDesc: this.propList.orgName,
                                qfrqTime: moment(new Date()).format('YYYY-MM-DD hh:mm'),
                                patrolDate: moment(new Date()).format('YYYY-MM-DD'),
                                signNum: 1,
                                patrolType: 3,
                                accidentType:this.propList.accidentType,
                                patrolUserName: t.patrolUserName.join(','),
                                patrolUserId: t.patrolUserId.join(','),
                                patrolNub: t.patrolNub,
                                patrolNubId: obj.id,
                            }


                            let promise = addReportInfo({ ...this.propList, ...newParams, ability: undefined }).then(res => {
                                if (res.code == 200) {
                                    // 请求成功就返回一个 状态为fulfilled的promise(即成功状态)
                                    return Promise.resolve();
                                } else {
                                    return Promise.reject();

                                }
                            })
                            promisesArr.push(promise);

                        })


                        // 等待请求全部完成 再弹窗
                        Promise.all(promisesArr)
                            .then(() => {
                                // 全部请求成功
                                this.$message.success('提交成功');
                                this.resetForm('formInline');
                                this.$emit('close', true);
                            })





                    } else if (params.isAvailable == 0) {

                        newParams = {  
                            orderId: this.propList.orderId,
                            transferDeptId: params.transferDeptId,
                            transferDeptName: params.transferDeptName,
                            transferReason: params.transferReason,
                            ability: '@xc',
                        }
                        // 转派接口
                        transferOrder({ ...this.propList, ...newParams }).then(res => {
                            if (res.code == 200) {
                                this.$message.success('提交成功')
                                this.resetForm('formInline')
                                this.$emit('close', true);
                            }

                        })
                    }


                    this.loading = false

                }

            })

        },

        // 重置
        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.roadSecurity = [
                {
                    patrolUserId: undefined,
                    patrolUserName: undefined,
                    patrolNub: undefined,
                    patrolNubId: undefined,
                    inspectionPrecautions: undefined,
                    id: Date.now(),
                }
            ]
        },

        // 关闭弹窗
        handlerClose() {
            this.resetForm('formInline')
            this.$emit('close');
        },

        // 添加车辆
        addRoadSecurity() {
            let obj = {
                patrolUserId: undefined,
                patrolUserName: undefined,
                patrolNub: undefined,
                patrolNubId: undefined,
                inspectionPrecautions: undefined,
                id: Date.now(),
            }

            this.formInline.roadSecurity.push(obj)
        },
        // 删除车辆
        delRoadSecurity(id) {
            this.formInline.roadSecurity = this.formInline.roadSecurity.filter(t => t.id != id)
        },

        async init() {
            // 获取用户列表和车辆列表
            let res = await noFilterPersonnelVehicles(this.userInfo.dept.deptId, { VehicleClass: 1, roleKeyStr: 'lwxc,xcbz' })
            // let res = await noFilterPersonnelVehicles(this.userInfo.companyId, { VehicleClass: 1 })
            this.userList = res.data.users.filter(t => t.workStatus != 1)

            // console.log(this.userInfo);

            // 获取部门列表
            this.orgList = []
            let { data } = await noFilterDepartmentList(this.userInfo.companyId, { typeStr: '104,101,103' });
            this.orgList = data;
            // console.log(data);

            // 车辆列表接口换这个
            let res2 = await reqRoadProductsList({
                vehicleClass: 1,
                companyId: this.userInfo.companyId
            })


            // dutyStatus 执行中-1 备勤中-0
            this.vehiclesList = res2.rows.filter(t => t.dutyStatus != 1)

            this.vehiclesList.map(t => {
                t.isDisabled = false
            })
            this.userList.map(t => {
                t.isDisabled = false
            })






            // this.roadSecurity[0].vehiclesList = JSON.parse(JSON.stringify(this.vehiclesList))


        },

    },
};
</script>

<style lang="scss" scoped>
.road_security_order {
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