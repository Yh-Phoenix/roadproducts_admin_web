<template>
    <div class="social_assistance_edit">
        <div class="content" v-loading="loading">
            <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="auto">

                <div class="content_card">
                    <div class="card_title">
                        基础信息
                    </div>

                    <el-row style="padding:0 15px;">

                        <el-col :span="6">
                            <el-form-item label="签发人" prop="singLssue">
                                <el-select v-model="ruleForm.singLssue" clearable placeholder="请选择签发人">
                                    <el-option v-for="item in qfrList" :key="item.userId" :label="item.nickName"
                                        :value="item.nickName"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="信息来源" prop="sourceId">
                                <el-select v-model="ruleForm.sourceId" clearable placeholder="请选择信息来源">
                                    <el-option v-for="item in dict.type.qzjy_xxly" :key="item.dictValue"
                                        :label="item.label" :value="item.value"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="报警电话" prop="policePhone">
                                <el-input v-model="ruleForm.policePhone" :maxlength="11" placeholder="请输入报警电话"
                                    clearable />
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="来电时间" prop="incomingCallDate">
                                <el-date-picker value-format="yyyy-MM-dd HH:mm" v-model="ruleForm.incomingCallDate"
                                    type="datetime" format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                    </el-row>


                    <el-row style="padding:0 15px;">
                        <el-col :span="6">
                            <!-- 清障路段 -->
                            <el-form-item label="所属路段" prop="sectionId">
                                <el-select v-model="ruleForm.sectionId" @change="changesgld" placeholder="请选择">
                                    <el-option v-for="(item, i) in lxList" :key="item.id + '-' + i"
                                        :label="item.roadDesc" :value="item.id"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="位置类型" prop="roadSectionType">
                                <el-select class="w_w" v-model="ruleForm.roadSectionType" placeholder="请选择"
                                    @change="roadSectionTypeChange">
                                    <el-option v-for="(item, index) in dict.type.accident_location_type"
                                        :key="(index + 4) * 40" :label="item.label" :value="item.value"></el-option>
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
                                            <el-form-item label="" prop="locationKm">
                                                <el-input placeholder="公里" oninput="value=value.replace(/[^0-9]/g,'')"
                                                    v-model="ruleForm.locationKm" class="x_w_l">
                                                    <template slot="prepend">K</template>
                                                </el-input>
                                            </el-form-item>
                                        </el-col>
                                        <el-col :span="12">
                                            <el-form-item label="" prop="locationM">
                                                <el-input class="x_w_l" placeholder="米"
                                                    oninput="value=value.replace(/[^0-9\.]/g,'')"
                                                    v-model="ruleForm.locationM">
                                                    <template slot="prepend">+</template>
                                                </el-input>
                                            </el-form-item>
                                        </el-col>
                                    </el-row>


                                </el-col>


                                <el-col :span="12" v-if="ruleForm.locationType == 2">
                                    <el-row>

                                        <el-col :span="10">
                                            <el-row>
                                                <el-col :span="12">
                                                    <el-input placeholder="公里"
                                                        oninput="value=value.replace(/[^0-9]/g,'')"
                                                        v-model="ruleForm.startLocationKm" class="x_w_l">
                                                        <template slot="prepend">K</template>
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
                                                    <el-input placeholder="公里"
                                                        oninput="value=value.replace(/[^0-9]/g,'')"
                                                        v-model="ruleForm.endLocationKm" class="x_w_l">
                                                        <template slot="prepend">K</template>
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
                        <!-- 主线路段显示 -->
                        <el-col :span="6" v-if="ruleForm.roadSectionType == 1">
                            <el-form-item label="路线方向" prop="direction">
                                <el-select @focus="directionFocus" v-model="ruleForm.direction" placeholder="请选择">
                                    <el-option v-for="(item) in ldfx" :key="item.key" :label="item.value"
                                        :value="item.key"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>


                        <!-- 互通匝道显示 -->
                        <el-col :span="6" v-if="ruleForm.roadSectionType == 2">
                            <el-form-item label="所属互通" prop="interflowDesc">
                                <el-select class="w_w" v-model="ruleForm.interflowDesc" placeholder="请选择"
                                    @change="changessht">
                                    <el-option v-for="(item, index) in roadTypeList" :key="(index + 3) * 30"
                                        :label="item.interflowDesc" :value="item.interflowDesc"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6" v-if="ruleForm.roadSectionType == 2">
                            <el-form-item label="匝道名称(方向)" prop="direction">
                                <el-select class="w_w" v-model="ruleForm.direction" placeholder="请选择">
                                    <el-option v-for="(item, index) in rampList" :key="(index + 2) * 20"
                                        :label="item.rampDesc" :value="item.rampCode"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>



                        <!--连接线显示 -->
                        <el-col :span="6" v-if="ruleForm.roadSectionType == 3">
                            <el-form-item label="所属连接线" prop="linkDesc">
                                <el-select class="w_w" v-model="ruleForm.linkDesc" placeholder="请选择">
                                    <el-option v-for="(item, index) in roadTypeList" :key="index" :label="item.roadDesc"
                                        :value="item.roadDesc"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <!-- 其他显示 -->
                        <el-col :span="6" v-if="ruleForm.roadSectionType == 4">
                            <el-form-item label="位置描述" prop="direction">
                                <el-input class="w_w" v-model="ruleForm.direction"></el-input>
                            </el-form-item>
                        </el-col>



                    </el-row>




                </div>




                <!-- 
                <div class="content_card">
                    <div class="card_title">
                        社会救援信息
                    </div>

                    <el-row style="padding:0 15px;">

                        <el-col :span="6">
                            <el-form-item label="基价" prop="basePrice">
                                <el-input class="departure_mileage" v-model="ruleForm.basePrice"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="超出价格" prop="excessAmount">
                                <el-input class="departure_mileage" v-model="ruleForm.excessAmount"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="清障总金额" prop="totalCost">
                                <el-input class="departure_mileage" v-model="ruleForm.totalCost"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>


                    </el-row>


                    <el-row style="padding:0 15px;">

                        <el-col :span="6">
                            <el-form-item label="出发时间" prop="yksTime">
                                <el-date-picker clearable v-model="ruleForm.yksTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="到达时间" prop="yddTime">
                                <el-date-picker clearable v-model="ruleForm.yddTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="收车时间" prop="collectionDate">
                                <el-date-picker clearable v-model="ruleForm.collectionDate" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>


                    </el-row>

                    <el-row style="padding:0 15px;">
                        <el-col :span="12">
                            <el-form-item label="原因" prop="socialRescueReason">
                                <el-input style="width: 32.5vw;" type="textarea" placeholder="请输入原因"
                                    v-model="ruleForm.socialRescueReason">
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="备注" prop="remark">
                                <el-input style="width: 32.5vw;" type="textarea" placeholder="请输入备注"
                                    v-model="ruleForm.remark">
                                </el-input>
                            </el-form-item>
                        </el-col>

                    </el-row>


                    <el-row style="padding:0 15px;">

                        <el-col :span="12" v-if="beforeRid">
                            <el-form-item label="作业前照片" prop="filesList">
                                <uploadPhotoVIdeo :filesList="beforePhoto"
                                    :objParams="{ type: 1, newStyle: true, beforeContent: '上传照片', rId: beforeRid, modelName: 'qzjy', remark: 'before' }"
                                    @returnRes="_returnResBefore" @returnResDel="_returnResDelBefore" />


                            </el-form-item>

                        </el-col>

                        <el-col :span="12" v-if="afterRid">
                            <el-form-item label="作业后照片" prop="filesList">
                                <uploadPhotoVIdeo :filesList="afterPhoto"
                                    :objParams="{ type: 1, newStyle: true, beforeContent: '上传照片', rId: afterRid, modelName: 'qzjy', remark: 'after' }"
                                    @returnRes="_returnResBefore" @returnResDel="_returnResDelBefore2" />


                            </el-form-item>

                        </el-col>



                    </el-row>

                </div> -->




                <div class="content_card">
                    <div class="card_title">
                        社会救援信息
                    </div>
                    <el-row style="padding:0 15px;">
                        <!-- <el-col :span="6">
                            <el-form-item label="出发时间" prop="yksTime">
                                <el-date-picker clearable v-model="ruleForm.yksTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col> -->
                        <el-col :span="6">
                            <el-form-item label="联络人" prop="deptContact">
                                <el-select ref="selectLabel" v-model="ruleForm.deptContact" clearable
                                    placeholder="请选择联络人">
                                    <el-option v-for="item in qzryList" :key="item.userId" :label="item.nickName"
                                        :value="item.userId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="清障机构" prop="thirdPartyOrgName">
                                <el-input v-model="ruleForm.thirdPartyOrgName" placeholder="请输入清障机构"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="联系方式" prop="thirdPartyOrgPhone">
                                <el-input v-model="ruleForm.thirdPartyOrgPhone" placeholder="请输入联系方式"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>

                    <!-- <el-row style="padding:0 15px;">
                        <el-col :span="6">
                            <el-form-item label="是否空驶" prop="optNotDrive">
                                <el-radio v-model="ruleForm.optNotDrive" label="0">否</el-radio>
                                <el-radio v-model="ruleForm.optNotDrive" label="1">是</el-radio>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="到达时间" prop="yddTime">
                                <el-date-picker clearable v-model="ruleForm.yddTime" type="datetime"
                                    value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="出车备注" prop="csRemark">
                                <el-input style="width: 32.5vw;" type="textarea" placeholder="请输入"
                                    v-model="ruleForm.csRemark">
                                </el-input>
                            </el-form-item>
                        </el-col>



                    </el-row> -->

                    <!-- <div v-if="ruleForm.optNotDrive != 1">
                        <el-row style="padding:0 15px;">

                            <el-col :span="6">
                                <el-form-item label="是否拖车" prop="isTrailer">
                                    <el-radio v-model="ruleForm.isTrailer" label="0">否</el-radio>
                                    <el-radio v-model="ruleForm.isTrailer" label="1">是</el-radio>
                                </el-form-item>
                            </el-col>

                            <el-col :span="6">
                                <el-form-item label="是否吊车" prop="isCrane">
                                    <el-radio v-model="ruleForm.isCrane" label="0">否</el-radio>
                                    <el-radio v-model="ruleForm.isCrane" label="1">是</el-radio>
                                </el-form-item>
                            </el-col>





                        </el-row>

                        <el-row style="padding:0 15px;" v-if="ruleForm.isTrailer == 1 || ruleForm.isCrane == 1"
                            :key="1">
                            <el-col :span="6">
                                <el-form-item label="驶离时间" prop="yddTime">
                                    <el-date-picker clearable v-model="ruleForm.yddTime" type="datetime"
                                        value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                    </el-date-picker>
                                </el-form-item>
                            </el-col>

                            <el-col :span="6">
                                <el-form-item label="占用车道" prop="occupyTypeDesc">
                                    <el-input v-model="ruleForm.occupyTypeDesc" placeholder="请输入内容"></el-input>
                                </el-form-item>
                            </el-col>

                            <el-col :span="12">
                                <el-form-item label="到达备注" prop="ddRemark">
                                    <el-input style="width: 32.5vw;" type="textarea" placeholder="请输入"
                                        v-model="ruleForm.ddRemark">
                                    </el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>


                        <el-row style="padding:0 15px;" v-if="ruleForm.isTrailer == 1 || ruleForm.isCrane == 1"
                            :key="2">

                            <el-col :span="12" v-if="beforeRid">
                                <el-form-item label="作业前照片" prop="filesList">
                                    <uploadPhotoVIdeo :filesList="beforePhoto"
                                        :objParams="{ type: 1, newStyle: true, beforeContent: '上传照片', rId: beforeRid, modelName: 'qzjy', remark: 'before' }"
                                        @returnRes="_returnResBefore" @returnResDel="_returnResDelBefore" />


                                </el-form-item>

                            </el-col>

                            <el-col :span="12" v-if="afterRid">
                                <el-form-item label="作业后照片" prop="filesList">
                                    <uploadPhotoVIdeo :filesList="afterPhoto"
                                        :objParams="{ type: 1, newStyle: true, beforeContent: '上传照片', rId: afterRid, modelName: 'qzjy', remark: 'after' }"
                                        @returnRes="_returnResBefore" @returnResDel="_returnResDelBefore2" />


                                </el-form-item>

                            </el-col>



                        </el-row>
                    </div> -->
                </div>


                <div class="content_card" v-if="ruleForm.optNotDrive != 1">
                    <div class="card_title">
                        被救援车辆信息
                    </div>

                    <el-row style="padding:0 15px;" v-for="(item, index) in    ruleForm.rescueVehicleList" :key="index">
                        <p>被救援车辆信息#{{ index + 1 }}</p>

                        <el-col :span="6">
                            <el-form-item label="车主姓名" :prop="`rescueVehicleList.${index}.rescuedName`">
                                <el-input v-model="item.rescuedName" placeholder="请输入车主姓名"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="车主电话" :prop="`rescueVehicleList.${index}.rescuedPhone`">
                                <el-input v-model="item.rescuedPhone" placeholder="请输入车主电话"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="车牌号码" :prop="`rescueVehicleList.${index}.rescuedWreckerNumber`">
                                <el-input v-model="item.rescuedWreckerNumber" placeholder="请输入车牌号码"></el-input>
                            </el-form-item>
                        </el-col>
                        <!-- <el-col :span="6">
                            <el-form-item label="备注" :prop="`rescueVehicleList.${index}.rescueCost.remark`">
                                <el-input v-model="item.rescueCost.remark" placeholder="请输入"></el-input>
                            </el-form-item>
                        </el-col>


                        <el-col :span="6">
                            <el-form-item label="托运目的地" :prop="`rescueVehicleList.${index}.consignmentLocation`" :rules="{
            required: true,
            message: '请输入',
            trigger: 'blur',
        }">
                                <el-input v-model="item.consignmentLocation" placeholder="请输入"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="托运里程" :prop="`rescueVehicleList.${index}.rescueCost.trailerMileage`"
                                :rules="{
            required: true,
            message: '请输入',
            trigger: 'blur',
        }">
                                <el-input v-model="item.rescueCost.trailerMileage" placeholder="请输入"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="收费金额" :prop="`rescueVehicleList.${index}.rescueCost.totalCost`" :rules="{
            required: true,
            message: '请输入',
            trigger: 'blur',
        }">
                                <el-input v-model="item.rescueCost.totalCost" placeholder="请输入"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="12">
                            <el-form-item label="收费标准"
                                :prop="`rescueVehicleList.${index}.rescueCost.socialRescueFeeStandard`" :rules="{
            required: true,
            message: '请输入',
            trigger: 'blur',
        }">

                                <el-input style="width: 32.5vw;" type="textarea" placeholder="请输入"
                                    v-model="item.rescueCost.socialRescueFeeStandard">
                                </el-input>
                            </el-form-item>
                        </el-col> -->


                    </el-row>
                </div>


                <div class="content_card">

                    <el-row style="padding:15px; display: flex;justify-content: center;align-items: center;">

                        <el-button @click="$router.go(-1)">取消</el-button>
                        <!-- <el-button type="primary" @click="submit('queryForm', 5)">提交审核</el-button> -->
                        <el-button type="primary" @click="submit('queryForm')">暂存</el-button>
                    </el-row>




                </div>


            </el-form>
        </div>
    </div>
