<!-- 路赔月报 -->
<template>
    <div>
        <el-form :inline="true" ref="ruleForm" :model="formInline">
            <el-form-item label="单位名称" prop="companyDesc">
                <el-select v-model="formInline.companyId" placeholder="请选择单位名称" clearable>
                    <el-option v-for="item in deplist" :key="item.deptId" :label="item.deptName" :value="item.deptId">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="年份" prop="companyDesc">
                <el-date-picker v-model="year" type="year" value-format="yyyy" placeholder="请选择" @change="yearChange"
                    :picker-options="yearPickerOptions">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="月份" prop="companyDesc">
                <el-date-picker v-model="month" type="month" value-format="yyyy-MM" placeholder="请选择"
                    @change="monthChange" :picker-options="pickerOptions">
                </el-date-picker>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="handleQuery">查询</el-button>
            </el-form-item>
            <!-- <el-form-item>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item> -->
        </el-form>
        <!-- 表格数据 -->
        <!-- <div style="width: 100%;">
            <vxe-grid :tree-config="tableTreeConfig" highlight-hover-row border stripe :auto-resize="true"
                max-height="700" :loading="table.loading" :columns="columns" :data="table.datas">
                <template #option="{ row }">
                    <el-row>
                        <el-col :span="8">
                            <span @click="handleDetail(row)" class="click-sapn">查看</span>
                        </el-col>
                        <el-col :span="8">
                            <span @click="toPages(row)" class="click-sapn">打印</span>
                        </el-col>
                        <el-col :span="8">
                            <span @click="downloadDoc(row)" class="click-sapn">导出</span>
                        </el-col>
                    </el-row>
                </template>
<template #deptName="{ row }">
                    <span :style="{ color: row.reportName ? 'black' : 'red' }">{{ row.deptName }}</span>
                </template>
<template #date="{ row }">
                    <span :style="{ color: row.reportName ? 'black' : 'red' }">{{ row.date }}</span>
                </template>
<template #title="{ row }">
                    <span :style="{ color: row.reportName ? 'black' : 'red' }">{{ row.title }}</span>
                </template>
<template #statistical="{ row }">
                    <span class="click-sapn" @click="lookUp(row)">查看</span>
                </template>
<template #audit="{ row }">
                    <div v-if="!row.reportName && !row.reportTime" class="audit_box">
                        <div class="click-sapn" @click="auditConfirm(row)">待审核提交</div>
                    </div>
                    <span v-else :title="`${row.reportName}于${row.reportTime}提交审核`">已审核提交</span>
                </template>
<template #reportDate="{ row }">
                    <span class="click-sapn" style="color:black;">{{ row.reportTime || '' }}</span>
                </template>
