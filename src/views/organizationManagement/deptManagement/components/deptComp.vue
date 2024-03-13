<!-- 部门管理组件 -->
<template>
    <div class="dept_comp">
        <el-button type="primary" style="margin-bottom: 15px;" @click="handleExport">导出</el-button>
        <vxe-grid :pager-config="table.page" border resizable auto-resize height="700" @page-change="handlePageChange"
            :loading="table.loading" :columns="columns" :data="userList">

        </vxe-grid>
    </div>
</template>

<script>
import { getDeptList, deptListExport } from "@/api/system/dept";

export default {
    props: ['deptId'],
    watch: {
        // 监听传过来的id 如果改变就重新获取数据 重新渲染表格
        deptId: {
            handler(n, o) {
                // console.log(n);
                this.handleQuery(n)
            },
            immediate: true
        }
    },

    data() {
        return {
            // 用户表格数据
            userList: null,
            table: {
                loading: true,
                page: {
                    currentPage: 1,
                    pageSize: 10,
                    pageSizes: [10, 20, 50],
                    total: 0,
                },

            },
            columns: [
                {
                    title: "公司名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "所辖路保队",
                    field: "deptName",
                    align: "center",
                },
                {
                    title: "部门职能",
                    field: "deptFunctions",
                    align: "center",
                },
                {
                    title: "负责人",
                    field: "leader",
                    align: "center",
                },
                {
                    title: "电话",
                    field: "phone",
                    align: "center",
                },
                {
                    title: "办公驻地",
                    field: "location",
                    align: "center",
                },
                {
                    title: "辖区对应执法机构",
                    field: "lawEnforcementAgency",
                    align: "center",
                },
                {
                    title: "辖区对应高速交警支队",
                    field: "trafficControlAgency",
                    align: "center",
                },
            ]
        };
    },

    mounted() {
        // this.handleQuery()
    },

    methods: {

        // 页码改变
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.handleQuery();
        },

        handleExport() {
            let queryParams = {
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: this.deptId,
            }
            this.download('/roadProducts/dept/deptListExport', {
                ...queryParams
            }, `部门管理_${new Date().getTime()}.xlsx`)
        },

        /** 查询用户列表 */
        handleQuery(n) {
            this.table.loading = true;
            let queryParams = {
                pageNum: this.table.page.currentPage,
                pageSize: this.table.page.pageSize,
                ancestors: n || this.deptId,
            }
            getDeptList(queryParams).then(response => {

                this.userList = response.rows;
                this.table.page.total = response.total;
                this.table.loading = false;
            }
            );
        },
    },
};
</script>