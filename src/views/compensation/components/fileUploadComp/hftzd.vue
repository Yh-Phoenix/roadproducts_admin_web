<!-- 恢复通知单在线编辑 -->
<template>
    <div class="hftzd_comp" v-loading="loading">
        <el-button type="primary" style="float: right;" @click="addNewTzs">添加</el-button>
        <el-form :model="ruleForm"  label-width="120px" ref="ruleForm" >
            <div v-for="(item, index) in ruleForm.list" :key="index">
                <section class="section_card" v-if="!loading">
                    <div class="title ">
                        养护站区
                    </div>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="养护站区">
                                <el-select v-model="item.areaId" placeholder="请选择">
                                    <el-option v-for="item in conserveList" :key="item.areaId" :label="item.areaName"
                                        :value="item.areaId">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                    </el-row>
                </section>
                <section class="section_card" v-if="!loading">
                    <div class="title ">
                        基本信息
                    </div>
                    <el-row>
                        <el-col :span="6">
                            <!-- <el-form-item class="w_200" label="事件编号" :prop="`list[${index}].baseData.protocolNumber`" :rules="{
                                        required:true,
                                        message: '不能为空',
                                        trigger: 'blur',
                                    }"> -->
                                    <el-form-item class="w_200" label="事件编号">
                                <el-input @input="$forceUpdate()" v-model="item.baseData.protocolNumber"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="填报时间" :prop="`list[${index}].tbTime`"  :rules="{
                                        required:true,
                                        message: '不能为空',
                                        trigger: 'blur',
                                    }">
                                <el-date-picker @input="$forceUpdate()" clearable v-model="item.tbTime" type="datetime"
                                    format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item class="w_200" label="单位" >
                                <el-input disabled v-model="item.baseData.companyName" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item class="w_200" label="部门" >
                                <el-input disabled v-model="item.baseData.deptName" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>

                    </el-row>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="恢复通知单编号" >
                                <el-input @input="$forceUpdate()" v-model="item.baseData.notificationNumber"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </section>

                <section class="section_card">
                    <div class="title ">
                        位置信息
                    </div>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="主线路段">
                                <el-input disabled v-model="item.baseData.accidentRoad" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="位置类型" >
                                <el-select @input="$forceUpdate()" v-model="item.baseData.accidentLocationType"
                                    placeholder="请选择">
                                    <el-option v-for="item in dict.type.accident_location_type" :key="item.value"
                                        :label="item.label" :value="item.value">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item class="w_200" label="方向">
                                <el-input disabled v-model="item.baseData.accidentDir" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-row>
                                <el-col :span="13">
                                    <el-form-item class="w_100" label-width="60px" label="桩号">
                                        K
                                        <el-input @input="item.baseData.stakeK = String(item.baseData.stakeK || '').replace(/[^\d]/g, ''); $forceUpdate()" v-model="item.baseData.stakeK"
                                            placeholder="请输入内容"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="11">
                                    <el-form-item label-width="24px" class="w_1" label="+" >
                                        <el-input @input="item.baseData.stakeM = String(item.baseData.stakeM || '').replace(/[^\d]/g, ''); $forceUpdate()" v-model="item.baseData.stakeM"
                                            placeholder="请输入内容"></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-col>

                    </el-row>
                </section>


                <section class="section_card">
                    <div class="title ">
                        路产损失清单
                    </div>

                    <div class="add_table " @click="lossesInfoListAdd(index)" style="margin: 8px 0;">添加</div>

                    <el-table :data="item.lossesInfoList" border stripe>
                        <el-table-column label="路产名称" align="center">
                            <!-- 自定义标题 -->
                            <template slot-scope="scope" slot="header">
                                <span class="star_required">
                                    {{ scope.column.label }}
                                </span>
                            </template>

                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item class="w_1" label-width="0px"
                                    :prop="`list[${index}].lossesInfoList[${scope.$index}].name`"
                                    :rules="{
                                        required:true,
                                        message: '不能为空',
                                        trigger: 'blur',
                                    }"
                                    >

                                    <el-select @change="nameChange($event, scope.$index, index)" clearable
                                        class="mingcheng" v-model="scope.row.name" placeholder="请选择">
                                        <el-option v-for="(item, index) in keywordList" :key="item.id"
                                            :label="item.name" :value="item.name"></el-option>
                                    </el-select>

                                </el-form-item>
                            </template>
                        </el-table-column>


                        <el-table-column label="单价" align="center" width="120">
                            <!-- 自定义标题 -->
                            <template slot-scope="scope" slot="header">
                                <span class="">
                                    {{ scope.column.label }}
                                </span>
                            </template>

                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" :prop="`list[${index}].lossesInfoList[${scope.$index}].unitPrice`">
                                    <el-input @change="changMoney" placeholder="请输入" v-model="scope.row.unitPrice">
                                    </el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>


                        <el-table-column label="数量" align="center" width="120">
                            <!-- 自定义标题 -->
                            <template slot-scope="scope" slot="header">
                                <span class="">
                                    {{ scope.column.label }}
                                </span>
                            </template>

                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item v-if="compensationMethod == 3" label-width="0px"
                                    :prop="`list[${index}].lossesInfoList[${scope.$index}].repairCount`">
                                    <el-input @change="changMoney" placeholder="请输入" v-model="scope.row.repairCount">
                                    </el-input>
                                </el-form-item>

                                <el-form-item v-else label-width="0px"
                                    :prop="`list[${index}].lossesInfoList[${scope.$index}].repairCount`">
                                    <el-input @change="changMoney" placeholder="请输入" v-model="scope.row.count">
                                    </el-input>
                                </el-form-item>

                            </template>
                        </el-table-column>

                        <el-table-column label="单位" align="center" width="120">
                            <!-- 自定义标题 -->
                            <template slot-scope="scope" slot="header">
                                <span class="">
                                    {{ scope.column.label }}
                                </span>
                            </template>

                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" :prop="`list[${index}].lossesInfoList[${scope.$index}].unit`">
                                    <el-input placeholder="请输入" v-model="scope.row.unit">
                                    </el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>

                        <el-table-column label="金额小计" align="center" width="120">
                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" :prop="`list[${index}].lossesInfoList[${scope.$index}].subtotal`">
                                    <el-input disabled placeholder="自动计算" v-model="scope.row.subtotal">
                                    </el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>

                        <el-table-column label="备注" align="center" width="170">
                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" :prop="`list[${index}].lossesInfoList[${scope.$index}].remark`">
                                    <el-input placeholder="请输入" v-model="scope.row.remark">
                                    </el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>

                        <el-table-column label="操作" align="center" width="120">
                            <template slot-scope="scope">
                                <el-button type="text" size="small"
                                    @click="lossesInfoListDel(scope.$index, index)">删除</el-button>
                            </template>
                        </el-table-column>

                        <template v-slot:append>
                            <el-row style="display: flex;background-color: #ededed;">
                                <div
                                    style="width: 77.2%;height: 100%;display: flex;justify-content: center;align-items: center;padding: 15px 0;border-right: 2px solid #dfe6ec;">
                                    合计
                                </div>
                                <div
                                    style=" flex: 1;height: 100%; display: flex;justify-content: center;align-items: center;padding: 5px 0;margin: 10px;box-sizing: border-box;background-color: #f7f7f7;">

                                    {{ item.totalAmount || '自动计算' }}
                                </div>

                            </el-row>
                        </template>
                    </el-table>

                    <!-- <vxe-grid v-if="!loading" border highlight-hover-row stripe resizable auto-resize :columns="columns"
                    :data="ruleForm.baseData.lossesInfoList" showFooter :footerMethod="footerMethod">
                </vxe-grid> -->

                </section>

                <section class="section_card">
                    <div class="title ">
                        人员信息
                    </div>
                    <el-row>
                        <el-col :span="8">
                            <el-form-item class="w_200" label="送达人" prop="sdrId">
                                <el-select v-model="item.sdrId" placeholder="请选择">
                                    <el-option v-for="(item, index) in userInfoList" :key="index" :label="item.nickName"
                                        :value="item.userId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="8">
                            <el-form-item label-width="170px" class="w_200" label="被通知机构（个人）" prop="btzjg">
                                <el-input v-model="item.btzjg" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="8">
                            <el-form-item class="w_200" label="签收人" prop="qsr">
                                <el-input @input="$forceUpdate()" v-model="item.qsr" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>

                    </el-row>
                </section>
            </div>
            <section style="display: flex; justify-content: center; padding: 25px 0">
                <el-button @click="$emit('close')">关闭</el-button>
                <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
            </section>

        </el-form>
    </div>
