<!-- 非法建筑物列表 -->
<template>
    <div style="margin: 20px;">
        <el-form :inline="true" label-width="130px" ref="ruleForm" :model="formInline" class="demo-form-inline">
            <div class="form-group" style="margin-top: 15px;">
                <el-row>
                    <el-col :span="6">
                        <el-form-item label="单位名称：" prop="companyId">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择" @change="setFormZDID">
                                <el-option v-for="item in formDepList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item label="路产保护中队" prop="orgId">
                            <el-cascader v-model="formInline.orgId" ref="cascader" popper-class="cascader"
                                :options="formDWList" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="5">
                        <el-form-item label="设备名称" prop="roadId">
                            <el-input v-model="formInline.deviceName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item>
                            <el-button type="primary" @click="getData">查询</el-button>
                            <el-button @click="resetForm('ruleForm')">重置</el-button>
                            <!-- <el-button type="primary" @click="handleExport">导出</el-button> -->
                        </el-form-item>
                    </el-col>
                </el-row>
            </div>


        </el-form>
        <!-- 表格数据 -->
        <div>
            <el-row style="padding: 20px 0 20px;">
                <el-button @click="setAdd" icon="el-icon-plus" type="primary"
                    v-hasPermi="['propertyInfo:illegalList:add']">新增</el-button>
            </el-row>
            <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="700" @page-change="handlePageChange"
                :pager-config="table.page" :loading="table.loading" :columns="column" :data="table.datas"
                class="mytable-scrollbar">
                <template #option="{ row }">
                    <el-button type="text" @click="handleDetail(row)">详情</el-button>
                    <!-- <el-button type="text" @click="handleEdit(row)"
                        v-hasPermi="['propertyInfo:illegalList:edit']">编辑</el-button> -->
                    <el-button type="text" @click="handleEdit(row)">编辑</el-button>
                    <el-button type="text" @click="handleDel(row)">删除</el-button>
                </template>
            </vxe-grid>
        </div>

        <!-- 新增和修改表单 -->
        <el-dialog :title="Title" :visible.sync="dialogVisible" width="60%" :before-close="handleClose">
            <el-form ref="form" :model="form" label-width="160px" :rules="isDetail ? {} : rules" :disabled="isDetail">
                <el-row>
                    <el-col :span="12"> <el-form-item label="公司名称" prop="companyId">
                            <el-select v-model="form.companyId" clearable placeholder="请选择" @change="setZDID">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="部门名称" prop="orgId">
                            <el-cascader v-model="form.orgId" ref="cascader" popper-class="cascader" :key="cascaderKey"
                                :options="DWList" @change="handleChange"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="设备名称" prop="deviceName">
                            <el-input v-model="form.deviceName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="设备品牌" prop="brand">
                            <el-input v-model="form.brand"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="设备具体型号" prop="model">
                            <el-input v-model="form.model"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="设备序列号（SN码）" prop="serialNumber">
                            <el-input v-model="form.serialNumber"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="通道号" prop="channelNo">
                            <el-input v-model="form.channelNo"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="通道名称" prop="channelName">
                            <el-input v-model="form.channelName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="通道序列号" prop="channelSn">
                            <el-input v-model="form.channelSn"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="通道类型" prop="channelType">
                            <el-input v-model="form.channelType"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="保险类型及保险时间" prop="insuranceInfo">
                            <el-input v-model="form.insuranceInfo"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="主要用途" prop="mainPurpose">
                            <el-input v-model="form.mainPurpose"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="采购时间" prop="purchaseDate">
                            <!-- <el-input v-model="form.purchaseDate"></el-input> -->
                            <el-date-picker v-model="form.purchaseDate" value-format="yyyy-MM-dd" type="date"
                                placeholder="选择采购时间">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="设备放置地点" prop="location">
                            <el-input v-model="form.location"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">






                        <el-form-item label="设备分级" prop="classification">
                            <el-select v-model="form.classification" placeholder="请选择设备分级" style="width: 100%;">
                                <el-option label="轻微" value="1"></el-option>
                                <el-option label="轻型" value="2"></el-option>
                                <el-option label="小型" value="3"></el-option>
                                <el-option label="中型" value="4"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="备案情况" prop="uomRegistrationStatus">
                            <el-input v-model="form.uomRegistrationStatus"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="单次最长飞行时间" prop="maxFlightTime">
                            <el-input-number v-model="form.maxFlightTime" step-strictly :min="0"
                                :step="1"></el-input-number> 分钟
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="最大可抗风速" prop="maxWindResistance">
                            <el-input v-model="form.maxWindResistance"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="是否具备自动飞行功能" prop="autoFlightCapability">
                            <el-select v-model="form.autoFlightCapability" placeholder="请选择是否具备自动飞行功能"
                                style="width: 100%;">
                                <el-option label="否" :value="0"></el-option>
                                <el-option label="是" :value="1"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="是否配备机场" prop="airportEquipped">
                            <el-select v-model="form.airportEquipped" placeholder="请选择是否配备机场" style="width: 100%;">
                                <el-option label="否" :value="0"></el-option>
                                <el-option label="是" :value="1"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="数据传输协议" prop="dataTransferProtocol">
                            <el-input v-model="form.dataTransferProtocol"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="实时图传质量" prop="videoTransmissionQuality">
                            <el-input v-model="form.videoTransmissionQuality"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="其他配套设施" prop="additionalEquipment">
                            <el-input v-model="form.additionalEquipment"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="经度" prop="lng">
                            <el-input v-model="form.lng" type="number"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="纬度" prop="lat">
                            <el-input v-model="form.lat" type="number"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-form-item v-if="!isDetail">
                    <el-button type="primary" @click="onSubmit">{{ isEdit ? '修改' : '立即创建' }}</el-button>
                    <el-button @click="dialogVisible = false">取消</el-button>
                </el-form-item>
            </el-form>
        </el-dialog>
    </div>
