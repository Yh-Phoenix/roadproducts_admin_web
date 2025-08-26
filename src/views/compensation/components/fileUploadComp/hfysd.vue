<!-- 恢复验收单在线编辑 -->
<template>
    <div class="hfysd_comp" v-loading="loading">
        <!-- <div style="display: flex;justify-content: flex-end;"><el-button type="primary"  @click="addNewTzs">添加</el-button></div> -->
        <el-form :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">
            <div v-for="(item, index) in ruleForm.list" :key="index" >
                <section class="section_card" v-if="!loading">
                    <div class="title ">
                        基本信息
                    </div>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="事件编号"
                                >
                                <el-input @input="$forceUpdate()" v-model="item.baseData.protocolNumber"
                                    placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="发生时间">
                                <el-date-picker @input="$forceUpdate()" clearable v-model="item.fsTime" type="datetime"
                                    format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item class="w_200" label="单位">
                                <el-input disabled v-model="item.baseData.companyName" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item class="w_200" label="部门">
                                <el-input disabled v-model="item.baseData.deptName" placeholder="请输入内容"></el-input>
                            </el-form-item>
                        </el-col>
                         <el-col :span="6">
                            <el-form-item class="w_200" label="养护站点">
                                <el-input disabled v-model="item.areaName" placeholder="请输入内容"></el-input>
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
                            <el-form-item class="w_200" label="主线路段" >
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
                                    <el-form-item class="w_100" label-width="60px" label="桩号" >
                                        K
                                        <el-input @input="$forceUpdate()" v-model="item.baseData.stakeK"
                                            placeholder="请输入内容"></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="11">
                                    <el-form-item label-width="24px" class="w_1" label="+" >
                                        <el-input @input="$forceUpdate()" v-model="item.baseData.stakeM"
                                            placeholder="请输入内容"></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-col>

                    </el-row>
                </section>


                <section class="section_card">
                    <div class="title ">
                        验收清单
                    </div>

                    <el-table :data="item.acceptanceList" border stripe>
                        <el-table-column type="index" label="序号" width="50" align="center">
                        </el-table-column>
                        <el-table-column prop="name" label="名字" align="center">
                        </el-table-column>
                        <el-table-column prop="unit" label="单位" align="center">
                        </el-table-column>
                        <el-table-column prop="count" label="通知数量" align="center">
                        </el-table-column>
                        <el-table-column label="更换数量" align="center">
                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" >
                                    <el-input oninput="value=value.replace(/[^0-9\.]/g,'')" style="margin-right: 8px;"
                                        v-model="scope.row.replaceCount"></el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>
                        <el-table-column label="修复数量" align="center">
                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" >
                                    <el-input oninput="value=value.replace(/[^0-9\.]/g,'')" style="margin-right: 8px;"
                                        v-model="scope.row.repairCount"></el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>
                        <el-table-column label="质量" align="center">
                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" >
                                    <el-input placeholder="请输入" v-model="scope.row.quality">
                                    </el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>
                        <el-table-column label="备注" align="center">
                            <!-- 自定义内容 -->
                            <template slot-scope="scope">
                                <el-form-item label-width="0px" >
                                    <el-input placeholder="请输入" v-model="scope.row.remark">
                                    </el-input>
                                </el-form-item>
                            </template>
                        </el-table-column>
                    </el-table>

                </section>

                <section class="section_card">
                    <div class="title">
                        责任人
                    </div>
                    <el-row>
                        <el-col :span="6">
                            <el-form-item class="w_200" label="本中队负责人" :prop="`list[${index}].squadronLeaderId`" :rules="{
                                        required:true,
                                        message: '不能为空',
                                        trigger: 'change',
                                    }">
                                <el-select v-model="item.squadronLeaderId" placeholder="请选择">
                                    <el-option v-for="(item, index) in userInfoList" :key="index" :label="item.nickName"
                                        :value="item.userId"></el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item class="w_200" label="路产恢复负责人" :prop="`list[${index}].recoveryLeader`" :rules="{
                                        required:true,
                                        message: '不能为空',
                                        trigger: 'blur',
                                    }">
                                <el-input v-model="item.recoveryLeader" placeholder="请输入内容"></el-input>
                                <!-- <el-select v-model="ruleForm.recoveryLeader" placeholder="请选择">
                                <el-option v-for="(item, index) in userInfoList" :key="index" :label="item.nickName"
                                    :value="item.nickName"></el-option>
                            </el-select> -->
                            </el-form-item>
                        </el-col>

                        <el-col :span="6">
                            <el-form-item class="w_200" label="验收时间" :prop="`list[${index}].ysTime`" :rules="{
                                        required:true,
                                        message: '不能为空',
                                        trigger: 'change',
                                    }">
                                <el-date-picker @input="$forceUpdate()" clearable v-model="item.ysTime" type="datetime"
                                    format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                                </el-date-picker>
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
            loading: false,
            ruleForm: {
                list: [
                    {
                        tbTime: '',
                        baseData: {
                            protocolNumber: '',
                            accidentRoad: '',
                            accidentLocationType: '',
                            stakeK: '',
                            stakeM: '',
                        }
                    }
                ]
            },
            rules: {},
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
            userInfoList: []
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
                acceptanceList: []
            }
            this.ruleForm.list.push(obj)
        },

        // 提交方法
        submitForm(formName) {
            this.$refs[formName].validate(async (valid) => {
                if (valid) {
                    let params = JSON.parse(JSON.stringify(this.ruleForm.list));

                    let baseData = JSON.parse(JSON.stringify(params[0].baseData))
                    params.forEach((item)=>{
                        item.squadronLeaderName = this.userInfoList.find(t => t.userId == item.squadronLeaderId)?.nickName
                    })
                    delete params.baseData



                    saveDoc({ hfysdList: params, baseData }, { businessId: this.$route.query.id, docCode: "new_hfysd_list", }).then(res => {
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
                docCode: "new_hfysd_list",
            }).then((res) => {
                this.ruleForm.list = res.data.hfysdList || this.ruleForm.list;
                // this.ruleForm.list.baseData = res.data.baseData
                this.footerData[0][5] = res.data.baseData.totalAmount
                this.loading = false
                          this.ruleForm.list.forEach((item) => {
                item.baseData = res.data.baseData
                item.fsTime = item.fsTime ? item.fsTime : item.baseData.accidentTime
                if (!item.ysTime) {
                    item.ysTime = moment(new Date()).format('YYYY-MM-DD HH:mm')
                }
            })
            });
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