</vxe-grid>
</div> -->

        <div style="width: 100%;">

            <!-- 下方填报说明 -->
            <div class="write-tip" style="margin-bottom: 15px">
                <div class="tip-div">填报说明:</div>
                <p class="tip-p">1、各单位对于发生的路赔事件，应实时录入系统</p>
                <p class="tip-p">2、各单位按照路产发生事件，按次录入信息，录入完成后需及时审核上报</p>
                <P class="tip-p">3、如果当下“进入办结”，在办结后，及时点击[进入办结]后，进行办结信息录入；</P>
                <P class="tip-p">4、办结后，数据不可修改，如需修改，需联系上级单位进行处理；</P>
                <P class="tip-p">5、系统会按月生成月报，各单位需及时审核确认月报信息。</P>
            </div>



            <vxe-table :tree-config="{ rowField: 'id', parentField: 'parentId' }" highlight-hover-row border stripe
                :auto-resize="true" max-height="700" :loading="table.loading" :data="table.datas">

                <vxe-table-column title="序号" type="seq" width="60"></vxe-table-column>
                <vxe-table-column field="deptName" title="公司名称" tree-node></vxe-table-column>
                <vxe-table-column field="date" title="日期">
                    <template v-slot="{ row }">
                        <span :style="{ color: row.reportName ? 'black' : 'red' }">{{ row.date }}</span>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="title" title="标题">
                    <template v-slot="{ row }">
                        <span :style="{ color: row.reportName ? 'black' : 'red' }">{{ row.title }}</span>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="statistical" title="月报统计">
                    <template v-slot="{ row }">
                        <span class="click-sapn" @click="lookUp(row)">查看</span>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="audit" title="审核" v-if="isNoZt">
                    <template v-slot="{ row }">
                        <div v-if="!row.reportName && !row.reportTime" class="audit_box">
                            <div class="click-sapn" @click="auditConfirm(row)">待审核提交</div>
                        </div>
                        <div v-else :title="`${row.reportName}于${row.reportTime}提交审核`" style="text-align: center;">已审核提交
                        </div>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="reportDate" title="审核提交日期">
                    <template v-slot="{ row }">
                        <span class="click-sapn" style="color:black;">{{ row.reportTime || '' }}</span>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="" title="操作" sortable>
                    <template v-slot="{ row }">
                        <el-row>
                            <el-col :span="8">
                                <span @click="handleDetail(row)" class="click-sapn">查看</span>
                            </el-col>
                            <el-col :span="8">
                                <span @click="toPages(row)" class="click-sapn">打印</span>
                            </el-col>
                            <el-col :span="8">
                                <span @click="downloadDoc(row)" class="click-sapn">导出</span>
                            </el-col>
                        </el-row>
                    </template>
                </vxe-table-column>
            </vxe-table>
        </div>

    </div>
