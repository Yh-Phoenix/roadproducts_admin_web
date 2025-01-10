<template>
    <div class="information" style="padding: 25px" v-loading="loading">

        <el-row style="margin:15px 0 ;">
            <el-select @change="changeCompany" v-model="companyName" clearable placeholder="请选择公司">
                <el-option v-for="item in selectData" :key="item.companyName" :label="item.companyName"
                    :value="item.companyName"></el-option>
            </el-select>
            <el-button style="float: right;" type="primary" @click="handleExcel()">导出</el-button>
            <el-button style="float: right;margin-right: 20px;" type="primary"
                @click="handleOrgExcel">导出机构信息</el-button>
        </el-row>
        <vxe-grid highlight-hover-row stripe resizable auto-resize max-height="800" :columns="columns"
            class="mytable-scrollbar" :data="table.datas">

            <template #companyName="{ row }">
                <span :style="{ fontWeight: ['小计', '合计'].includes(row.companyName) ? '800' : '' }">{{ row.companyName
                    }}</span>
            </template>
            <template #ddDeptCount="{ row }">
                <span :style="{ fontWeight: ['小计', '合计'].includes(row.companyName) ? '800' : '' }">{{ row.ddDeptCount
                    }}</span>
            </template>
            <template #ddPersonCount="{ row }">
                <span :style="{ fontWeight: ['小计', '合计'].includes(row.companyName) ? '800' : '' }">{{ row.ddPersonCount
                    }}</span>
            </template>
            <template #xcDeptCount="{ row }">
                <span :style="{ fontWeight: ['小计', '合计'].includes(row.companyName) ? '800' : '' }">{{ row.xcDeptCount
                    }}</span>
            </template>
            <template #xcPersonCount="{ row }">
                <span :style="{ fontWeight: ['小计', '合计'].includes(row.companyName) ? '800' : '' }">{{ row.xcPersonCount
                    }}</span>
            </template>
            <template #qzDeptCount="{ row }">
                <span :style="{ fontWeight: ['小计', '合计'].includes(row.companyName) ? '800' : '' }">{{ row.qzDeptCount
                    }}</span>
            </template>

            <template #qzPersonCount="{ row }">
                <span :style="{ fontWeight: ['小计', '合计'].includes(row.companyName) ? '800' : '' }">{{ row.qzPersonCount
                    }}</span>
            </template>






            <template #option="{ row }">

                <span @click="detailsView(row)" style="cursor: pointer;color: #189dfe;">详情</span>

            </template>
        </vxe-grid>
    </div>
</template>


