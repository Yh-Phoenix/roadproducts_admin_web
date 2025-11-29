<template>
    <div class="detailsPatrol" v-loading="loading">
        <section class="section_card">
            <div class="title">基本信息</div>

            <div class="base">

                <div class="order_base_info">
                    <div class="top_base">
                        <div class="order_type">{{ detailInfo.patrolType == '1' ? '机动' : detailInfo.patrolType == '2'
                            ?
                            '专项' : ''
                        }}</div>
                        <div class="order_num"> {{ detailInfo.patrolType == 1 ? '订单编号' : '工单编号' }}：{{
                            detailInfo.businessId }}
                        </div>
                        <div class="order_state">
                            <el-tag :color="statusColorArr[detailInfo.status]"
                                style="line-height: 28px; border: none;border-radius: 255px;" effect="dark">{{
                                    detailInfo.statusName
                                }}</el-tag>
                        </div>
                    </div>


                    <div class="info_item_list">
                        <div class="info_item ">
                            单位名称：{{ detailInfo.companyDesc }}
                        </div>
                        <div class="info_item ">
                            部门名称{{ detailInfo.orgDesc }}
                        </div>
                        <div class="info_item ">
                            创建人：{{ detailInfo.creatorName }}
                        </div>
                        <div class="info_item ">
                            签发人：{{ detailInfo.signer }}
                        </div>
                        <div class="info_item ">
                            签发时间：{{ detailInfo.qfrqTime }}
                        </div>
                        <div class="info_item ">
                            签发趟次：{{ detailInfo.signNum }} 次
                        </div>
                    </div>

                </div>

            </div>

            <div class="info_list" style="padding: 0 25px 15px;color: #666666;">


                <el-row style="margin-bottom: 15px;">
                    <el-col :span="4">
                        <span>巡查路线：</span>
                        <span style="color: black;">{{ detailInfo.patrolRoadName }}</span>
                    </el-col>
                    <el-col :span="4">
                        <span>巡查车辆：</span>
                        <span style="color: #2F7EF5; padding: 5px; background: #F2F2FD;border-radius: 2px 2px 2px 2px;">{{
                            detailInfo.patrolNub }}</span>

                    </el-col>
                    <el-col :span="4">
                        <span>巡查人员：</span>
                        <span style="color: black;">{{ detailInfo.patrolUserName }}</span>

                    </el-col>
                    <el-col :span="4">
                        <span>巡查时间：</span>
                        <span style="color: black;">{{ detailInfo.patrolDate }}</span>

                    </el-col>
                </el-row>

                <el-row style="margin-bottom: 15px;">
                    <el-col :span="4">
                        <span>路段总里程：</span>
                        <span style="color: black;">{{ detailInfo.roadTotalMileage }}</span>
                    </el-col>
                    <el-col :span="4">
                        <span>趟次名称：</span>
                        <span style="color: black;">{{ detailInfo.patrolTimesName }}</span>
                    </el-col>
                    <el-col :span="4" v-if="detailInfo.patrolType == 1">
                        <span>桩号：</span>
                        <span style="color: black;">{{ detailInfo.locationKm ? 'K' + detailInfo.locationKm : '-' }}{{
                            detailInfo.locationM ? '-' + detailInfo.locationM : '-' }}</span>
                    </el-col>
                </el-row>

                <el-row style="margin-bottom: 15px;">
                    <el-col :span="4">
                        <span>审核人员：</span>
                        <span style="color: black;">{{ detailInfo.approvalUserNames }}</span>
                    </el-col>
                </el-row>
                <el-row style="margin-bottom: 15px;" v-if="detailInfo.patrolType == 1">
                    <el-col :span="16">
                        <span>巡查事由：</span>
                        <span style="color: black;">{{ detailInfo.patrolReason || '' }}</span>
                    </el-col>
                </el-row>
                <el-row style="margin-bottom: 15px;">
                    <el-col :span="16">
                        <span>巡查注意事项：</span>
                        <span style="color: black;">{{ detailInfo.inspectionPrecautions || '' }}</span>
                    </el-col>
                </el-row>

            </div>

        </section>

        <section class="section_card">
            <div class="title">巡查情况</div>
            <div class="table_view" style="padding: 0 25px 25px; ">
                <el-table border stripe :data="[detailInfo]">
                    <el-table-column label="出车时间" prop="startTime" align="center" />
                    <el-table-column label="出车里程(km)" prop="startMileage" align="center" />
                    <el-table-column label="收车时间" prop="endTime" align="center" />
                    <el-table-column label="收车里程(km)" prop="endMileage" align="center" />
                    <el-table-column label="巡查里程(km)" prop="drivingMileage" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.endMileage - scope.row.startMileage > 0 ? (scope.row.endMileage -
                                scope.row.startMileage) : '' }}
                        </template>
                    </el-table-column>

                    <el-table-column label="车辆运行情况" prop="startTime" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.childList && scope.row.childList[0] && scope.row.childList[0].vehicleDesc }}
                        </template>
                    </el-table-column>

                    <el-table-column label="设备器材使用情况" prop="startTime" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.childList && scope.row.childList[0] && scope.row.childList[0].equipmentDesc }}
                        </template>
                    </el-table-column>

                    <el-table-column label="加油情况(L)" prop="startTime" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.childList && scope.row.childList[0] && scope.row.childList[0].refuelDesc }}
                        </template>
                    </el-table-column>
                    <el-table-column label="备注" prop="remark" align="center" />

                </el-table>
            </div>
        </section>

        <section class="section_card">
            <div class="title">流程进度</div>
            <div style="padding: 0 25px 25px">
                <div style="margin: 20px 0; display: flex;">
                    <div style="margin-right: 50px; display: flex;align-items: center;">
                        <svg style="margin-right: 8px;" t="1715412342089" class="icon" viewBox="0 0 1024 1024" version="1.1"
                            xmlns="http://www.w3.org/2000/svg" p-id="1858" width="14" height="14"
                            data-spm-anchor-id="a313x.search_index.0.i2.42e13a81vpWMTg">
                            <path
                                d="M1024 512C1024 229.230204 794.769796 0 512 0 229.230204 0 0 229.230204 0 512 0 794.769796 229.230204 1024 512 1024 794.769796 1024 1024 794.769796 1024 512ZM70.62069 512C70.62069 268.232934 268.232934 70.62069 512 70.62069 755.767066 70.62069 953.37931 268.232934 953.37931 512 953.37931 755.767066 755.767066 953.37931 512 953.37931 268.232934 953.37931 70.62069 755.767066 70.62069 512ZM512.015395 476.689655C521.717389 476.689655 529.655172 484.608406 529.655172 494.329432L529.655172 247.187809C529.655172 227.686435 513.846184 211.877464 494.344828 211.877464 474.843471 211.877464 459.034483 227.686435 459.034483 247.187809L459.034483 494.329432C459.034483 523.649148 482.752565 547.310345 512.015395 547.310345L759.157018 547.310345C778.658392 547.310345 794.467363 531.501356 794.467363 512 794.467363 492.498644 778.658392 476.689655 759.157018 476.689655L512.015395 476.689655Z"
                                fill="#2F7EF5" p-id="1859"></path>
                        </svg> 任务总耗时：{{ timeToMinutes(detailInfo.endTime, detailInfo.startTime) }}
                    </div>
                </div>
                <el-steps space="14%" :active="active">
                    <el-step v-for="(item, index) in stepList" :key="index" :title="item.title" :status="item.status">
                        <template slot="description">
                            <div>{{ item.time }}</div>
                        </template>
                    </el-step>
                </el-steps>
            </div>
        </section>

        <section class="section_card">
            <div class="title">巡查记事</div>
            <!-- 专项巡查 -->
            <div class="table_view" style="padding: 0 25px 25px; " v-if="detailInfo.patrolType == 2">
                <el-table v-if="!loading" border stripe :data="detailInfo.childList[0].nodeList">
                    <el-table-column width="200" label="发现时间" prop="time" align="center" />
                    <el-table-column width="200" label="专项巡查内容" prop="structureTypeDesc" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.eventType == 1 ? '事故' : scope.row.structureTypeDesc }}
                        </template>
                    </el-table-column>
                    <el-table-column label="巡查情况" prop="patrolAnomalyDesc" align="center" />

                    <el-table-column width="400" label="照片" prop="patrolDesc" align="center">
                        <template slot-scope="scope">
                            <el-image v-for="(item, index) in scope.row.fileList" :key="index"
                                style="width: 70px; height: 70px;margin: 0 8px;" :src="filePath + item.fileUrl"
                                :preview-src-list="[...(filePath + item.fileUrl)]">
                            </el-image>
                        </template>
                    </el-table-column>
                    <el-table-column width="200" label="备注" prop="remark" align="center" />


                </el-table>
            </div>

            <div class="table_view" style="padding: 0 25px 25px; " v-if="detailInfo.patrolType == 1">
                <el-table v-if="!loading" border stripe :data="jdNodeList">
                    <el-table-column width="200" label="时间" prop="time" align="center" />
                    <el-table-column label="工作内容" prop="text" align="left" />
                    <el-table-column width="400" label="照片" prop="patrolDesc" align="center">
                        <template slot-scope="scope">
                            <el-image v-for="(item, index) in scope.row.fileList" :key="index"
                                style="width: 70px; height: 70px;margin: 0 8px;" :src="filePath + item.fileUrl"
                                :preview-src-list="[...(filePath + item.fileUrl)]">
                            </el-image>
                        </template>
                    </el-table-column>

                </el-table>
            </div>
            <div v-if="detailInfo.childList && detailInfo.childList[0].nodeList" class="">
                <el-table row-height="80" :data="detailInfo.childList[0].nodeList" style="width: 96%; margin: 20px 30px">
                    <el-table-column label="巡查内容详情" align="center">
                        <el-table-column width="50px" prop="index" label="序号" align="center">
                        </el-table-column>
                        <el-table-column width="100px" prop="patrolTypeDesc" label="巡查内容" align="center">
                        </el-table-column>
                        <el-table-column width="150px" prop="time" label="时间" align="center">
                        </el-table-column>
                        <el-table-column prop="roadDesc" label="路段" align="center">
                        </el-table-column>
                        <!-- <el-table-column prop="roadDirectionDesc" label="路段方向" align="center"> -->
                        <el-table-column label="路段方向" align="center">
                            <template slot-scope="scope">
                                <div v-if="scope.row.locationType == 1 || scope.row.locationType == 4">
                                    {{ scope.row.roadDirectionDesc || '' }}
                                </div>
                                <div v-if="scope.row.locationType == 2 || scope.row.locationType == 3">
                                    {{ scope.row.subRoadDesc || '' }}
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column label="桩号" align="center">
                            <template slot-scope="scope">
                                <div v-if="scope.row.mileageLocationType == 0">
                                    {{ scope.row.rampCode || '' }}{{ scope.row.startZh || '' }}
                                </div>
                                <div v-else-if="scope.row.mileageLocationType == 1">
                                    <div>
                                        起点桩号:<span>{{ scope.row.rampCode || '' }}{{ scope.row.startZh || '' }}</span>
                                    </div>
                                    <div>
                                        终点桩号:<span>{{ scope.row.rampCode || '' }}{{ scope.row.endZh || '' }}</span>
                                    </div>
                                </div>

                                <div v-else-if="scope.row.mileageLocationType == 2">
                                    {{ scope.row.mileageDesc || '无桩号' }}
                                </div>


                            </template>
                        </el-table-column>
                        <!-- 具体情况 -->
                        <el-table-column label="情况说明" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.patrolDesc }}
                            </template>
                        </el-table-column>
                        <!-- <el-table-column label="处理结果" align="center">
              <template slot-scope="scope">
                <div class="over" :title="scope.row.processingResult">
                  <p @click="toDetailsView(scope.row.clearanceRescueId, true)" v-if="scope.row.clearanceRescueId"
                    style="color: #409eff;cursor: pointer;">调度任务跳转</p>
                  <p @click="toDetailsView(scope.row.roadClaimId)" v-if="scope.row.roadClaimId"
                    style="color: #409eff;cursor: pointer;">路赔跳转</p>
                  <p v-if="!scope.row.clearanceRescueId && !scope.row.roadClaimId">-</p>
                </div>
              </template>
            </el-table-column> -->

                        <el-table-column label="处理前照片" align="center">
                            <template slot-scope="scope">
                                <el-image v-for="(item, index) in scope.row.fileList.filter(t => t.remark == 'before')"
                                    :key="index" style="width: 70px; height: 70px;margin: 0 8px;"
                                    :src="filePath + item.fileUrl" :preview-src-list="[...(filePath + item.fileUrl)]">
                                </el-image>
                            </template>
                        </el-table-column>

                        <el-table-column label="处理后照片" align="center">
                            <template slot-scope="scope">
                                <el-image v-for="(item, index) in scope.row.fileList.filter(t => t.remark == 'after')"
                                    :key="index" style="width: 70px; height: 70px;margin: 0 8px;"
                                    :src="filePath + item.fileUrl" :preview-src-list="[...(filePath + item.fileUrl)]">
                                </el-image>
                            </template>
                        </el-table-column>
                        <el-table-column label="事故照片" align="center">
                            <template slot-scope="scope">
                                <el-image v-for="(item, index) in scope.row.accidentPhotoList" :key="index"
                                    style="width: 70px; height: 70px;margin: 0 8px;" :src="filePath + item.fileUrl"
                                    :preview-src-list="[...(filePath + item.fileUrl)]">
                                </el-image>
                            </template>
                        </el-table-column>

                        <!-- 对应小程序的异常说明 -->
                        <el-table-column label="异常说明" align="center">
                            <template slot-scope="scope">
                                <div class="over" :title="scope.row.patrolAnomalyDesc">
                                    {{ scope.row.patrolAnomalyDesc }}
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column label="调度任务工单号" align="center">
                            <template slot-scope="scope">
                                <div v-if="scope.row.clearanceRescueId" style="color:#1890ff;cursor: pointer;"
                                    @click="enterOrder(scope.row.clearanceRescueId)">{{ scope.row.clearanceRescueId }}</div>
                                <div v-else>-</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="配补偿工单号" align="center">
                            <template slot-scope="scope">
                                <div v-if="scope.row.roadClaimId" style="color:#1890ff;cursor: pointer;"
                                    @click="enterCompensation(scope.row.roadClaimId)">{{ scope.row.roadClaimId }}</div>
                                <div v-else>-</div>
                            </template>
                        </el-table-column>
                        <el-table-column label="告知书" align="center">
                            <template slot-scope="scope">
                                <div v-if="scope.row.gzsDocInfo" style="color:#1890ff;cursor: pointer;"
                                    @click="enterGzsPrint(scope.row.id)">查看</div>
                                <div v-else>-</div>
                            </template>
                        </el-table-column>
                    </el-table-column>
                </el-table>
            </div>
        </section>

        <section class="section_card" v-if="!loading && detailInfo.processList && detailInfo.processList.length > 0">
            <div class="title">审核记录</div>

            <el-row style="padding: 15px 35px;" v-for="item in detailInfo.processList">
                <el-col :span="4">
                    <span>时间：</span>
                    <span style="color: black;">{{ item.processTime }}</span>
                </el-col>
                <el-col :span="4">
                    <span>审核人员：</span>
                    <span style="color: black;">{{ item.userName }}</span>
                </el-col>
                <el-col :span="4">
                    <span>审核状态：</span>
                    <span style="color: black;">{{ item.processStatus }}</span>
                </el-col>
                <el-col :span="4">
                    <span>审核意见：</span>
                    <span style="color: black;">{{ item.systemMsg }}</span>
                </el-col>
            </el-row>
        </section>
        <!-- 补录审核 -->
        <div class="section_card"
            v-if="isAudit || (detailInfo.isMendData == 1 && detailInfo.mendDataReviewRecordList && detailInfo.mendDataReviewRecordList.length > 0)">
            <div class="title">补录审核</div>
            <div class="shenpi-item">
                <div>
                    <div style="display: flex; ">
                        <div style="margin-bottom:20px;">证明材料：</div>
                        <div class="fileName" v-for="(item, index) in detailInfo.mendDataAttachList" :key="index"
                            @click="openVisabled(item)">{{ item.fileName || '' }}</div>
                    </div>
                </div>
                <div style="padding:20px 20px 20px 0;"
                    v-if="detailInfo.mendDataReviewRecordList && detailInfo.mendDataReviewRecordList.length > 0">
                    <el-table border :data="detailInfo.mendDataReviewRecordList" style="width: 100%"
                        :header-cell-style="{ 'text-align': 'center' }">
                        <el-table-column prop="userName" label="审核人员" align="center" width="160">
                        </el-table-column>
                        <el-table-column prop="processStatus" label="审核状态" align="center" width="160">
                        </el-table-column>
                        <el-table-column prop="systemMsg" label="审核意见" width="450" align="left">
                        </el-table-column>
                        <el-table-column prop="processTime" label="审核时间" align="center">
                        </el-table-column>
                    </el-table>
                </div>
                <div v-if="isAudit && detailInfo.mendDataReviewStatus == 1">
                    审核结果：
                    <template>
                        <el-button style="margin-left:20px" size="small" v-for="(item, index) in startStatusList"
                            :key="index" @click="handleRecordType(item.type)"
                            :type="item.type == recordObj.mendDataReviewStatus ? 'primary' : ''">{{ item.title
                            }}</el-button>
                    </template>
                </div>

                <div style="margin-top:20px;display: flex;" v-if="isAudit && detailInfo.mendDataReviewStatus == 1">
                    <div style="flex-shrink: 0;margin-right: 20px;"> 审核意见：</div>
                    <el-input required type="textarea" :rows="2" placeholder="请输入内容"
                        v-model="recordObj.mendDataReviewComment">
                    </el-input>
                </div>
            </div>
        </div>
        <div v-if="edit">
            <div v-if="edit">
                审核结果
                <el-button style="margin-left: 20px" size="small" v-for="(item, index) in statusList" :key="index"
                    @click="handleType(item.type)" :type="item.type == param.status ? 'primary' : ''">{{ item.title
                    }}</el-button>
            </div>
            <div v-if="edit" style="margin-top: 20px; display: flex">
                <div style="flex-shrink: 0; margin-right: 20px">审核意见</div>
                <el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="param.spyj">
                </el-input>
            </div>
            <div v-if="info">
                {{ detailInfo.status < 4 ? "巡查结果：" : "审核结果：" }}{{ detailInfo.statusName }} </div>
                    <div v-if="info && detailInfo.status == 4" style="margin-top: 20px">
                        审核意见：{{ detailInfo.spyj }}
                    </div>
            </div>

            <div style="display: flex;justify-content: center;align-items: center;margin-top: 15px;">
                <el-button @click="handleAudit" type="primary" v-if="isAudit">审核</el-button>
                <el-button @click="setUp" type="primary" v-if="edit">提交</el-button>
                <el-button @click="$router.go(-1)">返回</el-button>
            </div>


            <!-- 展示印证材料 -->
            <el-dialog :visible.sync="Visible" width="70%" class="material">
                <div :style="{ height: '100%', overflow: 'auto' }">
                    <vue-office-docx id="print-hz" ref="wordContent"
                        v-if="['docx', 'doc'].includes(materialUrl.split('.')[1])" :src="materialUrl"
                        style="height: auto;" />
                    <vue-office-excel id="print-hz"
                        v-if="materialUrl.split('.')[1] == 'xlsx' || materialUrl.split('.')[1] == 'xls'" :src="materialUrl"
                        style="height: 100%;" />
                    <div v-if="['jpg', 'jpeg', 'png'].includes(materialUrl.split('.')[1])"
                        style="display: flex;justify-content: center;align-items: center;">
                        <el-image style="width: 400px; height: 400px;" :src="materialUrl" :preview-src-list="[materialUrl]">
                        </el-image>
                    </div>
                    <iframe :src="materialUrl" frameborder="0" style="width: 100%; height: 100%;"
                        v-if="materialUrl.split('.')[1] == 'pdf'"></iframe>
                </div>
            </el-dialog>
        </div>
