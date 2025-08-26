<!-- 机构报表 -->
<template>
    <div class="app-container" v-loading="table.loading">
        <div class="params">
            <el-form :inline="true" ref="ruleForm" :model="formInline">
                <el-form-item label="公司类型" prop="companyType">
                    <el-select v-model="companyType" clearable placeholder="请选择" @change="depTypeChange">
                        <el-option v-for="item in depType" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="公司名称" prop="companyId">
                    <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                        <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId"></el-option>
                    </el-select>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="getData">查询</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button @click="resetForm('ruleForm')">重置</el-button>
                </el-form-item>
            </el-form>
            <el-row>
                <el-button type="primary" @click="exportReport()">导出报表<i class="el-icon-arrow-right"></i></el-button>
            </el-row>
        </div>
        <!-- 表格数据 -->
        <div>
            <!-- :pager-config="table.page" 分页功能(暂时不要) -->
            <vxe-grid border resizable auto-resize max-height="800" @page-change="handlePageChange" :columns="columns"
                :data="table.datas" class="mytable-scrollbar">

                <template #option="{ row }">

                    <span @click="detailsView(row)" style="cursor: pointer;color: #189dfe;">详情</span>

                </template>

            </vxe-grid>
        </div>
    </div>
</template>
    
<script>
import { getDeptReport } from "@/api/businessReport";
import { getDeptList, } from "@/api/common.js";
export default {
    data() {
        return {
            isShow: false,
            formInline: {
                companyType: '',
                companyId: '',
            },
            companyType: null,
            depType: [],
            depList: [],

            // 表格配置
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

                {
                    title: "公司名称",
                    field: "companyDesc",
                    align: "center",
                },
                {
                    title: "部门/大队数量",
                    field: "ddCnt",
                    align: "center",
                },
                {
                    title: "路网运行保障队数量",
                    field: "xcCnt",
                    align: "center",
                },
                {
                    title: "清障服务站点数量",
                    field: "qzCnt",
                    align: "center",
                },
                // {
                //     title: "巡查清障队伍数量",
                //     field: "roadAndWreckerCoun   t",
                //     align: "center",
                // },
                // {
                //     title: "队伍总数",
                //     field: "totalCnt",
                //     align: "center",
                // },

                {
                    title: "操作",
                    slots: { default: 'option' },
                    align: "center",
                    width: '150'
                },
            ],
        };
    },
    watch: {
        'formInline.resource': {
            handler(news) {
                if (news != 3) {
                    this.formInline.date = []
                }
            }
        }
    },
    mounted() {
        this.getDptData();
        this.getData()
    },
    methods: {

        // 跳转机构信息
        detailsView(data) {
            // console.log(data);
            this.$router.push({
                path: '/organizationManagement/organizational/information',
                query: {
                    companyDesc: data.companyDesc
                }
            })
        },

        async depTypeChange(e) {
            if (!e) {
                this.formInline.companyType = ''
                return
            }
            this.formInline.companyType = e == 102 ? 2 : 1
            const res1 = await getDeptList({ parentId: e, status: 0 });
            this.depList = res1.data;
        },

        returnData() {
            this.table.loading = true
            this.companyType = null
            this.formInline.companyType = null
            this.formInline.companyId = null
            this.formInline.deptId = null
            if (this.isShow) {
                this.columns.splice(1, 1)
                this.isShow = false
            }
            this.getData()
        },
        // 表格合并咧方法
        colspanMethod({ row, $rowIndex, column, data }) {
            // console.log(row);
            let fields = ['companyDesc', 'orgDesc']
            let cellValue = row[column.property]
            if (cellValue && fields.includes(column.property)) {
                let prevRow = data[$rowIndex - 1]
                let nextRow = data[$rowIndex + 1]
                if (prevRow && prevRow[column.property] == cellValue) {
                    return { rowspan: 0, colspan: 0 }
                } else {
                    let countRowspan = 1
                    while (nextRow && nextRow[column.property] == cellValue) {
                        nextRow = data[++countRowspan + $rowIndex]
                    }
                    if (countRowspan > 1) {
                        return { rowspan: countRowspan, colspan: 1 }
                    }
                }
            }
        },


        // 列表单元格样式
        tableCellStyle({ row, column, rowIndex, columnIndex }) {
            let rowStyle = {}

            if (columnIndex == 0 && column.field == "companyDesc" && !this.isShow && row.companyDesc != '总计') {
                rowStyle.color = '#1890ff'
                rowStyle.cursor = 'pointer'

            }
            return rowStyle
        },


        exportReport() {
            this.table.loading = true;
            const param = {
                ...this.formInline,
                // pageNum: this.table.page.currentPage,
                // pageSize: this.table.page.pageSize,
                // companyType: this.companyType
            };
            this.download('/roadProducts/businessReport/exportStatDept', {
                ...param
            }, `机构报表_${new Date().getTime()}.xlsx`)
            this.table.loading = false;
        },

        changeTJSJ(value) {
            if (value != 3) {
                this.formInline.date = [];
            }
        },
        async getDptData() {
            const res = await getDeptList({ parentId: 100, status: 0 });
            this.depType = res.data;
        },
        resetForm(formName) {
            this.returnData()

            // this.$refs[formName].resetFields();
        },
        handlePageChange({ currentPage, pageSize }) {
            this.table.page.currentPage = currentPage;
            this.table.page.pageSize = pageSize;
            this.getData();
        },
        async getData() {
            this.table.loading = true;
            const param = {
                ...this.formInline,
                // pageNum: this.table.page.currentPage,
                // pageSize: this.table.page.pageSize,
            };
            const res = await getDeptReport(param);

            this.table.datas = res.data;

            // this.table.datas = this.table.datas.filter((t) => {
            //     if (t.companyType == '总计') {
            //         t.companyDesc = '总计'
            //     }
            //     return t.companyDesc;
            // });

            this.table.loading = false;

        },
    },
};
</script>
    
<style lang="scss" scoped>
.params {
    display: flex;
    justify-content: space-between;
}
</style>