<!-- 我的工作-调度任务列表-新增调度任务 -->
<template>
    <div class="clearance_order" v-loading="loading">
        <el-form :model="formInline" ref="formInline" label-width="120px">
            <el-row>
                <el-col :span="12">
                    <el-form-item label="路段" :prop="'sectionId'" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                        },
                    ]">
                        <el-select v-model="formInline.sectionId" clearable placeholder="请选择" @change="roadChange">
                            <el-option v-for="item in roadList" :key="item.id" :label="item.roadDesc"
                                :value="item.id"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="位置类型" :prop="'roadSectionType'" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                        },
                    ]">
                        <el-select v-model="formInline.roadSectionType" clearable placeholder="请选择" @change="roadTypeChange">
                            <el-option v-for="item in locationList" :key="item.dictValue" :label="item.dictLabel"
                                :value="item.dictValue"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <!-- 主线路段 -->
                <el-col :span="12" v-if="formInline.roadSectionType == 1">
                    <el-form-item label="路段方向" :prop="'direction'" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                        },
                    ]">
                        <el-select v-model="formInline.direction" clearable placeholder="请选择">
                            <el-option v-for="item in directionList" :key="item.id" :label="item.text"
                                :value="item.text"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <!-- 互通 -->
                <div v-if="formInline.roadSectionType == 2">
                        <el-col :span="12">
                    <el-form-item label="所属互通" :prop="'direction'" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                        },
                    ]">
                        <el-select v-model="formInline.subRoadDesc" clearable placeholder="请选择" @change="rampChange">
                            <el-option v-for="item in HtList" :key="item.id" :label="item.text"
                                :value="item.text"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="匝道名称" :prop="'roadDirectionDesc'" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                        },
                    ]">
                        <el-select v-model="formInline.roadDirectionDesc" clearable placeholder="请选择" @change="rampCodeChange">
                            <el-option v-for="item in rampList" :key="item.id" :label="item.rampDesc"
                                :value="item.rampDesc"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                </div>
                <!-- 连接线 -->
                <el-col :span="12" v-if="formInline.roadSectionType == 3">
                    <el-form-item label="所属连接线" :prop="'subRoadDesc'" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                        },
                    ]">
                        <el-select v-model="formInline.subRoadDesc" clearable placeholder="请选择">
                            <el-option v-for="item in lineList" :key="item.roadId" :label="item.roadDesc"
                                :value="item.roadDesc"></el-option>
                        </el-select>
                    </el-form-item>
                </el-col>
                  <!-- 其他 -->
                <el-col :span="24" v-if="formInline.roadSectionType == 4">
                    <el-form-item label="位置描述" :prop="'roadDirectionDesc'" :rules="[
                        {
                            required: true,
                            message: '请选择',
                            trigger: 'blur',
                        },
                    ]">
                        <el-input v-model="formInline.roadDirectionDesc"></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
              <el-form-item label="桩号位置" :prop="'locationKm'" :rules="{
              required: true,
              message: '不能为空',
              trigger: 'change',
            }">
                <div style="display: flex">
                  <el-input placeholder="公里" v-model="formInline.locationKm" style="width: 110px">
                    <template slot="prepend">K</template>

                  </el-input>
                  <el-input placeholder="米" v-model="formInline.locationM" style="width: 96px">
                    <template slot="prepend">+</template>
                  </el-input>
                </div>

              </el-form-item>
            </el-col>
                <el-col :span="24">
                    <el-form-item label="事故描述 " :prop="'note'" :rules="[
                        {
                            required: true,
                            message: '请输入',
                            trigger: 'blur',
                        },
                    ]">
                        <el-input v-model="formInline.note"></el-input>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row>
                <el-col :span="12">
                    <el-form-item label="通知清障单位 " :prop="'note'" :rules="[
                        {
                            required: true,
                            message: '请选择清障单位',
                            trigger: 'change',
                        },
                    ]">
                        <el-input v-model="formInline.rescueList[0].orgDesc"></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="通知路网单位 " :prop="'note'" :rules="[
                        {
                            required: true,
                            message: '请选择路网单位',
                            trigger: 'change',
                        },
                    ]">
                        <el-input v-model="formInline.note"></el-input>
                    </el-form-item>
                </el-col>
            </el-row>






            <div class="car_list">
                <div class="car_item" v-for="(t, index) in formInline.rescueVehicleList" :key="t.id">
                    <div class="title  before_title">
                        <div>被救援信息# {{ index + 1 }}</div>
                        <div class="btns add_btn" @click="addClearanceResource">+</div>
                        <div v-if="index != 0" @click="delClearanceResource(t.id)" class="btns del_btn">-</div>
                    </div>
                    <div>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="人员姓名 " :prop="'rescueVehicleList.' + index + '.rescuedName'"
                                    :rules="[
                                        {
                                            required: true,
                                            message: '请输入人员姓名',
                                            trigger: 'blur',
                                        },
                                    ]">
                                    <el-input v-model="t.rescuedName"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="联系方式 " :prop="'rescueVehicleList.' + index + '.rescuedPhone'"
                                    :rules="[
                                        {
                                            required: true,
                                            message: '请输入联系方式',
                                            trigger: 'blur',
                                        },
                                    ]">
                                    <el-input v-model="t.rescuedPhone"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="车牌号码 "
                                    :prop="'rescueVehicleList.' + index + '.rescuedWreckerNumber'" :rules="[
                                        {
                                            required: true,
                                            message: '请输入车牌号码',
                                            trigger: 'blur',
                                        },
                                    ]">
                                    <el-input v-model="t.rescuedWreckerNumber"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="车辆类型" :prop="'rescueVehicleList.' + index + '.clearanceDriverId'"
                                    :rules="[
                                        {
                                            required: true,
                                            message: '请选择',
                                            trigger: 'change',
                                        },
                                    ]">
                                    <el-select @change="patrolUserChange($event, index, 1)" v-model="t.vehicleType"
                                        clearable placeholder="请选择">
                                        <el-option v-for="item in carTypeList" :key="item.dictValue"
                                            :label="item.dictLabel" :value="item.dictValue"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="有无负载" :prop="'rescueVehicleList.' + index + '.isLoad'" :rules="[
                                    {
                                        required: true,
                                        message: '请选择',
                                        trigger: 'change',
                                    },
                                ]">
                                    <el-radio-group v-model="t.isLoad">
                                        <el-radio label="0">无</el-radio>
                                        <el-radio label="1">有</el-radio>
                                    </el-radio-group>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="有无倒货" :prop="'rescueVehicleList.' + index + '.isPourGoods'" :rules="[
                                    {
                                        required: true,
                                        message: '请选择',
                                        trigger: 'change',
                                    },
                                ]">
                                    <el-radio-group v-model="t.isPourGoods">
                                        <el-radio label="0">无</el-radio>
                                        <el-radio label="1">有</el-radio>
                                    </el-radio-group>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="托吊车需求" :prop="'rescueVehicleList.' + index + '.rescueRequirements'"
                                    :rules="[
                                        {
                                            required: true,
                                            message: '请选择',
                                            trigger: 'change',
                                        },
                                    ]">
                                    <el-select v-model="t.rescueRequirements" clearable placeholder="请选择">
                                        <el-option label="无需" value="无需"></el-option>
                                        <el-option label="拖车" value="拖车"></el-option>
                                        <el-option label="吊车" value="吊车"></el-option>
                                        <el-option label="拖车、吊车" value="拖车、吊车"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </div>

                </div>
            </div>


            <el-row
                style="margin: 40px auto 20px;width: 80%;display: flex;justify-content: center;align-items: center;">
                <el-button @click="handlerClose">取消</el-button>
                <el-button type="primary" @click="submitForm('formInline')">创建</el-button>
            </el-row>
        </el-form>
    </div>