</template>

<script>
import { gettReportRoadInfo, reqjt, auditRecord, returnXcFormOrder, returnXcFormClaim } from "@/api/roadSecurity/index.js";
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
export default {
    components: { VueOfficeDocx, VueOfficeExcel },
    data() {
        return {
            materialUrl: '',
            Visible: false,
            recordObj: {
                mendDataReviewStatus: null,
                mendDataReviewComment: null
            },
            startStatusList: [
                {
                    title: "通过",
                    type: 2,
                },
                {
                    title: "不通过",
                    type: 3,
                },
            ],
            isAudit: false,//附件审核
            filePath: process.env.VUE_APP_BASE_API,
            statusColorArr: ['#FFC656', '#2F7EF5', '#2F7EF5', '#E78911', '#33B388', '#EE2626', '#D0D0D0'],
            loading: false,
            detailInfo: {
                childList: [
                    {
                        nodeList: []
                    }
                ]
            },
            stepList: [
                {
                    title: "签发",
                    time: "",
                    status: "",
                },
                {
                    title: "开始",
                    time: "",
                    status: "",
                },
                {
                    title: "巡查中",
                    time: "",
                    status: "",
                },
                {
                    title: "结束",
                    time: "",
                    status: "",
                },
            ],
            active: null,
            jdNodeList: [],
            statusList: [
                {
                    title: "通过",
                    type: 4,
                },
                {
                    title: "不通过",
                    type: 5,
                },

            ],
            param: {
                status: 4,
                spyj: "",
            },
            edit: false,
            info: false,
        };
    },

    computed: {
        timeToMinutes() {
            return function (yjs, incomingCallDate) {
                if (!yjs || !incomingCallDate) return '-'
                let incomingCallDateStamp = new Date(incomingCallDate).getTime()
                let yjsStamp = new Date(yjs).getTime()
                return Math.floor((yjsStamp - incomingCallDateStamp) / 60 / 1000) > 0 ? Math.floor((yjsStamp - incomingCallDateStamp) / 60 / 1000) + '分钟' : '-'
            };

        }
    },

    mounted() {
        this.edit = this.$route.query.type == "edit" ? true : false;
        this.info = this.$route.query.type == "info" ? true : false;
        this.isAudit = this.$route.query.type == "audit" ? true : false;
        this.getData()
    },

    methods: {
        enterGzsPrint(id){
            this.$router.push({
                path: "roadSecurityGzsPrint",
                query: {
                id,
            },
      });
        },
        // 跳转调度任务
        enterOrder(id) {
            this.$router.push(`/orderList/datails?id=${id}&isParentId=true`)
        },
        enterCompensation(id) {
            this.$router.push(`/compensationManagement/details?id=${id}&type=info&from=JDXC`)
        },
        //附件审核
        handleAudit() {
            this.$confirm('确定要审核吗？', "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(async () => {
                if (!this.recordObj.mendDataReviewStatus) {
                    this.$message.warning('请选择审核结果')
                    return
                }
                const recordRes = await auditRecord({ id: this.detailInfo.id, ...this.recordObj })
                if (recordRes.code != 200) {
                    this.$message.error('审核失败')
                    return
                }
                this.$message.success('审核成功')
                this.$router.back()
            }).catch(() => { });
        },
        openVisabled(e) {
            this.materialUrl = this.imgUrl + e.fileUrl
            this.Visible = true
        },
        handleRecordType(type) {
            this.recordObj.mendDataReviewStatus = type
        },
        setUp() {
            let title = "";
            for (let i = 0; i < this.statusList.length; i++) {
                if (this.statusList[i].type == this.param.status) {
                    title = `确认${this.statusList[i].title}审核吗?`;
                    break;
                }
            }
            this.$confirm(title, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {
                    let obj = {
                        id: this.$route.query.id,
                        status: this.param.status,
                        spyj: this.param.spyj,
                    };
                    reqjt(obj).then((res) => {
                        let { code, msg } = res;
                        if (code == 200) {
                            this.$message({
                                message: msg,
                                type: "success",
                            });
                            this.$router.go(-1)
                        }
                    })
                })
        },

        handleType(type) {
            this.param.status = type;
        },

        // 设置机动巡查节点
        setNodeList() {
            let obj = this.detailInfo
            if (obj.qfrqTime) {
                let node = {
                    time: obj.qfrqTime,
                    text: '派发工单'
                }
                this.jdNodeList.push(node)
            }
            if (obj.startTime) {
                let node = {
                    time: obj.startTime,
                    text: '发车'
                }
                this.jdNodeList.push(node)
            }

            if (obj.ddTime) {
                let node = {
                    time: obj.ddTime,
                    text: '到达'
                }

                // obj?.childList[0]?.nodeList?.map(t => {
                //     if (t.fileList && t.fileList.length > 0) {
                //         node.fileList = t.fileList
                //     }
                // })

                this.jdNodeList.push(node)
            }

            if (obj.childList && obj.childList[0] && obj.childList[0].nodeList && obj.childList[0].nodeList.length > 0) {
                obj.childList[0].nodeList.map(t => {

                    if (t.eventType == 1 || t.eventType == 4) {

                        // 是否有创建调度任务
                        if (t.clearanceRescueId) {
                            let locationDesc = t.mileageLocationType == 0 ? 'K' + t.locationKm + '+' + t.locationM : t.mileageLocationType == 1 ? 'K' + t.locationKm + '+' + t.locationM + '-K' + t.endLocationKm + '+' + t.endLocationM : t.mileageDesc
                            let node = {
                                time: t.createTime,
                                text: `${t.roadDesc}${t.roadDirectionDesc}${locationDesc}发生${t.eventType == 1 ? '事故' : '需要救援事件'}，已创建调度任务，请前往补充完善。`
                            }
                            this.jdNodeList.push(node)

                        }

                        // 是否创建路赔工单
                        if (t.roadClaimId) {
                            let locationDesc = t.mileageLocationType == 0 ? 'K' + t.locationKm + '+' + t.locationM : t.mileageLocationType == 1 ? 'K' + t.locationKm + '+' + t.locationM + '-K' + t.endLocationKm + '+' + t.endLocationM : t.mileageDesc
                            let node = {
                                time: t.createTime,
                                text: `${t.roadDesc}${t.roadDirectionDesc}${locationDesc}发生路产损坏，已创建路产赔补偿工单，请前往补充完善。`

                            }
                            this.jdNodeList.push(node)
                        }

                    }

                    if (t.eventType == 3) {

                        let node = {
                            time: t.time,
                            text: `(${t.patrolTypeDesc})${t.patrolAnomalyDesc}`,
                            fileList: t.fileList
                        }
                        this.jdNodeList.push(node)
                    }
                })

            }

            if (obj.sgTime) {
                let node = {
                    time: obj.sgTime,
                    text: '发现事故,并做好安全措施',
                    fileList: []
                }

                // 拼接照片
                if (obj.scenePhotoList) {
                    node.fileList = node.fileList.concat(obj.scenePhotoList)
                }
                if (obj.safetyMeasuresPhotoList) {
                    node.fileList = node.fileList.concat(obj.safetyMeasuresPhotoList)
                }
                this.jdNodeList.push(node)
            }

            if (obj.endTime) {
                let node = {
                    time: obj.endTime,
                    text: '收车'
                }
                this.jdNodeList.push(node)
            }
            if (obj.jsTime) {
                let node = {
                    time: obj.jsTime,
                    text: '结束'
                }
                this.jdNodeList.push(node)
            }





        },


        async getData() {
            this.loading = true
            const orderId = this.$route.query.orderId
            const claimId = this.$route.query.claimId
            let { data } = orderId ? await returnXcFormOrder(orderId) : claimId ? await returnXcFormClaim(claimId) : await gettReportRoadInfo(this.$route.query.id);
            data.childList?.forEach((item) => {
                item.name = "状态";
            });

            data.childList?.[0].nodeList?.forEach((item, index) => {
                let locationDesc = item.mileageLocationType == 0 ? 'K' + item.locationKm + '+' + item.locationM : item.mileageLocationType == 1 ? 'K' + item.locationKm + '+' + item.locationM + '-K' + item.endLocationKm + '+' + item.endLocationM : item.mileageDesc


                // 具体情况
                item.patrolDesc = item.patrolDesc || '-'

                // 事故和故障只能用这个判断 eventType 1-事故 2-故障 5 3
                if (item.eventType == 1) {
                    item.patrolType = 5
                    item.patrolTypeDesc = '事故'
                    item.patrolDesc = `${item.roadDesc}${item.roadDirectionDesc}${locationDesc}处发生交通事故。`
                    // 备注(对应小程序的异常说明)
                    item.patrolAnomalyDesc = '-'
                }
                if (item.eventType == 4) {
                    item.patrolTypeDesc = '救援'
                    item.patrolDesc = `${item.roadDesc}${item.roadDirectionDesc}${locationDesc}处发生需要救援事件。`
                    // 备注(对应小程序的异常说明)
                    item.patrolAnomalyDesc = '-'
                }
                if (item.eventType == 2) {
                    item.patrolType = 3
                    item.patrolTypeDesc = '故障'
                    item.patrolDesc = `${item.roadDesc}${item.roadDirectionDesc}${locationDesc}处发生故障。`
                    item.patrolAnomalyDesc = '-'

                }
                item.index = index + 1;
                if (item.locationKm || item.locationM || item.endLocationKm || item.endLocationM) {
                    item.startZh = "K" + (item.locationKm || '0') + "+" + (item.locationM || '0');
                    item.endZh = "K" + (item.endLocationKm || '0') + "+" + (item.endLocationM || '0');
                }
            });
            this.detailInfo = data

            // 防止空值
            if (!this.detailInfo.childList || !this.detailInfo.childList[0] || !this.detailInfo.childList[0].nodeList) {
                this.detailInfo.childList[0].nodeList = []
            }

            if (this.detailInfo.patrolType == 1 || this.detailInfo.patrolType == 3) {
                // 拼接机动巡查节点
                this.setNodeList()
            }



            let sss = 0;
            if (this.detailInfo.transfer != null) {
                this.stepList.unshift({
                    title: "转单",
                    time: "",
                    status: "success",
                });
                sss++;
            }
            if (this.detailInfo.qfrqTime) {
                this.stepList[0 + sss].time = this.detailInfo.qfrqTime;
                this.stepList[0 + sss].status = "finish";
                this.active = 1;
            }

            if (this.detailInfo.startTime) {
                this.stepList[1 + sss].time = this.detailInfo.startTime;
                this.stepList[1 + sss].status = "finish";
                this.active = 2;
            }
            if (this.detailInfo.xczTime) {
                // 机动和调度巡查不需要展示巡查中时间
                if (this.detailInfo.patrolType != 1 && this.detailInfo.patrolType != 3) {
                    this.stepList[2 + sss].time = this.detailInfo.xczTime;
                }
                this.stepList[2 + sss].status = "finish";
                this.active = 3;
            }
            if (this.detailInfo.endTime) {
                this.stepList[3 + sss].time = this.detailInfo.endTime;
                this.stepList[3 + sss].status = "finish";
                this.active = 4;
            }

            this.loading = false

        }

    },
};
</script>


