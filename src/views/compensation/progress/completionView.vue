<!-- 办结进行中 -->
<template>
    <div class="completion_view" v-loading="loading">
        <div class="card">
            <p style="padding: 15px;">
                <span
                    style="background-color: #ffae00;color: #fff;border-radius: 50%;padding: 2px 8px;font-size: 14px;">!</span>
                注意：标红星的文书材料必须上传，否则审核可能不通过。
            </p>
        </div>

        <div class="card" v-if="ruleForm.isEscape != 1">
            <div class="title">赔偿方式</div>
            <el-form :model="ruleForm" label-width="150px" ref="ruleForm">
                <el-row>
                    <el-form-item label="赔偿方式" prop="">
                        <el-radio v-model="ruleForm.compensationMethod" label="1"  :disabled="ruleForm.remark == '其他'">缴费</el-radio>
                        <el-radio v-model="ruleForm.compensationMethod" label="2">自行恢复</el-radio>
                        <el-radio v-model="ruleForm.compensationMethod" label="3">缴费及自行恢复</el-radio>
                    </el-form-item>
                </el-row>
            </el-form>

        </div>

        <el-row v-if="ruleForm.compensationMethod == 3" style="display: flex;justify-content: center;">
            <el-col :span="6">
                <el-tabs class="compensation_method_tabs" v-model="ruleForm.compensationMethodChild"
                    @tab-click="handleClick">
                    <el-tab-pane :disabled="this.ruleForm.completeStatus == 2" label="缴费" name="1"></el-tab-pane>
                    <el-tab-pane label="自行恢复" name="2"></el-tab-pane>
                </el-tabs>
            </el-col>
        </el-row>

        <div class="card" v-if="ruleForm.compensationMethod == 3">
            <div class="title">路产损失清单</div>
            <el-row>
                <el-button style="margin: 0px 15px 15px" size="small" type="primary" @click="openLossesDialog">修改
                </el-button>
            </el-row>
            <div class="table_box" style="padding: 0 15px 15px;">
                <el-table show-summary :summary-method="getSummaries"
                    :data="ruleForm.isRecover == 0 ? ruleForm.paymentLosses : ruleForm.isRecover == 1 ? ruleForm.selfRecoverLosses : []"
                    border stripe>
                    <el-table-column width="50px" type="index" label="序号" align="center" />
                    <el-table-column width="300px" label="路产名称" align="center" prop="name" />
                    <el-table-column label="总数量" align="center" prop="count" />
                    <el-table-column label="单价(元)" align="center" prop="unitPrice" />
                    <el-table-column label="位置" align="center" prop="no" />
                    <el-table-column label="单位" align="center" prop="unit" />
                    <el-table-column label="恢复数量" align="center" prop="recoveryCount" />
                    <el-table-column label="小计（元）" align="center" prop="subtotal">
                        <template slot-scope="scope">
                            {{ Number(scope.row.recoveryCount) * Number(scope.row.unitPrice) }}
                        </template>

                    </el-table-column>
                    <el-table-column label="备注" align="center" prop="remark" />
                </el-table>
            </div>

            <!-- 清单修改 -->
            <el-dialog class="process_orders_dialog" title="路产损失清单" :visible.sync="lossesInfoListDialog" width="70%"
                :close-on-click-modal="false">
                <el-form v-if="lossesInfoListDialog" :model="lossesInfoListForm" label-width="120px"
                    ref="lossesInfoListForm" class="demo-ruleForm">
                    <el-row>
                        <el-button style="margin: 0px 15px 15px" size="small" type="primary" @click="addLosses">新增
                        </el-button>
                    </el-row>

                    <el-table :key="rendertable"
                        :data="ruleForm.isRecover == 0 ? lossesInfoListForm.paymentLosses : ruleForm.isRecover == 1 ? lossesInfoListForm.selfRecoverLosses : []"
                        border stripe>
                        <el-table-column width="50px" type="index" label="序号" align="center" />
                        <el-table-column width="300px" label="路产名称" align="center" prop="">
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" prop="name">
                                    <el-select clearable @change="lossesNameChange($event, scope.$index)"
                                        v-model="scope.row.name" placeholder="请选择">
                                        <el-option v-for="(item, index) in currentLossesInfoList"
                                            :key="item.id + Date.now()" :label="item.name" :value="item.name">
                                        </el-option>
                                    </el-select>

                                </el-form-item>
                            </template>
                        </el-table-column>
                        <el-table-column width="100px" label="总数量" align="center" prop="count" />
                        <el-table-column width="100px" label="单价(元)" align="center" prop="unitPrice" />
                        <el-table-column width="100px" label="位置" align="center" prop="no" />
                        <el-table-column width="100px" label="单位" align="center" prop="unit" />
                        <el-table-column width="150px" label="恢复数量" align="center" prop="recoveryCount">
                            <template slot-scope="scope">
                                <el-form-item label-width="0px">
                                    <el-input oninput="value=value.replace(/[^0-9]/g,'')"
                                        @input="changErecoveryCount($event, scope.row)" placeholder="请输入"
                                        v-model="scope.row.recoveryCount">
                                    </el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>
                        <el-table-column width="150px" label="小计（元）" align="center" prop="subtotal">
                            <template slot-scope="scope">
                                {{ Number(scope.row.recoveryCount) * Number(scope.row.unitPrice) }}
                            </template>
                        </el-table-column>
                        <el-table-column width="150px" label="备注" align="center" prop="remark" />
                        <el-table-column width="73px" label="操作" align="center" prop="">
                            <template slot-scope="scope">
                                <el-button size="small" type="text" @click="delLossesInfoList(scope.$index)">
                                    删除
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>

                    <table class="el_table" border>

                        <tr>
                            <td style="width: 50px;"></td>
                            <td class="center" style="width: 300px;">合计（元）</td>
                            <td style="width: 100px;"></td>
                            <td style="width: 100px;"></td>
                            <td style="width: 100px;"></td>
                            <td style="width: 100px;"></td>
                            <td style="width: 150px;"></td>
                            <td class="center" style="width: 150px;"> {{ totalCount }}</td>
                            <td style="width: 150px;"></td>
                            <td style="width: 73px;"></td>
                        </tr>

                    </table>

                </el-form>
                <div style="display: flex;justify-content: center;margin: 25px 0;">
                    <el-button @click="lossesInfoListDialog = false">返回</el-button>
                    <el-button type="primary" @click="submitlLossesInfoList">确定</el-button>
                </div>
            </el-dialog>

        </div>

        <div class="card">
            <div class="title">文书填报</div>

            <el-row>
                <el-button style="margin: 10px 25px" size="small" type="primary" @click="handleDownload">模板下载
                </el-button>
            </el-row>

            <el-row style="padding: 0 25px 25px;">
                <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize max-height="600"
                    :columns="columns" :data="currentDocList">

                    <template #label="{ row }">
                        <div class="doc_label">
                            <!-- 2024-11-15 自行恢复文书都改成非必填  ,'new_gzs'-->
                            <span
                                :class="{ 'required': ((ruleForm.compensationMethod != 2 && ruleForm.compensationMethodChild != 2) && !['lpqd', 'new_hftzd1','new_wts','new_sqjg','new_gzs'].includes(row.code)) || ((ruleForm.compensationMethod == 2 || (ruleForm.compensationMethod == 3  &&ruleForm.compensationMethodChild == 2))&&['new_hftzd', 'new_hftzd1'].includes(row.code)) }">{{
        row.label }}<span v-if="row.label1" style="color: red;">{{row.label1|| ''}}</span></span>
                        </div>
                    </template>

                    <template #fileList="{ row }">
                        <p v-for="p in row.fileList" :key="p.id"
                            style="display: flex;align-items: center;justify-content: center">
                            <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                @click="handlePreviewDoc(p)">{{ p.fileName }}</span>
                            <svg @click="_returnResDel(p, row.code)" style="cursor: pointer;" t="1712814361650"
                                class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                                p-id="2976" width="20" height="20">
                                <path
                                    d="M803.4 262.1H657.7v-62.4c0-11.6-9.3-20.9-20.9-20.9H387.1c-11.5 0-20.8 9.3-20.8 20.8V262H220.5c-11.5 0-20.8 9.3-20.8 20.8s9.3 20.8 20.8 20.8h20.8v499.7c0 23 18.6 41.6 41.6 41.6h455.4c23 0 41.6-18.6 41.7-41.6V303.8h23.4v0.1c11.5 0 20.9-9.3 20.9-20.9 0-11.5-9.3-20.9-20.9-20.9z m-395.5-41.6h208.2v41.6H407.9v-41.6zM741 345.4v437.2c0 11.5-9.3 20.8-20.8 20.9H303.8c-11.5 0-20.8-9.3-20.9-20.8V303.8H741v41.6z"
                                    fill="#888" p-id="2977"></path>
                                <path
                                    d="M636.9 439.1c11.5 0 20.8 9.3 20.8 20.8v223.8c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V460c0-11.5 9.3-20.9 20.8-20.9zM512 397.5c11.5 0 20.8 9.3 20.8 20.8v265.4c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V418.3c-0.1-11.5 9.3-20.8 20.8-20.8zM387.1 439.1c11.5 0 20.8 9.3 20.8 20.8v223.8c0 11.5-9.3 20.8-20.8 20.8s-20.8-9.3-20.8-20.8V460c0-11.5 9.3-20.9 20.8-20.9z"
                                    fill="#888" p-id="2978"></path>
                            </svg>
                        </p>
                    </template>

                    <template #state="{ row }">
                        <div v-if="!['lpqd'].includes(row.code)">
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </div>
                    </template>

                    <template #option="{ row }">
                        <el-row v-if="!['lpqd', 'new_hfzz','new_wts'].includes(row.code)">
                            <el-col :span="8">
                                <upload-file v-if="!loading" :keyId="row.code" :filesList="ruleForm.doc[row.code]"
                                    @returnRes="_returnRes" @returnResDel="_returnResDel"
                                    :objParams="{ replaceBtn: true, hideList: true, atmAcceptsList: ['pdf', 'PDF', 'jpg', 'JPG', 'jpeg', 'JPEG', 'png', 'PNG'] }">
                                    <span style="color: #087cd4;">上传附件</span>
                                </upload-file>
                            </el-col>

                            <el-col :span="8">
                                <span style="color: #087cd4;cursor: pointer;" @click="openDialog(row)">在线编辑</span>
                            </el-col>

                            <el-col :span="8">
                                <span @click="downloadDoc(row.code, row.label)"
                                    style="color: #087cd4;cursor: pointer;">文书下载</span>
                            </el-col>

                        </el-row>


                        <!-- 路赔清单的操作按钮 -->
                        <el-row v-else-if="row.code == 'lpqd'">
                            <el-col :span="8">
                                <span style="color: #b3b3b3;float: left;">上传附件</span>
                            </el-col>

                            <el-col :span="8">
                                <span style="color: #b3b3b3;">在线编辑</span>
                            </el-col>

                            <el-col :span="8">
                                <span style="color: #087cd4;cursor: pointer;" @click="handleDC">文书下载</span>
                            </el-col>

                        </el-row>

                        <!-- 自行恢复资质的操作按钮 -->
                        <el-row v-else-if="row.code == 'new_hfzz'">
                            <el-col :span="8">
                                <upload-file v-if="!loading" :keyId="row.code" :filesList="ruleForm.doc[row.code]"
                                    @returnRes="_returnRes" @returnResDel="_returnResDel"
                                    :objParams="{ replaceBtn: true, hideList: true }">
                                    <span style="color: #087cd4;">上传附件</span>
                                </upload-file>
                            </el-col>

                            <el-col :span="8">
                                <span style="color: #b3b3b3;">在线编辑</span>
                            </el-col>

                            <el-col :span="8">
                                <span style="color: #b3b3b3;">文书下载</span>
                            </el-col>

                        </el-row>

                        <!-- 委托书 -->
                        <el-row v-else-if="row.code == 'new_wts'">
                            <el-col :span="8">
                                <upload-file v-if="!loading" :keyId="row.code" :filesList="ruleForm.doc[row.code]"
                                    @returnRes="_returnRes" @returnResDel="_returnResDel"
                                    :objParams="{ replaceBtn: true, hideList: true }">
                                    <span style="color: #087cd4;">上传附件</span>
                                </upload-file>
                            </el-col>

                            <el-col :span="8">
                                <span style="color: #b3b3b3;">在线编辑</span>
                            </el-col>

                            <el-col :span="8">
                                <span style="color: #b3b3b3;">文书下载</span>
                            </el-col>

                        </el-row>

                    </template>

                </vxe-grid>
            </el-row>

        </div>

        <div style="display: flex;justify-content: center;margin: 25px 00;">
            <el-button @click="$router.go(-1)">返回</el-button>
            <el-button type="primary" @click="submitFn('0')">保存</el-button>
            <el-button type="primary" @click="submitFn('1')">提交审核</el-button>
        </div>

        <el-dialog :title="fileObj.name" :visible.sync="perviewFile" width="50vw">
            <div style="text-align: center;margin-bottom: 10px;">
                <el-button type="primary" @click="downloadFn">
                    下载
                </el-button>
                <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
                    打印
                </el-button>
                <el-button type="primary" v-else v-print="print">
                    打印
                </el-button>
                <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
                    v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
                <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
                        class="el-icon-arrow-right el-icon--right"></i></el-button>
                <el-button type="primary" @click.stop="clock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
                    顺时针</el-button>
                <el-button type="primary" @click.stop="counterClock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
                    逆时针</el-button>
                <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
                <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button>
                <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum }} / {{
        pageTotalNum }}
                </div>
            </div>
            <div :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleScroll" ref="scrollContainer">
                <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
                    :src="fileUrl" style="height: auto;" />
                <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                    style="height: 100%;" />
                <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" :page="pageNum"
                    @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="fileUrl"
                    :style="{ transform: `scale(${pdfscale})` }">
                </pdf>
                <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                    style="display: flex;justify-content: center;align-items: center;">
                    <el-image style="width: 400px; height: 400px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                    </el-image>
                </div>
            </div>
        </el-dialog>


        <el-dialog class="process_orders_dialog" :title="title" :visible.sync="dialogVisible" width="70%"
            :close-on-click-modal="false">
            <component :compensationMethod="ruleForm.compensationMethod" :isEscape="ruleForm.isEscape" :show="dialogVisible" @close="closeDialog"
                :deptId="currentCompanyId" :is="isComp"></component>
        </el-dialog>




    </div>