</template>

<script>
import { getMainRoadInfoList, getDictList } from '@/api/common'
import { availableResource, transferOrder, editOrder } from '../../api/index'
import {reqlistRoadInfoByType} from '@/api/propertyInfo'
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
    watch: {},

    data() {
        return {
            loading:false,
            formInline: {
                // 清障单位
                rescueList: [{
                    orgDesc: null,
                }],
                roadSectionType: null,
                sectionId: null,
                direction:null,
                subRoadDesc:null,//所属互通
                rampCode:null,//匝道编号
                roadDirectionDesc:null,//匝道名称
                locationKm:null,
                locationM:null,
                rescueVehicleList: [
                    {
                        rescuedName: '',
                        rescuedPhone: '',
                        rescuedWreckerNumber: '',
                        vehicleType: '',
                        vehicleTypeName: '',
                        isLoad: null,
                        isPourGoods: null,
                        rescueRequirements: null,
                    }
                ],
            },
            roadList: [],//  路段数据源
            locationList: [],//位置类型数据
            carTypeList: [],//车辆类型数据
            directionList:[],//路段方向数据
            HtList:[],//互通数据列表
            rampList:[],//匝道名称列表
            lineList:[],//连接线列表数据
        };
    },

    mounted() {
        this.init()
    },

    methods: {
        // 位置类型改变
        async roadTypeChange(e){
            // 非互通和连接线无需触发
            if(e != 2 && e !=3 ) return
            const res = await reqlistRoadInfoByType({id:this.formInline.sectionId,lineType:e})
            // 互通
            if(e == 2){
                if(res.rows && res.rows.length>0){
                     this.HtList = []
                    res.rows.map((item)=>{
                    this.HtList.push({
                        text:item.interflowDesc,
                        id:item.roadId,
                        rampList:item.rampList
                        })
                    })
             }
            // 连接线
            }else if(e ==3){
                this.lineList = res.rows
            }
        },
        // 所属互通改变
        rampChange(e){
            const rampItem = this.HtList.find(i =>i.text == e)
            this.rampList = rampItem.rampList
        },
        rampCodeChange(e){
            const res = this.rampList.find(i =>i.rampDesc == e)
            this.formInline.rampCode = res.rampCode
        },
        // 路段改变
        roadChange(e){
            const choiceLoad = this.roadList.find(i => i.id == e)
            let arr = [
                {
                    text:choiceLoad.startDirection,
                    id:0
                },
                  {
                    text:choiceLoad.endDirection,
                    id:1
                },
            ]
            this.directionList = arr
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
            // 查询主线路段数据
            const roadRes = await getMainRoadInfoList({})
            this.roadList = roadRes.rows
            // 查询字典中位置类型数据
            const locationTypeRes = await getDictList({ dictType: 'accident_location_type' })
            this.locationList = locationTypeRes.rows
            // 查询字典中车辆类型数据
            const carTypeRes = await getDictList({ dictType: 'qzjy_bjyc_type' })
            this.carTypeList = carTypeRes.rows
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