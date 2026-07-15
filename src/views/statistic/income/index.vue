<!-- 赔补偿列表 -->
<template>
    <div class="app-container">
        <!-- 路赔信息展示 -->
        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-row style="width: 100%;">
                    <el-col :span="8">
                        <el-form-item label="" prop="companyId">
                            <el-select clearable v-model="formInline.companyId" placeholder="请选择单位名称"
                                @change="companyChange">
                                <el-option v-for="item in deplist" :key="item.companyId" :label="item.companyName"
                                    :value="item.companyId">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">

                        <el-form-item label="" prop="companyDesc">
                            <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择年份"
                                @change="yearChange">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>

                    <el-col :span="8">
                        <el-form-item label="" prop="companyDesc">
                            <el-select v-model="month" placeholder="请选择月份">
                                <el-option v-for="item in monthList" :key="item.id" :label="item.month"
                                    :value="item.id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <!-- 查询 -->
            <el-form :inline="true" style="text-align: center;">
                <el-form-item>
                    <el-button type="primary" @click="handleQuery">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button @click="resetForm('ruleForm')">重置</el-button>
                </el-form-item>
                <el-form-item v-if="isAdmin">
                    <el-button  type="primary" @click="downLoadTemplate()">模板下载</el-button>
                </el-form-item>
                 <el-form-item v-if="isAdmin">
                    <upload-file  :filesList="insertFile"
                        @returnRes="_returnUpdateRes"  :dataUpdate="true" :dataUpdateDate="searchDate"
                        :objParams="{ replaceBtn: true, hideList: true, atmAcceptsList: ['xlsx', 'xls','XLSX','XLS'] }">
                        <el-button type="primary">数据导入</el-button>
                    </upload-file>
                </el-form-item>
                <el-form-item v-if="isAdmin">
                    <el-button  type="primary" @click="downLoadReport()">专报生成</el-button>
                </el-form-item>
            </el-form>
        </div>
        <!-- 表格数据 -->
        <div style="width: 100%;" >
            <div class="title" v-if="table.datas.length>0">业务收入</div>
            <vxe-grid show-overflow highlight-hover-row stripe border max-height="600" :loading="table.loading"
                :columns="columns" :data="table.datas" class="mytable-scrollbar" v-if="table.datas.length>0"    >
                <template #businessStatusDesc="{ row }">
                    <el-row>
                        <el-col :span="12" style="text-align: center;">
                            <upload-file keyId="files" :objParams="{ replaceBtn: true, rId: row.rId,hideList:true,atmAcceptsList:['pdf','PDF'] }"
                                :filesList="files" @returnRes="_returnRes(row)" :companyId="row.companyId"
                                style="width: 100%;">
                                <span class="click-sapn">上传</span>
                            </upload-file>
                        </el-col>
                        <el-col :span="12">
                            <span @click="handleDetail(row)" class="click-sapn">查看</span>
                        </el-col>
                        <!-- <el-col :span="6">
                            <span @click="exportMonth(row)" class="click-sapn">导出</span>
                        </el-col> -->
                    </el-row>
                </template>
                <template #output="{ row }">
                    <span @click="exportList(row.companyId, 'part')" class="click-sapn">导出</span>
                </template>
                <template #edit="{ row }" >
                    <span @click="enterEdit(row)" class="click-sapn">进入填报</span>
                </template>
                <!-- 查看 -->
                <template #lookup="{ row }">
                    <span @click="lookUpTotal(row)" class="click-sapn">查看</span>
                </template>
                <!-- 统计表 -->
                <template #statistical="{ row }">
                    <span @click="lookUpMonth(row)" class="click-sapn">查看</span>
                </template>
                <!-- 审核 -->
                <template #audit="{ row }">
                    <div class="edit" v-if="row.status == 0 || !row.status" @click="editIncome(row)">×</div>
                    <div class="edit" v-else @click="editIncomeToFalse(row)"
                        :title="`${row.approveBy}于${row.approveTime}通过审核`">√</div>
                </template>
                <!-- <template #option="{ row }">
                    <el-row>
                        <el-col :span="12">
                            <span @click="lookUpMonth(row.companyId)" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="6">
                            <span @click="exportList(row.companyId, 'part')" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template> -->
            </vxe-grid>
            <div class="title">各单位业务收入</div>
            <vxe-grid show-overflow highlight-hover-row stripe border max-height="600" :loading="deptTable.loading"
                :columns="deptColumns" :data="deptTable.datas" class="mytable-scrollbar">
                <template #businessStatusDesc="{ row }">
                    <el-row>
                        <el-col :span="12" style="text-align: center;">
                            <upload-file keyId="files" :objParams="{ replaceBtn: true, rId: row.rId,hideList:true,atmAcceptsList:['pdf','PDF'] }"
                                :filesList="files" @returnRes="_returnRes(row)" :companyId="row.companyId" v-if="row.status != 1"
                                style="width: 100%;">
                                <span class="click-sapn">上传</span>
                            </upload-file>
                              <span  style="color:#e2e2e2; cursor: pointer;" v-else>上传</span>
                        </el-col>
                        <el-col :span="12">
                            <span @click="handleDetail(row)" class="click-sapn">查看</span>
                        </el-col>
                        <!-- <el-col :span="6">
                            <span @click="exportMonth(row)" class="click-sapn">导出</span>
                        </el-col> -->
                    </el-row>
                </template>
                <template #output="{ row }">
                    <span @click="exportList(row.companyId, 'part')" class="click-sapn">导出</span>
                </template>
                <template #edit="{ row }">
                    <span @click="enterEdit(row)" class="click-sapn">进入填报</span>
                </template>
                <!-- 查看 -->
                <template #lookup="{ row }">
                    <span @click="lookUpTotal(row)" class="click-sapn">查看</span>
                </template>
                <!-- 统计表 -->
                <template #statistical="{ row }">
                    <span @click="lookUpMonth(row)" class="click-sapn">查看</span>
                </template>
                <!-- 审核 -->
                <template #audit="{ row }">
                    <div class="edit" v-if="row.status == 0 || !row.status" @click="editIncome(row)">×</div>
                    <div class="edit" v-else @click="editIncomeToFalse(row)"
                        :title="`${row.approveBy}于${row.approveTime}通过审核`">√</div>
                </template>
                <!-- <template #option="{ row }">
                    <el-row>
                        <el-col :span="12">
                            <span @click="lookUpMonth(row.companyId)" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="6">
                            <span @click="exportList(row.companyId, 'part')" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template> -->
                <!-- <template #time="{ row }">
                    <div>{{ row.time }}</div>
                </template> -->
            </vxe-grid>
            <!-- 下方填报说明 -->
            <div class="write-tip">
                <div class="tip-div">说明:</div>
                <p class="tip-p">1、本报表从2021年1月份开始填报；之后，在每月5日前上报上一月报表数据，节日期自动顺延两日；</p>
                <p class="tip-p">2、路桥集团、交投集团、高速集团、路桥股份相关数据由所辖运营公司填报后自动汇总，并上传盖章扫描件后，审核上报；</p>
                <P class="tip-p">3、填报的所有数据以财务的实际入账为准；</P>
                <P class="tip-p">4、每月报表，需将加盖公章的报表扫描件上传系统；</P>
            </div>
            <el-dialog :title="fileName" :visible.sync="perviewFile" width="80vw">
                <!-- <div style="text-align: center;margin-bottom: 10px;">
                    <el-button type="primary" @click="zoomIn">放大</el-button>
                    <el-button type="primary" @click="zoomOut">缩小</el-button>
                </div> -->
                <div :style="{ height: '70vh', overflow: 'auto' }">
                    <img v-if="['jpg', 'png', 'jpeg', 'webp'].includes(fileUrl.split('.')[1])" :src="baseUrl + fileUrl"
                        class="pic_img" :style="{ transform: `scale(${pdfscale})` }"></img>
                    <vue-office-docx id="print-hz" ref="wordContent"
                        v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl" style="height: auto;" />
                    <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                        style="height: 100%;" />
                    <!-- <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" :page="pageNum"
                        @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="fileUrl"
                        :style="{ transform: `scale(${pdfscale})` }">
                    </pdf> -->
                           <iframe :src="fileUrl" v-if="fileUrl.split('.')[1] == 'pdf'" style="width: 100%;height: 100%;">
                        </iframe>
                </div>
            </el-dialog>

            <!-- 进入填报弹窗 -->
            <el-dialog title="非经营性收入填报" :visible.sync="dialogVisible" width="50%">
                <header class="dia_title">{{ Title }}</header>
                <el-table :data="tableData.list" border stripe style="margin-top: 40px;">
                    <el-table-column type="index" width="50" label="序号">
                    </el-table-column>
                    <el-table-column label="单位名称" align="center" prop="companyName">
                    </el-table-column>
                    <el-table-column label="本月清障收入(万元)" align="center">
                        <!-- 自定义内容 -->
                        <template slot-scope="scope">
                            <el-input style="width: 100px" class="w_w" :precision="2" v-model="scope.row.qzTotalAmount"
                                :min="0" required></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label="本月路赔收入(万元)" align="center">
                        <template slot-scope="scope">
                            <el-input style="width: 100px" class="w_w" :precision="2" v-model="scope.row.lpTotalAmount"
                                :min="0"></el-input>
                        </template>
                    </el-table-column>
                    <el-table-column label="涉路施工配补偿(万元)" align="center">
                        <el-table-column label="路赔损失补偿" align="center">
                            <template slot-scope="scope">
                                <el-input style="width: 100px" class="w_w" :precision="2"
                                    v-model="scope.row.slLossAmount" :min="0"></el-input>
                            </template>
                        </el-table-column>
                        <el-table-column label="补偿收入" align="center">
                            <template slot-scope="scope">
                                <el-input style="width: 100px" class="w_w" :precision="2"
                                    v-model="scope.row.slTotalAmount" :min="0"></el-input>
                            </template>
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="备注" align="center">
                        <template slot-scope="scope">
                            <el-input class="w_w" v-model="scope.row.remark"></el-input>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="tb_box">
                    <div class="t_left">
                        填报人：<el-input style="width: 100px" class="w_w" v-model="tableData.reportBy" :min="0"></el-input>
                    </div>

                    <div class="t_right">
                        填报时间：
                        <el-date-picker style="width: 160px" v-model="tableData.reportTime" type="date"
                            value-format="yyyy-MM-dd"  placeholder="选择日期" >
                        </el-date-picker>
                    </div>
                </div>
                <span slot="footer" class="dialog-footer" v-if="isEdit">
                    <el-button @click="dialogVisible = false">取 消</el-button>
                    <el-button type="primary" @click="comfirmIncome">确 定</el-button>
                </span>
            </el-dialog>
        </div>
    </div>
