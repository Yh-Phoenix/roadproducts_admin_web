<template>
    <div class="road_comp">
        <el-button type="primary" style="margin-bottom: 15px;">新增</el-button>
        <el-button type="primary" style="margin-bottom: 15px;">导出</el-button>
        <vxe-grid :pager-config="table.page" border resizable auto-resize height="700" @page-change="handlePageChange"
            :loading="table.loading" :columns="columns" :data="table.datas">

        </vxe-grid>
    </div>
</template>
  
<script>
import { listUser } from "@/api/system/user";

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
                    title: "部门名称",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "所辖路保队",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "部门职能",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "负责人",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "电话",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "办公驻地",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "辖区对应执法机构",
                    field: "companyName",
                    align: "center",
                },
                {
                    title: "辖区对应高速交警支队",
                    field: "companyName",
                    align: "center",
                },
            ]
        };
    },

    mounted() {

    },

    methods: {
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
                deptId: n || this.deptId,
            }
            listUser(this.addDateRange(queryParams)).then(response => {
                this.table.datas = response.rows;
                this.table.page.total = response.total;
                this.table.loading = false;
            }
            );
        },
    },
};
</script>