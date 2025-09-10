<template>
    <div class="order_list">
        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-row>
                    <el-col :span="21">
                        <el-row>
                            <el-col :span="3">
                                <el-form-item label="" prop="locationKeyword">
                                    <el-input v-model="formInline.orderId" placeholder="请输入调度任务编号" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="3">
                                <el-form-item label="" prop="companyId">
                                    <el-select v-model="formInline.companyId" clearable placeholder="请选择单位名称"
                                        @change="deptTreeChange">
                                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                            :value="item.deptId"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="3">
                                <el-form-item label="" prop="deptId">
                                    <el-cascader clearable v-model="formInline.deptId" :show-all-levels="false"
                                        placeholder="请选择部门名称" @change="handleChange" :key="cascaderKey"
                                        :options="orgList" :props="{ value: 'id' }" ref="cascader"></el-cascader>
                                </el-form-item>
                            </el-col>
                            <el-col :span="3">
                                <el-form-item label="" prop="sourceType">
                                    <el-select v-model="formInline.sourceType" clearable placeholder="请选择信息来源">
                                        <el-option v-for="item in dict.type.source_type" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="3">
                                <el-form-item label="" prop="orderType">
                                    <el-select v-model="formInline.orderType" clearable placeholder="请选择事件类型">
                                        <el-option v-for="item in dict.type.qzjy_qzlx" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                            <el-col :span="3">
                                <el-form-item label="" prop="status">
                                    <el-select v-model="formInline.status" clearable placeholder="调度任务状态">
                                        <el-option v-for="item in dict.type.order_status" :key="item.value"
                                            :label="item.label" :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="3">
                                <el-form-item label="" prop="locationKeyword">
                                    <el-input v-model="formInline.locationKeyword" placeholder="请输入路段名称" clearable />
                                </el-form-item>
                            </el-col>
                            <el-col :span="3">
                                <el-form-item label="" prop="status">
                                    <el-select v-model="formInline.alertLevel" clearable placeholder="是否超时">
                                        <el-option v-for="item in overTimeList" :key="item.value" :label="item.label"
                                            :value="item.value">
                                        </el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>

                            <el-col :span="24">
                                <el-row>
                                    <el-col :span="3.5">
                                        <el-form-item label="创建时间" prop="beginTime">
                                            <el-date-picker value-format="yyyy-MM-dd HH:mm:ss"
                                                format="yyyy-MM-dd HH:mm:ss" style="width: 120px;margin-right: 8px;"
                                                v-model="formInline.beginTime" type="datetime" placeholder="开始日期">
                                            </el-date-picker>
                                        </el-form-item>
                                    </el-col>
                                    <el-col :span="3.5">
                                        <el-form-item label="" prop="endTime">
                                            <el-date-picker value-format="yyyy-MM-dd HH:mm:ss"
                                                format="yyyy-MM-dd HH:mm:ss" style="width: 130px;margin-right: 8px;"
                                                v-model="formInline.endTime" type="datetime" placeholder="结束日期">
                                            </el-date-picker>
                                        </el-form-item>
                                    </el-col>

                                    <el-form-item label="桩号区间" prop="startLocationK">
                                        <el-row style="width:300px;">
                                            <el-col :span="12">
                                                <el-input placeholder="公里" v-model="formInline.startLocationK">
                                                    <template slot="prepend">K</template>
                                                </el-input>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="" prop="startLocationM">
                                                    <el-input placeholder="米" v-model="formInline.startLocationM">
                                                        <template slot="prepend">+</template>
                                                    </el-input>
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                    </el-form-item>

                                    <el-form-item label="至" prop="endLocationK">
                                        <el-row style="width:275px;">
                                            <el-col :span="12">
                                                <el-input placeholder="公里" v-model="formInline.endLocationK">
                                                    <template slot="prepend">K</template>
                                                </el-input>
                                            </el-col>
                                            <el-col :span="12">
                                                <el-form-item label="" prop="endLocationM">
                                                    <el-input placeholder="米" v-model="formInline.endLocationM">
                                                        <template slot="prepend">+</template>
                                                    </el-input>
                                                </el-form-item>
                                            </el-col>
                                        </el-row>
                                    </el-form-item>
                                </el-row>
                            </el-col>

                        </el-row>
                    </el-col>

                    <el-col :span="3">
                        <el-button type="primary" @click="getData">查询</el-button>
                        <el-button @click="resetForm('ruleForm')">重置</el-button>

                    </el-col>
                </el-row>
            </el-form>
            <el-button type="primary" style="margin-bottom: 20px;" @click="openAddDia">新增</el-button>
        </div>

        <div>
            <vxe-grid highlight-hover-row stripe border max-height="700" @page-change="handlePageChange"
                :pager-config="table.page" :loading="table.loading" :columns="columns" :data="table.datas">

                <template #companyName="{ row }">
                    <div class="test_order" style="position: relative;display: inline-block">{{ row.companyName }}<sup
                            v-if="row.testWorkOrder == 1" class="right-top-mark">测</sup> </div>
                </template>
                <template #orderType="{ row }">
                    <div class="order_type" :class="`order_type_${row.orderType}`">

                    </div>
                </template>

                <template #eventDesc="{ row }">

                    <div style="width: 99%;height: 60px;display: flex;justify-content: center;align-items: center;">
                        <div :title="row.eventDesc"
                            style="overflow:hidden;text-overflow: ellipsis; -webkit-line-clamp: 2;display: -webkit-box;-webkit-box-orient: vertical;">
                            {{ row.eventDesc }}
                        </div>
                    </div>
                </template>


                <template #roadLocationDesc="{ row }">
                    K{{ row.stakeK }}+{{ row.stakeM }}
                </template>
                <template #orderNum="{ row }">
                    <p>清障救援：{{ row.clearanceCount || 0 }}条</p>
                    <p>路网巡查：<span v-if="row.patrolCount != -1">{{ row.patrolCount || 0 }}条</span> <span
                            v-else>无需派发</span> </p>
                </template>
                <template #createTime="{ row }">
                    <div>{{ row.createTime }}<span :style="{ color: row.alertLevel == 1 ? 'orange' : 'red' }">{{ row.alertLevel
                        == 1 ? '(超过5分钟未派发)' : row.alertLevel ==2 ?'(超过10分钟未派发)':'' }}</span></div>
                </template>

                <template #status="{ row }">
                    <el-tag :color="statusColorArr[row.status]" style="border: none;border-radius: 255px;"
                        effect="dark">{{ row.statusDesc }}</el-tag>
                </template>

                <template #option="{ row }">
                    <el-button type="text" @click="toDatalisView(row.orderId)">详情</el-button>
                    <el-button v-if="[1, 2, '1', '2'].includes(row.status) && onDuty" type="text"
                        @click="processOrders(row)">处理调度任务</el-button>
                    <!-- 完结和退单的就不需要显示 -->
                    <el-button
                        v-if="onDuty && [1, 2, '1', '2'].includes(row.status) && row.clearanceCount == 0 && row.patrolVehicleCount == 0"
                        type="text" @click="openFallbackDialog(row)">退单</el-button>
                    <el-button type="text" v-if="user.admin" @click="cancelOrder(row)">取消</el-button>
                </template>

            </vxe-grid>
        </div>


        <!-- 处理工单弹窗 -->
        <el-dialog class="orders_dialog process_orders_dialog" :visible.sync="processOrdersDialog" size="full"
            width="40%" :title="'调度任务处理'">
            <h3 style="font-weight: 800;color: #000;">调度任务处理选择</h3>
            <div class="select_list" style="margin-bottom: 15px;">
                <div v-show="!t.hide" class="select_list_item" @click="selectType = t.id"
                    :class="{ 'select_active': t.id == selectType }" v-for="t in selectList" :key="t.id">
                    {{ t.label }}
                </div>
            </div>

            <component :detailInfo="detailInfo" @close="closeDialog" :dataList="popsList" :ref="selectType"
                :is="selectType" :show.sync="processOrdersDialog"></component>
        </el-dialog>

        <!-- 增派工单 -->
        <el-dialog class="orders_dialog process_orders_dialog" :visible.sync="addOrdersDialog" size="full" width="40%"
            :title="'调度任务处理'">
            <h3 style="font-weight: 800;color: #000;">调度任务处理选择</h3>
            <div class="select_list" style="margin-bottom: 15px;width: 50%;">
                <div v-show="!t.hide" class="select_list_item" @click="selectType2 = t.id"
                    :class="{ 'select_active': t.id == selectType2 }" v-for="t in selectList2" :key="t.id">
                    {{ t.label }}
                </div>
            </div>

            <component :detailInfo="detailInfo" @close="closeDialog" :dataList="popsList" :ref="selectType2"
                :is="selectType2" :show.sync="addOrdersDialog"></component>
        </el-dialog>


        <!-- 退单弹窗 -->
        <el-dialog class="orders_dialog" :visible.sync="fallbackDialog" size="full" width="20%" :title="'退单申请'">
            <el-form :model="fallbackForm" ref="fallbackForm" label-width="100px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="退单类型：" prop="cancelType" :rules="[
                            {
                                required: true,
                                message: '退单类型不能为空',
                                trigger: 'change',
                            },
                        ]">
                            <el-select v-model="fallbackForm.cancelType" placeholder="请选择">
                                <el-option :label="'非本中队管理辖区'" :value="1"></el-option>
                                <el-option :label="'现场车辆自行撤离'" :value="2"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>

                <el-row>
                    <el-col :span="24">
                        <el-form-item style="width: 100%;" label-width="0" label="" prop="cancelReason" :rules="[
                            {
                                required: true,
                                message: '退单原因不能为空',
                                trigger: 'blur',
                            },
                        ]">
                            <el-input type="textarea" placeholder="请输入退单原因" v-model="fallbackForm.cancelReason">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>

            </el-form>

            <div class="btn-group" style="display: flex;justify-content: center;margin-top: 100px;">
                <el-button @click="fallbackDialog = false">取消退单</el-button>
                <el-button type="primary" @click="handleFallback">确认退单</el-button>
            </div>
        </el-dialog>

        <!-- 新增调度任务弹窗 -->
         <el-dialog class="orders_dialog" :visible.sync="addDialog" :title="'新增调度任务'">
            <AddDispatch  @close="closeDialog" />
         </el-dialog>
    </div>