</template>

<script>
import { removeWorkOrder, getRoadClaimInfo, getRoadClaimTotal } from "@/api/compensation/anaysis.js";
import { getDeptListByUser, workOrderFallback, getDepartmentTree, getMainRoadInfoList } from '@/api/common.js'
import uploadFile from "@/components/upload/uploadFile";
import { listCompanyMonthAttach, businessIncomeList, saveIncome, submitIncome } from '@/api/income'
import {attachRemove} from '@/components/upload/uploadApi.js'
import moment from 'moment'
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'
export default {
    dicts: ['lp_status'],
    name: 'List',
    watch: {
        '$route.query': {
            handler(n, o) {
                if (n.anaysis) {
                    this.anaysis = n.anaysis
                } else {
                    this.anaysis = null
                }
            },
            immediate: true
        }
    },
    data() {
        const that = this
        return {
             env:process.env.NODE_ENV,
            searchDate:moment(new Date()).format('yyyy-MM'),
            isAdmin:false,
            insertFile:[],//导入文件列表
            Title: '',
            isEdit: true,//是否可填报 
            dialogVisible: false,
            pdfscale: 1,
            baseUrl: process.env.VUE_APP_BASE_API,
            fileUrl: '',
            fileName: '',
            perviewFile: false,
            companyId: null,
            files: [],
            monthList: [
                {
                    month: '一月',
                    id: '01'
                },
                {
                    month: '二月',
                    id: '02'
                },
                {
                    month: '三月',
                    id: '03'
                },
                {
                    month: '四月',
                    id: '04'
                },
                {
                    month: '五月',
                    id: '05'
                },
                {
                    month: '六月',
                    id: '06'
                },
                {
                    month: '七月',
                    id: '07'
                },
                {
                    month: '八月',
                    id: '08'
                },
                {
                    month: '九月',
                    id: '09'
                },
                {
                    month: '十月',
                    id: '10'
                },
                {
                    month: '十一月',
                    id: '11'
                },
                {
                    month: '十二月',
                    id: '12'
                },
            ],
            formInline: {
                companyId: null,
                timeType: null,
            },
            tableData: {},
            // 月份
            month: null,
            // 年份
            year: moment(new Date()).format('yyyy'),
            // 限制月份选择器
            pickerOptions: {
                disabledDate(time) {
                    if (that.year) {
                        const currentYear = new Date(that.year).getFullYear();
                        const selectedYear = time.getFullYear();
                        return selectedYear !== currentYear; // 只能选择当前年份的月份
                    }
                }
            },
            // 业务收入表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: "left",
                    pageSizes: [10, 20, 50],
                    layouts: [
                        "Sizes",
                        "PrevJump",
                        "PrevPage",
                        "Number",
                        "NextPage",
                        "NextJump",
                        "FullJump",
                        "Total",
                    ],
                    perfect: true,
                },
                datas: [],
            },
            columns: [
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: '上传',
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: '填报',
                    slots: { default: "edit" },
                    align: "center",
                },
                {
                    title: '查看',
                    slots: { default: "lookup" },
                    align: "center",
                },
                {
                    title: '导出',
                    slots: { default: "output" },
                    align: "center",
                },
                {
                    title: '统计表',
                    slots: { default: "statistical" },
                    align: "center",
                },
                // {
                //     title: '审核',
                //     slots: { default: "audit" },
                //     align: "center",
                // },
                {
                    title: "上报时间",
                    field: "fillingTime",
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ],
            // 各单位业务收入
            deptTable: {
                loading: false,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: "left",
                    pageSizes: [10, 20, 50],
                    layouts: [
                        "Sizes",
                        "PrevJump",
                        "PrevPage",
                        "Number",
                        "NextPage",
                        "NextJump",
                        "FullJump",
                        "Total",
                    ],
                    perfect: true,
                },
                datas: [],
            },
            deptColumns: [
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: '上传',
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: '填报',
                    slots: { default: "edit" },
                    align: "center",
                },
                {
                    title: '查看',
                    slots: { default: "lookup" },
                    align: "center",
                },
                {
                    title: '导出',
                    slots: { default: "output" },
                    align: "center",
                },
                {
                    title: '统计表',
                    slots: { default: "statistical" },
                    align: "center",
                },
                // {
                //     title: '审核',
                //     slots: { default: "audit" },
                //     align: "center",
                // },
                {
                    title: "上报时间",
                    field: "fillingTime",
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ],
            deplist: [],
            // 部门列表
            DWList: [],
            cascaderKey: 0,
        };
    },
    mounted() {
        listCompanyMonthAttach({}).then(
            res => {

                let time = moment(new Date()).format('yyyy-MM').split('-')

                time[1] = this.padZero(time[1] - 1)
                this.month = time[1]
                this.deplist = res.data
                this.getData()
            }
        )
        // 根据公司类型判断是否展示审核列
        if(this.$store.state.user.userInfo.admin || this.$store.state.user.userInfo.companyType == 0){
            this.columns =  [
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: '上传',
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: '填报',
                    slots: { default: "edit" },
                    align: "center",
                },
                {
                    title: '查看',
                    slots: { default: "lookup" },
                    align: "center",
                },
                {
                    title: '导出',
                    slots: { default: "output" },
                    align: "center",
                },
                {
                    title: '统计表',
                    slots: { default: "statistical" },
                    align: "center",
                },
                {
                    title: '审核',
                    slots: { default: "audit" },
                    align: "center",
                },
                {
                    title: "上报时间",
                    field: "fillingTime",
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ]
             this.deptColumns=[
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: '上传',
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: '填报',
                    slots: { default: "edit" },
                    align: "center",
                },
                {
                    title: '查看',
                    slots: { default: "lookup" },
                    align: "center",
                },
                {
                    title: '导出',
                    slots: { default: "output" },
                    align: "center",
                },
                {
                    title: '统计表',
                    slots: { default: "statistical" },
                    align: "center",
                },
                {
                    title: '审核',
                    slots: { default: "audit" },
                    align: "center",
                },
                {
                    title: "上报时间",
                    field: "fillingTime",
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ]

        }
        if(this.$store.state.user.userInfo.admin){
            this.isAdmin = true
        }
        let arr = []
        if(this.$store.state.user.userInfo.roles && this.$store.state.user.userInfo.roles.length>0){
            this.$store.state.user.userInfo.roles.map(i => {arr.push(i.roleKey)})
        }
        // 根据角色判断是否是中台进入
        if(arr.includes('ztzh')){
            this.columns =  [
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: '上传',
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: '查看',
                    slots: { default: "lookup" },
                    align: "center",
                },
                {
                    title: '导出',
                    slots: { default: "output" },
                    align: "center",
                },
                {
                    title: '统计表',
                    slots: { default: "statistical" },
                    align: "center",
                },
                {
                    title: "上报时间",
                    field: "fillingTime",
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ]
            this.deptColumns= [
                { type: 'seq', width: 100, title: "序号", align: "center", fixed: "left" },
                {
                    title: "单位名称",
                    field: "companyName",
                    align: "center",
                    width: 200,
                    fixed: "left",
                },
                {
                    title: "标题",
                    field: "title",
                    align: "center",
                    fixed: "left",
                    width: 500,
                },
                {
                    title: '上传',
                    field: "businessStatusDesc",
                    slots: { default: "businessStatusDesc" },
                    align: "center",
                },
                {
                    title: '查看',
                    slots: { default: "lookup" },
                    align: "center",
                },
                {
                    title: '导出',
                    slots: { default: "output" },
                    align: "center",
                },
                {
                    title: '统计表',
                    slots: { default: "statistical" },
                    align: "center",
                },
                // {
                //     title: '审核',
                //     slots: { default: "audit" },
                //     align: "center",
                // },
                {
                    title: "上报时间",
                    field: "fillingTime",
                    align: "center",
                    fixed: "right",
                    width: 250,
                },
            ]
        }
        // this.searchDate = moment(new Date()).format('yyyy-MM')
    },
    methods: {
        _returnUpdateRes(e){
        },
        downLoadTemplate(){
            this.downloadGet('/statistics/businessIncome/downloadTemplate', `业务收入模板${new Date().getTime()}.xlsx`)
        },
        downLoadReport(){
            let time = moment(new Date()).format('yyyy-MM').split('-')
            if (this.year) time[0] = this.year
            if (this.month) {
                time[1] = this.month
            } else {
                time[1] = this.padZero(time[1] - 1)
            }
            this.download('/statistics/monthAnalysisReport/downloadJtReport',{ timeType: 'MONTH', statDateStr: time[0] + '-' + time[1] }, `专报${new Date().getTime()}.docx`)
        },
        async editIncome(e) {
            this.$confirm('是否通过审核?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(async () => {
                let time = moment(new Date()).format('yyyy-MM').split('-')
                if (this.year) time[0] = this.year
                if (this.month) {
                    time[1] = this.month
                } else {
                    time[1] = this.padZero(time[1] - 1)
                }
                const res = await submitIncome({ statDate: time[0] + '-' + time[1], companyId: e.companyId, status: 1 })

                if (res.code == 200) {
                    this.$message.success('审核成功')
                    this.getData()
                }
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消审核'
                });
            });
        },
        editIncomeToFalse(e) {
            this.$confirm('确定取消审核吗?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(async () => {
                let time = moment(new Date()).format('yyyy-MM').split('-')
                if (this.year) time[0] = this.year
                if (this.month) {
                    time[1] = this.month
                } else {
                    time[1] = this.padZero(time[1] - 1)
                }
                const res = await submitIncome({ statDate: time[0] + '-' + time[1], companyId: e.companyId, status: 0 })

                if (res.code == 200) {
                    this.$message.success('取消审核成功')
                    this.getData()
                }
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消'
                });
            });
        },
        async comfirmIncome() {
            try {
                // let bool = false 
                // this.tableData.list.map((item)=>{
                //     if(item.qzTotalAmount == null){
                //         this.$message.error("请填报完整本月清障收入")
                //         bool = true
                //     }
                //      if(item.lpTotalAmount == null){
                //         this.$message.error("请填报完整本月路赔收入")
                //         bool = true
                //     }
                //      if(item.slLossAmount == null){
                //         this.$message.error("请填报完整本月涉路施工损失金额")
                //         bool = true
                //     }
                //        if(item.slLossAmount == null){
                //         this.$message.error("请填报完整本月涉路施工金额")
                //         bool = true
                //     }
                // })
                // if(bool) return
                const res = await saveIncome({ ...this.tableData })
                if (res.code == 200) {
                    this.$message.success('填报成功')
                    this.dialogVisible = false
                    this.getData()
                }
            } catch (error) {

            }
        },
        async enterEdit(e) {
            if (e.status == 1) {
                this.isEdit = false
            } else {
                this.isEdit = true
            }
            let time = moment(new Date()).format('yyyy-MM').split('-')
            if (this.year) time[0] = this.year
            if (this.month) {
                time[1] = this.month
            } else {
                time[1] = this.padZero(time[1] - 1)
            }
            this.Title = `${time[0]}年${time[1]}月清障业务、路赔及涉路施工配补偿收入`
            const res = await businessIncomeList({ timeType: 'MONTH', statDateStr: time[0] + '-' + time[1], companyId: e.companyId })
            this.tableData = res.data
            if (!this.tableData.reportTime) this.tableData.reportTime = moment(new Date()).format('yyyy-MM-DD')
            this.tableData.companyId = e.companyId
            this.dialogVisible = true
        },
        // 补零函数
        padZero(number) {
            return number.toString().padStart(2, '0');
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
        handleDetail(row) {
            if (!row.attach) {
                this.$message({
                    message: '无月报扫描件',
                });
                return
            } else {
            console.log(row.attach.fileUrl,this.baseUrl)
                // this.fileName = row.attach.fileName
                // this.fileUrl = this.baseUrl + row.attach.fileUrl
                // this.perviewFile = true
            }
        },
        async _returnRes(row) {
            if(row.attach){
                const  res = await attachRemove(row.attach.id)
            }
            this.$message({
                message: '上传成功',
                type: 'success'
            });
            this.getData()
        },
        // 导出列表数据
        exportList(id, type) {
            if (this.month) {
                this.formInline.timeType = 'MONTH'
                this.formInline.statDateStr = (this.year || moment(new Date()).format('yyyy')) + '-' + this.month
            } else if (this.year && !this.month) {
                let time = moment(new Date()).format('yyyy-MM').split('-')
                time[1] = this.padZero(time[1] - 1)
                this.formInline.timeType = 'MONTH'
                this.formInline.statDateStr = (this.year || moment(new Date()).format('yyyy')) + '-' + time[1]
            } else {
                this.formInline.timeType = null
                this.formInline.statDateStr = null
            }
            if (type == 'total') {
                this.download('/statistics/businessIncome/companySummaryStatExport', {
                    ...this.formInline,
                    isReport: true,
                    companyId: id
                }, `分公司总统计表.xlsx`)
            } else if (type == 'part') {
                this.download('/statistics/businessIncome/monthStatExport', {
                    ...this.formInline,
                    isReport: true,
                    companyId: id
                }, `月统计表.xlsx`)
            }
        },
        lookUpTotal(row) {
            this.$router.push(`/statistic/income/summary?year=${this.year}&month=${this.month}&companyId=${row.companyId}&companyName=${row.companyName}`)
        },
        lookUpMonth(row) {
            const id = row.companyId

            let deptName = this.env === 'production'?'山西交通控股集团有限公司':'测试'
            if (id != 0) {
                deptName = this.deplist.find(item => item.companyId == id).companyName
            }
            this.$router.push(`/statistic/income/monthSummary?year=${this.year}&month=${this.month}&companyId=${id}&companyName=${deptName}`)
        },
        // 工单状态改变
        yearChange() {
            this.month = null
        },
        // 公司选择
        async companyChange(e) {
            if (!e) {
                this.formInline.companyId = undefined
                this.formInline.orgId = undefined
                this.DWList = []
                return
            }
            const res1 = await getDepartmentTree({ ancestors: e, isFilter: true })
            this.cascaderKey++
            this.DWList = res1.data;
        },
        handleQuery() {
            this.getData()
        },
        resetForm(formName) {
            this.formInline = {
                companyId: null,
                timeType: null,
                statDateStr: null,
            }
            this.workOrderStatus = null
            // this.year = null
            this.month = null
            this.getData()
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },
        async getData() {
            this.table.loading = true
            this.deptTable.loading = true
            let time = moment(new Date()).format('yyyy-MM').split('-')
            if (this.year) time[0] = this.year
            if (this.month) {
                time[1] = this.month
            } else {
                time[1] = this.padZero(time[1] - 1)
            }
            this.searchDate = time[0] + '-' + time[1]
            
            const res = await listCompanyMonthAttach({ timeType: 'MONTH', statDateStr: time[0] + '-' + time[1] })
            let groupList = res.data.find((i => i.companyId == 100))
            let otherList = res.data.filter((i => i.companyId != 100))
            if(groupList){
                this.table.datas = [{
                    title: time[0] + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入',
                    ...groupList
                }]
            }
            if (this.formInline.companyId) {
                // 按公司查询隐藏集团
                this.table.datas = []
                let companyList = this.deplist.find(item => item.companyId == this.formInline.companyId)
                let attach_type = res.data.find(item => item.companyId == this.formInline.companyId)
                this.deptTable.datas = [
                    {
                        // companyDesc: companyList.deptName,
                        title: time[0] + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入',
                        // companyId: companyList.companyId,
                        rId: `YW_SR${time[0]}${time[1]}${companyList.companyId}`,
                        time: attach_type.attach ? attach_type.attach.createTime : '',
                        // attach: attach_type.attach
                        ...companyList
                    }
                ]
            } else {
                this.deptTable.datas = []
                this.deplist.map(item => {
                    otherList.map((item1) => {
                        if (item1.companyId == item.companyId) {
                            this.deptTable.datas.push({
                                title: time[0] + '年' + time[1] + '月清障业务、路赔及涉路施工赔补偿收入',
                                rId: `YW_SR${time[0]}${time[1]}${item.companyId}`,
                                time: item1.attach ? item1.attach.createTime : '',
                                ...item1
                            })
                        }
                    })
                })
            }
            this.table.loading = false
            this.deptTable.loading = false
        },
        exportMonth(row) {
            if (!row.attach) {
                this.$message({
                    message: '无月报扫描件',
                });
                return
            } else {
                this.$confirm('是否下载文件?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(async () => {
                    // await downLoadDocument({ id })
                    await this.downloadGet(`/roadProducts/attach/download/${row.attach.id}`, row.attach.fileName)

                }).catch(() => {
                    // this.$message({
                    //   type: 'info',
                    //   message: '已取消删除'
                    // });
                });
            }
        }
    },
    components: { uploadFile, VueOfficeDocx, VueOfficeExcel, pdf },
    computed: {
    }
};
</script>


<style lang="scss" scoped>
.params {
    display: flex;
    width: 100%;
}

.app-container {
    background-color: #fff;

    .title {
        padding: 12px;
        position: relative;
        font-weight: 700;

        &::before {
            display: block;
            content: '';
            width: 3px;
            height: 30%;
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            background-color: #0087ff;
        }
    }

    .pic_img {
        width: 100%;
        height: 85%;
    }

    .click-sapn {
        color: #3783F5;
        cursor: pointer;
    }

    .btn-group {
        display: flex;
        justify-content: space-between;
        flex-wrap: nowrap;
    }

    .write-tip {
        width: 100%;
        padding: 10px;
        background-color: #FFF1F0;
        margin-top: 20px;
        color: #e01313;
        font-weight: 700;

        .tip-p {
            margin: 3px 10px;
        }
    }
}

.edit {
    width: 25px;
    height: 25px;
    background-color: #409EFF;
    color: #fff;
    font-weight: 900;
    margin: 0 auto;
    cursor: pointer;
}

.dia_title {
    text-align: center;
    font-size: 24px;
}

.el-input ::v-deep .el-input__inner {
    width: 100% !important;
}

.tb_box {
    margin-top: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
</style>
<style>
.cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}
</style>