<script>
import { deepCopy } from '@/utils/utils'
import { statCompanyInfo } from '@/api/organizationManagement.js'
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
                    field: "companyName",
                    slots: { default: 'companyName' },
                    align: "center",
                },
                {
                    title: "路网运行保障部/大队数",
                    field: "ddDeptCount",
                    slots: { default: 'ddDeptCount' },
                    align: "center",
                },
                {
                    title: "路保大队/部在编人员",
                    slots: { default: 'ddPersonCount' },
                    field: "ddPersonCount",
                    align: "center",
                },
                {
                    title: "路网运行保障队数",
                    field: "xcDeptCount",
                    slots: { default: 'xcDeptCount' },
                    align: "center",
                },
                {
                    title: "中队在编人员",
                    field: "xcPersonCount",
                    slots: { default: 'xcPersonCount' },
                    align: "center",
                },
                {
                    title: "清障救援队/中心数",
                    field: "qzDeptCount",
                    slots: { default: 'qzDeptCount' },
                    align: "center",
                },
                {
                    title: "在编清障人员",
                    field: "qzPersonCount",
                    slots: { default: 'qzPersonCount' },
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
                        companyName: '大同公司',
                        ddDeptCount: 1,
                        ddPersonCount: 21,
                        xcDeptCount: 13,
                        xcPersonCount: 191,
                        qzDeptCount: 0,
                        qzPersonCount: 79,
                        id: 10030
                    },
                    {
                        seq: 2,
                        companyName: '朔州公司',
                        ddDeptCount: 1,
                        ddPersonCount: 7,
                        xcDeptCount: 7,
                        xcPersonCount: 120,
                        qzDeptCount: 0,
                        qzPersonCount: 25,
                        id: 10031

                    },
                    {
                        seq: 3,
                        companyName: '忻州公司',
                        ddDeptCount: 1,
                        ddPersonCount: 4,
                        xcDeptCount: 10,
                        xcPersonCount: 216,
                        qzDeptCount: 0,
                        qzPersonCount: 49,
                        id: 10008
                    },
                    {
                        seq: 4,
                        companyName: '吕梁北公司',
                        ddDeptCount: 1,
                        ddPersonCount: 5,
                        xcDeptCount: 6,
                        xcPersonCount: 76,
                        qzDeptCount: 0,
                        qzPersonCount: 10,
                        id: 10032
                    },
                    {
                        seq: 5,
                        companyName: '吕梁南公司',
                        ddDeptCount: 1,
                        ddPersonCount: 7,
                        xcDeptCount: 3,
                        xcPersonCount: 71,
                        qzDeptCount: 0,
                        qzPersonCount: 9,
                        id: 10033
                    },
                    {
                        seq: 6,
                        companyName: '中部公司',
                        ddDeptCount: 1,
                        ddPersonCount: 25,
                        xcDeptCount: 11,
                        xcPersonCount: 155,
                        qzDeptCount: 0,
                        qzPersonCount: 22,
                        id: 10002
                    },
                    {
                        seq: 7,
                        companyName: '太旧公司',
                        ddDeptCount: 1,
                        ddPersonCount: 8,
                        xcDeptCount: 7,
                        xcPersonCount: 138,
                        qzDeptCount: 0,
                        qzPersonCount: 0,
                        id: 10034
                    },
                    {
                        seq: 8,
                        companyName: '临汾北公司',
                        ddDeptCount: 1,
                        ddPersonCount: 5,
                        xcDeptCount: 5,
                        xcPersonCount: 62,
                        qzDeptCount: 0,
                        qzPersonCount: 6,
                        id: 10035
                    },
                    {
                        seq: 9,
                        companyName: '临汾南公司',
                        ddDeptCount: 1,
                        ddPersonCount: 6,
                        xcDeptCount: 5,
                        xcPersonCount: 62,
                        qzDeptCount: 0,
                        qzPersonCount: 20,
                        id: 10036
                    },
                    {
                        seq: 10,
                        companyName: '长治公司',
                        ddDeptCount: 1,
                        ddPersonCount: 5,
                        xcDeptCount: 5,
                        xcPersonCount: 84,
                        qzDeptCount: 0,
                        qzPersonCount: 15,
                        id: 203
                    },
                    {
                        seq: 11,
                        companyName: '晋城公司',
                        ddDeptCount: 1,
                        ddPersonCount: 6,
                        xcDeptCount: 6,
                        xcPersonCount: 81,
                        qzDeptCount: 0,
                        qzPersonCount: 19,
                        id: 10038
                    },
                    {
                        seq: 12,
                        companyName: '运城公司',
                        ddDeptCount: 1,
                        ddPersonCount: 6,
                        xcDeptCount: 13,
                        xcPersonCount: 244,
                        qzDeptCount: 0,
                        qzPersonCount: 40,
                        id: 10040
                    },
                    {
                        companyName: '小计',
                        ddDeptCount: 12,
                        ddPersonCount: 105,
                        xcDeptCount: 91,
                        xcPersonCount: 1500,
                        qzDeptCount: 0,
                        qzPersonCount: 294,
                        type: 2,
                        id: 'xj1'
                    },

                    {
                        seq: 1,
                        companyName: '高速股份榆和公司',
                        ddDeptCount: 1,
                        ddPersonCount: 1,
                        xcDeptCount: 2,
                        xcPersonCount: 26,
                        qzDeptCount: 0,
                        qzPersonCount: 0,
                        id: 10191
                    },
                    {
                        seq: 2,
                        companyName: '高速股份平榆公司',
                        ddDeptCount: 1,
                        ddPersonCount: 18,
                        xcDeptCount: 0,
                        xcPersonCount: 0,
                        qzDeptCount: 0,
                        qzPersonCount: 4,
                        id: 10216
                    },
                    {
                        seq: 3,
                        companyName: '路桥集团太佳东公司',
                        ddDeptCount: 1,
                        ddPersonCount: 5,
                        xcDeptCount: 2,
                        xcPersonCount: 31,
                        qzDeptCount: 0,
                        qzPersonCount: 9,
                        id: 10193
                    },
                    {
                        seq: 4,
                        companyName: '路桥集团运营公司',
                        ddDeptCount: 1,
                        ddPersonCount: 11,
                        xcDeptCount: 0,
                        xcPersonCount: 0,
                        qzDeptCount: 0,
                        qzPersonCount: 3,
                        id: 10202
                    },
                    {
                        seq: 5,
                        companyName: '路桥集团阳蟒公司',
                        ddDeptCount: 0,
                        ddPersonCount: 0,
                        xcDeptCount: 1,
                        xcPersonCount: 8,
                        qzDeptCount: 0,
                        qzPersonCount: 11,
                        id: 10200
                    },
                    {
                        seq: 13,
                        companyName: '路桥隰吉公司',
                        ddDeptCount: 0,
                        ddPersonCount: 0,
                        xcDeptCount: 4,
                        xcPersonCount: 19,
                        qzDeptCount: 0,
                        qzPersonCount: 7,
                        id: 10197
                    },
                    // {
                    //     seq: 7,
                    //     companyName: '路桥离隰公司',
                    //     ddDeptCount: 0,
                    //     ddPersonCount: 0,
                    //     xcDeptCount: 2,
                    //     xcPersonCount: 0,
                    //     qzDeptCount: 0,
                    //     qzPersonCount: 0,
                    //     id: 10270
                    // },
                    {
                        seq: 8,
                        companyName: '交投集团晋焦公司',
                        ddDeptCount: 1,
                        ddPersonCount: 22,
                        xcDeptCount: 0,
                        xcPersonCount: 0,
                        qzDeptCount: 0,
                        qzPersonCount: 17,
                        id: 10207
                    },
                    {
                        seq: 9,
                        companyName: '交投集团忻阜公司',
                        ddDeptCount: 1,
                        ddPersonCount: 9,
                        xcDeptCount: 3,
                        xcPersonCount: 56,
                        qzDeptCount: 0,
                        qzPersonCount: 7,
                        id: 10209
                    },
                    {
                        seq: 10,
                        companyName: '交投集团长晋公司',
                        ddDeptCount: 1,
                        ddPersonCount: 14,
                        xcDeptCount: 2,
                        xcPersonCount: 24,
                        qzDeptCount: 0,
                        qzPersonCount: 19,
                        id: 10205
                    },
                    {
                        seq: 11,
                        companyName: '交投集团高新公司',
                        ddDeptCount: 1,
                        ddPersonCount: 13,
                        xcDeptCount: 0,
                        xcPersonCount: 0,
                        qzDeptCount: 0,
                        qzPersonCount: 10,
                        id: 10214
                    },
                    {
                        seq: 12,
                        companyName: '交投集团太长公司',
                        ddDeptCount: 1,
                        ddPersonCount: 9,
                        xcDeptCount: 3,
                        xcPersonCount: 59,
                        qzDeptCount: 0,
                        qzPersonCount: 21,
                        id: 10149
                    },
                    {
                        seq: 13,
                        companyName: '交投黎霍公司',
                        ddDeptCount: 1,
                        ddPersonCount: 0,
                        xcDeptCount: 2,
                        xcPersonCount: 0,
                        qzDeptCount: 0,
                        qzPersonCount: 0,
                        id: 10283
                    },
                    {
                        seq: 14,
                        companyName: '高速集团吕梁环城公司',
                        ddDeptCount: 1,
                        ddPersonCount: 12,
                        xcDeptCount: 0,
                        xcPersonCount: 0,
                        qzDeptCount: 0,
                        qzPersonCount: 0,
                        id: 10248
                    },
                    {
                        seq: 15,
                        companyName: '高速集团朔神公司',
                        ddDeptCount: 0,
                        ddPersonCount: 0,
                        xcDeptCount: 1,
                        xcPersonCount: 8,
                        qzDeptCount: 0,
                        qzPersonCount: 8,
                        id: 10247
                    },
                    {
                        seq: 16,
                        companyName: '高速集团大成公司',
                        ddDeptCount: 1,
                        ddPersonCount: 11,
                        xcDeptCount: 0,
                        xcPersonCount: 0,
                        qzDeptCount: 0,
                        qzPersonCount: 4,
                        id: 10189
                    },
                    {
                        companyName: '小计',
                        ddDeptCount: 12,
                        ddPersonCount: 125,
                        xcDeptCount: 20,
                        xcPersonCount: 231,
                        qzDeptCount: 0,
                        qzPersonCount: 120,
                        type: 2,
                        id: 'xj2'

                    },
                    {
                        companyName: '合计',
                        ddDeptCount: 24,
                        ddPersonCount: 230,
                        xcDeptCount: 111,
                        xcPersonCount: 1731,
                        qzDeptCount: 0,
                        qzPersonCount: 414,
                        type: 2,
                        id: 'hj'
                    },
                ]
                ,


            },

            selectData: [],

            datas2: []

        };
    },

    mounted() {


        statCompanyInfo({}).then(res => {
            let newObj = {}
            this.table.datas = this.table.datas.map(t => {
                res.data.map(item => {
                    if (t.id == item.companyId) {
                        newObj = this.setData(item)
                        t = { ...t, ...newObj }
                    }
                    // "还贷性小计"
                    if (t.id == 'xj1' && item.companyName == '还贷性小计') {
                        newObj = this.setData(item)
                        t = { ...t, ...newObj }
                    }

                    // "经营性小计"
                    if (t.id == 'xj2' && item.companyName == '经营性小计') {
                        newObj = this.setData(item)
                        t = { ...t, ...newObj }
                    }

                    if (t.id == 'hj') {
                        let xj1 = this.table.datas.find(e => e.id == 'xj1')
                        let xj2 = this.table.datas.find(e => e.id == 'xj2')
                        newObj = this.setTotal(xj1, xj2)
                        t = { ...t, ...newObj }
                    }
                })
                return t
            })


        }).then(res => {
            // 总计 清障救援队/中心数
            // this.table.datas[this.table.datas.length - 1].qzDeptCount = 0
            // 计算总计
            this.selectData = this.table.datas.filter(t => t.type != 2)

            this.datas2 = deepCopy(this.table.datas)


            // 判断登录账号的公司
            this.selectData.map(t => {
                if (t.id == this.$store.getters.userInfo.companyId) {
                    this.companyName = t.companyName
                    this.changeCompany(this.companyName)
                }
            })
        })




        // console.log(this.$store.getters.userInfo);



    },

    methods: {
        setTotal(xj1, xj2) {
            let newObj = {
                ddDeptCount: xj1.ddDeptCount + xj2.ddDeptCount,
                ddPersonCount: xj1.ddPersonCount + xj2.ddPersonCount,
                xcDeptCount: xj1.xcDeptCount + xj2.xcDeptCount,
                xcPersonCount: xj1.xcPersonCount + xj2.xcPersonCount,
                qzDeptCount: xj1.qzDeptCount + xj2.qzDeptCount,
                qzPersonCount: xj1.qzPersonCount + xj2.qzPersonCount,
            }
            return newObj
        },

        setData(obj) {
            let newObj = {
                ddDeptCount: obj.ddDeptCount,
                ddPersonCount: obj.ddPersonCount,
                xcDeptCount: obj.xcDeptCount,
                xcPersonCount: obj.xcPersonCount,
                qzDeptCount: obj.qzDeptCount,
                qzPersonCount: obj.qzPersonCount,
            }
            return newObj
        },

        handleExcel() {
            this.loading = true
            // 表头对应关系（因为数据中的key是英文，想要导出的表头是中文的话，需要将中文和英文做对应）
            const headers = {
                序号: "seq",
                公司名称: "companyName",
                路网运行保障大队数: "ddDeptCount",
                '路保大队/部在编人员': "ddPersonCount",
                路网运行保障中队数: "xcDeptCount",
                中队在编人员: "xcPersonCount",
                在编清障人员: "qzPersonCount",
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
            this.download('/orgManager/count/statCompanyInfoExport', {}, `机构信息_${new Date().getTime()}.xlsx`)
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
            // let companyDesc = row.companyName.split('集团')[row.companyName.split('集团').length-1]
            // console.log(row.companyName.split('集团'));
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
                console.log(this.datas2);
                this.table.datas = deepCopy(this.datas2)
                return
            }
            // console.log(this.datas2);
            this.table.datas = [deepCopy(this.datas2.find(t => t.companyName == e))]
            this.table.datas[0].seq = 1
        }
    },
};
</script>

<style lang="scss" scoped></style>