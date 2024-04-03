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
                <el-date-picker :clearable="false" v-model="month" type="month" value-format="yyyy-MM" placeholder="请选择" @change="monthChange"
                    :picker-options="pickerOptions">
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
        <div style="width: 100%;">
            <vxe-grid highlight-hover-row border stripe :auto-resize="true" max-height="700" :loading="table.loading"
                :columns="columns" :data="table.datas">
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
                <template #statistical="{ row }">
                    <span class="click-sapn" @click="lookUp(row)">查看</span>
                </template>
            </vxe-grid>
        </div>
    </div>
</template>
<script>
import { getDeptListByUser } from '@/api/common.js'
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
                { field: "deptName", title: "单位名称", align: "center", width: 250 },
                { field: "date", title: "日期", align: "center", width: 250 },
                { field: "title", title: "标题", align: "center" },
                {
                    title: "月统计表",
                    slots: { default: "statistical" },
                    align: "center",
                    width: 250
                },
                {
                    title: "操作",
                    slots: { default: "option" },
                    align: "center",
                    width: 250
                },
            ],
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
        console.log(this.$store.getters.userInfo);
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
    },
    methods: {
        async getData() {
            this.table.loading = true
            await getDeptListByUser({ deptId: this.formInline.companyId }).then(res => {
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
                if (this.$store.getters.userInfo.dept.type == 0||this.$store.getters.userInfo.dept.deptId==99) {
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
                            let startArr = res.data.slice(index,index+1)
                            monthList.map((item1,index1)=>{
                                totalArr.push({...startArr[0],title:arr[0] + '年' + item1.id + '月路产赔偿情况月报表'})
                            })
                            // item.title = arr[0] + '年' + arr[index + 1] + '月路产赔偿情况月报表'
                        } else {
                            item.title = arr[0] + '年' + arr[1] + '月路产赔偿情况月报表'
                        }
                    })
                    if(this.year && !this.month){
                        this.table.datas = totalArr
                    }else{
                        this.table.datas = res.data
                    }
                    this.table.loading = false
        }
            )
    },
    handleQuery() {
        this.getData()
    },
    // 操作查看
    handleDetail(e) {
        let date = null
        if(this.year && !this.month){
            let startStr = e.title.slice(0,4)
            let endStr = e.title.slice(5,7)
            date = startStr + '-' + endStr
        }else{
            date = e.date
        }
        this.$router.push({
            path: `/compensationManagement/print?companyId=${e.deptId}&date=${date}&status=0&companyName=${e.deptName}`
        })
    },
    // 操作打印
    toPages(e) {
        let date = null
        if(this.year && !this.month){
            let startStr = e.title.slice(0,4)
            let endStr = e.title.slice(5,7)
            date = startStr + '-' + endStr
        }else{
            date = e.date
        }
        this.$router.push({
            path: `/compensationManagement/print?companyId=${e.deptId}&date=${date}&status=1&companyName=${e.deptName}`
        })
    },
    // 操作导出
    downloadDoc(e) {
        const param = {
            ...this.formInline,
            companyId: e.deptId,

        };
        if(this.year && !this.month){
            let startStr = e.title.slice(0,4)
            let endStr = e.title.slice(5,7)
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
        if(this.year && !this.month){
            let startStr = e.title.slice(0,4)
            let endStr = e.title.slice(5,7)
            date = startStr + '-' + endStr
        }else{
            date = e.date
        }
        this.$router.push({
            path: `/compensationManagement/monthStatist?companyId=${e.deptId}&date=${date}&companyName=${e.deptName}`
        })
    },
    // 年份改变
    yearChange(e) {
        this.month = null
        this.formInline.timeType ='YEAR'
        this.formInline.statDateStr = e
    },
    // 月份改变
    monthChange(e){
        this.formInline.timeType ='MONTH'
        this.formInline.statDateStr = e
    }
},
}
</script>
<style scoped lang="scss">
.click-sapn {
    color: #3783F5;
    cursor: pointer;
}
</style>