</template>
<script>
import { getDeptListByUser } from '@/api/common.js'
import { isComfirmMonthList, companyConfrim, listGroupCompany } from '@/api/compensation/anaysis'
import moment from 'moment'
export default {
    data() {
        const that = this
        return {
            // 获取日期选择 只能选择当前日期之前的年份数据
            yearPickerOptions: {
                disabledDate(date) {
                    const currentDate = new Date(); // 获取当前日期
                    return date.getTime() > currentDate.getTime(); // 返回是否禁用该日期
                }
            },
            isNoZt:true,
            // 查询条件
            formInline: {
                companyId: null,
                timeType: null,
                // statDateStr: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy-MM'),
                statDateStr: null,
                isReport: true
            },
            // 单位列表
            deplist: [],
            // 表格配置
            table: {
                loading: false,
                page: {
                    total: 0,
                    align: "left",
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
                { type: 'seq', width: 100, title: "序号", align: "center", },
                { slots: { default: "deptName" }, title: "单位名称", align: "center", width: 250 },
                { slots: { default: "date" }, title: "日期", align: "center", width: 250 },
                { slots: { default: "title" }, title: "标题", align: "center" },
                {
                    title: "月统计表",
                    slots: { default: "statistical" },
                    align: "center",
                    // width: 250
                },
                {
                    title: "审核",
                    slots: { default: "audit" },
                    align: "center",
                    // width: 250
                },
                {
                    title: "审核提交日期",
                    slots: { default: "reportDate" },
                    align: "center",
                    // width: 250
                },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 250
                },
            ],
            tableTreeConfig: {
                children: 'children',
            },
            year: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy'),
            month: moment(new Date().getTime() - (30 * 24 * 60 * 60 * 1000)).format('yyyy-MM'),
            // 限制月份选择器
            pickerOptions: {
                disabledDate(time) {
                    if (that.year) {
                        const currentYear = new Date(that.year).getFullYear();
                        const selectedYear = time.getFullYear();
                        return selectedYear !== currentYear; // 只能选择当前年份的月份
                    }
                }
            },
        }
    },
    mounted() {
        // if (this.$store.getters.userInfo.dept.type == 0) {
        //     this.formInline.companyId = this.$store.getters.userInfo.dept.deptId
        // }
        getDeptListByUser().then(
            res => {
                this.deplist = res.data
            }
        )
        this.getData()
        this.formInline.timeType = 'MONTH'
        // 过滤中台账号权限
        this.$store.getters.userInfo.roles.map((item)=>{
            if(item.roleKey =='ztzh') this.isNoZt = false
        })
    },
    methods: {
        async getData() {
            this.table.loading = true
            await listGroupCompany({ deptId: this.formInline.companyId }).then(res => {
                let arr = []
                if (this.year) {
                    this.timeType = 'year'
                    this.formInline.statDateStr = this.year
                    arr = [this.year, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
                }
                if (this.month) {
                    this.timeType = 'month'
                    this.formInline.statDateStr = this.month
                    arr = this.month.split('-')
                }

                // 如果是系统账号或者是交控集团账号 第一行展示集团信息
                if (this.$store.getters.userInfo.dept.type == 0 || this.$store.getters.userInfo.dept.deptId == 99) {
                    let dept = {
                        ...res.data[0],
                        // deptName: '山西交通控股集团有限公司',
                        deptName: '集团',
                        deptId: 0
                    }
                    res.data.unshift(dept)
                }
                // 选择年份总数组
                let totalArr = []
                let monthList = [
                    {
                        month: '一月',
                        id: '01'
                    },
                    {
                        month: '二月',
                        id: '02'
                    },
                    {
                        month: '三月',
                        id: '03'
                    },
                    {
                        month: '四月',
                        id: '04'
                    },
                    {
                        month: '五月',
                        id: '05'
                    },
                    {
                        month: '六月',
                        id: '06'
                    },
                    {
                        month: '七月',
                        id: '07'
                    },
                    {
                        month: '八月',
                        id: '08'
                    },
                    {
                        month: '九月',
                        id: '09'
                    },
                    {
                        month: '十月',
                        id: '10'
                    },
                    {
                        month: '十一月',
                        id: '11'
                    },
                    {
                        month: '十二月',
                        id: '12'
                    },
                ]
                res.data.forEach((item, index) => {
                    item.date = this.formInline.statDateStr
                    if (this.year && !this.month) {
                        let startArr = res.data.slice(index, index + 1)
                        monthList.map((item1, index1) => {
                            totalArr.push({ ...startArr[0], title: arr[0] + '年' + item1.id + '月路产赔偿情况月报表' })
                        })
                        // item.title = arr[0] + '年' + arr[index + 1] + '月路产赔偿情况月报表'
                    } else {
                        item.title = arr[0] + '年' + arr[1] + '月路产赔偿情况月报表'
                    }
                })
                if (this.year && !this.month) {
                    this.table.datas = totalArr
                } else {
                    this.table.datas = res.data
                }
            }
            )
            await isComfirmMonthList({
                timeType: "MONTH",
                statDateStr: this.month
            }).then(res => {
                this.table.datas = this.table.datas.map((item) => {
                    res.data.map((item1) => {
                        if (item1.companyId == item.deptId) {
                            item = { ...item, ...item1 }
                        }
                    })

                    // 判断是否有子公司 如果有也需要添加日期和标题
                    if (item.children && item.children.length > 0) {
                        item.children.map((t, i) => {
                            t.date = item.date
                            t.title = item.title

                            res.data.map((item1) => {
                                if (item1.companyId == t.deptId) {
                                    item.children[i] = { ...t, ...item1 }
                                    // console.log(t.deptName,'=>',t);

                                }
                            })

                        })
                    }

                    return item
                })
            })

            // console.log(this.table.datas);
            this.table.loading = false
        },
        handleQuery() {
            this.getData()
        },
        // 操作查看
        handleDetail(e) {
            let date = null
            if (this.year && !this.month) {
                let startStr = e.title.slice(0, 4)
                let endStr = e.title.slice(5, 7)
                date = startStr + '-' + endStr
            } else {
                date = e.date
            }
            this.$router.push({
                path: `/compensationManagement/print?companyId=${e.deptId}&date=${date}&status=0&companyName=${e.deptName}&companyType=${e.type}`
            })
        },
        // 操作打印
        toPages(e) {
            let date = null
            if (this.year && !this.month) {
                let startStr = e.title.slice(0, 4)
                let endStr = e.title.slice(5, 7)
                date = startStr + '-' + endStr
            } else {
                date = e.date
            }
            this.$router.push({
                path: `/compensationManagement/print?companyId=${e.deptId}&date=${date}&status=1&companyName=${e.deptName}&companyType=${e.type}`
            })
        },
        // 操作导出
        downloadDoc(e) {
            const param = {
                ...this.formInline,
                companyId: e.deptId,

            };
            if (this.year && !this.month) {
                let startStr = e.title.slice(0, 4)
                let endStr = e.title.slice(5, 7)
                param.timeType = 'MONTH',
                    param.statDateStr = startStr + '-' + endStr
            }
            this.download('/roadProducts/tReportClaimInfo/queryExport', {
                ...param
            }, `路产赔偿信息.xlsx`)
        },
        // 操作月统计表查看
        lookUp(e) {
            let date = null
            if (this.year && !this.month) {
                let startStr = e.title.slice(0, 4)
                let endStr = e.title.slice(5, 7)
                date = startStr + '-' + endStr
            } else {
                date = e.date
            }
            this.$router.push({
                path: `/compensationManagement/monthStatist?companyId=${e.deptId}&date=${date}&companyName=${e.deptName}&companyType=${e.type}`
            })
        },
        // 年份改变
        yearChange(e) {
            this.month = null
            this.formInline.timeType = 'YEAR'
            this.formInline.statDateStr = e
        },
        // 月份改变
        monthChange(e) {
            this.formInline.timeType = 'MONTH'
            this.formInline.statDateStr = e
        },
        // 提交审核
        auditConfirm(row) {

            // 判断是否是四大集团
            if (row.type == 0) {

                if (row.children && row.children.length > 0) {
                    let arr = row.children.filter(t => t.status != 1)
                    if (!arr || arr.length == 0) {
                        this.auditDialog(row)
                    } else {
                        this.$message({
                            type: 'error',
                            message: `还有${arr.length}家公司未提交数据，请前往确认！`
                        });
                    }
                }

                return
            }


            // 判断是否是集团
            if (row.deptId == 0) {
                let arr = this.table.datas.filter(i => i.status != 1 && i.deptId != 0 && i.deptId != 10287)
                if (!arr || arr.length == 0) {
                    this.auditDialog(row)
                } else {
                    this.$message({
                        type: 'error',
                        message: `还有${arr.length}家公司未提交数据，请前往确认！`
                    });
                }
            } else {
                this.auditDialog(row)
            }
        },
        // 提交审核弹窗方法
        auditDialog(row) {
            this.$confirm('此操作将提交该月份月报审核, 是否继续?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(async () => {
                await companyConfrim({
                    timeType: "MONTH",
                    statDateStr: this.month,
                    companyId: row.deptId
                }).then(res => {
                    if (res.code == 200) {
                        this.$message({
                            type: 'success',
                            message: '提交成功!'
                        });
                        this.getData()
                    }
                })
            }).catch(() => {
                this.$message({
                    type: 'info',
                    message: '已取消提交'
                });
            });
        }
    },
}
</script>
<style scoped lang="scss">
.click-sapn {
    color: #3783F5;
    cursor: pointer;
}

.audit_box {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    .audit {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background-color: green;
        color: #fff;
        text-align: center;
        line-height: 20px;
        cursor: pointer;
    }
}

.write-tip {
    width: 100%;
    padding: 10px;
    background-color: #FFF1F0;
    color: #e01313;
    font-weight: 700;

    .tip-p {
      margin: 3px 10px;
    }
  }

.vxe-table--render-default .vxe-cell {
    text-align: center !important;
}
</style>