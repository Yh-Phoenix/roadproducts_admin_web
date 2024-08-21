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
            <el-form-item label="部门">
                <el-cascader :show-all-levels="false" placeholder="请选择部门名称" :key="cascaderKey" :options="orgList"
                    @change="handleChange" :props="{ value: 'id' }" ref="cascader"></el-cascader>
            </el-form-item>
            <el-form-item label="年份">
                <el-date-picker
                    v-model="xcdate[0]"
                    type="year"
                    format="yyyy"
                    value-format="yyyy"
                    placeholder="选择年份">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="月份" prop="companyDesc">
                <el-date-picker v-model="month" type="month" value-format="yyyy-MM" placeholder="请选择" @change="monthChange"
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
        <div v-loading="loading">
            <h2 style="text-align: center;">{{ tableTitle||'' }}</h2>
            <el-table :data="tableData" style="width: 100%" :header-cell-style="headerStyle" @header-click="handleCellClick"
                :tree-props="{ children: 'children', hasChildren: 'hasChildren' }" row-key="id"  lazy :load="changeExpand" :indent="4"
                >
                <el-table-column  width="180" >
                    <template slot="header">
                        <div style="justify-content: center; align-items: center;display: flex;width: 100%;">单位名称</div>
                    </template>
                    <template slot-scope="scope">
                            <div style="text-align: left;">{{ scope.row.deptName }}</div>
                        </template>
                </el-table-column>
                <el-table-column label="总体巡查任务数/巡查率/完成率" align="center">
                    <el-table-column label="" align="center">
                        <template slot-scope="scope">
                            <span>{{ scope.row.totalCount }}/{{ scope.row.patrolRate }}/{{ scope.row.completedRate }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column align="center">
                        <!-- 表头标题 -->
                        <template slot="header">
                            <span>常规巡查、机动巡查、专项巡查 任务数/巡查率/完成率</span>
                        </template>
                        <el-table-column label="" align="center">
                            <template slot-scope="scope">
                                <span>{{ scope.row.xcCount }}/{{ scope.row.xcPatrolRate }}/{{ scope.row.xcCompletedCount
                                    }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="city" align="center">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中常规巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <el-table-column label="" align="center">
                                <template slot-scope="scope">
                                    <span :title="scope.row.cgPatrolRoadMileage">{{ scope.row.cgCount }}/{{ scope.row.cgPatrolRate }}/{{ scope.row.cgCompletedRate
                                        }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="province" align="center" width="180">
                                <!-- 表头标题 -->
                                <template slot="header">
                                    <span>其中存在巡查异常的巡查<br />任务数/异常数</span>
                                </template>
                                <template slot-scope="scope">
                                    <span>{{ scope.row.cgPatrolAbnormalCount }}/{{ scope.row.cgAbnormalCount }}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                        <el-table-column prop="city" align="center">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中机动巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <el-table-column label="" align="center">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.jdCount }}/{{ scope.row.jdPatrolRate }}/{{ scope.row.jdCompletedRate
                                        }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="province" align="center" width="180">
                                <!-- 表头标题 -->
                                <template slot="header">
                                    <span>其中存在巡查异常的巡查<br />任务数/异常数</span>
                                </template>
                                <template slot-scope="scope">
                                    <span>{{ scope.row.jdPatrolAbnormalCount }}/{{ scope.row.jdAbnormalCount }}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                        <el-table-column prop="city" align="center">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中专项巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <el-table-column prop="province" label="" align="center">
                                <template slot-scope="scope">
                                    <span>{{ scope.row.zxCount }}/{{ scope.row.zxPatrolRate }}/{{ scope.row.zxCompletedRate
                                        }}</span>
                                </template>
                            </el-table-column>
                            <el-table-column prop="province" align="center" width="180">
                                <!-- 表头标题 -->
                                <template slot="header">
                                    <span>其中存在巡查异常的巡查<br />任务数/异常数</span>
                                </template>
                                <template slot-scope="scope">
                                    <span>{{ scope.row.zxPatrolAbnormalCount }}/{{ scope.row.zxAbnormalCount }}</span>
                                </template>
                            </el-table-column>
                        </el-table-column>
                    </el-table-column>
                    <el-table-column label="调度任务数(项)" align="center">
                        <el-table-column prop="province" label="" align="center">
                            <template slot-scope="scope">
                                <span>{{ scope.row.ddCount }}</span>
                            </template>
                        </el-table-column>
                        <el-table-column prop="city" align="center" width="180">
                            <!-- 表头标题 -->
                            <template slot="header">
                                <span>其中发起的调度巡查<br />任务数/巡查率/完成率</span>
                            </template>
                            <template slot-scope="scope">
                                <span>{{ scope.row.ddCount }}/{{ scope.row.ddPatrolRate }}/{{
                scope.row.ddCompletedRate }}</span>
                            </template>
                        </el-table-column>
                    </el-table-column>
                </el-table-column>
            </el-table>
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
            title: "",//弹窗标题
            tableTitle:'',//表格标题
            dialogVisible: false,//弹窗出现判断条件
            monthList:[
                {
                    label:'一月',
                    value:'01'
                },
                {
                    label:'二月',
                    value:'02'
                },
                {
                    label:'三月',
                    value:'03'
                },
                {
                    label:'四月',
                    value:'04'
                },
                {
                    label:'五月',
                    value:'05'
                },
                {
                    label:'六月',
                    value:'06'
                },
                {
                    label:'七月',
                    value:'07'
                },
                {
                    label:'八月',
                    value:'08'
                },
                {
                    label:'九月',
                    value:'09'
                },
                {
                    label:'十月',
                    value:'10'
                },
                {
                    label:'十一月',
                    value:'11'
                },
                {
                    label:'十二月',
                    value:'12'
                },

            ]
        }
    },
    components: {
        PatrolTable
    },
    methods: {
        // 获取数据
        async getData() {
            if(this.xcdate && this.xcdate.length >0){
                if(this.xcdate[1] && this.xcdate[0]){
                    this.formInline.timeType = 'MONTH'
                    this.tableTitle = `${this.xcdate[0]}年${this.xcdate[1]}月路网巡查总体情况报表`
                    this.formInline.statDateStr = moment(this.xcdate[0]).format('yyyy')+'-'+this.xcdate[1]
                }else if(this.xcdate[0] && !this.xcdate[1]){
                    this.tableTitle = `${this.xcdate[0]}年路网巡查总体情况报表`
                    this.formInline.timeType = 'YEAR'
                    this.formInline.statDateStr = moment(this.xcdate[0]).format('yyyy')
                }else if(!this.xcdate[0] && this.xcdate[1]){
                    this.formInline.timeType = 'MONTH'
                    this.formInline.statDateStr = moment(new Date()).format('yyyy')+'-'+this.xcdate[1]
                    this.tableTitle = `${moment(new Date()).format('yyyy')}年${this.xcdate[1]}月路网巡查总体情况报表`
                }
            }
            this.loading = true
            const res = await monthTotalStat({ ...this.formInline })
            // 排除部门和公司查询
            if (!this.formInline.deptId && !this.formInline.companyId) {
                res.data.forEach((i, index) => {
                    //排除各小计
                    if(i.deptName != '总计' && i.deptName != '还贷性小计' && i.deptName != '经营性小计') {
                        i.hasChildren = true
                        i.id = uuid()
                    }
                })
            }
            this.tableData = res.data
            this.loading = false
        },
        // 展开行方法
        async changeExpand(tree, treeNode, resolve) {
            // 展开
                const res = await monthTotalStat({ timeType: 'YEAR', companyId: tree.deptId, isTotal:false })
                res.data.forEach(i =>{
                    i.id = uuid()
                })
                // this.tableData.forEach((i) => {
                //     if (i.deptId == tree.deptId) i.children = Object.freeze(res.data)
                // })
                resolve(res.data)
        },
        // 导出
        exportDoc(type){
            // 总表
            if(type =='xc_month_report') { 
                this.download(`/statistics/xc/monthReportExportTemplate/${type}`, {
                ...this.formInline
                }, '路网巡查月报.xlsx')
            }
            // 调度巡查
            if(type =='xc_month_by_type'){
                this.download(`/statistics/xc/monthReportExportTemplate/${type}`, {
                ...this.formInline,
                patrolType:3
                }, '调度巡查分项表.xlsx')
            }
        },
        // 调度任务展开行
        async changeExpandDd(tree, treeNode, resolve){
                // 展开
                const res = await monthStatByType({ timeType: 'YEAR', companyId: tree.deptId,patrolType:3 })
                // this.typeData.forEach((i) => {
                //     if (i.deptId == row.deptId) i.children = Object.freeze(res.data)
                // })
                res.data.forEach(i =>{
                    i.id = uuid()
                })
                resolve(res.data)
        },
        // 单位名称选择方法
        async deptTreeChange() {
            this.cascaderKey++;
            let { data } = await getDepartmentList(this.formInline.companyId);
            this.orgList = data;
        },
        // 部门级联选择器
        handleChange(ids) {
            this.formInline.deptId = ids[ids.length - 1];
        },
        handleClose(){
            this.dialogVisible = false
            this.dialogType = null
        },
        // 重置查询条件
        resetForm() {
            this.formInline = {
                companyId: null,
                deptId: null,
                timeType: 'MONTH',
                statDateStr: moment(new Date()).format('yyyy-MM'),
                isReport: true
            }
            this.xcdate = []
            this.orgList = []
            this.getData()
        },
        // 表格表头样式
        headerStyle({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0 && columnIndex === 1) return 'border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;border-bottom:none;'
            if (rowIndex === 2 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 3 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
        },
        // 调度列表表头样式
        dispatchStyle({ row, column, rowIndex, columnIndex }) {
            if (rowIndex === 0 && columnIndex === 2) return 'border-bottom:none;'
            if (rowIndex === 0 && columnIndex === 3) return 'border-bottom:none;'
            if (rowIndex === 1 && columnIndex === 1) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 2) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 3) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 4) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 5) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 6) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 8) return 'border-top:1px solid #dfe6ec;'
            if (rowIndex === 1 && columnIndex === 9) return 'border-top:1px solid #dfe6ec;'
        },
        // 表头单元格
        async handleCellClick(column, event) {
            let time = ''
            if(this.xcdate && this.xcdate.length >0){
                time = [moment(this.xcdate[0]).format('yyyy')]
                if(this.xcdate[1]) time.push(this.xcdate[1])
            }else{
                time = this.formInline.statDateStr.split('-')
            }
            switch (event.target.innerText) {
                case '其中常规巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]?time[1]+'月':''}常规巡查情况分项统计表`
                    this.changeStatus(0)
                    break;
                case '其中机动巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]?time[1]+'月':''}机动巡查情况分项统计表`
                    this.changeStatus(1)
                    break;
                case '其中专项巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]?time[1]+'月':''}专项巡查情况分项统计表`
                    this.changeStatus(2)
                    break;
                case '其中发起的调度巡查\n任务数/巡查率/完成率':
                    this.title = `${time[0]}年${time[1]?time[1]+'月':''}调度巡查情况分项统计表`
                    const res = await monthStatByType({...this.formInline,patrolType:3})
                    // 排除部门和公司查询
                    if (!this.formInline.deptId && !this.formInline.companyId) {
                        res.data.forEach((i, index) => {
                            i.hasChildren = true
                            i.id = uuid()
                        })
                    }
                    this.typeData = res.data
                    this.dialogType = 'ddxc'
                    this.dialogVisible = true
                default:
                    break;
            }
        },
        // 修改巡查状态值
        async changeStatus(type) {
            const res = await monthStatByType({...this.formInline,patrolType:type})
            // 排除部门和公司查询
            if (!this.formInline.deptId && !this.formInline.companyId) {
                res.data.forEach((i, index) => {
                    i.hasChildren = true
                    i.id = uuid()
                })
            }
            this.typeData = res.data
            this.dialogType = 'xc'
            this.partolType = type
            this.dialogVisible = true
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
        let time = moment(new Date()).format('yyyy-MM').split('-')
        this.xcdate[0] = time[0]
        this.xcdate[1] = time[1]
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
                                totalArr.push({...startArr[0],title:arr[0] + '年' + item1.id + '月巡查情况月报表'})
                            })
                        } else {
                            item.title = arr[0] + '年' + arr[1] + '月巡查情况月报表'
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
            path: `/roadSecurity/MonthReport/print?companyId=${e.deptId}&date=${date}&status=0&companyName=${e.deptName}`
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
            path: `/roadSecurity/MonthReport/print?companyId=${e.deptId}&date=${date}&status=1&companyName=${e.deptName}`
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
        this.download('/roadProducts/tReportRoadInfo/export', {
            ...param
        }, `巡查信息.xlsx`)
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
            path: `/roadSecurity/MonthReport/monthStatist?companyId=${e.deptId}&date=${date}&companyName=${e.deptName}`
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