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
                        <el-steps :active="stepsActive">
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
                            <el-form-item label="是否空驶">
                                <el-radio v-model="nodeList[0].optNotDrive" label="1">是</el-radio>
                                <el-radio v-model="nodeList[0].optNotDrive" label="0">否</el-radio>
                            </el-form-item>
                        </el-col>

                    </el-row>

                    <el-row>
                        <el-form-item class="textarea_input" label="备注" prop="" style="width: 100%;">
                            <el-input type="textarea" placeholder="请输入备注" v-model="nodeList[0].remark">
                            </el-input>
                        </el-form-item>
                    </el-row>





                    <div v-if="nodeList[0].optNotDrive == 1">

                        <div v-for="(item, index) in ruleForm.rescueVehicleList" :key="index+itme.id">
                            <div class="rescue_vehicle_list" style="display:flex;align-items:center;">
                                <div style="display:flex;">
                                    <div class="second_level_title card_title">
                                        被救援车辆#{{ index + 1 }}信息
                                    </div>
                                    <div v-if="index == 0" style="height:30px" class="btn_style"
                                        @click="addRescueVehicleList">
                                        添加
                                    </div>
                                    <div v-else style="height:30px" class="btn_style"
                                        @click="delRescueVehicleList(item.tableId)">
                                        删除
                                    </div>
                                </div>

                            </div>







                            <el-row style="padding:0 15px;">

                                <el-col :span="6">
                                    <el-form-item label="车主姓名" :prop="'rescueVehicleList.' + index + '.rescuedName'">
                                        <el-input v-model="item.rescuedName" placeholder="请输入内容"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="车主电话" :prop="'rescueVehicleList.' + index + '.rescuedPhone'">
                                        <el-input v-model="item.rescuedPhone" placeholder="请输入内容"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="车牌号码"
                                        :prop="'rescueVehicleList.' + index + '.rescuedWreckerNumber'">
                                        <el-input v-model="item.rescuedWreckerNumber" placeholder="请输入内容"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="6">
                                    <el-form-item label="被救援车类型" :prop="'rescueVehicleList.' + index + '.vehicleType'">
                                        <el-select v-model="item.vehicleType" clearable placeholder="请选择">
                                            <el-option v-for="(item2, index2) in dict.type.qzjy_bjyc_type" :key="index2"
                                                :label="item2.label" :value="item2.value"></el-option>
                                        </el-select>
                                    </el-form-item>
                                </el-col>

                            </el-row>
                        </div>
                    </div>

                </div>

                <div class="content_card" v-if="nodeList[0].optNotDrive == 0">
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
                                message: '请选择',
                                trigger: 'change'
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
                                                <template slot="prepend">K</template>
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
                                                    <el-input placeholder="公里" oninput="value=value.replace(/[^0-9]/g,'')"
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


                <div class="content_card" v-if="nodeList[1].optNotDrive == 0 && nodeList[0].optNotDrive == 0">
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


                <div class="content_card" v-if="nodeList[0].optNotDrive == 0">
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
                                            :filesList="nodeList[3].videoList"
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

                    <div class="rescue_vehicle_list">

                        <div class="second_level_title card_title">
                            被救援车辆信息
                        </div>

                        <div class="add_info_btn" @click="addRescueVehicleList">
                            添加
                        </div>

                        <el-row style="padding: 15px 0;">
                            <el-table :data="ruleForm.rescueVehicleList" border>

                                <el-table-column prop="rescuedName" label="车主姓名" width="106" align="center">
                                    <template slot-scope="scope" slot="header">
                                        <span class="star_required">
                                            {{ scope.column.label }}
                                        </span>
                                    </template>

                                    <template slot-scope="scope">
                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.rescuedName'" :rules="[
                                            { required: true, message: '车主姓名不能为空', trigger: 'blur' }
                                        ]">
                                            <el-input placeholder="请输入" v-model="scope.row.rescuedName">
                                            </el-input>
                                        </el-form-item>
                                    </template>
                                </el-table-column>


                                <el-table-column prop="rescuedPhone" label="车主电话" width="150" align="center">
                                    <template slot-scope="scope" slot="header">
                                        <span class="star_required">
                                            {{ scope.column.label }}
                                        </span>
                                    </template>
                                    <template slot-scope="scope">
                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.rescuedPhone'" :rules="[
                                            { required: true, message: '车主电话不能为空', trigger: 'blur' }
                                        ]">
                                            <el-input placeholder="请输入" v-model="scope.row.rescuedPhone">
                                            </el-input>
                                        </el-form-item>
                                    </template>
                                </el-table-column>

                                <el-table-column prop="rescuedWreckerNumber" label="车牌号码" width="110" align="center">
                                    <template slot-scope="scope" slot="header">
                                        <span class="star_required">
                                            {{ scope.column.label }}
                                        </span>
                                    </template>
                                    <template slot-scope="scope">
                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.rescuedWreckerNumber'"
                                            :rules="[
                                                { required: true, message: '车牌号码不能为空', trigger: 'blur' }
                                            ]">
                                            <el-input placeholder="请输入" v-model="scope.row.rescuedWreckerNumber">
                                            </el-input>
                                        </el-form-item>
                                    </template>
                                </el-table-column>


                                <el-table-column prop="vehicleType" label="被救援车类型" width="130" align="center">
                                    <template slot-scope="scope" slot="header">
                                        <span class="star_required">
                                            {{ scope.column.label }}
                                        </span>
                                    </template>
                                    <template slot-scope="scope">

                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.vehicleType'" :rules="[
                                            { required: true, message: '请选择', trigger: 'change' }
                                        ]">
                                            <el-select v-model="scope.row.vehicleType" clearable placeholder="请选择">
                                                <el-option v-for="(item, index) in dict.type.qzjy_bjyc_type" :key="index"
                                                    :label="item.label" :value="item.value"></el-option>
                                            </el-select>
                                        </el-form-item>

                                    </template>
                                </el-table-column>

                                <el-table-column prop="jycType" label="救援车类型" width="130" align="center">
                                    <template slot-scope="scope" slot="header">
                                        <span class="star_required">
                                            {{ scope.column.label }}
                                        </span>
                                    </template>
                                    <template slot-scope="scope">
                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.jycType'" :rules="[
                                            { required: true, message: '请选择', trigger: 'change' }
                                        ]">

                                            <el-select v-model="scope.row.jycType" clearable placeholder="请选择">
                                                <el-option v-for="(item, index) in dict.type.qzjy_jyclx_type" :key="index"
                                                    :label="item.label" :value="item.value"></el-option>
                                            </el-select>

                                        </el-form-item>
                                    </template>
                                </el-table-column>



                                <el-table-column prop="weatherType" label="天气类型" width="106" align="center">
                                    <template slot-scope="scope" slot="header">
                                        <span class="star_required">
                                            {{ scope.column.label }}
                                        </span>
                                    </template>
                                    <template slot-scope="scope">
                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.weatherType'" :rules="[
                                            { required: true, message: '请选择', trigger: 'change' }
                                        ]">

                                            <el-select v-model="scope.row.weatherType" clearable placeholder="请选择">
                                                <el-option v-for="(item, index) in dict.type.qzjy_weather_type" :key="index"
                                                    :label="item.label" :value="item.value"></el-option>
                                            </el-select>

                                        </el-form-item>
                                    </template>
                                </el-table-column>


                                <el-table-column prop="baseCost" label="基本救援费用(元)" align="center">
                                    <template slot-scope="scope" slot="header">
                                        <span class="star_required">
                                            {{ scope.column.label }}
                                        </span>
                                    </template>

                                    <template slot-scope="scope">
                                        <el-row>

                                            <el-col :span="scope.row.isShowReason ? 8 : 24">
                                                <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.baseCost'"
                                                    :rules="[
                                                        { required: true, message: '救援费用不能为空', trigger: 'blur' }
                                                    ]">

                                                    <div style="display: flex;flex-wrap: nowrap;">
                                                        <el-input @change="changeBaseCost($event, scope.$index)"
                                                            style="width: 62%;margin-right:5px;" placeholder="请输入"
                                                            v-model="scope.row.baseCost">
                                                        </el-input>
                                                        <span @click="getRescueCost(scope.row, scope.$index)"
                                                            style="flex: 1;color: #2F7EF5;cursor:pointer;">获取费用</span>
                                                    </div>

                                                </el-form-item>
                                            </el-col>
                                            <el-col :span="16" v-if="scope.row.isShowReason">
                                                <el-form-item class="el_item_line_height" label-width="60px" label="修改金额原因"
                                                    :prop="'rescueVehicleList.' + scope.$index + '.changeAmountReason '">
                                                    <el-input placeholder="请输入" v-model="scope.row.changeAmountReason">
                                                    </el-input>

                                                </el-form-item>
                                            </el-col>
                                        </el-row>

                                    </template>
                                </el-table-column>


                                <el-table-column prop="otherCost" label="其他救援费用(元)" width="110" align="center">

                                    <template slot-scope="scope">
                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.otherCost'">
                                            <el-input @change="changeOtherCost($event, scope.$index)" placeholder="请输入"
                                                v-model="scope.row.otherCost">
                                            </el-input>
                                        </el-form-item>
                                    </template>
                                </el-table-column>


                                <el-table-column prop="totalCost" label="当前车辆合计(元)" width="120" align="center">

                                    <template slot-scope="scope">
                                        <el-form-item :prop="'rescueVehicleList.' + scope.$index + '.totalCost'">
                                            <el-input disabled placeholder="自动计算" v-model="scope.row.totalCost">
                                            </el-input>
                                        </el-form-item>
                                    </template>
                                </el-table-column>



                                <el-table-column label="操作" width="90" align="center">
                                    <template slot-scope="scope">
                                        <el-button @click="delRescueVehicleList(scope.row.tableId)" type="text" size="small"
                                            v-if="scope.$index != 0">删除</el-button>
                                    </template>
                                </el-table-column>
                            </el-table>


                        </el-row>

                    </div>

                    <el-row style="padding:0 15px;">


                        <el-col :span="6">
                            <el-form-item label="总计" prop="qzfwf">
                                <el-input disabled v-model="ruleForm.qzfwf" placeholder="自动计算无需填写"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item label="是否收取费用" prop="isChargeFees">
                                <el-radio v-model="ruleForm.isChargeFees" label="1">是</el-radio>
                                <el-radio v-model="ruleForm.isChargeFees" label="2">否</el-radio>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12" v-if="ruleForm.isChargeFees == 2">
                            <el-form-item class="textarea_input" style="width: 100%;" label="未收费原因"
                                prop="notChargeFeesReason">
                                <el-input type="textarea" v-model="ruleForm.notChargeFeesReason"
                                    placeholder="请输入未收费原因"></el-input>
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
                            <el-form-item label="行驶里程" prop="totalMileage">
                                <div :data-unit="'km'" class="departure_mileage">
                                    <el-input disabled v-model="ruleForm.totalMileage" placeholder="自动计算无需填写"></el-input>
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


                    <div class="rescue_vehicle_list">
                        <div style="display:flex;">
                            <div class="second_level_title card_title" style="width: 85px;">
                                清障记事
                            </div>
                            <div style="" class="btn_style" @click="getGenerateClearanceRecord">
                                点击生成
                            </div>
                            <div style="" class="btn_style" @click="addGenerateClearanceRecord">
                                新增
                            </div>
                        </div>


                        <el-table :data="clearChronicles" border>
                            <el-table-column prop="processTime" label="时间" width="200" align="center">
                                <template slot-scope="scope">
                                    <el-input placeholder="请输入" v-model="scope.row.processTime">
                                    </el-input>
                                </template>
                            </el-table-column>
                            <el-table-column prop="systemMsg" label="工作内容" align="center">
                                <template slot-scope="scope">
                                    <el-input placeholder="请输入" v-model="scope.row.systemMsg">
                                    </el-input>
                                </template>
                            </el-table-column>

                            <el-table-column prop="rescuedName" label="操作" width="106" align="center">
                                <template slot-scope="scope">
                                    <el-button v-if="scope.$index != 0"
                                        @click="delGenerateClearanceRecord(scope.row.judgeId)" type="text"
                                        size="small">删除</el-button>
                                </template>
                            </el-table-column>


                        </el-table>

                    </div>



                </div>



            </el-form>

            <div class="content_card" style=" display: flex;justify-content: center;padding: 25px 0;">
                <el-button @click="$router.go(-1)">关闭</el-button>
                <el-button type="primary" @click="submitForm('queryForm', 5)">提交审核</el-button>
                <el-button type="primary" @click="submitForm('queryForm')">暂存</el-button>
            </div>

        </div>
    </div>
