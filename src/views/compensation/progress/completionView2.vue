<!-- 办结进行中 -->
<template>
    <div class="completion_view" v-loading="loading">
        <div class="card">
            <p style="padding: 15px;">
                <span
                    style="background-color: #ffae00;color: #fff;border-radius: 50%;padding: 2px 8px;font-size: 14px;">!</span>
                注意：全部文书材料必须上传，否则审核可能不通过。
            </p>
        </div>
        <div class="card">
            <div class="title">文书填报</div>

            <el-form :model="ruleForm" label-width="150px" ref="ruleForm">
                <el-row v-if="ruleForm.isEscape != 1">
                    <el-form-item label="自行恢复或缴费" prop="companyDesc">
                        <el-radio v-model="ruleForm.isRecover" label="0">缴费</el-radio>
                        <el-radio v-model="ruleForm.isRecover" label="1">自行恢复</el-radio>
                    </el-form-item>
                </el-row>

                <el-row>
                    <el-button style="margin: 10px 25px" size="small" type="primary" @click="handleDownload">模板下载
                    </el-button>
                </el-row>

                <el-row style="padding: 0 25px 25px;">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize max-height="600"
                        :columns="columns" :data="currentDocList">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{ p.fileName }}</span>
                                <svg @click="_returnResDel(p, row.code)" style="cursor: pointer;" t="1712814361650"
                                    class="icon" viewBox="0 0 1024 1024" version="1.1"
                                    xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <div v-if="!['lpqd', 'new_hfzz'].includes(row.code)">
                                <i v-if="row.state == 1" class="el-icon-success"
                                    style="color: #a2ef4d; font-size: 20px">
                                </i>

                                <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                                </i>
                            </div>
                        </template>

                        <template #option="{ row }">
                            <el-row v-if="!['lpqd', 'new_hfzz'].includes(row.code)">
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

                        </template>

                    </vxe-grid>
                </el-row>

            </el-form>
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
            <component :isEscape="ruleForm.isEscape" :show="dialogVisible" @close="closeDialog"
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
const newPcxy = () => import("../components/fileUploadComp/pcxy.vue");
const newTzs = () => import("../components/fileUploadComp/tzs.vue");
const newZfyj = () => import("../components/fileUploadComp/zfyj.vue");
const newXczp = () => import("../components/fileUploadComp/zp.vue");
const newHftzd = () => import("../components/fileUploadComp/hftzd.vue");
const newHfsqs = () => import("../components/fileUploadComp/hfsqs.vue");
const newTyjl = () => import("../components/fileUploadComp/tyjl.vue");
export default {
    components: { newTyjl, newHfsqs, newHftzd, newKyjl, newPcxy, newTzs, newZfyj, newXczp, VueOfficeDocx, VueOfficeExcel, pdf, UploadFile, upload },
    data() {
        return {

            // 在线编辑用来展示的组件
            isComp: '',
            title: "",
            dialogVisible: false,
            // 当前工单的公司id
            currentCompanyId: undefined,
            ruleForm: {
                doc: {
                    new_kyjl: [],
                    new_zfyj: [],
                    new_xczp: [],
                    new_tzs: [],
                    new_pcxy: [],
                    new_hftzd: [],
                    new_hfsqs: [],
                    new_hfzz: [],

                }
            },
            loading: true,

            columns: [
                { type: "seq", title: "序号", align: "center", width: 60 },
                {
                    title: "文书标题",
                    field: "label",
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
                },
                {
                    code: "new_zfyj",
                    label: "高速公路路产赔（补）偿事件赔偿义务人身份证及车辆证件照片",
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
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: false,
                },
                {
                    code: "new_hftzd",
                    label: "高速公路恢复通知单",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                },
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
                }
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
        };
    },
    computed: {
        currentDocList() {
            let arr = this.documentList
            if (this.ruleForm.isRecover == 0) {
                arr = this.documentList.filter(t => t.isRecover)
            }
            if (this.ruleForm.isRecover == 1) {
                arr = this.documentList.filter(t => t.isRecovery)
            }
            if (this.ruleForm.isEscape == 1) {
                arr = this.documentList.filter(t => t.isEscape)
            }
            return arr
        },
    },
    mounted() {
        this.getData()
    },

    methods: {

        // 验证提交
        verifySub() {
            let flag = true
            this.currentDocList.map(t => {
                if (t.state == 0) {
                    flag = false
                }
            })

            return flag
        },
        // 提交
        async submitFn(status = undefined) {
            if (status == 1 && !this.verifySub()) {
                this.$message.warning('请将文书填报完毕')
                return
            }

            this.loading = true
            let parmas = JSON.parse(JSON.stringify(this.ruleForm))
            parmas = {
                id: this.ruleForm.id,
                // 1-路赔办结、2-路赔缴费、3-路赔验收
                type: 1,
                doc: this.ruleForm.doc,
                isRecover: this.ruleForm.isRecover,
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
            this.title = label;
            this.isComp = code.replace('_', '-');
            this.dialogVisible = true;

        },

        _returnRes(row, key) {
            // console.log(row);
            // 在页面中添加
            this.documentList.map(t => {
                if (t.code == key) {
                    t.fileList.push(row)
                    t.state = 1
                }
            })
            // 在传值中添加
            const list = this.ruleForm.doc[key].concat([row]);
            this.$nextTick(() => {
                this.$set(this.ruleForm.doc, key, list);
            });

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
            // 逃逸办结
            if (this.ruleForm.isEscape == 1) {
            } else {
                // 默认是缴费
                this.ruleForm.isRecover = this.ruleForm.isRecover || '0'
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
// 在线编辑弹窗样式
.process_orders_dialog ::v-deep .el-dialog__body {
    padding: 15px 35px;
    border-top: 1px solid #ccc;
    box-sizing: border-box;
}

.process_orders_dialog ::v-deep .el-form-item {
    margin-bottom: 15px;

}

.completion_view {
    padding: 15px;
    background-color: #ecf0f4;
    min-height: 100vh;



    .card {
        background: #ffffff;
        box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
        border-radius: 4px;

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