</template>

<script>
import { submitDoc } from '@/api/compensation/fileUpload';
import { detailTReportClaimInfo } from '@/api/roadProducts/tReportAccidentInfo';
import { getAllDocData } from "@/api/roadProducts/tReportClaimInfo";
import { getToken } from "@/utils/auth";
import axios from "axios";
import { downloadGet } from "@/utils/request";
import { uuid, deepClone } from '@/utils/utils'

//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'
import upload from "@/components/upload/upload";
import UploadFile from "@/components/upload/uploadFile";
const newKyjl = () => import("../components/fileUploadComp/kybg.vue");
const newKyjl1 = () => import("../components/fileUploadComp/kybg1.vue");
const newPcxy = () => import("../components/fileUploadComp/pcxy.vue");
const newPcxy1 = () => import("../components/fileUploadComp/pcxy1.vue");
const newTzs = () => import("../components/fileUploadComp/tzs.vue");
const newZfyj = () => import("../components/fileUploadComp/zfyj.vue");
const newXczp = () => import("../components/fileUploadComp/zp.vue");
const newHftzd = () => import("../components/fileUploadComp/hftzd.vue");
const newHftzd1 = () => import("../components/fileUploadComp/hftzd1.vue");
const newHfsqs = () => import("../components/fileUploadComp/hfsqs.vue");
const newTyjl = () => import("../components/fileUploadComp/tyjl.vue");
const newSqjg = () => import("../components/fileUploadComp/sqjg.vue")
const newGzs = () =>import("../components/fileUploadComp/gzs.vue")
export default {
    components: { newTyjl, newHfsqs, newHftzd, newHftzd1, newKyjl, newKyjl1, newPcxy, newPcxy1, newTzs, newZfyj, newXczp,newSqjg,newGzs, VueOfficeDocx, VueOfficeExcel, pdf, UploadFile, upload },
    data() {
        return {
            // 是否保存数据 用于切换路赔方式后点在线编辑是否先保存数据
            isSubmitDoc: false,
            totalCount: 0,
            currentLossesInfoList: [],
            lossesInfoListForm: {
                paymentLosses: [],
                selfRecoverLosses: [],
            },
            // 路产损失清单弹窗
            lossesInfoListDialog: false,
            // 在线编辑用来展示的组件
            isComp: '',
            title: "",
            dialogVisible: false,
            // 当前工单的公司id
            currentCompanyId: undefined,
            ruleForm: {
                doc: {
                    new_kyjl: [],
                    new_kyjl1: [],
                    new_zfyj: [],
                    new_xczp: [],
                    new_tzs: [],
                    new_pcxy: [],
                    new_pcxy1: [],
                    new_hftzd: [],
                    new_hftzd1: [],
                    new_hfsqs: [],
                    new_hfzz: [],
                    new_wts: [],
                }
            },
            loading: true,

            columns: [
                { type: "seq", title: "序号", align: "center", width: 60 },
                {
                    title: "文书标题",
                    // field: "label",
                    slots: { default: "label" },
                    align: "center",
                },
                {
                    title: "附件",
                    slots: { default: "fileList" },
                    align: "center",
                },
                {
                    title: "状态",
                    slots: { default: "state" },
                    align: "center",
                    width: 100
                },

                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 250

                },
            ],


            // 缴费文书列表
            documentList: [
                {
                    code: "new_kyjl",
                    label: "高速公路路产赔（补）偿事件现场勘查记录",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                    // 缴费及自行恢复-缴费
                    compensationMethodChild: 1,
                },
                {
                    code: "new_kyjl1",
                    label: "高速公路路产赔（补）偿事件现场勘查记录",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                    // 缴费及自行恢复-自行恢复
                    compensationMethodChild: 2,
                },
                {
                    code: "new_zfyj",
                    label: "赔偿义务人身份证及车辆证件照片(营业执照)",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                },
                {
                    code: "new_tyjl",
                    label: "高速公路路产损坏逃逸事件调查记录",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: false,
                    // 是否逃逸
                    isEscape: true,
                },
                {
                    code: "new_xczp",
                    label: "高速公路事件现场照片",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                },
                {
                    code: "new_tzs",
                    label: "高速公路路产赔（补）偿通知书",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                },
                {
                    code: "new_pcxy",
                    label: "高速公路路产赔偿协议",
                    label1:"(请上传照片格式附件)",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                    compensationMethodChild: 1,
                },
                {
                    code: "new_pcxy1",
                    label: "高速公路路产赔偿协议",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                    // 缴费及自行恢复-自行恢复
                    compensationMethodChild: 2
                },
                {
                    code: "new_sqjg",
                    label: "司机自述",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                },
                {
                    code: "new_gzs",
                    label: "告知书",
                    label1:false,
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                },
                // {
                //     code: "new_hftzd",
                //     label: "高速公路恢复通知单",
                //     state: 0,
                //     // 是否缴费
                //     isRecover: true,
                //     // 是否是自行恢复
                //     isRecovery: true,
                //     // 是否逃逸
                //     isEscape: true,
                //     compensationMethodChild: 1,
                // },
                // {
                //     code: "new_hftzd1",
                //     label: "高速公路恢复通知单",
                //     state: 0,
                //     // 是否缴费
                //     isRecover: true,
                //     // 是否是自行恢复
                //     isRecovery: true,
                //     // 是否逃逸
                //     isEscape: true,
                //     // 缴费及自行恢复-自行恢复
                //     compensationMethodChild: 2
                // },
                {
                    code: "new_hfsqs",
                    label: "自行恢复高速公路路产申请书",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                },
                {
                    code: "new_wts",
                    label: "委托书",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                    // 缴费及自行恢复-缴费
                    compensationMethodChild: 1,
                },
                {
                    code: "lpqd",
                    label: "路赔清单",
                    state: 1,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                },
                {
                    code: "new_hfzz",
                    label: "自行恢复资质上传",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                },

            ],

            // 下载文件对象
            fileObj: {
                id: null,
                name: null
            },
            print: {
                id: 'print-hz'
            },
            fileUrl: '',
            pdfscale: 1,
            pageNum: 1,
            pageTotalNum: 1,
            pageRotate: 0,
            perviewFile: false,

            rendertable: true,
        };
    },
    watch: {
        'ruleForm.compensationMethod': {
            deep: true,
            handler(newValue, oldValue) {
                // 由于isRecover字段已经删掉了  需要根据新增的compensationMethod(赔偿方式)去加一个isRecover
                let currentiIsRecover = '0'
                switch (newValue) {
                    case '1':
                        currentiIsRecover = '0'
                        break;
                    case '2':
                        currentiIsRecover = '1'
                        break;
                    case '3':
                        // 缴费及自行恢复-缴费
                        if (this.ruleForm.compensationMethodChild == 1) {
                            currentiIsRecover = '0'
                        } else if (this.ruleForm.compensationMethodChild == 2) {
                            // 缴费及自行恢复-自行恢复
                            currentiIsRecover = '1'
                        }

                        break;

                    default:
                        break;
                }

                this.isSubmitDoc = true
                this.$set(this.ruleForm, 'isRecover', currentiIsRecover)

                this.setLossesInfoList()


            },
        },


    },


    computed: {

        // currentLossesInfoList() {
        //     let arr = []
        //     if (this.ruleForm.lossesInfoList && this.ruleForm.lossesInfoList.length > 0) {
        //         this.ruleForm.lossesInfoList.map(t => {
        //             // 在缴费阶段  要把自行恢复的路产数量给减掉
        //             if (this.ruleForm.isRecover == 0) {
        //                 this.ruleForm.selfRecoverLosses?.map(item => {
        //                     if (item.name == t.name) {
        //                         t.count = t.count - item.count
        //                     }
        //                 })
        //             } else if (this.ruleForm.isRecover == 1) {
        //                 // 在自行恢复阶段  要把缴费的路产数量给减掉
        //                 this.ruleForm.paymentLosses?.map(item => {
        //                     if (item.name == t.name) {
        //                         t.count = t.count - item.count
        //                     }
        //                 })

        //             }

        //             //如果数量小于0 就不用显示
        //             if (t.count <= 0) {
        //                 return
        //             }

        //             t.id = Math.random() * 1000 + Date.now()
        //             arr.push(t)
        //         })


        //     }

        //     return arr

        // },

        currentTabelData() {
            let arr = []
            if (this.ruleForm.isRecover == 0) {
                arr = this.ruleForm.paymentLosses || []
            } else if (this.ruleForm.isRecover == 1) {
                arr = this.ruleForm.selfRecoverLosses || []
            }
            return arr
        },

        currentDocList() {
            let arr = this.documentList
            // 新加了一种 赔付方式-缴费及自行恢复
            if (this.ruleForm.isRecover == 0) {
                arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.isRecover)
            }
            if (this.ruleForm.isRecover == 1) {
                arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.isRecovery)
            }
            if (this.ruleForm.isEscape == 1) {
                arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.isEscape)
            }

            if (this.ruleForm.compensationMethod == 3) {

                // 缴费及自行恢复-缴费
                if (this.ruleForm.compensationMethodChild == 1) {
                    arr = this.documentList.filter(t => t.compensationMethodChild != 2 && t.isRecover)
                }

                // 缴费及自行恢复-自行恢复
                if (this.ruleForm.compensationMethodChild == 2) {
                    arr = this.documentList.filter(t => t.compensationMethodChild != 1 && t.isRecovery)
                }

            }

            return arr
        },
    },
    mounted() {
        this.getData()
    },

    methods: {

        // 设置下拉框所绑定的数据
        setLossesInfoList() {

            // 如果不是缴费及自行恢复 不需要走下面
            if (this.ruleForm.compensationMethod != 3) {
                return
            }

            if (this.ruleForm.lossesInfoList && this.ruleForm.lossesInfoList.length > 0) {
                this.currentLossesInfoList = []
                // console.log('ruleForm=>', this.ruleForm.lossesInfoList);

                let lossesInfoList = deepClone(this.ruleForm.lossesInfoList)

                this.currentLossesInfoList = lossesInfoList.map(t => {
                    // 在缴费阶段  要把自行恢复的路产数量给减掉
                    if (this.ruleForm.isRecover == 0) {
                        this.ruleForm.selfRecoverLosses?.map(item => {
                            if (item.name == t.name) {
                                t.count = Number(t.count) - Number(item.recoveryCount)
                            }
                        })
                    } else if (this.ruleForm.isRecover == 1) {
                        // 在自行恢复阶段  要把缴费的路产数量给减掉
                        this.ruleForm.paymentLosses?.map(item => {

                            if (item.name == t.name) {
                                t.count = Number(t.count) - Number(item.recoveryCount)
                            }
                        })

                    }

                    //如果数量小于0 就不用显示
                    if (t.count <= 0) {

                        return
                    }

                    // t.id = Math.random() * 1000 + Date.now()
                    // this.currentLossesInfoList.push({ ...t })
                    t.id = uuid()

                    // 深拷贝
                    const clonedObj = deepClone(t);
                    return clonedObj

                }).filter(t => t)



            }
        },

        changErecoveryCount(e, row) {


            // 最大恢复数量
            let obj = deepClone(this.currentLossesInfoList.find(t => t.name == row.name))


            if (Number(obj.count) < Number(e)) {
                this.$set(row, 'recoveryCount', obj.count)
                this.$message.warning('当前路产恢复数量不能大于' + obj.count)
            }
            this.totalCount = 0
            if (this.ruleForm.isRecover == 0) {
                this.lossesInfoListForm.paymentLosses.map(t => {
                    this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)

                })
            } else if (this.ruleForm.isRecover == 1) {
                this.lossesInfoListForm.selfRecoverLosses.map(t => {
                    this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)

                })
            }



            this.rendertable = !this.rendertable   //更新key的值



        },

        openLossesDialog() {
            this.lossesInfoListDialog = true
            let arr1 = []
            let arr2 = []
            arr1 = this.ruleForm.paymentLosses?.map(t => {
                t.id = Math.random() * 1000 + Date.now()
                return t
            })
            arr2 = this.ruleForm.selfRecoverLosses?.map(t => {
                t.id = Math.random() * 1000 + Date.now()
                return t
            })

            this.lossesInfoListForm.paymentLosses = arr1 && arr1.length > 0 ? JSON.parse(JSON.stringify(arr1)) : []
            this.lossesInfoListForm.selfRecoverLosses = arr2 && arr2.length > 0 ? JSON.parse(JSON.stringify(arr2)) : []
            // 更新费用
            this.totalCount = 0
            if (this.ruleForm.isRecover == 0) {
                this.lossesInfoListForm.paymentLosses.map(t => {
                    this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
                })
            } else if (this.ruleForm.isRecover == 1) {
                this.lossesInfoListForm.selfRecoverLosses.map(t => {
                    this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
                })
            }

        },

        // 选择路产名称
        lossesNameChange(e, index) {

            let obj = deepClone(this.currentLossesInfoList.find(t => t.name == e))

            // 恢复数量默认为最大数量
            obj.recoveryCount = obj.count
            // this.$set(obj,'recoveryCount',obj.count)

            if (this.ruleForm.isRecover == 0) {
                // this.lossesInfoListForm.paymentLosses[index] = obj
                this.$set(this.lossesInfoListForm.paymentLosses, index, obj)
            } else if (this.ruleForm.isRecover == 1) {
                // this.lossesInfoListForm.selfRecoverLosses[index] = obj
                this.$set(this.lossesInfoListForm.selfRecoverLosses, index, obj)

            }
            // 更新费用
            this.totalCount = 0
            if (this.ruleForm.isRecover == 0) {
                this.lossesInfoListForm.paymentLosses.map(t => {
                    this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
                })
            } else if (this.ruleForm.isRecover == 1) {
                this.lossesInfoListForm.selfRecoverLosses.map(t => {
                    this.totalCount += Number(t.recoveryCount) * Number(t.unitPrice)
                })
            }
            this.rendertable = !this.rendertable   //更新key的值



        },
        delLossesInfoList(index) {
            if (this.ruleForm.isRecover == 0) {
                this.lossesInfoListForm.paymentLosses = this.lossesInfoListForm.paymentLosses.filter((t, i) => index != i)
            } else if (this.ruleForm.isRecover == 1) {
                this.lossesInfoListForm.selfRecoverLosses = this.lossesInfoListForm.selfRecoverLosses.filter((t, i) => index != i)
            }
        },
        addLosses() {
            let obj = {
                id: uuid(),
                name: '',
                count: 0,
                recoveryCount: 0,
                number: null,
                no: null,
                remark: '',
                subtotal: 0,
                unit: '',
                unitPrice: 0,
            }
            if (this.ruleForm.isRecover == 0) {
                this.lossesInfoListForm.paymentLosses = this.lossesInfoListForm.paymentLosses || []
                this.lossesInfoListForm.paymentLosses.push(obj)
            } else if (this.ruleForm.isRecover == 1) {

                this.lossesInfoListForm.selfRecoverLosses = this.lossesInfoListForm.selfRecoverLosses || []
                this.lossesInfoListForm.selfRecoverLosses.push(obj)
            }

        },

        // 导航栏改变
        handleClick(tab, e) {
            this.ruleForm.compensationMethodChild = tab.name
            let currentiIsRecover = '0'
            // 缴费及自行恢复-缴费
            if (tab.name == 1) {
                currentiIsRecover = '0'
            } else if (tab.name == 2) {
                // 缴费及自行恢复-自行恢复
                currentiIsRecover = '1'
            }

            this.$set(this.ruleForm, 'isRecover', currentiIsRecover)
            this.setLossesInfoList()
        },

        // 验证提交
        verifySub() {
            let flag = true
            // 非必填的文书
            // let arr = ['new_hftzd', 'new_hftzd1','new_wts']
            let arr = ['new_wts']
            this.currentDocList.map(t => {
                if (t.state == 0 && !arr.includes(t.code)) {
                    flag = false
                }
            })

            return flag
        },

        // 提交路产损失清单
        async submitlLossesInfoList() {


            let arr = this.ruleForm.isRecover == 0 ? this.lossesInfoListForm.paymentLosses : this.ruleForm.isRecover == 1 ? this.lossesInfoListForm.selfRecoverLosses : []

            let flag = false
            // 如果有未填的恢复数量  需要提示
            arr?.map(t => {
                if (t.recoveryCount == '') {
                    flag = true
                }
            })

            if (flag) {
                this.$message.warning('请输入恢复数量')
                return
            }

            let params = {
                id: this.ruleForm.id,
                type: 1,
                paymentLosses: this.lossesInfoListForm.paymentLosses,
                selfRecoverLosses: this.lossesInfoListForm.selfRecoverLosses,
                compensationMethod: this.ruleForm.compensationMethod,
                compensationMethodChild: this.ruleForm.compensationMethodChild,
                status: 0,
                // claimAmount: this.totalCount
            }
            // 缴费时才传费用
            if(this.ruleForm.compensationMethod == 3 && this.ruleForm.compensationMethodChild ==1){
                params.claimAmount = this.totalCount
            }
            submitDoc(params).then(res => {
                if (res.code == 200) {
                    this.$message.success('提交成功')
                    this.getData()
                    this.lossesInfoListDialog = false
                } else {
                    this.$message.error('提交失败');
                }
            })
        },

        // 提交
        async submitFn(status = undefined) {
                        // 配补偿协议附件必传
            if((this.ruleForm.compensationMethod != 2 && this.ruleForm.compensationMethodChild != 2 && status == 1 && (!this.ruleForm.doc.new_pcxy || this.ruleForm.doc.new_pcxy.length == 0)) && this.ruleForm.isEscape !=1){
                this.$message.warning('请上传配补偿协议附件')
                return
            }
            // <!-- 2024-11-15 自行恢复文书都改成非必填 -->
            // if (this.ruleForm.compensationMethod != 2 && this.ruleForm.compensationMethodChild != 2 && status == 1 && !this.verifySub()) {
            //     this.$message.warning('请将文书填报完毕')
            //     return
            // }
            // 如果没上传恢复通知单 就不需要验收 
            // let isAcceptance = undefined
            // if (status == 1) {
            //     this.currentDocList.map(t => {
            //         if (["new_hftzd", "new_hftzd1"].includes(t.code)) {
            //             isAcceptance = t.state
            //         }
            //     })
            // }


            this.loading = true
            let parmas = JSON.parse(JSON.stringify(this.ruleForm))
            parmas = {
                id: this.ruleForm.id,
                // 1-路赔办结、2-路赔缴费、3-路赔验收
                type: 1,
                doc: this.ruleForm.doc,
                compensationMethod: this.ruleForm.compensationMethod,
                compensationMethodChild: this.ruleForm.compensationMethodChild,
                // isAcceptance 0-不需要验收 1-需要验收
                // isAcceptance,
                status,
            }
            submitDoc(parmas).then(res => {
                this.loading = false
                if (res.code == 200) {
                    this.$message.success('提交成功')
                    // this.getData()
                    this.$router.go(-1)
                } else {
                    this.$message.error('提交失败');
                }
            }).catch(() => {
                this.loading = false 
            })
        },

        // 关闭在线编辑弹窗
        closeDialog() {
            this.dialogVisible = false
            // 关闭弹窗后需要再次调用文书所填报的数据接口  避免已经填报了 但是状态为 非填
            this.getDocData()
        },
        // 在线编辑函数
        async openDialog({ code, label }) {
            if (this.isSubmitDoc) {
                this.loading = true
                // 调在线编辑之前  要根据现在选择的赔偿方式去判断是否先保存数据
                let params = {
                    id: this.ruleForm.id,
                    type: 1,
                    compensationMethod: this.ruleForm.compensationMethod,
                    compensationMethodChild: this.ruleForm.compensationMethodChild,
                    status: 0,
                }
                submitDoc(params).then(res => {
                    if (res.code == 200) {
                        this.title = label;
                        this.isComp = code.replace('_', '-');
                        this.dialogVisible = true;
                        this.loading = false
                        this.isSubmitDoc = false
                    }
                }).catch(err => {
                    this.loading = false
                    this.isSubmitDoc = false
                    this.$message.error(err);
                })

                return
            }



            this.title = label;
            this.isComp = code.replace('_', '-');
            this.dialogVisible = true;
            this.loading = false

        },

        _returnRes(row, key) {

            // 在页面中添加
            this.documentList.map(t => {
                if (t.code == key) {
                    t.fileList.push(row)
                    t.state = 1
                }
            })
            // 在传值中添加
            this.ruleForm.doc[key] = this.ruleForm.doc[key] || []
            const list = this.ruleForm.doc[key].concat([row]);
            console.log(list,'@');
            console.log(this.ruleForm.doc);
            
            this.$nextTick(() => {
                this.$set(this.ruleForm.doc, key, list);
            });
            if(key == 'new_sqjg'){
                 this.$nextTick(() => {
                this.$set(this.documentList, key, list);
            });
            }
        },
        _returnResDel(row, key) {
            // console.log(items);
            // console.log(key);
            this.documentList.map(t => {
                if (t.code == key) {
                    t.fileList = t.fileList.filter(item => item.id != row.id)

                    // 如果为空 改变状态值
                    if (t.fileList.length <= 0) {
                        t.state = 0
                    }
                }
            })
            this.ruleForm.doc[key] = this.ruleForm.doc[key].filter(item => item.id != row.id)

        },

        // 在线预览
        handlePreviewDoc({ id, fileUrl, fileName }) {
            this.fileObj.id = id
            this.fileObj.name = fileName
            this.fileUrl = process.env.VUE_APP_BASE_API + fileUrl
            this.pdfscale = 1
            this.perviewFile = true
            this.pageNum = 1
        },

        // 获取文书填报的数据
        async getDocData() {
            // 这个接口请求回来的字段是不带 new_ 的  请求的是在线编辑数据
            let res = await getAllDocData(this.$route.query.id)
            for (let key2 in res.data) {
                if (res.data[key2]) {
                    // 处理赔补偿文书状态
                    this.documentList.map((t) => {
                        if (t.code.replace('new_', '') == key2) {
                            t.state = 1;
                        }
                    });
                }
            }
        },

        //    获取初始化数据
        async getData() {
            this.loading = true
            let { data } = await detailTReportClaimInfo(this.$route.query.id)
            // 之前是公司id 24-07-04 换成部门id
            this.currentCompanyId = data.orgId
            // 避免doc为null
            data.doc = data.doc || this.ruleForm.doc
            this.ruleForm = data

            // 是否逃逸 isEscape 1-是 0-否
            if (this.ruleForm.isEscape != 1) {
                // 默认是缴费
                this.ruleForm.compensationMethod = this.ruleForm.compensationMethod || '1'

                this.ruleForm.compensationMethodChild = this.ruleForm.compensationMethodChild || '1'

                if (this.ruleForm.completeStatus == 2) {
                    this.ruleForm.compensationMethodChild = '2'
                }



            }




            if (data.doc) {
                let doc = data.doc

                this.documentList.map(t => {

                    if (t.code == 'lpqd' || t.label == "路赔清单") {
                        return
                    }

                    // 如果有该文书  就改变状态
                    if (doc[t.code] && doc[t.code].length > 0) {
                        t.state = 1;
                        t.fileList = doc[t.code]
                        // 用来发请求的数据
                    } else {
                        t.fileList = []
                    }
                })



            }

            // 这个接口请求回来的字段是不带 new_ 的  请求的是在线编辑数据
            let res = await getAllDocData(this.$route.query.id)
            for (let key2 in res.data) {
                if (res.data[key2]) {
                    // 处理赔补偿文书状态
                    this.documentList.map((t) => {
                        if (t.code.replace('new_', '') == key2) {
                            t.state = 1;
                        }
                    });
                }
            }

            if (this.ruleForm?.lossesInfoList?.length > 0) {
                // 清单的状态
                this.documentList[this.documentList.length - 2].state = 1;
            }

            this.loading = false

        },

        //底部合计2
        getSummaries2(param) {
            const { columns, data, row } = param;
            if (!data || !columns) {
                return
            }
            const sums = {};
            columns?.forEach((column, index) => {
                if (index === 1) {
                    sums[index] = '合计（元）';
                    return;
                }
                const values = data?.map(item => Number(item[column.property]));
                if (column.label == "小计（元）") {
                    if (!values.every(value => isNaN(value))) {
                        sums[index] = values.reduce((prev, curr) => {
                            const value = Number(curr);
                            if (!isNaN(value)) {
                                return prev + curr;
                            } else {
                                return prev;
                            }
                        }, 0);
                        // sums[index] += ' kg';
                    } else {
                        // sums[index] = 'N/A';
                    }
                }
            });
            return sums;
        },

        //底部合计
        getSummaries(param) {
            const { columns, data } = param;
            if (!data || !columns) {
                return
            }
            const sums = {};
            columns?.forEach((column, index) => {
                if (index === 1) {
                    sums[index] = '合计（元）';
                    return;
                }
                const values = data?.map(item => {
                    // 计算合计 用恢复数量计算
                    return Number(item.recoveryCount) * Number(item.unitPrice)
                });
                if (column.label == "小计（元）") {
                    if (!values.every(value => isNaN(value))) {
                        sums[index] = values.reduce((prev, curr) => {
                            const value = Number(curr);
                            if (!isNaN(value)) {
                                return prev + curr;
                            } else {
                                return prev;
                            }
                        }, 0);
                        // sums[index] += ' kg';
                    } else {
                        // sums[index] = 'N/A';
                    }
                }
            });
            return sums;
        },
        async handleDC() {
            this.downloadGet(
                `/roadProducts/tReportClaimInfo/exportLossesInfo/${this.$route.query.id}`,
                `路产损失清单_${new Date().getTime()}.xlsx`
            );
        },

        // 模版下载
        async handleDownload() {
            let docCode = ''
            switch (Number(this.ruleForm.isRecover)) {
                case 0:
                    docCode = this.currentDocList.filter(t => t.code != 'lpqd').map(t => t.code).join(',')
                    break;
                case 1:
                    docCode = this.currentDocList.filter(t => t.code != 'lpqd').map(t => t.code).join(',')
                    break;

                default:
                    break;
            }

            // console.log(docCode);

            this.downloadGet(
                `/roadProducts/roadDoc/download/template/cover,home_page,directory,${docCode}`,
                `文书模版.zip`
            );
        },

        // 文书下载
        downloadDoc(item, name) {
            axios({
                method: "get",
                headers: { Authorization: "Bearer " + getToken() },
                url:
                    process.env.VUE_APP_BASE_API +
                    `/roadProducts/roadDoc/downloadDoc/${this.$route.query.id}/${item}`,
            }).then((res) => {
                console.log(res);
                let arr = res.headers["content-disposition"].split(".")[1];
                let arr1 = arr.split(";")[0];
                downloadGet(
                    `/roadProducts/roadDoc/downloadDoc/${this.$route.query.id}/${item}`,
                    name + "." + arr1
                );

            });
            // }
        },

        // 附件下载
        downloadFn() {
            this.downloadGet(`/roadProducts/attach/download/count/${this.fileObj.id}`, this.fileObj.name);
        },

        // 滚动翻页
        handleScroll(e) {
            if (this.fileUrl.split('.')[1] != 'pdf') return
            if (e.target.scrollTop === 0 && this.pageNum > 1) {
                this.pageNum = this.pageNum - 1
                const scrollContainer = this.$refs.scrollContainer;
                scrollContainer.scrollTo(0, 50);

            }
            if (this.pageNum >= this.pageTotalNum) return
            const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
            if (bottomOfContainer) {
                this.pageNum = this.pageNum + 1
                const scrollContainer = this.$refs.scrollContainer;
                scrollContainer.scrollTo(0, 50);

            }
        },
        // 打印
        pdfPrintAll() {
            if (this.fileUrl.split('.')[1] == 'pdf') {
                this.$nextTick(() => {
                    this.$refs.pdf.print()
                })
            }
        },
        // 放大
        zoomIn() {
            if (this.pdfscale > 1.7) return
            this.pdfscale += 0.1
        },
        // 缩小
        zoomOut() {
            if (this.pdfscale < 0.7) return
            this.pdfscale -= 0.1
        },
        // 页面顺时针翻转90度。
        clock() {
            this.pageRotate += 90
        },
        // 页面逆时针翻转90度。
        counterClock() {
            this.pageRotate -= 90
        },
        // 上一页
        prePage() {
            let page = this.pageNum
            page = page > 1 ? page - 1 : this.pageTotalNum
            this.pageNum = page
        },

        // 下一页
        nextPage() {
            let page = this.pageNum
            page = page < this.pageTotalNum ? page + 1 : 1
            this.pageNum = page
        },


    },
};
</script>