</template>

<script>
import upload from "@/components/upload/upload";
import uploadPhotoVIdeo from "@/components/upload/uploadPhotoVIdeo";
import generateID from '@/utils/generateID'


import { updateData, changeReCord, generateClearanceRecord, getCostCount, getInfo } from "@/api/clearanceRescue/index.js";
import {

    getMainRoadInfoList,

} from "@/api/common.js";
export default {
    dicts: ['qzjy_base_price', 'qzjy_bjyc_type', 'qzjy_jyclx_type', 'qzjy_weather_type'],
    components: { upload, uploadPhotoVIdeo },
    watch: {

        // 'nodeList.0.optNotDrive': {
        //     handler(n) {
        //         console.log(n);
        //         this.$set(this.nodeList[0], 'optNotDrive', n);
        //     },
        //     immediate: true,

        // },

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
        },
        // 出车里程监听
        'ruleForm.departureMileage': {
            deep: true,
            handler: function (newV, oldV) {
                this.ruleForm.totalMileage = (this.ruleForm.collectionMileage ? Number(this.ruleForm.collectionMileage) : 0) - (newV ? Number(newV) : 0)
            }
        },

        // 收车里程监听
        'ruleForm.collectionMileage': {
            deep: true,
            handler: function (newV, oldV) {
                this.ruleForm.totalMileage = (newV ? Number(newV) : 0) - (this.ruleForm.departureMileage ? Number(this.ruleForm.departureMileage) : 0)
            }
        },

        // 结束里程监听
        'ruleForm.endMileage': {
            deep: true,
            handler: function (newV, oldV) {
                this.ruleForm.trailerMileage = (newV ? Number(newV) : 0) - (this.ruleForm.arrivedMileage ? Number(this.ruleForm.arrivedMileage) : 0)
                this.ruleForm.exceedingKm = this.ruleForm.trailerMileage - Number(this.dict.type.qzjy_base_price[0].value) > 0 ? this.ruleForm.trailerMileage - Number(this.dict.type.qzjy_base_price[0].value) : 0

            }
        },
        // 到达里程监听
        'ruleForm.arrivedMileage': {
            deep: true,
            // immediate: true,
            handler: function (newV, oldV) {
                this.ruleForm.trailerMileage = (this.ruleForm.endMileage ? Number(this.ruleForm.endMileage) : 0) - (newV ? Number(newV) : 0)
                this.ruleForm.exceedingKm = (this.ruleForm.trailerMileage - Number(this.dict.type.qzjy_base_price[0].value)) > 0 ? this.ruleForm.trailerMileage - Number(this.dict.type.qzjy_base_price[0].value) : 0
            }
        },

    },

    data() {
        return {
            // // 通过自定义属性绑定的伪类单位
            // unitKm: 'km',
            fileSrc: process.env.VUE_APP_BASE_API,
            isWatch: false,
            loading: false,
            // 流程图
            stepsActive: 1,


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
                    // 是否收取费用
                    isChargeFees: '2',

                    // 未收取费用原因
                    notChargeFeesReason: undefined,

                },
                // 收车节点
                {
                    remark: undefined,
                    rId: undefined,
                    rStatus: 4,
                },
            ],



            // 清障记事列表
            clearChronicles: [

            ],


            ruleForm: {
                // 被救援车辆信息
                rescueVehicleList: [
                    {
                        rescuedName: undefined,
                        rescuedPhone: undefined,
                        rescuedWreckerNumber: undefined,
                        vehicleType: undefined,
                        jycType: undefined,
                        weatherType: undefined,
                        baseCost: undefined,
                        changeAmountReason: undefined,
                        otherCost: 0,
                        totalCost: undefined,
                        oldBaseCost: '',
                        isShowReason: false,
                        tableId: Date.now(),
                    }
                ],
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
                // 超出里程
                exceedingKm: undefined,
                // 行驶里程
                totalMileage: undefined,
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


                // 被救援车辆费用总计
                qzfwf: undefined,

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
                isChargeFees: [{ required: true, message: "请输入", trigger: "blur" }],
                mendDataReason: [{ required: true, message: "请输入", trigger: "blur" }],
                totalMileage: [{ required: true, message: "请输入", trigger: "blur" }],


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

        })
    },

    methods: {

        // 转换类型
        conversionType(val, type) {

            let newVal = val


            if (typeof type == 'string') {
                newVal = String(val)
            }

            if (typeof type == 'number') {
                newVal = Number(val)
            }

            return val ? newVal : undefined

        },


        // 提交或暂存
        submitForm(formName, status = '') {

            this.$refs[formName].validate(async (valid) => {

                if (valid) {

                    if (this.nodeList[1].fileList.length <= 0) {
                        this.$message.warning('请上传到达现场照片')
                        return
                    }
                    if (this.nodeList[2].fileList.length <= 0) {
                        this.$message.warning('请上传作业现场照片')
                        return
                    }
                    if (this.nodeList[3].fileList.length <= 0) {
                        this.$message.warning('请上传结束现场照片')
                        return
                    }

                    let params = JSON.parse(JSON.stringify(this.ruleForm))

                    params.status = status

                    // 把清障记事列表字段删掉  清障记事用另一个接口修改的
                    delete params.clearanceRecordList

                    params.nodeList = this.nodeList.map(t => {
                        let obj = { ...t }
                        // 把用来做区分照片和视频的字段删掉 节点文件只有一个字段 通过type: 1-照片,2-视频去判断
                        delete obj.photoList
                        delete obj.videoList
                        obj.fileList.map(item => {
                            // 如果有这个字段就删掉  因为文件对象中的这个字段可能为 'success', 但是其只能传:0正常,1删除
                            item.status && delete item.status
                        })

                        // 返回处理的对象
                        return obj

                    })
                    params.isMendData = 0

                    // 处理救援车型 费用计算等
                    params.rescueVehicleList.map(t => {
                        if (t.jycType || t.weatherType || t.baseCost) {
                            let obj = {
                                jycType: t.jycType,
                                weatherType: t.weatherType,
                                baseCost: t.baseCost,
                                oldBaseCost: t.oldBaseCost,
                                // otherService: t.otherService,
                                otherCost: t.otherCost,
                                totalCost: t.totalCost,
                                changeAmountReason: t.changeAmountReason || '',
                            }
                            t.rescueCost = obj
                            // t.rescueCost.jycType = t.jycType
                            // t.rescueCost.weatherType = t.weatherType
                            // t.rescueCost.baseCost = t.baseCost
                            // t.rescueCost.oldBaseCost = t.oldBaseCost
                            // t.rescueCost.otherService = t.otherService
                            // t.rescueCost.totalCost = t.totalCost
                            // t.rescueCost.changeAmountReason = t.changeAmountReason || ''
                            delete t.jycType
                            delete t.weatherType
                            delete t.baseCost
                            delete t.oldBaseCost
                            delete t.otherService
                            delete t.totalCost
                            delete t.changeAmountReason
                            delete t.isShowReason
                            delete t.tableId
                            delete t.otherCost
                        }
                    })
                    // console.log(params);


                    let loading1 = updateData(params).then(res => {
                        if (res.code == 200) {
                            return false
                        }
                        return true

                    })

                    let loading2 = changeReCord(this.clearChronicles).then(res => {
                        if (res.code == 200) {
                            return false
                        }
                        return true

                    })

                    // console.log(loading1,loading2);

                    // 等两个请求完成才返回
                    Promise.all([loading1, loading2]).then(results => {
                        // console.log(results); //[false,false]
                        if (!results.includes(true)) { // 如果没有任何一个异步操作失败
                            this.$message.success('提交成功');
                            this.$router.go(-1);
                        }
                    });

                    // changeReCord(this.clearChronicles).then(res => {
                    //     if (res.code == 200) {
                    //         loading2 = false
                    //         // 等两个请求完成才退出当前页面
                    //         if (!loading1 && !loading2) {
                    //             this.$message.success('提交成功')
                    //             this.$router.go(-1)
                    //         }
                    //     }
                    // })
                }

            })

        },

        // 删除清障记事
        delGenerateClearanceRecord(id) {
            this.clearChronicles = this.clearChronicles.filter(t => t.judgeId != id)
        },

        // 添加清障记事
        addGenerateClearanceRecord() {

            let obj = {
                rId: this.ruleForm.id,
                judgeId: Date.now(),
                businessId: this.ruleForm.workNumber,
                processTime: undefined,
                systemMsg: undefined,
            }
            this.clearChronicles.push(obj)

        },
        // 生成清障记事
        async getGenerateClearanceRecord() {
            let { data } = await generateClearanceRecord(this.ruleForm.id)
            // 先把之前系统生成的过滤掉
            this.clearChronicles = this.clearChronicles.filter(t => !t.isSystemGenerated)
            data.map((t, i) => {
                // 加一个字段判断是否是系统生成的
                t.isSystemGenerated = true
                t.judgeId = Date.now() + i
                this.clearChronicles.push(t)
            })

        },

        // 被救援车辆信息表格-手动修改其他救援费用
        changeOtherCost(e, index) {
            let total = (e ? Number(e) : 0) + (this.ruleForm.rescueVehicleList[index].baseCost ? Number(this.ruleForm.rescueVehicleList[index].baseCost) : 0)
            this.$set(this.ruleForm.rescueVehicleList[index], 'totalCost', total);


            let num = 0
            this.ruleForm.rescueVehicleList.map(t => {
                num += (t.totalCost ? Number(t.totalCost) : 0)
            })
            this.$set(this.ruleForm, 'qzfwf', num);

        },

        // 被救援车辆信息表格-手动修改基本救援费用
        changeBaseCost(e, index) {
            let total = (e ? Number(e) : 0) + (this.ruleForm.rescueVehicleList[index].otherCost ? Number(this.ruleForm.rescueVehicleList[index].otherCost) : 0)
            this.$set(this.ruleForm.rescueVehicleList[index], 'totalCost', total);

            let num = 0
            this.ruleForm.rescueVehicleList.map(t => {
                num += (t.totalCost ? Number(t.totalCost) : 0)
            })
            this.$set(this.ruleForm, 'qzfwf', num);


            if (e == Number(this.ruleForm.rescueVehicleList[index].oldBaseCost)) {
                this.$set(this.ruleForm.rescueVehicleList[index], 'isShowReason', false);

                return
            }
            this.$set(this.ruleForm.rescueVehicleList[index], 'isShowReason', true);


        },

        // 被救援车辆信息表格-获取费用
        async getRescueCost(row, index) {
            if (!row.vehicleType) {
                this.$message.warning('请先选择被救援车类型')
                return
            }
            if (!row.jycType) {
                this.$message.warning('请先选择救援车类型')
                return
            }
            if (!row.weatherType) {
                this.$message.warning('请先选择天气类型')
                return
            }

            this.loading = true
            let params = {
                vehicleType: row.vehicleType,
                jycType: row.jycType,
                weatherType: row.weatherType,
                relationId: row.relationId
            }


            let { data } = await getCostCount(params)
            let total = (data ? Number(data) : 0) + (this.ruleForm.rescueVehicleList[index].otherCost ? Number(this.ruleForm.rescueVehicleList[index].otherCost) : 0)

            // this.ruleForm.rescueVehicleList[index].baseCost = data
            // 设置费用
            this.$set(this.ruleForm.rescueVehicleList[index], 'baseCost', data);
            this.$set(this.ruleForm.rescueVehicleList[index], 'oldBaseCost', data);
            this.$set(this.ruleForm.rescueVehicleList[index], 'isShowReason', false);
            this.$set(this.ruleForm.rescueVehicleList[index], 'totalCost', total);

            let num = 0
            this.ruleForm.rescueVehicleList.map(t => {
                num += (t.totalCost ? Number(t.totalCost) : 0)
            })
            this.$set(this.ruleForm, 'qzfwf', num);


            this.loading = false
        },

        // 删除被救援车辆信息
        delRescueVehicleList(id) {
            this.ruleForm.rescueVehicleList = this.ruleForm.rescueVehicleList.filter(t => t.tableId != id)
        },

        // 添加被救援车辆信息
        addRescueVehicleList() {
            let obj = {
                rescuedName: undefined,
                rescuedPhone: undefined,
                rescuedWreckerNumber: undefined,
                vehicleType: undefined,
                jycType: undefined,
                weatherType: undefined,
                baseCost: undefined,
                changeAmountReason: undefined,
                otherCost: 0,
                totalCost: undefined,
                oldBaseCost: '',
                isShowReason: false,
                tableId: Date.now(),
                relationId: this.ruleForm.id,
            }

            this.ruleForm.rescueVehicleList.push(obj)
        },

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
            this.nodeList.map((t, i) => {
                // 处理节点 照片和视频分类
                let nodeObj = this.ruleForm.nodeList.find(item => item.rStatus == t.rStatus)
                nodeObj = { ...t, ...nodeObj }
                nodeObj.photoList = nodeObj?.fileList?.filter(item => {
                    item.url = this.fileSrc + item.fileUrl
                    item.name = item.fileName
                    return item.type == 1
                })
                nodeObj.videoList = nodeObj?.fileList?.filter(item => {
                    item.url = this.fileSrc + item.fileUrl
                    item.name = item.fileName
                    return item.type == 2
                })

                nodeObj.rId = nodeObj.rId || this.ruleForm.id
                nodeObj.id = nodeObj.id || generateID()
                nodeObj.optNotDrive = (nodeObj.optNotDrive == 0 || nodeObj.optNotDrive == 1) ? String(nodeObj.optNotDrive) : ''

                // this.nodeList[i] = { ...this.nodeList[i], ...nodeObj }
                this.$set(this.nodeList, i, { ...this.nodeList[i], ...nodeObj })


            })
            // console.log(this.nodeList);

            this.stepsActive = Number(this.ruleForm.status)


            if (this.ruleForm.sectionId) {
                let e = this.ruleForm.sectionId
                this.directionList = this.roadList.filter((t) => t.id == e)[0]?.ldfxList;
            }

            // 默认的数据 因为有些数据没有填报时 会直接不返回那个字段 所以需要手动加上
            let obj = {
                rescuedName: undefined,
                rescuedPhone: undefined,
                rescuedWreckerNumber: undefined,
                vehicleType: undefined,
                jycType: undefined,
                weatherType: undefined,
                baseCost: undefined,
                changeAmountReason: undefined,
                totalCost: undefined,
                oldBaseCost: '',
                isShowReason: false,
                tableId: Date.now(),
                relationId: this.ruleForm.id,
                otherCost: 0,

            }

            // 被救援车辆信息
            if (this.ruleForm.rescueVehicleList) {

                this.ruleForm.rescueVehicleList.map((t, i) => {
                    let newObj = { ...t }
                    // 费用详情 拿出来 方便用
                    if (newObj.rescueCost) {
                        newObj = { ...newObj, ...newObj.rescueCost }
                    }
                    // 被救援车辆类型需要转成字符串 el下拉框才会识别
                    newObj.vehicleType = newObj.vehicleType ? String(newObj.vehicleType) : ''

                    newObj = { ...obj, ...newObj }


                    newObj.jycType = this.conversionType(newObj.jycType, 'string') || ''
                    newObj.weatherType = this.conversionType(newObj.weatherType, 'string') || ''

                    this.$set(this.ruleForm.rescueVehicleList, i, newObj);

                })

            } else {
                this.ruleForm.rescueVehicleList = [obj]
            }

            // 清障记事
            if (this.ruleForm.clearanceRecordList) {
                this.clearChronicles = this.ruleForm.clearanceRecordList.map((t, i) => {
                    // 加一个字段判断是否是系统生成的
                    t.isSystemGenerated = true
                    t.judgeId = Date.now() + i
                    return t
                })
            }


            // 被救援车辆费用-是否收费
            this.ruleForm.isChargeFees = this.conversionType(this.ruleForm.isChargeFees, 'string') || '2' //没有值时默认设置为 否

            // 事故类型
            this.ruleForm.clearanceType = this.conversionType(this.ruleForm.clearanceType, 'string')



            this.loading = false

        },
    },
};
</script>

