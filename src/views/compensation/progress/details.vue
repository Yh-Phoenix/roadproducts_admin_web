<template>
    <div class="details_view" v-loading="loading">
        <el-form :model="ruleForm" label-width="160" ref="ruleForm">
            <div class="tabs" v-if="!isInfo">
                <div class="tab_item" @click="tabClick(item)"
                    :style="{ color: activeName == item.id ? '#fff' : undefined, backgroundColor: activeName == item.id ? '#02a7f0' : !item.isClick ? '#d2cece' : '#fff' }"
                    v-for="(item, i) in tabsList" :key="item.id"
                    v-show="ruleForm.isEscape == 1 || (ruleForm.isRecover != 1) || item.label != '缴费' || (ruleForm.isRecover == 1 && ruleForm.isRectifyAbility == 0)">
                    {{
                        item.label }}</div>
            </div>
            <div class="card">
                <div class="title">处理人信息</div>
                <el-row style="padding: 0 35px;">
                    <el-col :span="6">
                        单位： {{ ruleForm.companyDesc }}
                    </el-col>
                    <el-col :span="6">
                        部门： {{ ruleForm.orgDesc }}
                    </el-col>
                    <el-col :span="6">
                        处理人： {{ ruleForm.handlerDesc }}
                    </el-col>
                    <el-col :span="6">
                        工单编号： {{ ruleForm.businessId }}
                    </el-col>
                </el-row>

            </div>

            <div class="card">
                <div class="title">事件信息</div>
                <el-row style="margin: 0 35px 15px;">
                    <el-col :span="6">
                        发生时间： {{ ruleForm.accidentTime }}
                    </el-col>
                    <el-col :span="6">
                        路产损坏类型： {{ ruleForm.accidentTypeDesc }}
                    </el-col>
                    <el-col :span="6">
                        事件编号： {{ ruleForm.eventNumber }}
                    </el-col>

                </el-row>

                <el-row style="margin: 0 35px 15px;">
                    <el-col :span="6">
                        路段及方向： {{ ruleForm.accidentRoad }}
                    </el-col>
                    <el-col :span="6">
                        位置类型： {{ ruleForm.accidentLocationTypeDesc }}
                    </el-col>
                    <el-col :span="6">
                        <span v-if="ruleForm.accidentLocationType == 1">
                            路段方向： {{ ruleForm.accidentDir }}
                        </span>
                        <span v-if="ruleForm.accidentLocationType == 2">
                            匝道名称(方向)： {{ ruleForm.rampDesc }}
                        </span>
                        <span v-if="ruleForm.accidentLocationType == 3">
                            所属连接线： {{ ruleForm.linkDesc }}
                        </span>
                        <span v-if="ruleForm.accidentLocationType == 4">
                            位置描述： {{ ruleForm.locationDesc }}
                        </span>
                    </el-col>
                    <el-col :span="6">
                        桩号： {{ 'K' + ruleForm.accidentLocationKm + '+' + ruleForm.accidentLocationM }}
                    </el-col>
                </el-row>

                <el-row style="margin: 0 35px 15px;">
                    <el-col :span="6">
                        事件定性： {{ ruleForm.isEscape == 1 ? '逃逸' : '路赔' }}
                    </el-col>
                    <el-col :span="6">
                        赔偿方式： {{ ruleForm.compensationMethod == 1 ? '缴费' : ruleForm.compensationMethod ==
                            2 ? '自行恢复' : ruleForm.compensationMethod == 3 ? '缴费及自行恢复' : ruleForm.compensationMethod == 4 ?
                                '逃逸' : '' }}
                    </el-col>
                </el-row>

                <el-row style="margin: 0 35px 15px;">
                    <el-col :span="18">
                        <div :title="ruleForm.accidentDesc">事件描述： {{ ruleForm.accidentDesc }}</div>
                    </el-col>
                </el-row>
            </div>

            <el-row v-if="ruleForm.isEscape != 1 && ruleForm.compensationMethod == 3 && ruleForm.payoutStatus != 1"
                style="display: flex;justify-content: center;">
                <el-col :span="6">
                    <el-tabs class="compensation_method_tabs" v-model="ruleForm.compensationMethodChild"
                        @tab-click="handleClick">
                        <el-tab-pane
                            :disabled="!isInfo && ((tabsList[0].isClick && ![1].includes(Number(ruleForm.completeStatus))) || (tabsList[1].isClick && ![1].includes(Number(ruleForm.acceptanceStatus))))"
                            label="缴费" name="1"></el-tab-pane>

                        <el-tab-pane
                            :disabled="!isInfo && ((tabsList[0].isClick && ![1, 2].includes(Number(ruleForm.completeStatus1))) || (tabsList[1].isClick && ![1].includes(Number(ruleForm.acceptanceStatus1))))"
                            label="自行恢复" name="2"></el-tab-pane>
                    </el-tabs>
                </el-col>
            </el-row>

            <!-- 逃逸-缴费审核 -->
            <el-row v-if="ruleForm.isEscape == 1 && ruleForm.payoutStatus == 1 && ruleForm.compensationMethod == 3"
                style="display: flex;justify-content: center;">
                <el-col :span="6">
                    <el-tabs class="compensation_method_tabs" v-model="ruleForm.compensationMethodChild"
                        @tab-click="handleClick">
                        <el-tab-pane label="缴费" name="1"></el-tab-pane>

                        <el-tab-pane label="自行恢复" name="2"></el-tab-pane>
                    </el-tabs>
                </el-col>
            </el-row>

            <!-- 逃逸-验收审核 -->
            <el-row v-if="ruleForm.isEscape == 1 && ruleForm.acceptanceStatus == 1 && ruleForm.compensationMethod == 3"
                style="display: flex;justify-content: center;">
                <el-col :span="6">
                    <el-tabs class="compensation_method_tabs" v-model="ruleForm.compensationMethodChild"
                        @tab-click="handleClick">
                        <el-tab-pane label="缴费" name="1"></el-tab-pane>

                        <el-tab-pane label="自行恢复" name="2"></el-tab-pane>
                    </el-tabs>
                </el-col>
            </el-row>

            <!-- <div class="card" style="padding: 25px;" v-if="isInfo">
                <el-form-item label="是否逃逸" prop="isEscape">
                    <el-radio v-model="ruleForm.isEscape" disabled label="1">是</el-radio>
                    <el-radio v-model="ruleForm.isEscape" disabled label="0">否</el-radio>
                </el-form-item>
                <el-form-item v-if="ruleForm.isEscape == 0" label="自行恢复或缴费" prop="isRecover">
                    <el-radio v-model="ruleForm.isRecover" disabled label="0">缴费</el-radio>
                    <el-radio v-model="ruleForm.isRecover" disabled label="1">自行恢复</el-radio>
                </el-form-item>
            </div> -->

            <div class="card" v-if="ruleForm.compensationMethod == 3">
                <div class="title">路产损失清单</div>
                <div style="padding: 0 25px 25px">
                    <el-row>
                        <el-button style="margin: 10px 0" size="small" type="primary" @click="handleDC">导出清单
                        </el-button>
                    </el-row>
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="lossesColumns" :data="lossesInfoData" showFooter :footerMethod="footerMethod">

                    </vxe-grid>
                </div>
            </div>
            <div class="card" v-else>
                <div class="title">路产损失清单</div>
                <div style="padding: 0 25px 25px">
                    <el-row>
                        <el-button style="margin: 10px 0" size="small" type="primary" @click="handleDC">导出清单
                        </el-button>
                    </el-row>
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="columns"
                        :data="ruleForm.lossesInfoList" showFooter :footerMethod="footerMethod">
                    </vxe-grid>
                </div>
            </div>

            <!-- 文书填报（审核页面） -->
            <div class="card" v-if="!isInfo">
                <div class="title">文书填报</div>

                <el-row style="padding: 0 25px 25px;">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns2" :data="currentDocList">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{
                                        p.fileName }}</span>
                                <svg style="cursor: pointer;" t="1712814361650" class="icon" viewBox="0 0 1024 1024"
                                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </template>

                        <template #option="{ row }">
                            <el-row>
                                <span @click="toShowView(row)" style="color: #087cd4;cursor: pointer;">预览</span>
                            </el-row>


                        </template>

                    </vxe-grid>
                </el-row>
            </div>

            <!-- 文书填报-新办结（详情页面） -->
            <div class="card" v-if="isInfo && !isOldDocument">
                <div class="title">文书填报-办结</div>

                <el-row style="display: flex;justify-content: center;"
                    v-if="ruleForm.isEscape == 0 && ruleForm.compensationMethod == 3">
                    <el-col :span="6">
                        <el-tabs class="compensation_method_tabs" v-model="tableCompensationMethodChild"
                            @tab-click="handleClick">
                            <el-tab-pane label="缴费" name="1"></el-tab-pane>
                            <el-tab-pane label="自行恢复" name="2"></el-tab-pane>
                        </el-tabs>
                    </el-col>
                </el-row>

                <el-row style="padding: 0 25px 25px;" v-if="tableCompensationMethodChild == 1">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns2" :data="infoDoc.completion">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{
                                        p.fileName }}</span>
                                <svg style="cursor: pointer;" t="1712814361650" class="icon" viewBox="0 0 1024 1024"
                                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </template>

                        <template #option="{ row }">
                            <el-row>
                                <span @click="toShowView(row)" style="color: #087cd4;cursor: pointer;">预览</span>
                            </el-row>


                        </template>

                    </vxe-grid>
                </el-row>

                <el-row style="padding: 0 25px 25px;" v-if="tableCompensationMethodChild == 2">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns2" :data="infoDoc.completion2">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{
                                        p.fileName }}</span>
                                <svg style="cursor: pointer;" t="1712814361650" class="icon" viewBox="0 0 1024 1024"
                                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </template>

                        <template #option="{ row }">
                            <el-row>
                                <span @click="toShowView(row)" style="color: #087cd4;cursor: pointer;">预览</span>
                            </el-row>


                        </template>

                    </vxe-grid>
                </el-row>

                <el-row style="padding:0 25px 15px;">
                    <el-col :span="6">
                        办结时间: {{ ruleForm.completeSubmitTime }}
                    </el-col>
                </el-row>

            </div>

            <!-- 文书填报-旧文书办结（详情页面） -->
            <div class="card" v-if="isInfo && isOldDocument">
                <div class="title">文书填报-办结</div>

                <el-row style="display: flex;justify-content: center;"
                    v-if="ruleForm.isEscape == 0 && ruleForm.compensationMethod == 3">
                    <el-col :span="6">
                        <el-tabs class="compensation_method_tabs" v-model="tableCompensationMethodChild"
                            @tab-click="handleClick">
                            <el-tab-pane label="缴费" name="1"></el-tab-pane>
                            <el-tab-pane label="自行恢复" name="2"></el-tab-pane>
                        </el-tabs>
                    </el-col>
                </el-row>

                <el-row style="padding: 0 25px 25px;">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns2" :data="oldDocumentList">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{
                                        p.fileName }}</span>
                                <svg style="cursor: pointer;" t="1712814361650" class="icon" viewBox="0 0 1024 1024"
                                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </template>

                        <template #option="{ row }">
                            <el-row>
                                <span @click="toShowView(row)" style="color: #087cd4;cursor: pointer;">预览</span>
                            </el-row>


                        </template>

                    </vxe-grid>
                </el-row>



                <el-row style="padding:0 25px 15px;">
                    <el-col :span="6">
                        办结时间: {{ ruleForm.completeSubmitTime }}
                    </el-col>
                </el-row>

            </div>

            <!-- 文书填报-缴费（详情页面） -->
            <div class="card" v-if="isInfo">
                <div class="title">文书填报-缴费</div>
                <el-row style="display: flex;justify-content: center;"
                    v-if="ruleForm.isEscape == 1 && ruleForm.compensationMethod == 3">
                    <el-col :span="6">
                        <el-tabs class="compensation_method_tabs" v-model="tablePaymentMethodChild"
                            @tab-click="handleClick">
                            <el-tab-pane label="缴费" name="1"></el-tab-pane>
                            <el-tab-pane label="自行恢复" name="2"></el-tab-pane>
                        </el-tabs>
                    </el-col>
                </el-row>

                <el-row style="padding: 0 25px 25px;" v-if="tablePaymentMethodChild == 1">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns2" :data="infoDoc.payment">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{
                                        p.fileName }}</span>
                                <svg style="cursor: pointer;" t="1712814361650" class="icon" viewBox="0 0 1024 1024"
                                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </template>

                        <template #option="{ row }">
                            <el-row>
                                <span @click="toShowView(row)" style="color: #087cd4;cursor: pointer;">预览</span>
                            </el-row>


                        </template>

                    </vxe-grid>
                </el-row>
                <el-row style="padding: 0 25px 25px;" v-if="tablePaymentMethodChild == 2">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns2" :data="infoDoc.payment2">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{
                                        p.fileName }}</span>
                                <svg style="cursor: pointer;" t="1712814361650" class="icon" viewBox="0 0 1024 1024"
                                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </template>

                        <template #option="{ row }">
                            <el-row>
                                <span @click="toShowView(row)" style="color: #087cd4;cursor: pointer;">预览</span>
                            </el-row>


                        </template>

                    </vxe-grid>
                </el-row>

                <el-row style="padding:0 25px 15px;">
                    <el-col :span="6">
                        应收金额：{{ ruleForm.receivableAmount }}元
                    </el-col>
                    <el-col :span="6">
                        实收金额：{{ ruleForm.receivedAmount }}元
                    </el-col>
                    <el-col :span="6">
                        未收金额：{{ ruleForm.unreceivedAmount }}元
                    </el-col>
                    <el-col :span="6" v-if="isInfo">
                        缴费时间：{{ ruleForm.payoutSubmitTime }}
                    </el-col>
                </el-row>
                <div v-if="ruleForm.paymentCodeList && ruleForm.paymentCodeList.length > 0">
                    <el-row style="padding:0 25px 15px;" v-for="(item, index) in ruleForm.paymentCodeList">
                        <el-col :span="6">
                            缴款码：{{ item.paymentCode || '' }}
                        </el-col>
                        <el-col :span="6">
                            金额：{{ item.paymentAmount }}元
                        </el-col>
                        <!-- <el-col :span="6">
                            是否缴费：{{ item.status == 1 ? '缴费' : '未缴费' }}
                        </el-col> -->
                    </el-row>
                </div>

                <!-- 费用修改列表 -->
                <div style="padding:0 25px 15px;font-size: 20px; font-weight: 700;"
                    v-if="ruleForm.amountModifyApplieList && ruleForm.amountModifyApplieList.length > 0">费用修改申请列表</div>
                <el-row style="padding: 0 25px 25px;"
                    v-if="ruleForm.amountModifyApplieList && ruleForm.amountModifyApplieList.length > 0">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns4" :data="ruleForm.amountModifyApplieList">
                        <template #fileList="{ row }">
                            <div v-for="(item, index) in row.applySubmitAttachList" :key="item.id"
                                style="color: rgb(8, 124, 212);cursor:pointer;" @click="handlePreviewDoc(item)">
                                {{ item.fileName || '' }}
                            </div>
                        </template>
                        <template #auditStatus="{ row }">
                            <div>
                                {{ row.approveStatus == '0' ? '待审核' : row.approveStatus == '1' ? '审核通过' : '审核拒绝' }}
                                <text v-if="row.approveStatus == 2">（拒绝原因：{{ row.approveOpinion || '' }}）</text>
                            </div>
                        </template>

                    </vxe-grid>
                </el-row>
            </div>

            <!-- 文书填报-审核（详情页面） -->
            <div class="card" v-if="isInfo">
                <div class="title">文书填报-验收</div>

                <el-row style="padding: 0 25px 25px;">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns2" :data="infoDoc.acceptance">
                        <template #fileList="{ row }">
                            <p v-for="p in row.fileList" :key="p.id"
                                style="display: flex;align-items: center;justify-content: center">
                                <span style="color: #1890ff; cursor: pointer;margin-right: 5px;"
                                    @click="handlePreviewDoc(p)">{{
                                        p.fileName }}</span>
                                <svg style="cursor: pointer;" t="1712814361650" class="icon" viewBox="0 0 1024 1024"
                                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2976" width="20" height="20">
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
                            <i v-if="row.state == 1" class="el-icon-success" style="color: #a2ef4d; font-size: 20px">
                            </i>

                            <i v-else class="el-icon-error" style="color: #bc3023; font-size: 20px">
                            </i>
                        </template>

                        <template #option="{ row }">
                            <el-row>
                                <span @click="toShowView(row)" style="color: #087cd4;cursor: pointer;">预览</span>
                            </el-row>


                        </template>

                    </vxe-grid>
                </el-row>

                <el-row style="padding:0 25px 15px;" v-if="ruleForm.isAcceptance == 1">
                    <el-col :span="6">
                        验收是否合格: {{ ruleForm.isQualified == 1 ? '合格' : ruleForm.isQualified == 0 ? '不合格' : '' }}
                    </el-col>
                    <el-col :span="6" v-if="isInfo">
                        验收时间: {{ ruleForm.acceptanceSubmitTime }}
                    </el-col>
                </el-row>
                <el-row style="padding:0 25px 15px;" v-if="ruleForm.isAcceptance == 0">
                    <el-col :span="6">
                        是否需要验收: 无需
                    </el-col>
                    <el-col :span="6" style="display: flex;align-items: self-start;">
                        无需验收证明:
                        <el-image v-for="(item, index) in ruleForm.notAcceptanceAttachsList" :key="index"
                            style="width: 100px; height: 100px;margin-right: 20px;" :src="baseUrl + item.fileUrl"
                            :preview-src-list="[baseUrl + item.fileUrl]">
                        </el-image>
                    </el-col>
                </el-row>
            </div>


            <!-- 验收结果 -->
            <div class="card" v-if="activeName == 'acceptance' && !isInfo">
                <div class="title">验收结果</div>
                <el-row style="padding:0 25px 15px;">
                    <el-col :span="6">
                        验收是否合格: {{ ruleForm.isQualified == 1 ? '合格' : ruleForm.isQualified == 0 ? '不合格' : '' }}
                    </el-col>
                    <el-col :span="6" v-if="isInfo">
                        验收时间: {{ ruleForm.acceptanceSubmitTime }}
                    </el-col>
                </el-row>
            </div>



            <!-- 缴费信息 -->
            <div class="card" v-if="activeName == 'payment' && !isInfo">
                <div class="title">缴费信息</div>
                <el-row style="padding:0 25px 15px;">
                    <el-col :span="6">
                        应收金额：{{ ruleForm.receivableAmount }}元
                    </el-col>
                    <el-col :span="6">
                        实收金额：{{ ruleForm.receivedAmount }}元
                    </el-col>
                    <el-col :span="6">
                        未收金额：{{ ruleForm.unreceivedAmount }}元
                    </el-col>
                </el-row>
            </div>
            <!-- 审核记录表格 -->
            <div class="card" v-if="isInfo">
                <div class="title">审核记录</div>
                <div style="padding: 0 25px 25px">
                    <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize
                        :columns="columns3" :data="ruleForm.auditRecordList">
                    </vxe-grid>
                </div>
            </div>
            <!-- 审核 -->
            <div class="card" v-if="!isInfo">
                <div class="title">审核记录</div>
                <el-row style="margin: 0 35px 15px;">
                    <el-form-item label="审核是否通过" prop="">
                        <el-radio v-model="parmas.status" label="1">通过</el-radio>
                        <el-radio v-model="parmas.status" label="0">不通过</el-radio>
                    </el-form-item>
                    <el-form-item label="审核意见" :rules="[{
                        required: parmas.status == 0 ? true : false, message: '请填写', trigger: 'blur'
                    }]">
                        <el-input style="width: 30%;" type="textarea" :autosize="{ minRows: 4, maxRows: 4 }"
                            placeholder="请输入内容" v-model="parmas.comment">
                        </el-input>
                    </el-form-item>
                </el-row>
            </div>

            <div class="card" v-if="isInfo">
                <div class="title">路产损失照片</div>
                <el-row v-if="ruleForm.picUrlList && ruleForm.picUrlList.length > 0" style="margin: 0 35px 15px;">
                    <el-image style="width: 200px;height: 200px;margin: 10px"
                        v-for="img in (ruleForm.picUrlList.filter(t => t.rid != '2'))" :src="baseUrl + img.fileUrl"
                        :key="img.id" fit="cover" :preview-src-list="[baseUrl + img.fileUrl]">
                    </el-image>
                </el-row>
                <el-row style="margin: 0 35px 15px;" v-if="ruleForm.picUrlList && ruleForm.picUrlList.length > 0">
                    <video style="width: 200px;height: 200px;margin: 10px"
                        v-for="video in (ruleForm.picUrlList.filter(t => t.rid == '2'))" :src="baseUrl + video.fileUrl"
                        controls>
                        <source :src="video.fileUrl" type="video/mp4" />
                        <source :src="video.fileUrl" type="video/mov" />
                        <source :src="video.fileUrl" type="video/avi" />
                    </video>
                </el-row>
            </div>
            <!-- 修改费用审核 -->
            <div class="card" v-if="isInfo && isAuditMoney">
                <div class="title">费用修改审核</div>
                <el-row style="margin: 0 35px 15px;">
                    <el-form-item label="审核是否通过" prop="">
                        <el-radio v-model="AuditParams.status" label="1">通过</el-radio>
                        <el-radio v-model="AuditParams.status" label="0">不通过</el-radio>
                    </el-form-item>
                    <el-form-item label="审核意见" :rules="[{
                        required: AuditParams.status == 0 ? true : false, message: '请填写', trigger: 'blur'
                    }]">
                        <el-input style="width: 30%;" type="textarea" :autosize="{ minRows: 4, maxRows: 4 }"
                            placeholder="请输入内容" v-model="AuditParams.approveOpinion">
                        </el-input>
                    </el-form-item>
                </el-row>
            </div>
            <div class="btn" style="display: flex;justify-content: center;">
                <el-button @click="$router.go(-1)"> {{ isInfo ? '返回' : '取消' }} </el-button>
                <el-button v-if="!isInfo" @click="submitFn" type="primary">确定</el-button>
                <el-button v-if="isInfo && isAuditMoney" @click="submitMoneyFn" type="primary">确定</el-button>
            </div>
        </el-form>

        <el-dialog :title="fileObj.name" :visible.sync="perviewFile" width="80vw">
            <div style="text-align: center;margin-bottom: 10px;">
                <el-button type="primary" @click="downloadFn" v-if="fileUrl.split('.')[1] != 'pdf'">
                    下载
                </el-button>
                <!-- <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
                    打印
                </el-button> -->
                <el-button type="primary" v-if="fileUrl.split('.')[1] != 'pdf'" v-print="print">
                    打印
                </el-button>
                <!-- <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
                    v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
                <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
                        class="el-icon-arrow-right el-icon--right"></i></el-button>
                <el-button type="primary" @click.stop="clock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
                    顺时针</el-button>
                <el-button type="primary" @click.stop="counterClock" class="mr10" v-if="fileUrl.split('.')[1] == 'pdf'">
                    逆时针</el-button> -->
                <!-- <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
                <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button>
                <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum }} / {{
        pageTotalNum }}
                </div> -->
            </div>
            <div :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleScroll" ref="scrollContainer">
                <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
                    :src="fileUrl" style="height: auto;" />
                <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                    style="height: 100%;" />
                <!-- <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" :page="pageNum"
                    @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="fileUrl"
                    :style="{ transform: `scale(${pdfscale})` }">
                </pdf> -->
                <iframe v-if="fileUrl.split('.')[1] == 'pdf'" :src="fileUrl" style="width: 100%;height: 98%;">
                </iframe>
                <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                    style="display: flex;justify-content: center;align-items: center;">
                    <el-image style="width: 400px; height: 400px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                    </el-image>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { detailTReportClaimInfo, approval } from '@/api/roadProducts/tReportAccidentInfo';