<style lang="scss" scoped>
.compensation_method_tabs ::v-deep .el-tabs__nav-scroll {
    display: flex;
    justify-content: center;
}

// 在线编辑弹窗样式
.process_orders_dialog ::v-deep .el-dialog__body {
    padding: 15px 35px;
    border-top: 1px solid #ccc;
    box-sizing: border-box;
}

.process_orders_dialog ::v-deep .el-form-item {
    margin-bottom: 15px;

}


/* 表格样式 */
.el_table {
    width: 100%;
    border-collapse: collapse;
    font-family: Arial, sans-serif;
    border-collapse: collapse;
    /* 合并单元格边框 */
    border: 1px solid #E4E4E4;
    /* 设置边框样式和颜色 */

    /* 内容居中样式 */
    .center {
        text-align: center;
    }


    /* 表头样式 */
    th {
        padding: 14px;
        text-align: center;
        font-weight: bold;
        border-bottom: 1px solid #ebeef5;
        background-color: #f5f7fa;
    }

    td {
        padding: 14px;
    }
}



.completion_view {
    padding: 15px;
    background-color: #ecf0f4;
    min-height: 100vh;



    .card {
        background: #ffffff;
        box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
        border-radius: 4px;
        margin-bottom: 15px;

        .doc_label {
            .required {
                position: relative;

                &::before {
                    display: inline-block;
                    content: '*';
                    position: absolute;
                    right: -9px;
                    top: -2px;
                    color: red;
                    font-size: 22px;
                }
            }
        }

        .title {
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 20px;
            min-width: 88px;
            max-width: 150px;
            height: 32px;
            background: #fdeae3;
            border-radius: 4px;
            border-bottom-right-radius: 30px;
            text-align: center;
            line-height: 32px;
            padding-right: 20px;
            position: relative;

            &::before {
                display: block;
                content: "";
                width: 3px;
                height: 14px;
                background: #ff7800;
                border-radius: 1px;
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
            }
        }

    }
}
</style>