<style lang="scss" scoped>
.el_item_line_height ::v-deep .el-form-item__label {
    line-height: 20px;
}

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

                &.second_level_title {
                    background-color: #fff;
                }
            }

            .steps_list {
                width: 90%;
                margin: 0 auto 15px;
            }

            .rescue_vehicle_list {

                padding: 0 25px 10px;

                .add_info_btn {
                    width: 45px;
                    height: 22px;
                    background: #FFFFFF;
                    border-radius: 2px 2px 2px 2px;
                    border: 1px solid #2F7EF5;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 400;
                    font-size: 14px;
                    color: #2F7EF5;
                    line-height: 22px;
                    text-align: center;
                    font-style: normal;
                    text-transform: none;
                    cursor: pointer;
                }

                .btn_style {
                    height: 34px;
                    line-height: 2;
                    padding: 0px 15px;
                    margin-right: 8px;
                    background: #FFFFFF;
                    border-radius: 2px 2px 2px 2px;
                    border: 1px solid #2F7EF5;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 400;
                    font-size: 14px;
                    color: #2F7EF5;
                    text-align: center;
                    font-style: normal;
                    text-transform: none;
                    cursor: pointer;
                }

                ::v-deep.star_required {
                    &::before {
                        content: " *";
                        display: inline-block;
                        color: red;
                    }
                }

            }



        }
    }
}
</style>