import { getAllDocData } from "@/api/roadProducts/tReportClaimInfo";
import { passChangeMoney } from "@/api/compensation/anaysis.js";
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import pdf from 'vue-pdf'
import moment from 'moment';
export default {
    components: { VueOfficeDocx, VueOfficeExcel, pdf },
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

                this.$set(this.ruleForm, 'isRecover', currentiIsRecover)


            },
        },


    },

    data() {
        return {
            AuditParams: {
                status: null,
                approveOpinion: null,
            },//修改费用审核对象
            isAuditMoney: false,//是否是修改费用审核页面
            baseUrl: process.env.VUE_APP_BASE_API,
            // 详情页-办结-缴费及自行恢复切换
            tableCompensationMethodChild: '1',
            // 详情页-缴费(逃逸)-缴费及自行恢复切换
            tablePaymentMethodChild: '1',
            // 详情页用于展示
            infoDoc: {
                completion: [],
                completion2: [],
                payment: [],
                payment2: [],
                acceptance: [],
            },
            // 是否是旧文书
            isOldDocument: false,
            lossesInfoData: [],
            allDoc: {},
            parmas: {
                id: '',
                // 1-路赔办结、2-路赔缴费、3-路赔验收
                type: 1,
                // 0-不通过、1-通过
                status: '0',
                comment: ''
            },
            tabsList: [
                {
                    label: '办结',
                    id: 'completion',
                    isClick: false
                },
                {
                    label: '验收',
                    id: 'acceptance',
                    isClick: false
                },
                {
                    label: '缴费',
                    id: 'payment',
                    isClick: false
                },
            ],
            activeName: 'completion',
            loading: false,
            ruleForm: {
                isRecover: '0',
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
            columns: [
                { type: "seq", title: "序号", align: "center", width: 60 },
                {
                    title: "名字",
                    field: "name",
                    align: "center",
                },
                {
                    title: "单位",
                    field: "unit",
                    align: "center",
                },
                {
                    title: "单价",
                    field: "unitPrice",
                    align: "center",
                },
                {
                    title: "数量",
                    field: "count",
                    align: "center",
                },
                {
                    title: "位置",
                    field: "no",
                    align: "center",
                },
                {
                    title: "备注",
                    field: "remark",
                    align: "center",
                },
                {
                    title: "总价(元)",
                    field: "subtotal",
                    align: "center",
                },
            ],
            lossesColumns: [
                { type: "seq", title: "序号", align: "center", width: 60 },
                {
                    title: "名字",
                    field: "name",
                    align: "center",
                },
                {
                    title: "单位",
                    field: "unit",
                    align: "center",
                },
                {
                    title: "单价",
                    field: "unitPrice",
                    align: "center",
                },
                {
                    title: "数量",
                    field: "recoveryCount",
                    align: "center",
                },
                {
                    title: "位置",
                    field: "no",
                    align: "center",
                },
                {
                    title: "备注",
                    field: "remark",
                    align: "center",
                },
                {
                    title: "总价(元)",
                    field: "subtotal",
                    align: "center",
                },
            ],
            footerData: [["", "合计", "", "", "", "", ""]],
            // 缴费文书列表
            documentList: [
                {
                    code: "new_kyjl",
                    label: "高速公路路产赔（补）偿事件现场勘查记录",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    isShow: false,
                    compensationMethod: [1, 2],
                },
                {
                    code: "new_zfyj",
                    label: "赔偿义务人身份证及车辆证件照片",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    isShow: false,
                    compensationMethod: [1, 2],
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
                    // 验收审核
                    isAcceptance: false,
                    isShow: false
                },
                {
                    code: "new_xczp",
                    label: "高速公路事件现场照片",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    isShow: false
                },
                {
                    code: "new_tzs",
                    label: "高速公路路产赔（补）偿通知书",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    isShow: false,
                    compensationMethod: [1, 2],

                },
                {
                    code: "new_pcxy",
                    label: "高速公路路产赔偿协议",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    isShow: false,
                    compensationMethod: [1, 2],

                },
                {
                    code: "new_hftzd_list",
                    label: "高速公路恢复通知单",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: true,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: true,
                    isShow: false,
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
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    isShow: false,
                    compensationMethod: [2],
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
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    isShow: false,
                    compensationMethod: [2],

                },
                {
                    code: "new_hfysd_list",
                    label: "高速公路路产恢复验收单",
                    state: 0,
                    // 是否缴费
                    isRecover: false,
                    // 是否是自行恢复
                    isRecovery: false,
                    // 是否逃逸
                    isEscape: false,
                    // 验收审核
                    isAcceptance: true,
                    isShow: false
                },
                {
                    code: "new_pjfyj",
                    label: "高速公路路产赔（补）偿缴费票据复印件",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: false,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    // tab切换的缴费
                    tabPay: true,
                    isShow: false,
                    compensationMethod: [1],
                },
                {
                    code: "new_wts",
                    label: "委托书",
                    state: 0,
                    // 是否缴费
                    isRecover: true,
                    // 是否是自行恢复
                    isRecovery: false,
                    // 是否逃逸
                    isEscape: true,
                    // 验收审核
                    isAcceptance: false,
                    // tab切换的缴费
                    tabPay: true,
                    isShow: false,
                    compensationMethod: [1],
                }
            ],
            // 赔补偿文书上传的数据(旧文书)
            oldDocumentList: [
                {
                    code: "kybg",
                    label: "高速公路赔（补）偿事件现场勘察报告",
                    state: 0,
                },
                {
                    code: "kcpmt",
                    label: "高速公路现场勘察平面图",
                    state: 0,
                },

                {
                    code: "tzs",
                    label: "高速公路赔（补）偿通知书",
                    state: 0,
                },
                {
                    code: "tzs_cg",
                    label: "高速公路赔（补）偿通知书（存根）",
                    state: 0,
                },
                {
                    code: "fyj",
                    label: "高速公路驾驶证行车证复印件",
                    state: 0,
                },
                {
                    code: "zp",
                    label: "高速公路事件现场照片",
                    state: 0,
                },
                {
                    code: "pjfyj",
                    label: "高速公路票据复印件",
                    state: 0,
                },
                {
                    code: "hz",
                    label: "高速公路赔（补）偿通知书送达回证",
                    state: 0,
                },
                {
                    code: "jabg",
                    label: "高速公路赔（补）偿事件办结报告",
                    state: 0,
                },
                {
                    code: "pcxy",
                    label: "高速公路路产赔（补）偿协议",
                    state: 0,
                },

                {
                    code: "dcb",
                    label: "高速公路路产损坏调查表",
                    state: 1,
                },

            ],
            columns2: [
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
            columns4: [
                { type: "seq", title: "序号", align: "center", width: 60 },
                {
                    title: "修改费用",
                    field: "applyClaimAmount",
                    align: "center",
                },
                {
                    title: "修改费用原因",
                    field: "applyReason",
                    align: "center",
                },
                {
                    title: "申请时间",
                    field: "applyTime",
                    align: "center",
                },
                {
                    title: "附件",
                    slots: { default: "fileList" },
                    align: "center",
                },
                {
                    title: "审核状态",
                    slots: { default: "auditStatus" },
                    align: "center",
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
            isInfo: false,

            // 审核表格
            columns3: [
                {
                    title: "时间",
                    field: "processTime",
                    align: "center",
                },
                {
                    title: "审核项",
                    field: "remark",
                    align: "center",
                },
                {
                    title: "操作人",
                    field: "userName",
                    align: "center",
                },
                {
                    title: "审核状态",
                    field: "processStatus",
                    align: "center",
                },
                {
                    title: "审核意见",
                    field: "systemMsg",
                    align: "center",
                },

            ],

        };
    },
    computed: {

        // 处理文书显示问题
        currentDocList() {
            let arr = this.documentList.filter(t => t.isShow)
            // 详情页不做限制  审核页需要审核对应的文书
            if (!this.isInfo) {

                // tab切换的缴费
                // if (this.activeName == 'payment') {
                //     arr = this.documentList.filter(t => t.tabPay)
                //     return arr
                // }
                // // 验收审核
                if (this.activeName == 'acceptance') {
                    arr = this.documentList.filter(t => t.isAcceptance)
                    return arr
                }
                // 缴费的审核-逃逸且不是 【缴费及自行恢复】
                if (this.ruleForm.isEscape == 1 & this.ruleForm.compensationMethod != 3 && this.ruleForm.completeStatus == 2) {
                    arr = this.documentList.filter(t => t.isEscape && !t.compensationMethod)
                    // 逃逸-缴费
                    if (this.ruleForm.compensationMethod == 1) {
                        arr = this.documentList.filter(t => t.isEscape && t.compensationMethod?.includes(1))
                    }
                    // 逃逸-自行恢复
                    if (this.ruleForm.compensationMethod == 2) {
                        arr = this.documentList.filter(t => t.isEscape && t.compensationMethod?.includes(2))
                    }
                    return arr
                }

                // 缴费的审核-逃逸-【缴费及自行恢复】
                if (this.ruleForm.isEscape == 1 & this.ruleForm.compensationMethod == 3 && this.ruleForm.completeStatus == 2) {
                    arr = this.documentList.filter(t => t.isEscape && !t.compensationMethod)
                    // 逃逸-缴费
                    if (this.ruleForm.isRecover == 0) {
                        arr = this.documentList.filter(t => t.isEscape && t.compensationMethod?.includes(1))
                    }
                    // 逃逸-自行恢复
                    if (this.ruleForm.isRecover == 1) {
                        arr = this.documentList.filter(t => t.isEscape && t.compensationMethod?.includes(2))
                    }
                    return arr
                }

                // 缴费审核-普通缴费审核
                if (this.ruleForm.isRecover == 0 && this.ruleForm.isEscape != 1 && this.ruleForm.compensationMethodChild == 1 && this.ruleForm.payoutStatus == 1) {
                    arr = this.documentList.filter(t => t.isRecover)

                    // 如果是缴费及自行恢复 需要过滤掉票据   不然在 缴费及自行恢复-缴费阶段 中会出现
                    // if (this.ruleForm.compensationMethod == 3) {
                    //     arr = arr.filter(t => t.code != 'new_pjfyj')
                    // }

                    return arr
                }

                //  缴费审核-普通自行恢复审核
                if (this.ruleForm.isRecover == 1 && this.ruleForm.isEscape != 1 && this.ruleForm.compensationMethodChild == 2 && this.ruleForm.payoutStatus == 1) {
                    arr = this.documentList.filter(t => t.isRecovery)
                    return arr
                }

            }

            return arr
        },
        // 编号
        businessNo() {
            // 去掉工单id的XC  然后再用正则匹配字母可得到 公司缩写
            let abbreviation = this.ruleForm?.businessId?.substring(2).match(/[a-zA-Z]+/g);
            //  时间
            let time = moment(this.ruleForm.createTime).format('YYMMDD')
            // 第几个工单  用时间去切割开  例："XCSTCS102892024061301".split('20240613') 得到 ['XCSTCS10289', '01']
            let num = this.ruleForm?.businessId?.split(moment(this.ruleForm.createTime).format('YYYYMMDD'))[1]
            let No = abbreviation + '-' + this.ruleForm.orgId + '-' + time + num
            return No
        },

    },
    mounted() {
        this.isInfo = false
        // 查看页
        if (this.$route.query.type == 'info') {
            this.isInfo = true
        }
        // 修改费用审核
        if (this.$route.query.changeMoney) {
            this.isAuditMoney = true
        }
        this.getData()

    },

    methods: {

        async handleDC() {
            this.downloadGet(
                `/roadProducts/tReportClaimInfo/exportLossesInfo/${this.$route.query.id}`,
                `路产损失清单_${new Date().getTime()}.xlsx`
            );
        },

        setLossesInfoData() {
            let arr = []
            arr = this.ruleForm.isRecover == 0 ? this.ruleForm.paymentLosses : this.ruleForm.isRecover == 1 ? this.ruleForm.selfRecoverLosses : []
            this.lossesInfoData = JSON.parse(JSON.stringify(arr))

            let lossesDataList = this.ruleForm.compensationMethod != 3 ? this.ruleForm.lossesInfoList : this.lossesInfoData
            //   处理清单总计
            let num = 0;
            lossesDataList?.map((t) => {
                num += Number(t.subtotal);
            });
            this.footerData[0][6] = num + '元';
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
            this.setLossesInfoData()
        },
        tabClick(e) {
            if (!e.isClick) return
            this.activeName = e.id
        },
        toShowView(row) {
            // 用来判断显示预览页的组件
            let codeData = {
                new_kyjl: 'kybgCom',
                new_tzs: 'tzsCom',
                new_zfyj: 'zfyjCom',
                new_tyjl: 'tyjlCom',
                new_xczp: 'zpCom',
                new_hftzd_list: 'hftzdCom',
                new_hfysd_list: 'hfysdCom',
                new_hfsqs: 'hfsqsCom',
                new_pcxy: 'pcxyCom',
                new_pjfyj: 'pjfyjCom',
            }



            let docList = []
            let unShowDoc = ['new_hfzz']
            this.currentDocList.map((t, index) => {
                // 过滤掉不需要在文书预览页面显示的
                if (unShowDoc.includes(t.code)) {
                    return
                }
                docList.push({
                    code: t.code,
                    label: t.label,
                    index,
                    comp: codeData[t.code]
                })
            })
            this.$router.push({
                path: '/compensationManagement/showDoc',
                query: {
                    id: this.ruleForm.businessId,
                    // 如果点的是不需要在预览页面显示的文书  那就传第一个 默认显示第一个文书
                    code: unShowDoc.includes(row.code) ? docList[0].code : row.code,
                    docList
                },
            })
        },

        submitFn() {

            if (this.parmas.status == 0 && !this.parmas.comment) {
                this.$message.warning('请填写审核意见')
                return
            }


            this.$confirm(`确认${this.parmas.status == 1 ? '通过' : '不通过'}审核吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {


                    this.parmas.id = this.ruleForm.id;
                    // 如果是逃逸-验收  且是缴费及自行恢复 只改一个状态(因为都放一起填报了)
                    this.parmas.compensationMethodChild = this.ruleForm.isEscape == 1 && this.ruleForm.compensationMethod == 3 ? 1 : this.ruleForm.compensationMethodChild;
                    this.parmas.compensationMethod = this.ruleForm.compensationMethod;


                    // 1-路赔办结、2-路赔缴费、3-路赔验收
                    switch (this.activeName) {
                        case 'completion':
                            this.parmas.type = 1
                            break;
                        case 'payment':
                            this.parmas.type = 2
                            break;
                        case 'acceptance':
                            this.parmas.type = 3
                            break;

                        default:
                            break;
                    }

                    approval(this.parmas)
                        .then((res) => {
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
        // 修改费用审核
        submitMoneyFn() {

            if (this.AuditParams.status == 0 && !this.AuditParams.approveOpinion) {
                this.$message.warning('请填写审核意见')
                return
            }
            this.$confirm(`确认${this.AuditParams.status == 1 ? '通过' : '不通过'}审核吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {
                    // 筛选出未审核的那一项

                    let obj = this.ruleForm.amountModifyApplieList.find(i => i.approveStatus == 0)

                    passChangeMoney({ ...this.AuditParams, id: this.ruleForm.id, applyId: obj.applyId })
                        .then((res) => {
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
        footerMethod() {
            // 接收二维数组
            return this.footerData;
        },

        //获取初始化数据
        async getData() {
            this.loading = true
            let { data } = await detailTReportClaimInfo(this.$route.query.id)
            // tab栏状态判断
            if (data.completeStatus == 1) {
                this.tabsList[0].isClick = true
            } else {
                if (data.acceptanceStatus == 1 || data.acceptanceStatus1 == 1) {
                    this.activeName = 'acceptance'
                    this.tabsList[1].isClick = true
                }
                if (data.payoutStatus == 1) {
                    this.tabsList[2].isClick = true
                    this.activeName = 'payment'
                }
            }
            this.currentCompanyId = data.companyId
            // 避免doc为null
            data.doc = data.doc || this.ruleForm.doc
            this.ruleForm = data

            // 是否逃逸 默认否
            this.ruleForm.isEscape = data.isEscape || '0'
            // 是否自行恢复
            // this.ruleForm.isRecover = 
            this.$set(this.ruleForm, 'isRecover', data.isRecover || '0')
            this.ruleForm.compensationMethodChild = this.ruleForm.compensationMethodChild || '1'
            this.ruleForm.compensationMethod = this.ruleForm.compensationMethod || '1'

            // 改变单选框
            if (this.ruleForm.completeStatus1 == 1 || this.ruleForm.acceptanceStatus1 == 1) {
                this.ruleForm.compensationMethodChild = '2'
            }

            this.setLossesInfoData()
            if (data.doc) {
                let doc = data.doc
                // 判断是新文书 还是旧文书(2024-05-06 之后都是新文书)
                let oldDate = new Date('2024-05-06 00:00:00').getTime()
                let newDate = new Date(data.createTime).getTime()
                this.isOldDocument = newDate <= oldDate ? true : false

                if (this.isOldDocument) {
                    // 旧文书
                    this.oldDocumentList.map(t => {
                        // 如果有该文书  就改变状态
                        if (doc[t.code] && doc[t.code].length > 0) {
                            t.state = 1;
                            t.fileList = doc[t.code]
                            t.isShow = true
                            // 用来发请求的数据
                        } else {
                            t.fileList = []
                        }
                    })
                } else {
                    // 新文书
                    this.documentList.map(t => {
                        // 如果有该文书  就改变状态
                        if (doc[t.code] && doc[t.code].length > 0) {
                            t.state = 1;
                            t.fileList = doc[t.code]
                            t.isShow = true
                            // 用来发请求的数据
                        } else {
                            t.fileList = []
                        }
                    })
                }


            }

            // 这个接口请求回来的字段是不带 new_ 的  请求的是在线编辑数据
            let res = await getAllDocData(this.$route.query.id)
            for (let key2 in res.data) {
                if (res.data[key2]) {
                    // 处理赔补偿文书状态
                    this.documentList.map((t) => {
                        if (t.code.replace('new_', '') == key2) {
                            t.state = 1;
                            t.isShow = true
                        }
                        if (t.code == 'new_hfysd_list' && res.data.hfysdList && res.data.hfysdList[0].squadronLeaderId) {
                            t.state = 1;
                             t.isShow = true
                        }
                        if (t.code == 'new_hftzd_list' && res.data.hftzdList && res.data.hftzdList[0].sdrId) {
                            t.state = 1;
                             t.isShow = true
                        }
                    });
                }
            }

            this.isInfo && this.setInfoDoc(this.ruleForm)

            this.loading = false

        },

        setInfoDoc(data) {
            let arr = [
                'new_kyjl',
                'new_zfyj',
                'new_tyjl',
                'new_xczp',
                'new_tzs',
                'new_pcxy',
                'new_hftzd',
                'new_hfsqs',
                'new_hfzz',
                'new_hfysd',
                'new_pjfyj',]
            // 未逃逸
            if (data.isEscape == 0) {

                let arr1 = ['new_kyjl', 'new_zfyj', 'new_xczp', 'new_tzs', 'new_pcxy']
                // 办结-缴费
                if (data.compensationMethod == 1) {
                    this.infoDoc.completion = this.documentList.filter(t => arr1.includes(t.code))
                }

                let arr2 = ['new_kyjl', 'new_zfyj', 'new_xczp', 'new_tzs', 'new_pcxy', 'new_hfsqs', 'new_hfzz']
                // 办结-自行恢复
                if (data.compensationMethod == 2) {
                    this.infoDoc.completion = this.documentList.filter(t => arr2.includes(t.code))
                }

                // 办结-缴费及自行恢复
                if (data.compensationMethod == 3) {

                    // 办结-缴费及自行恢复-缴费
                    this.infoDoc.completion = this.documentList.filter(t => arr1.includes(t.code))

                    // 办结-缴费及自行恢复-自行恢复
                    this.infoDoc.completion2 = this.documentList.filter(t => arr2.includes(t.code))
                }


                // 普通缴费
                let arr3 = ['new_pjfyj', 'new_wts']
                this.infoDoc.payment = this.documentList.filter(t => arr3.includes(t.code))

                // 普通验收
                let arr4 = ['new_hfysd_list', 'new_hftzd_list']
                this.infoDoc.acceptance = this.documentList.filter(t => arr4.includes(t.code))

            } else if (data.isEscape == 1) { //逃逸
                // 逃逸-办结
                let arr5 = ['new_tyjl', 'new_xczp']
                this.infoDoc.completion = this.documentList.filter(t => arr5.includes(t.code))



                // 缴费-缴费
                let arr6 = ['new_kyjl', 'new_zfyj', 'new_tzs', 'new_pcxy', 'new_pjfyj', 'new_wts']
                if (data.compensationMethod == 1) {
                    this.infoDoc.payment = this.documentList.filter(t => arr6.includes(t.code))
                }

                // 缴费-自行恢复
                let arr7 = ['new_kyjl', 'new_zfyj', 'new_tzs', 'new_pcxy', 'new_hfsqs', 'new_hfzz']
                if (data.compensationMethod == 2) {
                    this.infoDoc.payment = this.documentList.filter(t => arr7.includes(t.code))
                }
                // 缴费-缴费及自行恢复
                if (data.compensationMethod == 3) {

                    // 缴费-缴费及自行恢复-缴费
                    this.infoDoc.payment = this.documentList.filter(t => arr6.includes(t.code))

                    // 缴费-缴费及自行恢复-自行恢复
                    this.infoDoc.payment2 = this.documentList.filter(t => arr7.includes(t.code))

                }

                // 逃逸-验收
                let arr8 = ['new_hfysd', 'new_hftzd']
                this.infoDoc.acceptance = this.documentList.filter(t => arr8.includes(t.code))


            }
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

.details_view {
    padding: 15px;
    background-color: #ecf0f4;
    min-height: 100vh;

    .tabs {
        display: flex;
        align-items: center;
        padding: 10px 20px 30px;

        .tab_item {
            padding: 5px 35px;
            border: 1px solid #eee;
            cursor: pointer;

            &:first-child {
                border-top-left-radius: 8px;
                border-bottom-left-radius: 8px;
            }

            &:last-child {
                border-top-right-radius: 8px;
                border-bottom-right-radius: 8px;
            }
        }
    }



    .card {
        background: #ffffff;
        box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
        border-radius: 4px;
        padding-bottom: 15px;
        font-size: 14px;
        margin-bottom: 25px;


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