</template>

<script>
import { docDetails, saveDoc } from "@/api/compensation/fileUpload.js";
import { getUserList } from "@/api/common";
import { uuid, deepClone } from '@/utils/utils'
import { getConserveList } from "@/api/roadProducts/tReportAccidentInfo";
import moment from "moment";
export default {
    dicts: ['accident_location_type'],
    props: {
        deptId: {
            type: [String, Number]
        },
        close: {
            type: Function,
            require: true
        },
        show: {
            type: Boolean
        },
        compensationMethod: {
            type: [String, Number]
        }
    },

    watch: {
        show: {
            handler(newVal, oldVal) {
                if (!newVal) {
                    // 如果关闭弹窗就重置绑定表单数据
                    this.ruleForm = {}
                    return
                }

                !this.loading && this.getData()
            },
            deep: true,
        },
    },

    data() {
        return {
            conserveList: [],// 养护站区列表数据
            loading: false,
            ruleForm: {
                list: [{
                    tbTime: '',
                    baseData: {
                        protocolNumber: '',
                        accidentRoad: '',
                        accidentLocationType: '',
                        stakeK: '',
                        stakeM: '',
                        lossesInfoList: [],
                    },
                    areaId:'',
                    lossesInfoList:[]
                }]

            },
        
            columns: [
                { type: "seq", title: "序号", align: "center", width: 60 },
                {
                    title: "名字",
                    field: "name",
                    align: "center",
                },
                {
                    title: "单价",
                    field: "unitPrice",
                    align: "center",
                },
                {
                    title: "数量",
                    field: "count",
                    align: "center",
                },
                {
                    title: "位置",
                    field: "no",
                    align: "center",
                },
                {
                    title: "总价",
                    field: "subtotal",
                    align: "center",
                },
            ],
            footerData: [
                ['合计', '', '', '', '', '']
            ],
            keywordList: [],
            totalAmount: 0,
            userInfoList: [],
        };
    },

    mounted() {
        this.$nextTick(() => {
            this.getData();
            this.userList()
        });
    },

    methods: {

        addNewTzs() {
            let obj = {
                tbTime: moment(new Date()).format('yyyy-MM-DD HH:mm'),
                baseData: this.ruleForm.list[0].baseData,
                lossesInfoList: []
            }
            this.ruleForm.list.push(obj)
        },

        // 路产名称选择
        nameChange(name, index, allIndex) {
            let arr = deepClone(this.keywordList)
            let obj = arr.find(t => t.name == name)
            // 数量清空
            obj.repairCount = 0

            this.ruleForm.list[allIndex].lossesInfoList[index] = obj

            this.$set(this.ruleForm.list[allIndex].lossesInfoList, index, obj);
            this.changMoney()


        },

        // 计算价格
        changMoney() {
            this.ruleForm.list.map((item) => {
                let totalAmount = 0
                item.lossesInfoList.map(t => {
                    let count = t.count
                    if (this.compensationMethod == 3) {
                        count = t.repairCount
                    }

                    t.subtotal = Number(count || 0) * Number(t.unitPrice || 0)
                    totalAmount += t.subtotal || 0
                })
                item.totalAmount = totalAmount
            })
        },

        lossesInfoListAdd(index) {
            let obj = {
                name: '',
                unitPrice: '',
                count: '',
                repairCount: '',
                unit: '',
                subtotal: '',
                remark: '',
                id: uuid()
            }

            // this.ruleForm[index].lossesInfoList = this.ruleForm.lossesInfoList || []
            this.ruleForm.list[index].lossesInfoList.push(obj)
        },

        // 路产损失清单删除
        lossesInfoListDel(index, Allindex) {
            this.ruleForm.list[Allindex].lossesInfoList.splice(index, 1);
            this.changMoney()
        },

        // 提交方法
        submitForm(formName) {

            this.$refs[formName].validate(async (valid) => {
                if (valid) {
                    let params = JSON.parse(JSON.stringify(this.ruleForm.list));

                    let baseData = JSON.parse(JSON.stringify(params[0].baseData))
                    params.forEach((item) => {
                        item.sdrName = this.userInfoList.find(t => t.userId == item.sdrId)?.nickName
                        item.areaName = this.conserveList.find(t => t.areaId ==  item.areaId)?.areaName
                        delete item.baseData
                    })


                 

params[0].notificationNumber=baseData.notificationNumber

                    saveDoc({ hftzdList: params, baseData,notificationNumber:this.ruleForm.list.notificationNumber }, { businessId: this.$route.query.id, docCode: "new_hftzd_list", }).then(res => {
                        if (res.code == 200) {
                            this.loading = false
                            this.$message.success('保存成功')
                            this.$emit('close')
                        }
                    })

                }
            });
        },


        async userList() {
            let data = await getUserList({ deptId: this.deptId });
            this.userInfoList = data.rows;
        },
        footerMethod() {
            // 接收二维数组
            return this.footerData
        },
        async getData() {
            this.loading = true
            await docDetails({
                businessId: this.$route.query.id,
                docCode: "new_hftzd_list",
            }).then((res) => {
                this.ruleForm.list = res.data.hftzdList || this.ruleForm.list;
                // let lossesInfoList = this.ruleForm.lossesInfoList || this.ruleForm.baseData?.lossesInfoList || []
                this.ruleForm.list.forEach((item) => {
                    item.baseData = res.data.baseData
                    if (!item.tbTime) {
                        item.tbTime = moment(new Date()).format('YYYY-MM-DD HH:mm')
                    }
                })

                // this.ruleForm.list.baseData = res.data.baseData



                // 选择框数据源改成用baseData的
                this.keywordList = res.data.baseData?.lossesInfoList?.map(t => {
                    // 深拷贝
                    const clonedObj = deepClone(t);
                    clonedObj.id = uuid()
                    return clonedObj
                })


                // 计算价格
                this.changMoney()
                // 没有填报时间默认当前时间


                this.footerData[0][5] = res.data.baseData.totalAmount
                this.loading = false


            });
            // // 查询养护站区
            const conserveData = await getConserveList({ companyId: this.deptId })
            this.conserveList = conserveData.data
        },
    },
};
</script>