</template>

<script>
import {
    getDeptListByUser,
    getDepartmentList,
} from "@/api/common.js";
import { getOrderList, orderCancel, getOrderDatails, removeOrder } from "../api/index"
const ClearanceRescueOrder = () => import("../components/clearanceRescueOrder/index.vue");
const RoadSecurityOrder = () => import("../components/roadSecurityOrder/index.vue");
const RoadSecurityNoIssuance = () => import("../components/roadSecurityOrder/noIssuance.vue");
const AddClearanceRescue = () => import("../components/addOrder/addClearanceRescue.vue");
const AddroadSecurity = () => import("../components/addOrder/addroadSecurity.vue");
const BridageClearOrder = () => import("../components/clearanceRescueOrder/bridage.vue")
const AddDispatch = () => import("../components/addDispatch/index.vue")

export default {
    dicts: ["qzjy_qzlx", "source_type", 'order_status'],
    components: { ClearanceRescueOrder, RoadSecurityOrder, RoadSecurityNoIssuance, AddClearanceRescue, AddroadSecurity,BridageClearOrder,AddDispatch },
    data() {
        return {
            user: {},
            // 状态 1-待签发、2-执行中、3-已完结（所有工单提交审核）、4-已撤单、5-撤单待确认（等待TIMS确认）
            statusList: [
                {
                    label: '待签发',
                    value: 1
                },
                {
                    label: '执行中',
                    value: 2
                },
                {
                    label: '已完结',
                    value: 3
                },
                {
                    label: '已退单',
                    value: 4
                },
                {
                    label: '退单待确认',
                    value: 5
                },
            ],
            overTimeList: [
                {
                    label: '超过5分钟未派发',
                    value: 1
                },
                {
                    label: '超过10分钟未派发',
                    value: 2
                },
            ],
            backgroundImg: '../../../assets/order_list_images/orderType',
            statusColorArr: ['#FFC656', '#e78b0f', '#337efc', '#33b589', '#f02526', '#c8c8c8'],
            depList: [],
            orgList: [],
            cascaderKey: 0,
            formInline: {},
            // 表格配置
            table: {
                loading: true,
                page: {
                    total: 0,
                    currentPage: 1,
                    pageSize: 10,
                    align: "right",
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
                { type: 'seq', width: 50, title: "序号", align: "center", },
                {
                    title: "公司名称",
                    field: "companyName",
                    slots: { default: "companyName" },
                    align: "center",
                    width: 150,
                },
                {
                    title: "部门名称",
                    field: "orgName",
                    align: "center",
                    width: 150,
                },
                {
                    title: "信息来源",
                    field: "sourceTypeDesc",
                    align: "center",
                    width: 120,
                },
                {
                    title: "事件类型",
                    // field: "orderType",
                    slots: { default: "orderType" },
                    align: "center",
                    width: 80,
                },
                {
                    title: "事件描述",
                    field: "eventDesc",
                    slots: { default: "eventDesc" },
                    align: "center",
                    width: 180,
                },
                {
                    title: "路段",
                    // slots: { default: "roadLocationDesc" },
                    align: "center",
                    field: "roadName"
                },
                {
                    title: "方向",
                    // slots: { default: "roadLocationDesc" },
                    align: "center",
                    field: "roadDirection"
                },
                {
                    title: "桩号",
                    slots: { default: "roadLocationDesc" },
                    align: "center",
                    // field:"roadDirection"
                },
                {
                    title: "包含工单数",
                    slots: { default: "orderNum" },
                    align: "center",
                    width: 150,
                },

                {
                    title: "状态",
                    field: "statusName",
                    slots: { default: "status" },
                    align: "center",
                    width: 120,
                },
                {
                    title: "调度任务创建时间",
                    // field: "createTime",
                    slots: { default: "createTime" },
                    align: "center",
                    width: 180,
                },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 200,
                },
            ],

            // 退单弹窗绑定的数据
            fallbackForm: {},
            fallbackDialog: false,
            // 新增调度任务弹窗
            addDialog:false,
            // 处理调度任务弹窗绑定的数据
            // processOrderForm: {},
            processOrdersDialog: false,
            // 增派工单
            addOrdersDialog: false,
            // 处理工单-签发弹窗
            selectList: [
                {
                    label: '调度巡查工单签发',
                    id: 'RoadSecurityOrder',
                    hide: false
                },
                {
                    label: '调度巡查无需签发',
                    id: 'RoadSecurityNoIssuance',
                    hide: false

                },
                {
                    label: '清障救援工单签发',
                    id: 'ClearanceRescueOrder',
                    hide: false
                },
                    {
                    label: '清障救援工单签发',
                    id: 'BridageClearOrder',
                    hide: false
                },
            ],
            selectType: '',
            // 处理工单-增派弹窗
            selectList2: [
                {
                    label: '调度巡查增派工单',
                    id: 'AddroadSecurity',
                    hide: false
                },
                {
                    label: '清障救援增派工单',
                    id: 'AddClearanceRescue',
                    hide: false
                },
            ],
            selectType2: 'AddroadSecurity',

            popsList: {},
            // 是否在值班中
            onDuty: false,
            detailInfo: {}
        };
    },
    activated() {
        this.getData();
    },
    mounted() {
        this.user = this.$store.getters.userInfo;
        this.getDptData()
        this.getData()
        // console.log(this.$store.state.user.userInfo);
        if (this.$store.state.user.userInfo.dutyStatus == 1 || this.$store.state.user.userInfo.admin) {
            this.onDuty = true
        }
    },

    methods: {
        // 新增调度任务弹窗
        openAddDia(){
            this.addDialog = true
        },
        // 取消调度任务
        cancelOrder(e) {
            this.$confirm('确定要取消该调度任务吗', "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            }).then(res => {
                removeOrder({ orderId: e.orderId }).then(i => {
                    if (i.code == 200) {
                        this.$message({
                            message: i.msg,
                            type: "success",
                        });
                        this.getData()
                    }
                })
            }).catch(reason => { })
        },
        // 部门级联选择器
        handleChange(ids) {
            this.formInline.deptId = ids[ids.length - 1];
        },

        // isSub:true-提交数据再关闭弹窗(这种情况需要重新加载列表数据) false-关闭弹窗 
        closeDialog(isSub) {
            this.processOrdersDialog = false
            this.addOrdersDialog = false
            this.addDialog = false
            if (isSub) {
                this.getData()
            }
        },
        // 处理调度任务按钮
        processOrders(e) {
            // 先打开弹窗 后重置弹窗数据
            new Promise((reslove, rej) => {
                this.popsList = e
                let abilityArr = e.ability?.split('@')

                // 待签发状态
                if (e.status == 1) {

                    this.processOrdersDialog = true

                    // 先全部隐藏
                    this.selectList.map(t => {
                        t.hide = true
                    })

                    // 防止重复签发(工单数大于0) 如果有该能力 就显示对应的签发模块  
                    if (abilityArr.includes('qz') && e.clearanceCount <= 0 && this.user.dept.type == '109') {
                        this.selectList[3].hide = false
                        this.selectType = 'BridageClearOrder'
                    }
                    if (abilityArr.includes('qz') && e.clearanceCount <= 0 && this.user.dept.type != '109') {
                        this.selectList[2].hide = false
                        this.selectType = 'ClearanceRescueOrder'
                    }

                    if (abilityArr.includes('xc') && e.patrolVehicleCount <= 0) {
                        this.selectList[0].hide = false
                        this.selectList[1].hide = false
                        this.selectType = 'RoadSecurityOrder'

                    }



                } else if (e.status == 2) {//处理中状态(打开增派弹窗)
                    this.selectType2 = 'AddroadSecurity'
                    this.addOrdersDialog = true

                    // 先全部隐藏
                    this.selectList2.map(t => {
                        t.hide = true
                    })
                    // 防止重复签发(工单数大于0) 如果有该能力 就显示对应的签发模块  
                    if (abilityArr.includes('qz')) {
                        this.selectList2[1].hide = false
                        this.selectType2 = 'ClearanceRescueOrder'

                    }

                    if (abilityArr.includes('xc')) {
                        this.selectList2[0].hide = false
                        this.selectType2 = 'AddroadSecurity'
                    }
                }

                getOrderDatails(e.orderId).then(res => {
                    this.detailInfo = res.data
                    // 初始化一下
                    // let currentRef = e.status == 1 ? this.selectType : e.status == 1 ? this.selectList2 : undefined
                    // if (currentRef) {
                    //     this.$refs[currentRef].init()
                    // }

                    reslove()

                })

            }).then(res => {
                let refName = e.status == 1 ? this.selectType : e.status == 2 ? this.selectType2 : ''
                this.$refs[refName].resetForm("formInline");
            })




        },

        // 详情页
        toDatalisView(id) {
            this.$router.push({
                path: '/orderList/datails',
                query: {
                    id
                }
            })
        },

        // 退单按钮
        openFallbackDialog(row) {
            // 先清空数据
            this.fallbackForm = {}
            this.fallbackDialog = true
            this.fallbackForm.orderId = row.orderId
        },

        // 确认退单
        async handleFallback() {

            let data = await orderCancel(this.fallbackForm)

            if (data.code) {
                this.$message.success('退单成功')
                this.fallbackDialog = false
                this.getData()
            }

        },

        // 状态名
        // setStatusName(index) {
        //     let arr = ['等待派发', '执行中', '已完结', '退单确认', '已退单',]
        //     return arr[index - 1]
        // },

        resetForm(formName) {
            this.$refs[formName].resetFields();
            this.formInline.orderId = null
            this.getData();
        },

        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },
        async getDptData() {
            const res = await getDeptListByUser();
            this.depList = res.data;
        },
        // 单位名称选择方法
        async deptTreeChange() {
            this.cascaderKey++;
            let { data } = await getDepartmentList(this.formInline.companyId);
            this.orgList = data;
        },

        async getData() {
            this.table.loading = true
            const param = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
            };
            let res = await getOrderList(param)
            this.table.datas = res.rows;
            this.table.page.total = res.total;
            this.table.loading = false;
        }

    },
};
</script>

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
<style lang="scss" scoped>
.right-top-mark {
    font-size: 0.8em;
    /* 调整上标的字体大小 */
    position: absolute;
    top: -13px;
    right: -20px;
    background-color: #5c9feb;
    color: #FFFFFF;
    border-radius: 50%;
    padding: 0px 5px;
}



