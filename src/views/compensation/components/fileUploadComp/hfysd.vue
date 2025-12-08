<!-- 恢复验收单在线编辑 -->
<template>
    <div class="hfysd_comp" v-loading="loading">
        <el-form :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">

            <section class="section_card" v-if="!loading">
                <div class="title ">
                    基本信息
                </div>
                <el-row>
                    <el-col :span="6">
                        <el-form-item class="w_200" label="事件编号"
                            :prop="ruleForm.baseData ? 'baseData.protocolNumber' : ''">
                            <el-input @input="$forceUpdate()" v-model="ruleForm.baseData.protocolNumber"
                                placeholder="请输入内容"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item class="w_200" label="发生时间" prop="fsTime">
                            <el-date-picker @input="$forceUpdate()" clearable v-model="ruleForm.fsTime" type="datetime"
                                format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>

                    <el-col :span="6">
                        <el-form-item class="w_200" label="单位" prop="baseData.companyName">
                            <el-input disabled v-model="ruleForm.baseData.companyName" placeholder="请输入内容"></el-input>
                        </el-form-item>
                    </el-col>

                    <el-col :span="6">
                        <el-form-item class="w_200" label="部门" prop="baseData.deptName">
                            <el-input disabled v-model="ruleForm.baseData.deptName" placeholder="请输入内容"></el-input>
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
                        <el-form-item class="w_200" label="主线路段" prop="baseData.accidentRoad">
                            <el-input disabled v-model="ruleForm.baseData.accidentRoad" placeholder="请输入内容"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="6">
                        <el-form-item class="w_200" label="位置类型" prop="baseData.accidentLocationType">
                            <el-select @input="$forceUpdate()" v-model="ruleForm.baseData.accidentLocationType"
                                placeholder="请选择">
                                <el-option v-for="item in dict.type.accident_location_type" :key="item.value"
                                    :label="item.label" :value="item.value">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="6" v-if="ruleForm.baseData.accidentLocationType==1">
                        <el-form-item class="w_200" label="方向" prop="baseData.accidentDir">
                            <el-input disabled v-model="ruleForm.baseData.accidentDir" placeholder="请输入内容"></el-input>
                        </el-form-item>
                    </el-col>

                    <el-col :span="6" v-if="ruleForm.baseData.accidentLocationType==1">
                        <el-row>
                            <el-col :span="13">
                                <el-form-item class="w_100" label-width="60px" label="桩号" prop="baseData.stakeK">
                                    K
                                    <el-input @input="$forceUpdate()" v-model="ruleForm.baseData.stakeK"
                                        placeholder="请输入内容"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="11">
                                <el-form-item label-width="24px" class="w_1" label="+" prop="baseData.stakeM">
                                    <el-input @input="$forceUpdate()" v-model="ruleForm.baseData.stakeM"
                                        placeholder="请输入内容"></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-col>
   <el-col :span="6" v-if="ruleForm.baseData.accidentLocationType!=1">
                        <el-form-item class="w_200" label="位置描述" prop="baseData.accidentLocation">
                            <el-input disabled v-model="ruleForm.baseData.accidentLocation" placeholder="请输入内容"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </section>


            <section class="section_card">
                <div class="title ">
                    验收清单
                </div>

                <el-table :data="ruleForm.acceptanceList" border stripe>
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
                            <el-form-item label-width="0px" prop="replaceCount">
                                <el-input oninput="value=value.replace(/[^0-9\.]/g,'')" style="margin-right: 8px;"
                                    v-model="scope.row.replaceCount"></el-input>
                            </el-form-item>
                        </template>
                    </el-table-column>
                    <el-table-column label="修复数量" align="center">
                        <!-- 自定义内容 -->
                        <template slot-scope="scope">
                            <el-form-item label-width="0px" prop="repairCount">
                                <el-input oninput="value=value.replace(/[^0-9\.]/g,'')" style="margin-right: 8px;"
                                    v-model="scope.row.repairCount"></el-input>
                            </el-form-item>
                        </template>
                    </el-table-column>
                    <el-table-column label="质量" align="center">
                        <!-- 自定义内容 -->
                        <template slot-scope="scope">
                            <el-form-item label-width="0px" prop="quality">
                                <el-input placeholder="请输入" v-model="scope.row.quality">
                                </el-input>
                            </el-form-item>
                        </template>
                    </el-table-column>
                    <el-table-column label="备注" align="center">
                        <!-- 自定义内容 -->
                        <template slot-scope="scope">
                            <el-form-item label-width="0px" prop="remark">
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
                        <el-form-item class="w_200" label="本中队负责人" prop="squadronLeaderId">
                            <el-select v-model="ruleForm.squadronLeaderId" placeholder="请选择">
                                <el-option v-for="(item, index) in userInfoList" :key="index" :label="item.nickName"
                                    :value="item.userId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="6">
                        <el-form-item class="w_200" label="路产恢复负责人" prop="recoveryLeader">
                            <el-input v-model="ruleForm.recoveryLeader" placeholder="请输入内容"></el-input>
                            <!-- <el-select v-model="ruleForm.recoveryLeader" placeholder="请选择">
                                <el-option v-for="(item, index) in userInfoList" :key="index" :label="item.nickName"
                                    :value="item.nickName"></el-option>
                            </el-select> -->
                        </el-form-item>
                    </el-col>

                    <el-col :span="6">
                        <el-form-item class="w_200" label="验收时间" prop="ysTime">
                            <el-date-picker @input="$forceUpdate()" clearable v-model="ruleForm.ysTime" type="datetime"
                                format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" placeholder="选择日期时间">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>

                </el-row>


            </section>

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
                tbTime: '',
                baseData: {
                    protocolNumber: '',
                    accidentRoad: '',
                    accidentLocationType: '',
                    stakeK: '',
                    stakeM: '',
                }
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

        // 提交方法
        submitForm(formName) {
            this.$refs[formName].validate(async (valid) => {
                if (valid) {
                    let params = JSON.parse(JSON.stringify(this.ruleForm));

                    let baseData = JSON.parse(JSON.stringify(params.baseData))
                    params.squadronLeaderName = this.userInfoList.find(t => t.userId == params.squadronLeaderId)?.nickName
                    delete params.baseData



                    saveDoc({ hfysd: params, baseData }, { businessId: this.$route.query.id, docCode: "new_hfysd", }).then(res => {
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
                docCode: "new_hfysd",
            }).then((res) => {
                this.ruleForm = res.data.hfysd || this.ruleForm;
                this.ruleForm.baseData = res.data.baseData
                this.footerData[0][5] = res.data.baseData.totalAmount
                this.loading = false
            });
            this.ruleForm.fsTime = this.ruleForm.fsTime ? this.ruleForm.fsTime : this.ruleForm.baseData.accidentTime
            if(!this.ruleForm.ysTime){
                this.ruleForm.ysTime = moment(new Date()).format('YYYY-MM-DD HH:mm')
            }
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