<style lang="scss" scoped>
.detailsPatrol {
    background-color: #f8f8f8;
    padding: 15px 25px;
    min-height: 100vh;
    font-size: 14px;

    .section_card {
        background-color: #fff;
        margin-bottom: 25px;

        .title {
            font-weight: bold;
            color: #000;
            margin-bottom: 10px;
            font-size: 14px;
            position: relative;
            padding: 5px 50px 5px 10px;
            background-color: #e1f1ff;
            border-radius: 0px 20px 255px 0px;
            display: inline-block;

            &::before {
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
                display: inline-block;
                content: "";
                width: 3px;
                height: 80%;
                background: #349dff;
            }
        }


    }

    .base {
        padding-left: 25px;
        padding-bottom: 25px;

        .order_base_info {
            padding-bottom: 10px;
            border-bottom: 1px solid #d8d8d8;
            color: #666666;

            .top_base {
                display: flex;
                align-items: center;

                .order_type {
                    width: 74px;
                    color: #FFDDB4;
                    font-weight: 600;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background-image: url('../../../assets/images/v1.6_home/clearType.png');
                    background-size: 100% 100%;
                    background-repeat: no-repeat;
                }

                .order_num {
                    font-weight: 800;
                    margin: 0 8px;
                }
            }

            .info_item_list {
                display: flex;
                align-items: center;
                margin-top: 10px;

                .info_item {
                    // border-right: 1px solid #676767;
                    padding-right: 20px;
                    margin-right: 20px;
                    position: relative;

                    &::after {
                        position: absolute;
                        content: '';
                        display: inline-block;
                        right: 0;
                        top: 55%;
                        height: 60%;
                        width: 1px;
                        transform: translateY(-50%);
                        background-color: #676767;

                    }


                    &:last-child {
                        &::after {
                            width: 0;
                        }
                    }
                }
            }


        }
    }

}

.shenpi-item {
    padding: 0 0 16px 44px;
}

::v-deep .el-textarea__inner {
    width: 584px;
}

.fileName {
    margin-left: 20px;
    color: #46a6ff;
    cursor: pointer;
}
</style>