</template>

<script>
import {
    droneList,
    getDroneDetail,
    addDrone,
    changeDrone,
    deleteDrone
} from "@/api/propertyInfo";
import { getDeptListByUser, getDepartmentList } from "@/api/common.js";
export default {
    data() {
        return {
            materialUrl: '',
            Visible: false,
            formXLList: [],
            formDepList: [],
            formDWList: [],
            isDetail: false,
            imgUrl: process.env.VUE_APP_BASE_API,
            isEdit: false,//是否是编辑
            Title: '新增无人机',
            // 联级选择器的key
            cascaderKey: 0,
            DWList: [],
            XLList: [],
            depList: [],
            dialogVisible: false,
            isShowAdd: false,
            formInline: {
                companyId: null,
                orgId: null,
                roadId: null
            },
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
            rules: {
                companyId: [
                    { required: true, message: '请选择公司', trigger: 'change' },
                ],
                orgId: [
                    { required: true, message: '请选择辖区路保队', trigger: 'change' },
                ],
                roadId: [
                    { required: true, message: '请选择路线', trigger: 'change' },
                ],
                illegalStructure: [
                    { required: true, message: '请填写违法建筑物内容', trigger: 'blur' }
                ],
                personInCharge: [
                    { required: true, message: '请填写责任人/单位', trigger: 'blur' }
                ],
                regulatoryMeasures: [
                    { required: true, message: '请填写监管措施', trigger: 'blur' }
                ],
                stakeK: [
                    { required: true, message: '请填写桩号', trigger: 'blur' }
                ],
                isSubmitLawEnforcement: [
                    { required: true, message: '请选择是否抄送综合执法', trigger: 'change' },
                ],
                confirmingMaterialList: [
                    { required: true, message: '请上传补录证明材料', trigger: 'blur' }
                ],
                scenePhotoList: [
                    { required: true, message: '请上传现场照片', trigger: 'blur' }
                ],
            },
            column: [
                {
                    title: "公司名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "部门名称",
                    field: "orgName",
                    align: "center",
                },
                {
                    title: "设备名称",
                    field: "deviceName",
                    align: "center",
                },
                {
                    title: "设备品牌",
                    field: "brand",
                    align: "center",
                },
                {
                    title: "设备具体型号",
                    field: "model",
                    align: "center",
                },
                {
                    title: "设备序列号",
                    field: "serialNumber",
                    align: "center",
                },
                {
                    title: "主要用途",
                    field: "mainPurpose",
                    align: "center",
                },
                {
                    title: "放置地点",
                    field: "location",
                    align: "center",
                },
                {
                    title: "设备分级分类",
                    field: "classification",
                    align: "center",
                },
                {
                    title: "单次最长飞行时间",
                    field: "maxFlightTime",
                    align: "center",
                },
                {
                    title: "其他配套设施",
                    field: "additionalEquipment",
                    align: "center",
                },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                },
            ],
            isSubmitLawList: [
                {
                    label: '是',
                    value: 1
                },
                {
                    label: '否',
                    value: 0
                },
            ],
            form: {
                companyId: null,
                orgId: null,
                deviceName: null,
                brand: null,
                model: null,
                serialNumber: null,
                channelNo: null,
                channelName: null,
                channelSn: null,
                channelType: null,
                insuranceInfo: null,
                mainPurpose: null,
                purchaseDate: null,
                location: null,
                classification: null,
                uomRegistrationStatus: null,
                maxFlightTime: null,
                maxWindResistance: null,
                autoFlightCapability: null,
                airportEquipped: null,
                dataTransferProtocol: null,
                videoTransmissionQuality: null,
                additionalEquipment: null,
                lng: null,
                lat: null,
                onlineStatus: null,
                remark: null
            }
        };
    },
    async created() {
        console.log(this.$route.query);
        if(this.$route.query.companyId){
            this.formInline.companyId = Number(this.$route.query.companyId)
        }
        if(this.$route.query.orgId){
            this.formInline.orgId = Number(this.$route.query.orgId)
        }
        this.getData();
        const res1 = await getDeptListByUser()
        this.depList = res1.data;
        this.formDepList = res1.data
    },
    methods: {
        async handleExport() {
            this.download('/roadProducts/illegalStructure/export', {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize
            }, `违建列表数据${new Date().getTime()}.xlsx`)
        },
        resetForm() {
            this.formInline = {
                companyId: null,
                orgId: null,
                roadId: null
            }
        },
        async setFormZDID(v) {
            this.formInline.orgId = null;
            // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
            this.cascaderKey++
            const res1 = await getDepartmentList(v);
            this.formDWList = res1.data || [];
        },
        handleClose() {
            this.dialogVisible = false
            setTimeout(() => {
                this.isDetail = false
            }, 200)

        },
        // 部门级联选择器
        async handleChange(ids) {
            if (this.$refs.cascader) {
                this.$refs.cascader.dropDownVisible = false
            }

        },
        async onSubmit() {
            const params = { ...this.form }
            this.$refs['form'].validate(async (valid) => {
                if (valid) {
                    // 编辑
                    if (this.isEdit) {
                        const res = await changeDrone({ ...params })
                        if (res.code == 200) {
                            this.$message.success('修改成功')
                            this.dialogVisible = false
                        }
                    } else {
                        // 新增
                        const res = await addDrone({ ...params })
                        if (res.code == 200) {
                            this.$message.success('新增成功')
                            this.dialogVisible = false
                        }
                    }
                    this.getData()
                } else {
                    return false;
                }
            });
        },
        async setZDID(v) {
            // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
            this.cascaderKey++
            const res1 = await getDepartmentList(v);
            this.DWList = res1.data || [];
        },
        handleDel(row) {
            this.$confirm(`确定删除设备名称为 ${row.deviceName}的数据吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {
                    deleteDrone(row.id)
                        .then((res) => {
                            if (res.code == 200) {
                                this.$message({
                                    message: "成功!",
                                    type: "success",
                                });
                                this.getData();
                            }
                        })
                        .catch((err) => {
                            console.log(err);
                        });
                })
                .catch(() => {

                });
        },
        setAdd() {
            this.form = {
                companyId: null,
                orgId: null,
                deviceName: null,
                brand: null,
                model: null,
                serialNumber: null,
                channelNo: null,
                channelName: null,
                channelSn: null,
                channelType: null,
                insuranceInfo: null,
                mainPurpose: null,
                purchaseDate: null,
                location: null,
                classification: null,
                uomRegistrationStatus: null,
                maxFlightTime: null,
                maxWindResistance: null,
                autoFlightCapability: null,
                airportEquipped: null,
                dataTransferProtocol: null,
                videoTransmissionQuality: null,
                additionalEquipment: null,
                lng: null,
                lat: null,
                onlineStatus: null,
                remark: null
            }
            this.isEdit = false
            this.dialogVisible = true
        },
        async handleEdit(row) {
            const res = await getDroneDetail(row.id);
            res.data.orgId = Number(res.data.orgId)
            if (res.code == 200) {
                this.form = res.data
                this.setZDID(this.form.companyId)
                this.Title = '修改无人机'
                this.dialogVisible = true
                this.isEdit = true
            }
        },
        handleDetail(row) {
            this.Title = '详情'
            this.isDetail = true
            this.handleEdit(row)
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },

        async getData(data) {
            this.table.loading = true;
            const param = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
            };
            const res = await droneList(param);
            this.table.datas = res.rows;
            this.table.page.total = res.total;
            this.table.loading = false;
        },
    },
};
</script>

<style lang="scss" scoped>
::v-deep.app-container {
    background-color: #fff;
    min-height: 0;
}

.accident-position {
    ::v-deep .el-input__inner {
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
    }
}

.fileName {
    color: #46a6ff;
    cursor: pointer;
}

::v-deep .material .el-dialog__body {
    height: 800px;
}
</style>
