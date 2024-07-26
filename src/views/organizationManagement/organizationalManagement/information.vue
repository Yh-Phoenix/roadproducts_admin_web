<template>
    <div class="information" style="padding: 25px" v-loading="loading">

        <el-row style="margin:15px 0 ;">
            <el-select @change="changeCompany" v-model="companyName" clearable placeholder="请选择公司">
                <el-option v-for="item in selectData" :key="item.gsName" :label="item.gsName"
                    :value="item.gsName"></el-option>
            </el-select>
            <el-button style="float: right;" type="primary" @click="handleExcel()">导出</el-button>
            <el-button style="float: right;margin-right: 20px;" type="primary"
                @click="handleOrgExcel">导出机构信息</el-button>
        </el-row>
        <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="800" :columns="columns"
            class="mytable-scrollbar" :data="table.datas">

            <template #option="{ row }">

                <span @click="detailsView(row)" style="cursor: pointer;color: #189dfe;">详情</span>

            </template>
        </vxe-grid>
    </div>
</template>


<script>
export default {

    data() {
        return {
            loading: false,
            isShowDetails: false,
            companyName: '',
            columns: [
                {
                    title: "序号",
                    field: "seq",
                    align: "center",
                },
                {
                    title: "公司名称",
                    field: "gsName",
                    align: "center",
                },
                {
                    title: "路网运行保障部/大队数",
                    field: "ddNum",
                    align: "center",
                },
                {
                    title: "路保大队/部在编人员",
                    field: "lbNum",
                    align: "center",
                },
                {
                    title: "路网运行保障队数",
                    field: "zdNum",
                    align: "center",
                },
                {
                    title: "中队在编人员",
                    field: "zdzbNum",
                    align: "center",
                },
                {
                    title: "在编清障人员",
                    field: "qzNum",
                    align: "center",
                },
                {
                    title: "详情",
                    slots: { default: 'option' },
                    align: "center",
                    width: '150'
                },
            ],

            table: {
                datas: [
                    {
                        seq: 1,
                        gsName: '大同公司',
                        ddNum: 1,
                        lbNum: 21,
                        zdNum: 13,
                        zdzbNum: 191,
                        qzNum: 79,
                        id: 10030
                    },
                    {
                        seq: 2,
                        gsName: '朔州公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 7,
                        zdzbNum: 120,
                        qzNum: 25,
                        id: 10031

                    },
                    {
                        seq: 3,
                        gsName: '忻州公司',
                        ddNum: 1,
                        lbNum: 4,
                        zdNum: 10,
                        zdzbNum: 216,
                        qzNum: 49,
                        id: 10008
                    },
                    {
                        seq: 4,
                        gsName: '吕梁北公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 6,
                        zdzbNum: 85,
                        qzNum: 10,
                        id: 10032
                    },
                    {
                        seq: 5,
                        gsName: '吕梁南公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 3,
                        zdzbNum: 71,
                        qzNum: 9,
                        id: 10033
                    },
                    {
                        seq: 6,
                        gsName: '中部公司',
                        ddNum: 1,
                        lbNum: 25,
                        zdNum: 11,
                        zdzbNum: 155,
                        qzNum: 22,
                        id: 10002
                    },
                    {
                        seq: 7,
                        gsName: '太旧公司',
                        ddNum: 1,
                        lbNum: 8,
                        zdNum: 7,
                        zdzbNum: 138,
                        qzNum: 0,
                        id: 10034
                    },
                    {
                        seq: 8,
                        gsName: '临汾北公司',
                        ddNum: 1,
                        lbNum: 10,
                        zdNum: 5,
                        zdzbNum: 57,
                        qzNum: 6,
                        id: 10035
                    },
                    {
                        seq: 9,
                        gsName: '临汾南公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 5,
                        zdzbNum: 62,
                        qzNum: 20,
                        id: 10036
                    },
                    {
                        seq: 10,
                        gsName: '长治公司',
                        ddNum: 1,
                        lbNum: 5,
                        zdNum: 5,
                        zdzbNum: 84,
                        qzNum: 15,
                        id: 203
                    },
                    {
                        seq: 11,
                        gsName: '晋城公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 6,
                        zdzbNum: 81,
                        qzNum: 19,
                        id: 10038
                    },
                    {
                        seq: 12,
                        gsName: '运城公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 13,
                        zdzbNum: 244,
                        qzNum: 40,
                        id: 10040
                    },
                    {
                        gsName: '小计',
                        ddNum: 12,
                        lbNum: 112,
                        zdNum: 91,
                        zdzbNum: 1505,
                        qzNum: 294,
                        type: 2
                    },

                    {
                        seq: 1,
                        gsName: '路桥股份榆和公司',
                        ddNum: 1,
                        lbNum: 1,
                        zdNum: 2,
                        zdzbNum: 26,
                        qzNum: 0,
                        id: 10191
                    },
                    {
                        seq: 2,
                        gsName: '路桥股份平榆公司',
                        ddNum: 1,
                        lbNum: 18,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 4,
                        id: 10216
                    },
                    {
                        seq: 3,
                        gsName: '路桥集团太佳东公司',
                        ddNum: 1,
                        lbNum: 5,
                        zdNum: 2,
                        zdzbNum: 31,
                        qzNum: 9,
                        id: 10193
                    },
                    {
                        seq: 4,
                        gsName: '路桥集团运营公司',
                        ddNum: 1,
                        lbNum: 11,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 3,
                        id: 10202
                    },
                    {
                        seq: 5,
                        gsName: '路桥集团阳蟒公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 1,
                        zdzbNum: 8,
                        qzNum: 11,
                        id: 10200
                    },
                    {
                        seq: 6,
                        gsName: '路桥隰吉公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 19,
                        qzNum: 7,
                        id: 10197
                    },
                    {
                        seq: 7,
                        gsName: '路桥离隰公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10270
                    },
                    {
                        seq: 8,
                        gsName: '交投集团晋焦公司',
                        ddNum: 1,
                        lbNum: 22,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 17,
                        id: 10207
                    },
                    {
                        seq: 9,
                        gsName: '交投集团忻阜公司',
                        ddNum: 1,
                        lbNum: 9,
                        zdNum: 3,
                        zdzbNum: 56,
                        qzNum: 7,
                        id: 10209
                    },
                    {
                        seq: 10,
                        gsName: '交投集团长晋公司',
                        ddNum: 1,
                        lbNum: 14,
                        zdNum: 2,
                        zdzbNum: 24,
                        qzNum: 19,
                        id: 10205
                    },
                    {
                        seq: 11,
                        gsName: '交投集团高新公司',
                        ddNum: 1,
                        lbNum: 13,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 10,
                        id: 10214
                    },
                    {
                        seq: 12,
                        gsName: '交投集团太长公司',
                        ddNum: 1,
                        lbNum: 9,
                        zdNum: 3,
                        zdzbNum: 59,
                        qzNum: 21,
                        id: 10149
                    },
                    {
                        seq: 13,
                        gsName: '交投黎霍公司',
                        ddNum: 1,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10283
                    },
                    {
                        seq: 14,
                        gsName: '高速集团吕梁环城公司',
                        ddNum: 1,
                        lbNum: 12,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10248
                    },
                    {
                        seq: 15,
                        gsName: '高速集团朔神公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 1,
                        zdzbNum: 8,
                        qzNum: 8,
                        id: 10247
                    },
                    {
                        seq: 16,
                        gsName: '高速集团大成公司',
                        ddNum: 1,
                        lbNum: 11,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 4,
                        id: 10189
                    },
                    {
                        gsName: '小计',
                        ddNum: 12,
                        lbNum: 125,
                        zdNum: 20,
                        zdzbNum: 231,
                        qzNum: 120,
                        type: 2

                    },
                    {
                        gsName: '合计',
                        ddNum: 24,
                        lbNum: 237,
                        zdNum: 111,
                        zdzbNum: 1736,
                        qzNum: 414,
                        type: 2
                    },
                ]
,


            },

            selectData: [],

            datas2: []

        };
    },

    mounted() {

        this.selectData = this.table.datas.filter(t => t.type != 2)
        this.datas2 = [
                    {
                        seq: 1,
                        gsName: '大同公司',
                        ddNum: 1,
                        lbNum: 21,
                        zdNum: 13,
                        zdzbNum: 191,
                        qzNum: 79,
                        id: 10030
                    },
                    {
                        seq: 2,
                        gsName: '朔州公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 7,
                        zdzbNum: 120,
                        qzNum: 25,
                        id: 10031

                    },
                    {
                        seq: 3,
                        gsName: '忻州公司',
                        ddNum: 1,
                        lbNum: 4,
                        zdNum: 10,
                        zdzbNum: 216,
                        qzNum: 49,
                        id: 10008
                    },
                    {
                        seq: 4,
                        gsName: '吕梁北公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 6,
                        zdzbNum: 85,
                        qzNum: 10,
                        id: 10032
                    },
                    {
                        seq: 5,
                        gsName: '吕梁南公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 3,
                        zdzbNum: 71,
                        qzNum: 9,
                        id: 10033
                    },
                    {
                        seq: 6,
                        gsName: '中部公司',
                        ddNum: 1,
                        lbNum: 25,
                        zdNum: 11,
                        zdzbNum: 155,
                        qzNum: 22,
                        id: 10002
                    },
                    {
                        seq: 7,
                        gsName: '太旧公司',
                        ddNum: 1,
                        lbNum: 8,
                        zdNum: 7,
                        zdzbNum: 138,
                        qzNum: 0,
                        id: 10034
                    },
                    {
                        seq: 8,
                        gsName: '临汾北公司',
                        ddNum: 1,
                        lbNum: 10,
                        zdNum: 5,
                        zdzbNum: 57,
                        qzNum: 6,
                        id: 10035
                    },
                    {
                        seq: 9,
                        gsName: '临汾南公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 5,
                        zdzbNum: 62,
                        qzNum: 20,
                        id: 10036
                    },
                    {
                        seq: 10,
                        gsName: '长治公司',
                        ddNum: 1,
                        lbNum: 5,
                        zdNum: 5,
                        zdzbNum: 84,
                        qzNum: 15,
                        id: 203
                    },
                    {
                        seq: 11,
                        gsName: '晋城公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 6,
                        zdzbNum: 81,
                        qzNum: 19,
                        id: 10038
                    },
                    {
                        seq: 12,
                        gsName: '运城公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 13,
                        zdzbNum: 244,
                        qzNum: 40,
                        id: 10040
                    },
                    {
                        gsName: '小计',
                        ddNum: 12,
                        lbNum: 112,
                        zdNum: 91,
                        zdzbNum: 1505,
                        qzNum: 294,
                        type: 2
                    },

                    {
                        seq: 1,
                        gsName: '路桥股份榆和公司',
                        ddNum: 1,
                        lbNum: 1,
                        zdNum: 2,
                        zdzbNum: 26,
                        qzNum: 0,
                        id: 10191
                    },
                    {
                        seq: 2,
                        gsName: '路桥股份平榆公司',
                        ddNum: 1,
                        lbNum: 18,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 4,
                        id: 10216
                    },
                    {
                        seq: 3,
                        gsName: '路桥集团太佳东公司',
                        ddNum: 1,
                        lbNum: 5,
                        zdNum: 2,
                        zdzbNum: 31,
                        qzNum: 9,
                        id: 10193
                    },
                    {
                        seq: 4,
                        gsName: '路桥集团运营公司',
                        ddNum: 1,
                        lbNum: 11,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 3,
                        id: 10202
                    },
                    {
                        seq: 5,
                        gsName: '路桥集团阳蟒公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 1,
                        zdzbNum: 8,
                        qzNum: 11,
                        id: 10200
                    },
                    {
                        seq: 6,
                        gsName: '路桥隰吉公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 19,
                        qzNum: 7,
                        id: 10197
                    },
                    {
                        seq: 7,
                        gsName: '路桥离隰公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10270
                    },
                    {
                        seq: 8,
                        gsName: '交投集团晋焦公司',
                        ddNum: 1,
                        lbNum: 22,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 17,
                        id: 10207
                    },
                    {
                        seq: 9,
                        gsName: '交投集团忻阜公司',
                        ddNum: 1,
                        lbNum: 9,
                        zdNum: 3,
                        zdzbNum: 56,
                        qzNum: 7,
                        id: 10209
                    },
                    {
                        seq: 10,
                        gsName: '交投集团长晋公司',
                        ddNum: 1,
                        lbNum: 14,
                        zdNum: 2,
                        zdzbNum: 24,
                        qzNum: 19,
                        id: 10205
                    },
                    {
                        seq: 11,
                        gsName: '交投集团高新公司',
                        ddNum: 1,
                        lbNum: 13,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 10,
                        id: 10214
                    },
                    {
                        seq: 12,
                        gsName: '交投集团太长公司',
                        ddNum: 1,
                        lbNum: 9,
                        zdNum: 3,
                        zdzbNum: 59,
                        qzNum: 21,
                        id: 10149
                    },
                    {
                        seq: 13,
                        gsName: '交投黎霍公司',
                        ddNum: 1,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10283
                    },
                    {
                        seq: 14,
                        gsName: '高速集团吕梁环城公司',
                        ddNum: 1,
                        lbNum: 12,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10248
                    },
                    {
                        seq: 15,
                        gsName: '高速集团朔神公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 1,
                        zdzbNum: 8,
                        qzNum: 8,
                        id: 10247
                    },
                    {
                        seq: 16,
                        gsName: '高速集团大成公司',
                        ddNum: 1,
                        lbNum: 11,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 4,
                        id: 10189
                    },
                    {
                        gsName: '小计',
                        ddNum: 12,
                        lbNum: 125,
                        zdNum: 20,
                        zdzbNum: 231,
                        qzNum: 120,
                        type: 2

                    },
                    {
                        gsName: '合计',
                        ddNum: 24,
                        lbNum: 237,
                        zdNum: 111,
                        zdzbNum: 1736,
                        qzNum: 414,
                        type: 2
                    },
                ]

        // console.log(this.$store.getters.userInfo);
        // 判断登录账号的公司
        this.selectData.map(t => {
            if (t.id == this.$store.getters.userInfo.companyId) {
                this.companyName = t.gsName
                this.changeCompany(this.companyName)
            }
        })


    },

    methods: {
        handleExcel() {
            this.loading = true
            // 表头对应关系（因为数据中的key是英文，想要导出的表头是中文的话，需要将中文和英文做对应）
            const headers = {
                序号: "seq",
                公司名称: "gsName",
                路网运行保障大队数: "ddNum",
                '路保大队/部在编人员': "lbNum",
                路网运行保障中队数: "zdNum",
                中队在编人员: "zdzbNum",
                在编清障人员: "qzNum",
            };
            // 懒加载
            let name = this.companyName ? this.companyName : '全部公司'
            import("@/vendor/Export2Excel").then((excel) => {
                const data = this.formatJson(headers, this.table.datas);
                excel.export_json_to_excel({
                    header: Object.keys(headers),
                    data,
                    filename: name + "机构信息",
                });
            });
            this.loading = false
        },
        // 导出机构信息
        handleOrgExcel() {
            this.download('/orgManager/count/patrolDeptExport', {}, `机构信息_${new Date().getTime()}.xlsx`)
        },
        // 该方法负责将数组转化成二维数组
        formatJson(headers, rows) {
            //首先遍历数组
            return rows.map((item) => {
                // item是对象  => 转化成只有值的数组 => 数组值的顺序依赖headers  {username: '张三'  }
                // Object.keys(headers)  => ["姓名", "手机号",...]
                return Object.keys(headers).map((key) => {
                    return item[headers[key]]; // 得到 ['张三'，’129‘，’dd‘,'dd']
                });
            });
        },
        detailsView(row) {
            // let companyDesc = row.gsName.split('集团')[row.gsName.split('集团').length-1]
            // console.log(row.gsName.split('集团'));
            this.$router.push({
                path: '/organizationManagement/organizational/informationDetails',
                query: {
                    companyId: row.id
                }
            })
        },
        changeCompany(e) {
            // console.log(e);

            if (!e) {
                this.table.datas = [
                    {
                        seq: 1,
                        gsName: '大同公司',
                        ddNum: 1,
                        lbNum: 21,
                        zdNum: 13,
                        zdzbNum: 191,
                        qzNum: 79,
                        id: 10030
                    },
                    {
                        seq: 2,
                        gsName: '朔州公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 7,
                        zdzbNum: 120,
                        qzNum: 25,
                        id: 10031

                    },
                    {
                        seq: 3,
                        gsName: '忻州公司',
                        ddNum: 1,
                        lbNum: 4,
                        zdNum: 10,
                        zdzbNum: 216,
                        qzNum: 49,
                        id: 10008
                    },
                    {
                        seq: 4,
                        gsName: '吕梁北公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 6,
                        zdzbNum: 85,
                        qzNum: 10,
                        id: 10032
                    },
                    {
                        seq: 5,
                        gsName: '吕梁南公司',
                        ddNum: 1,
                        lbNum: 7,
                        zdNum: 3,
                        zdzbNum: 71,
                        qzNum: 9,
                        id: 10033
                    },
                    {
                        seq: 6,
                        gsName: '中部公司',
                        ddNum: 1,
                        lbNum: 25,
                        zdNum: 11,
                        zdzbNum: 155,
                        qzNum: 22,
                        id: 10002
                    },
                    {
                        seq: 7,
                        gsName: '太旧公司',
                        ddNum: 1,
                        lbNum: 8,
                        zdNum: 7,
                        zdzbNum: 138,
                        qzNum: 0,
                        id: 10034
                    },
                    {
                        seq: 8,
                        gsName: '临汾北公司',
                        ddNum: 1,
                        lbNum: 10,
                        zdNum: 5,
                        zdzbNum: 57,
                        qzNum: 6,
                        id: 10035
                    },
                    {
                        seq: 9,
                        gsName: '临汾南公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 5,
                        zdzbNum: 62,
                        qzNum: 20,
                        id: 10036
                    },
                    {
                        seq: 10,
                        gsName: '长治公司',
                        ddNum: 1,
                        lbNum: 5,
                        zdNum: 5,
                        zdzbNum: 84,
                        qzNum: 15,
                        id: 203
                    },
                    {
                        seq: 11,
                        gsName: '晋城公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 6,
                        zdzbNum: 81,
                        qzNum: 19,
                        id: 10038
                    },
                    {
                        seq: 12,
                        gsName: '运城公司',
                        ddNum: 1,
                        lbNum: 6,
                        zdNum: 13,
                        zdzbNum: 244,
                        qzNum: 40,
                        id: 10040
                    },
                    {
                        gsName: '小计',
                        ddNum: 12,
                        lbNum: 112,
                        zdNum: 91,
                        zdzbNum: 1505,
                        qzNum: 294,
                        type: 2
                    },

                    {
                        seq: 1,
                        gsName: '路桥股份榆和公司',
                        ddNum: 1,
                        lbNum: 1,
                        zdNum: 2,
                        zdzbNum: 26,
                        qzNum: 0,
                        id: 10191
                    },
                    {
                        seq: 2,
                        gsName: '路桥股份平榆公司',
                        ddNum: 1,
                        lbNum: 18,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 4,
                        id: 10216
                    },
                    {
                        seq: 3,
                        gsName: '路桥集团太佳东公司',
                        ddNum: 1,
                        lbNum: 5,
                        zdNum: 2,
                        zdzbNum: 31,
                        qzNum: 9,
                        id: 10193
                    },
                    {
                        seq: 4,
                        gsName: '路桥集团运营公司',
                        ddNum: 1,
                        lbNum: 11,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 3,
                        id: 10202
                    },
                    {
                        seq: 5,
                        gsName: '路桥集团阳蟒公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 1,
                        zdzbNum: 8,
                        qzNum: 11,
                        id: 10200
                    },
                    {
                        seq: 6,
                        gsName: '路桥隰吉公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 19,
                        qzNum: 7,
                        id: 10197
                    },
                    {
                        seq: 7,
                        gsName: '路桥离隰公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10270
                    },
                    {
                        seq: 8,
                        gsName: '交投集团晋焦公司',
                        ddNum: 1,
                        lbNum: 22,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 17,
                        id: 10207
                    },
                    {
                        seq: 9,
                        gsName: '交投集团忻阜公司',
                        ddNum: 1,
                        lbNum: 9,
                        zdNum: 3,
                        zdzbNum: 56,
                        qzNum: 7,
                        id: 10209
                    },
                    {
                        seq: 10,
                        gsName: '交投集团长晋公司',
                        ddNum: 1,
                        lbNum: 14,
                        zdNum: 2,
                        zdzbNum: 24,
                        qzNum: 19,
                        id: 10205
                    },
                    {
                        seq: 11,
                        gsName: '交投集团高新公司',
                        ddNum: 1,
                        lbNum: 13,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 10,
                        id: 10214
                    },
                    {
                        seq: 12,
                        gsName: '交投集团太长公司',
                        ddNum: 1,
                        lbNum: 9,
                        zdNum: 3,
                        zdzbNum: 59,
                        qzNum: 21,
                        id: 10149
                    },
                    {
                        seq: 13,
                        gsName: '交投黎霍公司',
                        ddNum: 1,
                        lbNum: 0,
                        zdNum: 2,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10283
                    },
                    {
                        seq: 14,
                        gsName: '高速集团吕梁环城公司',
                        ddNum: 1,
                        lbNum: 12,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 0,
                        id: 10248
                    },
                    {
                        seq: 15,
                        gsName: '高速集团朔神公司',
                        ddNum: 0,
                        lbNum: 0,
                        zdNum: 1,
                        zdzbNum: 8,
                        qzNum: 8,
                        id: 10247
                    },
                    {
                        seq: 16,
                        gsName: '高速集团大成公司',
                        ddNum: 1,
                        lbNum: 11,
                        zdNum: 0,
                        zdzbNum: 0,
                        qzNum: 4,
                        id: 10189
                    },
                    {
                        gsName: '小计',
                        ddNum: 12,
                        lbNum: 125,
                        zdNum: 20,
                        zdzbNum: 231,
                        qzNum: 120,
                        type: 2

                    },
                    {
                        gsName: '合计',
                        ddNum: 24,
                        lbNum: 237,
                        zdNum: 111,
                        zdzbNum: 1736,
                        qzNum: 414,
                        type: 2
                    },
                ]

                return
            }
            // console.log(this.datas2);
            this.table.datas = this.datas2.filter(t => t.gsName == e)
            this.table.datas[0].seq = 1
        }
    },
};
</script>

<style lang="scss" scoped></style>