</template>

<script>
import {
    getDeptList,
    getDictList,
    getUserList,
    getMainRoadInfoList,
    gettVehicleInfo,
    getSystemDeptLists,
    reqRoadProductsList,
    noFilterDepartmentList,
    noFilterPersonnelVehicles
} from "@/api/common.js";
import { getlistRoadInfoByType } from "@/api/roadProducts/tReportAccidentInfo";
import { addNode, clearanceRescue_v1Edit, updateStatus, getInfo, addInvoice, getCompanyList, getDepartmentAndSquadron } from "@/api/clearanceRescue/index.js";
import uploadPhotoVIdeo from "@/components/upload/uploadPhotoVIdeo";

export default {
    components: { uploadPhotoVIdeo, },
    dicts: ["qzjy_xxly", "accident_location_type"],
    watch: {
        'ruleForm.locationType': {
            deep: true,
            handler: function (newV, oldV) {
                // 第一次发请求获取详情数据时 不需要赋空
                if (this.isWatch) {
                    console.log(newV);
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
            isWatch: false,
            loading: false,
            // 签发人列表
            qfrList: [],
            // 路段列表
            lxList: [],
            // 路线方向
            ldfx: [],
            roadTypeList: [],
            // 清障人员列表
            qzryList: [],
            rampList: [], // 匝道名称列表
            ruleForm: {
                optNotDrive: undefined,
                id: undefined,
                singLssue: undefined,
                sourceId: undefined,
                policePhone: undefined,
                incomingCallDate: undefined,
                sectionId: undefined,
                roadSectionType: undefined,
                locationType: '1',
                direction: undefined,
                interflowDesc: undefined,
                linkDesc: undefined,
                thirdPartyOrgName: undefined,
                thirdPartyOrgPhone: undefined,
                rescueVehicleList: [
                    {
                        rescueCost: {
                            trailerMileage: undefined,
                            totalCost: undefined,
                            socialRescueFeeStandard: undefined,
                            remark: undefined,
                        }
                    }
                ],
                yksTime: undefined,
                yddTime: undefined,
                collectionDate: undefined,
                socialRescueReason: undefined,
                remark: undefined,
                startLocationKm: undefined,
                startLocationM: undefined,
                endLocationKm: undefined,
                endLocationM: undefined,
                nodeList: [
                    {
                        rStatus: '1'
                    },
                    {
                        rStatus: '2'
                    },
                    {
                        rStatus: '3'
                    },
                    {
                        rStatus: '4'
                    },
                    {
                        rStatus: '5'
                    },
                ]
            },
            rules: {
                singLssue: [{ required: true, message: "请选择", trigger: "change" }],
                policePhone: [{ required: true, message: "请输入", trigger: "blur" }],
                thirdPartyOrgName: [{ required: true, message: "请输入", trigger: "blur" }],
                thirdPartyOrgPhone: [{ required: true, message: "请输入", trigger: "blur" }],
                socialRescueReason: [{ required: true, message: "请输入", trigger: "blur" }],
                remark: [{ required: true, message: "请输入", trigger: "blur" }],
                basePrice: [{ required: true, message: "请输入", trigger: "blur" }],
                excessAmount: [{ required: true, message: "请输入", trigger: "blur" }],
                totalCost: [{ required: true, message: "请输入", trigger: "blur" }],
                sourceId: [{ required: true, message: "请选择", trigger: "change" }],
                incomingCallDate: [{ required: true, message: "请选择", trigger: "change" }],
                sectionId: [{ required: true, message: "请选择", trigger: "change" }],
                roadSectionType: [{ required: true, message: "请选择", trigger: "change" }],
                direction: [{ required: true, message: "请选择", trigger: "change" }],
                interflowDesc: [{ required: true, message: "请选择", trigger: "change" }],
                personnelList: [{ required: true, message: "请选择", trigger: "change" }],
                yksTime: [{ required: true, message: "请选择", trigger: "change" }],
                yddTime: [{ required: true, message: "请选择", trigger: "change" }],
                collectionDate: [{ required: true, message: "请选择", trigger: "change" }],
                locationType: [{ required: true, message: "请选择", trigger: "change" }],


            },

            // 作业前照片
            beforePhoto: [],
            // 作业后照片
            afterPhoto: [],
            // 作业前视频
            beforeVideo: [],
            // 作业后视频
            afterVideo: [],
            imgUrl: process.env.VUE_APP_BASE_API,
            beforeRid: undefined,
            afterRid: undefined,

            // 用来存储文件集合 发送请求修改节点文件需要用到
            beforeFileList: [],
            afterFileList: []

        };
    },

    mounted() {
        this.getList()
        this.getData()
    },

    methods: {

        _returnResBefore(item) {
            this.beforeFileList.push(item)
        },
        _returnResDelBefore(item) {
            this.beforeFileList = this.beforeFileList.filter(t => item.id == t.id)
        },

        _returnResBefore2(item) {
            this.afterFileList.push(item)
        },
        _returnResDelBefore2(item) {
            this.afterFileList = this.afterFileList.filter(t => item.id == t.id)
        },



        // 提交方法
        submit(formName, type) {
            this.$refs[formName].validate(async (valid) => {

                if (valid) {

                    let params = JSON.parse(JSON.stringify(this.ruleForm))





                    // 基价 超出价格 清障总金额修改 只需要修改金额列表的第一个就行
                    if (params.rescueCostList[0]) {
                        params.rescueCostList[0].basePrice = params.basePrice
                        params.rescueCostList[0].excessAmount = params.excessAmount
                        params.rescueCostList[0].totalCost = params.totalCost
                    } else {
                        params.rescueCostList = params.rescueCostList || []
                        let rescueCostObj = {
                            basePrice: params.basePrice,
                            excessAmount: params.excessAmount,
                            totalCost: params.totalCost,
                        }
                        params.rescueCostList.unshift(rescueCostObj)
                    }



                    if (type) {
                        params.status = 5
                    }





                    // 将外层数据重新返回节点内
                    if (params.nodeList && params.nodeList.length > 0) {
                        params.nodeList.map(t => {
                            if (t.rStatus == 2) {
                                t.isTrailer = params.isTrailer
                                t.isCrane = params.isCrane
                                t.occupyTypeDesc = params.occupyTypeDesc
                                t.remark = params.ddRemark
                            }

                            if (t.rStatus == 1) {
                                t.remark = params.csRemark
                            }

                        })


                    }
                    let nodeObj = params.nodeList.find(t => t.rStatus == 2)
                    let csNodeObj = params.nodeList.find(t => t.rStatus == 1)
                    // 如果没有该节点  那就直接添加
                    if (!nodeObj) {
                        let obj = {
                            id: Date.now(),
                            rStatus: 2,
                            fileList: [],
                            rId: params.id,
                            status: 1,
                            isTrailer: params.isTrailer,
                            isCrane: params.isCrane,
                            occupyTypeDesc: params.occupyTypeDesc,
                            remark: params.ddRemark,
                        }
                        params.nodeList.push(obj)
                    }

                    if (!csNodeObj) {
                        let obj = {
                            id: Date.now(),
                            rStatus: 1,
                            fileList: [],
                            rId: params.id,
                            remark: params.csRemark,
                        }
                        params.nodeList.push(obj)
                    }



                    // 删掉多余的参数
                    delete params.basePrice
                    delete params.excessAmount
                    delete params.totalCost
                    delete params.personnelList
                    delete params.isTrailer
                    delete params.isCrane
                    delete params.occupyTypeDesc
                    delete params.ddRemark
                    delete params.csRemark
                    // console.log(params);


                    clearanceRescue_v1Edit(params).then(res => {
                        if (res.code == 200) {
                            this.$message.success('提交成功')
                            this.$router.go(-1)
                        }
                    })
                }
            })
        },



        directionFocus() {
            if (!this.ruleForm.sectionId) {
                this.$message({
                    message: '请先选择所属路段',
                    type: 'warning'
                })
            }
        },


        // 位置类型选择框
        roadSectionTypeChange(lineType) {
            this.rampList = []
            this.ruleForm.interflowDesc = ''
            this.ruleForm.direction = ''
            this.getlistRoadInfoByTypeData(lineType)
        },

        async getlistRoadInfoByTypeData(lineType, type) {
            const res = await getlistRoadInfoByType({ lineType, id: this.ruleForm.sectionId })
            this.roadTypeList = res.rows
            if (this.ruleForm.interflowDesc) {
                this.changessht(type)
            }
        },

        // 选择所属互通
        changessht(type) {
            if (!type) {
                this.ruleForm.direction = ''
            }
            this.roadTypeList.map(e => {
                if (e.interflowDesc == this.ruleForm.interflowDesc) {
                    this.rampList = e.rampList
                    return
                }
            })
        },
        // 选择所属路段
        changesgld(value) {
            this.ldfx = this.lxList.filter((e) => e.id == value)[0]?.ldfxList;
            this.ruleForm.roadSectionType = ''
        },

        async getData() {
            this.loading = true
            const res = await getInfo(this.$route.query.id);
            res.data.sourceId = res.data.sourceId ? String(res.data.sourceId) : ''
            res.data.roadSectionType = res.data.roadSectionType ? String(res.data.roadSectionType) : ''
            res.data.optNotDrive = String(res.data.optNotDrive)






            if (res.data.rescueCostList[0]) {
                res.data.basePrice = res.data.rescueCostList[0].basePrice || 0
                res.data.excessAmount = res.data.rescueCostList[0].excessAmount || 0
                res.data.totalCost = res.data.rescueCostList[0].totalCost || 0
            }


            // if (res.data.nodeList) {

            //     // 统一用 rStatus==3 节点做处理了  用fileList里面的remark判断 作业前-before 作业后-after

            //     let nodeObj = res.data.nodeList.find(t => t.rStatus == 3)


            //     if (!nodeObj) {
            //         let nodeObj = {
            //             id: Date.now(),
            //             rStatus: 3,
            //             fileList: [],
            //             rId: res.data.id,
            //             status: 1,
            //         }

            //         res.data.nodeList.push(nodeObj)

            //         //如果没有节点 需要添加节点
            //         addNode(nodeObj)


            //         this.beforeRid = nodeObj.id
            //         this.afterRid = nodeObj.id

            //         return
            //     }

            //     this.beforeRid = nodeObj.id
            //     this.afterRid = nodeObj.id

            //     this.beforePhoto = nodeObj.fileList?.filter(t => {
            //         t.url = this.imgUrl + t.fileUrl
            //         return t.type == 1 && t.remark == 'before'
            //     })
            //     this.beforeVideo = nodeObj.fileList?.filter(t => {
            //         t.url = this.imgUrl + t.fileUrl
            //         return t.type == 2 && t.remark == 'before'
            //     })

            //     this.afterPhoto = nodeObj.fileList?.filter(t => {
            //         t.url = this.imgUrl + t.fileUrl
            //         return t.type == 1 && t.remark == 'after'
            //     })
            //     this.afterVideo = nodeObj.fileList?.filter(t => {
            //         t.url = this.imgUrl + t.fileUrl
            //         return t.type == 2 && t.remark == 'after'
            //     })


            //     // 处理照片
            //     // let beforeObj = res.data.nodeList.find(t => t.rStatus == 0)
            //     // let afterObj = res.data.nodeList.find(t => t.rStatus == 1)
            //     // this.beforeRid = beforeObj?.id
            //     // this.afterRid = afterObj?.id

            //     // if (beforeObj && beforeObj.fileList && beforeObj.fileList.length > 0) {
            //     //     this.beforePhoto = beforeObj.fileList.filter(t => {
            //     //         t.url = this.imgUrl + t.fileUrl
            //     //         return t.type == 1
            //     //     })
            //     //     this.beforeVideo = beforeObj.fileList.filter(t => {
            //     //         t.url = this.imgUrl + t.fileUrl
            //     //         return t.type == 2
            //     //     })
            //     // }

            //     // if (afterObj.fileList && afterObj.fileList.length > 0) {

            //     //     this.afterPhoto = afterObj.fileList.filter(t => {
            //     //         t.url = this.imgUrl + t.fileUrl
            //     //         return t.type == 1
            //     //     })
            //     //     this.afterVideo = afterObj.fileList.filter(t => {
            //     //         t.url = this.imgUrl + t.fileUrl
            //     //         return t.type == 2
            //     //     })

            //     // }


            // } else {

            //     let nodeObj = {
            //         id: Date.now(),
            //         rStatus: 3,
            //         fileList: [],
            //         rId: res.data.id,
            //         status: 1,
            //     }

            //     //如果没有节点 需要添加节点
            //     addNode(nodeObj)
            //     res.data.nodeList = [
            //         nodeObj
            //     ]

            //     this.beforeRid = nodeObj.id
            //     this.afterRid = nodeObj.id
            // }


            // 根据状态去排序
            res.data.nodeList = res.data.nodeList?.sort((a, b) => parseInt(a.rStatus) - parseInt(b.rStatus));
            res.data.nodeList?.map(t => {
                if (t.rStatus == 2) {
                    // 将拖车吊车单选框拿出来
                    res.data.isTrailer = String(t.isTrailer)
                    res.data.isCrane = String(t.isCrane)
                    res.data.occupyTypeDesc = t.occupyTypeDesc
                    res.data.ddRemark = t.remark || ''
                }

                if (t.rStatus == 1) {
                    res.data.csRemark = t.remark || ''
                }

            })

       
            let obj = {
                trailerMileage: undefined,
                totalCost: undefined,
                socialRescueFeeStandard: undefined,
                remark: undefined,
            }
            // 非空判断
            res.data.rescueVehicleList?.map(t => {
                t.rescueCost = t.rescueCost || obj
            })


            this.ruleForm = res.data;
            console.log(this.ruleForm);

            // 清障人员列表获取
            const res2 = await noFilterPersonnelVehicles(res.data?.orgId);
            this.qzryList = res2?.data.users


            this.loading = false

        },

        async getList() {
            const user = this.$store.getters.userInfo;

            // 签发人列表请求
            const { rows } = await getUserList({
                // orgId: user.dept.deptId,
                pageNum: 1,
                pageSize: 100,
                secondDeptId: user.dept.deptId,
                isFilter: false
            });

            this.qfrList = rows

            // 路段请求
            const res = await getMainRoadInfoList({
                orgId: "",
                pageNum: 1,
                pageSize: 1000
            });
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
            this.lxList = res.rows;
            if (this.ruleForm.sectionId) {
                this.ldfx = this.lxList.filter((e) => e.id == this.ruleForm.sectionId)[0]?.ldfxList;
            }



        },
    },
};
</script>


<style lang="scss" scoped>
.social_assistance_edit {
    min-height: 100vh;
    background-color: #f8f8f8;
    padding: 25px;

    .content {
        .content_card {
            background-color: #fff;
            margin-bottom: 20px;

            .departure_mileage {
                position: relative;

                &::after {
                    display: inline-block;
                    content: '元';
                    position: absolute;
                    right: 10px;
                    top: 50%;
                    transform: translateY(-50%);
                }
            }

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