<style lang="scss" scoped>
$width: 200px;

.w_200 ::v-deep .el-input {
    width: $width;
}

.w_100 ::v-deep .el-input {
    width: 100px;
}


.w_1 ::v-deep .el-input {
    width: 94.5%;
}

.w_1 ::v-deep .el-select {
    width: 94.5%;

}


.section_card {
    .add_table {
        width: 60px;
        height: 100%;
        font-family: Source Han Sans, Source Han Sans;
        font-weight: 400;
        font-size: 14px;
        color: #2f7ef5;
        line-height: 2;
        text-align: center;
        font-style: normal;
        text-transform: none;
        border-radius: 2px 2px 2px 2px;
        border: 1px solid #2f7ef5;
        cursor: pointer;
    }

    .title {
        font-weight: bold;
        color: #000;
        margin: 10px 0;
        font-weight: 800;
        position: relative;

        .add_table {
            width: 60px;
            height: 100%;
            font-family: Source Han Sans, Source Han Sans;
            font-weight: 400;
            font-size: 14px;
            color: #2f7ef5;
            line-height: 2;
            text-align: center;
            font-style: normal;
            text-transform: none;
            border-radius: 2px 2px 2px 2px;
            border: 1px solid #2f7ef5;
            cursor: pointer;

            &.add_table2 {
                border-color: #000;
                color: #000;
                width: 80px;
            }
        }

        // 标题在中间
        &.second_title {
            display: flex;
            justify-content: center;
            align-items: center;

            .add_table {
                position: absolute;
                right: 0;
                height: initial;
            }

            &::after {
                width: 0;
                height: 0;
            }
        }

        &.table_title {
            display: flex;
            justify-content: space-between;
            align-items: center;

            &::after {
                height: 41%;
            }


        }

        &::after {
            content: "";
            display: inline-block;
            position: absolute;
            left: -8px;
            top: 50%;
            transform: translateY(-50%);
            width: 3px;
            height: 65%;
            background: #2f7ef5;
            border-radius: 25px 25px 25px 25px;
        }
    }

    ::v-deep.star_required {
        &::before {
            content: " *";
            display: inline-block;
            color: red;
        }
    }
}
</style>