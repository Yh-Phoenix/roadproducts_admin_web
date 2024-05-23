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
                        <div class="order_num"> 订单编号：{{ detailInfo.businessId }}</div>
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
                        <span
                            style="color: #2F7EF5; padding: 5px; background: #F2F2FD;border-radius: 2px 2px 2px 2px;">{{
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
                </el-row>

                <el-row style="margin-bottom: 15px;">
                    <el-col :span="4">
                        <span>巡查注意事项：</span>
                        <span style="color: black;">{{ detailInfo.inspectionPrecautions }}</span>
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
                    <el-table-column label="车辆运行和设备器材使用情况" prop="startTime" align="center">
                        <template slot-scope="scope">
                            {{ scope.row.childList && scope.row.childList[0] && scope.row.childList[0].healthDesc }}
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
                        <svg style="margin-right: 8px;" t="1715412342089" class="icon" viewBox="0 0 1024 1024"
                            version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1858" width="14" height="14"
                            data-spm-anchor-id="a313x.search_index.0.i2.42e13a81vpWMTg">
                            <path
                                d="M1024 512C1024 229.230204 794.769796 0 512 0 229.230204 0 0 229.230204 0 512 0 794.769796 229.230204 1024 512 1024 794.769796 1024 1024 794.769796 1024 512ZM70.62069 512C70.62069 268.232934 268.232934 70.62069 512 70.62069 755.767066 70.62069 953.37931 268.232934 953.37931 512 953.37931 755.767066 755.767066 953.37931 512 953.37931 268.232934 953.37931 70.62069 755.767066 70.62069 512ZM512.015395 476.689655C521.717389 476.689655 529.655172 484.608406 529.655172 494.329432L529.655172 247.187809C529.655172 227.686435 513.846184 211.877464 494.344828 211.877464 474.843471 211.877464 459.034483 227.686435 459.034483 247.187809L459.034483 494.329432C459.034483 523.649148 482.752565 547.310345 512.015395 547.310345L759.157018 547.310345C778.658392 547.310345 794.467363 531.501356 794.467363 512 794.467363 492.498644 778.658392 476.689655 759.157018 476.689655L512.015395 476.689655Z"
                                fill="#2F7EF5" p-id="1859"></path>
                        </svg> 任务总耗时：{{ detailInfo.sumConsumeTime }}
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
            <div class="table_view" style="padding: 0 25px 25px; ">
                <el-table v-if="!loading" border stripe :data="detailInfo.childList[0].nodeList">
                    <el-table-column width="200" label="发现时间" prop="time" align="center" />
                    <el-table-column width="200" label="构造物类型" prop="structureTypeDesc" align="center" />
                    <el-table-column label="巡查情况" prop="patrolDesc" align="center" />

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
        </section>

        <section class="section_card">
            <div class="title">审核记录</div>

            <el-row style="padding: 15px 35px;" v-for="item in detailInfo.processList">
                <el-col :span="4">
                    <span>时间：</span>
                    <span style="color: black;">{{ detailInfo.processTime }}</span>
                </el-col>
                <el-col :span="4">
                    <span>审核人员：</span>
                    <span style="color: black;">{{ detailInfo.userName }}</span>
                </el-col>
                <el-col :span="4">
                    <span>审核状态：</span>
                    <span style="color: black;">{{ detailInfo.processStatus }}</span>
                </el-col>
                <el-col :span="4">
                    <span>审核意见：</span>
                    <span style="color: black;">{{ detailInfo.systemMsg }}</span>
                </el-col>
            </el-row>
        </section>

        <section class="section_card">
            <div style="display: flex;justify-content: center;align-items: center;">
                <el-button @click="$router.go(-1)">返回</el-button>
            </div>
        </section>
    </div>
</template>

<script>
import { gettReportRoadInfo } from "@/api/roadSecurity/index.js";

export default {

    data() {
        return {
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
        };
    },

    mounted() {
        this.getData()
    },

    methods: {

        async getData() {
            this.loading = true
            let { data } = await gettReportRoadInfo(this.$route.query.id);

            this.detailInfo = data

            // 防止空值
            if (!this.detailInfo.childList || !this.detailInfo.childList[0] || !this.detailInfo.childList[0].nodeList) {
                this.detailInfo.childList[0].nodeList = []
            }

            console.log(this.detailInfo);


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
</style>