// 弹窗样式
.orders_dialog ::v-deep .el-dialog__body {
    padding: 15px 35px;
    border-top: 1px solid #ccc;
    box-sizing: border-box;
}

.orders_dialog ::v-deep .el-form-item {
    margin-bottom: 15px;


}

.orders_dialog ::v-deep .el-form-item__label-wrap {
    margin-left: 10px !important;
}


// 处理调度任务弹窗样式
.process_orders_dialog {

    .select_list {
        width: 80%;
        display: flex;
        justify-content: space-between;

        .select_list_item {
            width: 160px;
            height: 56px;
            line-height: 56px;
            text-align: center;
            background: #FFFFFF;
            border-radius: 4px 4px 4px 4px;
            border: 1px solid #E4E4E4;
            cursor: pointer;

            &.select_active {
                border: 1px solid #3662ec;
                position: relative;
                background: #f0f9ff;

                &::after {
                    content: "";
                    position: absolute;
                    bottom: 0px;
                    right: 0px;
                    border-bottom: 20px solid #3662ec;
                    border-left: 20px solid transparent;
                }

                &::before {
                    content: '';
                    position: absolute;
                    width: 10px;
                    height: 6px;
                    background: transparent;
                    bottom: 5px;
                    right: 0px;
                    border: 1px solid white;
                    border-top: none;
                    border-right: none;
                    transform: rotate(-55deg);
                    z-index: 9;
                }
            }
        }
    }

}

.order_list {

    .order_type {
        width: 42px;
        height: 20px;
        background-size: 100% 100%;
        background-repeat: no-repeat;
        margin: 0 auto;

        &.order_type_1 {
            background-image: url("~@/assets/order_list_images/order_type1.png");
        }

        &.order_type_2 {
            background-image: url("~@/assets/order_list_images/orderType2.png");
        }
    }
}
</style>