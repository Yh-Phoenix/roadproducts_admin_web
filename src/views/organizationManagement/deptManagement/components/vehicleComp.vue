<template>
    <div class="vehicle_comp">
        <el-button type="primary" style="margin-bottom: 15px;" @click="setAdd">新增</el-button>
        <el-button type="primary" style="margin-bottom: 15px;" @click="handleExport">导出</el-button>
        <vxe-grid :pager-config="table.page" border resizable auto-resize height="700" @page-change="handlePageChange"
            :loading="table.loading" :columns="columns" :data="table.datas">

            <template #useType="{ row }">
                <div style="display: flex;align-items: center;justify-content: center;">
                    <span :style="{ background: row.useType == '1' ? '#1ab74a' : '#d01d1d' }"
                        style="display: inline-block;width: 10px;height: 10px;border-radius: 50%;margin-right: 4px;">
                    </span>
                    <span>
                        {{ row.useTypeName }}
                    </span>
                </div>
            </template>
            <template #optionImg="{ row }">
                <img v-if="row.vehiclePic" @click="setFD(row)" :src="setImgUrl(row)" style="width: 50px;height: 50px;"
                    class="img_w" alt="">
            </template>
            <template #isInstallDevice="{ row }">
                <div> {{ row.isInstallDevice == "1" ? "是" : "否" }} </div>
            </template>
            <template #isInstallCamera="{ row }">
                <div>{{ row.isInstallCamera == "1" ? "是" : "否" }}</div>
            </template>

            <template #operation="{ row }">
                <el-button type="text" @click="handleEdit(row)">修改</el-button>
                <el-button type="text" @click="handleDel(row)">删除</el-button>
            </template>

        </vxe-grid>

        <details-dialog :search="crow" ref="details" @notice="handleQuery" :show.sync="isShowAdd"></details-dialog>

        <el-dialog :visible.sync="imgDialogVisible" size="full" :modal="false" title="查看大图片">
            <img width="100%" :src="imgUrl" alt="" />
        </el-dialog>
    </div>
</template>
  
<script>
import { reqRoadProductsList } from "@/api/common";
import {
    reqTVehicleInfoDel,
} from '@/api/organizationManagement'
const detailsDialog = () => import("../../unitDetails/vehicleInfo/details.vue");
export default {
    components: { detailsDialog },
    props: ['deptId'],
    watch: {
        // 监听传过来的id 如果改变就重新获取数据 重新渲染表格
        deptId: {
            handler(n, o) {
                // console.log(n);
                this.handleQuery(n)
                this.crow.deptId = n
            },
            immediate: true
        }
    },
    data() {
        return {
            table: {
                loading: true,
                page: {
                    currentPage: 1,
                    pageSize: 10,
                    pageSizes: [10, 20, 50],
                    total: 0,
                },
                datas: []
            },
            columns: [
                {
                    title: "公司名称",
                    field: "companyDesc",
                    align: "center",
                },
                {
                    title: "部门名称",
                    field: "orgDesc",
                    align: "center",
                },
                {
                    title: "车牌号码",
                    field: "vehicleNo",
                    align: "center",
                },
                {
                    title: "车辆分类",
                    field: "vehicleClassName",
                    align: "center",
                },
                {
                    title: "车辆类型",
                    field: "vehicleTypeName",
                    align: "center",
                },
                {
                    title: "购置/调拨日期",
                    field: "purchaseDate",
                    align: "center",
                },
                {
                    title: "使用状态",
                    slots: { default: "useType" },
                    align: "center",
                },
                {
                    title: "车辆照片",
                    slots: { default: "optionImg" },
                    align: "center",
                },
                {
                    title: "安装定位设备",
                    slots: { default: "isInstallDevice" },
                    align: "center",
                },
                {
                    title: "安装云台",
                    slots: { default: "isInstallCamera" },
                    align: "center",
                },
                {
                    title: "设备平台",
                    field: "devicePlatformDesc",
                    align: "center",
                },
                {
                    title: "备注",
                    field: "remark",
                    align: "center",
                },
                {
                    title: "操作",
                    // field: "companyName",
                    slots: { default: 'operation' },
                    align: "center",
                },
            ],

            // 图片弹窗
            imgDialogVisible: false,
            imgUrl: '',

            // 添加弹窗
            isShowAdd: false,

            // 传给详情页的数据(只用到了公司名称)
            crow: {},

        };
    },

    mounted() {

    },

    methods: {
        handleExport() {
            let queryParams = {
                ...this.formInline,
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: this.deptId,
            }
            this.download('/roadProducts/tVehicleInfo/export', {
                ...queryParams
            }, `车辆管理_${new Date().getTime()}.xlsx`)
        },

        // 新增按钮
        setAdd() {
            this.isShowAdd = true;
            this.crow.deptId = this.deptId
            if(!this.crow.deptId) this.crow.deptId = 99 //在未选择树的时候默认为系统
            this.$nextTick(() => {
                this.$refs.details.setUrl("add");
                this.$refs.details.initData(this.crow)
                this.$refs.details.resetForm("ruleForm");
            })
        },

        // 列表删除按钮
        handleDel(row) {
            this.$confirm(`确定删除该条数据吗?`, "提示", {
                confirmButtonText: "确定",
                cancelButtonText: "取消",
                type: "warning",
            })
                .then(() => {
                    reqTVehicleInfoDel(row.id)
                        .then((res) => {
                            // console.log({
                            //   res: res,
                            // });
                            if (res.code == 200) {
                                this.$message({
                                    message: "成功!",
                                    type: "success",
                                });
                                this.handleQuery();
                            }
                        })
                        .catch((err) => {
                            console.log(err);
                        });
                })
                .catch(() => { });
        },

        // 列表修改按钮
        handleEdit(row) {
            this.crow.deptId = row.companyId
            this.$nextTick(() => {
                this.$refs.details.initData(this.crow)
                this.$refs.details.getInfo(row.id);
                this.$refs.details.setUrl("edit");
            })

        },
        // 设置图片路径
        setImgUrl(row) {
            return row.vehiclePic ? process.env.VUE_APP_BASE_API + row.vehiclePic : '';
        },
        // 点击图片
        setFD(row) {
            this.imgUrl = process.env.VUE_APP_BASE_API + row.vehiclePic;
            this.imgDialogVisible = true;
        },

        // 页码改变
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.handleQuery();
        },

        /** 获取列表数据 */
        handleQuery(n) {
            this.table.loading = true;
            let queryParams = {
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: n || this.deptId,
            }
            reqRoadProductsList(queryParams).then(response => {
                this.table.datas = response.rows;
                this.table.page.total = response.total;
                this.table.loading = false;
            }
            );
        },
    },
};
</script>