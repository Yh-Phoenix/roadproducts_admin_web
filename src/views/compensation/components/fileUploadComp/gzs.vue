<template>
    <div class="tzs_comp" v-loading="loading">
        <h1 style="text-align: center;">告知书</h1>
        <el-form v-if="!loading" :model="ruleForm" :rules="rules" label-width="0px" ref="ruleForm">
            <section class="section_card">
                <p style="display: flex;align-items: center;">
                    <span style="text-indent: 2rem;width: 30px;">&nbsp;</span>
                    <el-form-item label="" style="width: 100px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                        <el-input v-model="dsrList.name" disabled placeholder="请输入内容"></el-input>
                    </el-form-item>
                    （姓名）,
                    <el-form-item label="" style="width: 300px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                        <el-input v-model="dsrList.idNumber" placeholder="请输入内容" disabled></el-input>
                    </el-form-item>
                    （身份
                </p>
                <p style="display: flex;align-items: center;">
                    证号）于
                    <el-form-item label="" style="width: 150px;height: 20px;margin: 0px 8px 20px;">
                        <el-input v-model="ruleForm.baseData.accidentTime" placeholder="请输入内容" disabled></el-input>
                    </el-form-item>
                   日在
                    <el-form-item label="" style="width: 300px;height: 20px;margin: 0px 8px 20px;">
                        <el-input v-model="ruleForm.baseData.accidentLocation" placeholder="请输入内容" disabled></el-input>
                    </el-form-item>
                    (桩号)
                </p>
                <p style="display: flex;align-items: center;height: 60px;">
                    发生路产损坏事件，损坏路产如下
                    <el-form-item label="" style="width: 350px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                        <el-input disabled v-model="ruleForm.baseData.dsrList[0].lossesRecord" placeholder="请输入内容"
                            type="textarea"></el-input>
                    </el-form-item>
                </p>
                <p style="display: flex;align-items: center;">
                    <span style="text-indent: 2rem;width: 30px;">&nbsp;</span>
                    对造成损坏路产赔偿完毕后30日内，可将损坏路产自行取走，如有特殊情况未在规定时间内取
                </p>
                <p>走，需及时联系我单位给予短期保管，保管期限不超过60日，逾期视为自动放弃，由我单位处置。</p>
            </section>
            <section class="r_bottomCard">
                <p style="display: flex;align-items: center;justify-content: flex-end;">
                    告知人：
                    <el-form-item label="" style="width: 100px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                        <el-input v-model="ruleForm.gzr"  placeholder="请输入内容"></el-input>
                    </el-form-item>
                </p>
                <p style="display: flex;align-items: center;justify-content: flex-end;">
                    当事人：
                    <el-form-item label="" style="width: 100px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                        <el-input v-model="dsrList.name" disabled placeholder="请输入内容"></el-input>
                    </el-form-item>
                </p>
                <p style="display: flex;align-items: center;justify-content: flex-end;">
                    <el-form-item label="" style="width: 200px;height: 20px;margin: 0px 8px 20px;" prop="caseNumber">
                        <el-date-picker
                            v-model="ruleForm.tbTime"
                            type="datetime"
                            placeholder="选择日期时间"
                            format="yyyy-MM-dd HH:mm"
                            value-format="yyyy-MM-dd HH:mm"
                            >
                        </el-date-picker>
                    </el-form-item>
                 
                </p>
                <p style="display: flex;align-items: center;justify-content: flex-end;">山西汾平高速公路有限公司</p>
                <p style="display: flex;align-items: center;justify-content: flex-end;">路网运行保障大队</p>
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
import { getDept } from '@/api/system/dept'
export default {
    props: {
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
            ruleForm: {
                gzr:null,
                tbTime:null,
                baseData: {}
            },
            dsrList: {},
            loading: true,
            rules: {
                address: [{ required: true, message: "请填写", trigger: "blur" }],
                time: [{ required: true, message: "请选择", trigger: "change" }],

            },
        };
    },

    mounted() {
        this.getData()
    },

    methods: {
        // 提交方法
        submitForm(formName) {
            this.$refs[formName].validate(async (valid) => {
                if (valid) {
                    let params = JSON.parse(JSON.stringify(this.ruleForm));
                    let baseData = JSON.parse(JSON.stringify(params.baseData))
                    delete params.baseData
                    saveDoc({ gzs: params, baseData }, { businessId: this.$route.query.id, docCode: "new_gzs", }).then(res => {
                        if (res.code == 200) {
                            this.loading = false
                            this.$message.success('保存成功')
                            this.$emit('close')
                        }
                    })

                }
            });
        },


        async getData() {
            this.loading = true
            await docDetails({
                businessId: this.$route.query.id,
                docCode: "new_gzs",
            }).then((res) => {
                this.ruleForm = res.data.gzs
                this.ruleForm.baseData = res.data.baseData
                this.dsrList = res.data.baseData.dsrList[0] || {}
                this.loading = false
            })
        }

    },
};
</script>
  
<style lang="scss" scoped>
.tzs_comp {
    text-align: center;

    .section_card {
        padding-top: 20px;
        width: 48%;
        margin: 0 auto;
        height: 320px;

        .w_250 {
            margin-bottom: 0px;
            margin: 0 10px;
        }

        .title {
            font-weight: bold;
            color: #000;
            margin-bottom: 10px;
            font-weight: 800;
            position: relative;
            display: flex;
            justify-content: space-between;
            align-items: center;


            &::after {
                content: "";
                display: inline-block;
                position: absolute;
                left: -8px;
                top: 50%;
                transform: translateY(-50%);
                width: 3px;
                height: 41%;
                background: #2f7ef5;
                border-radius: 25px 25px 25px 25px;
            }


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

        }
    }

    .r_bottomCard {
        width: 48%;
        margin: 0 auto;
    }

    .card {
        border-radius: 2px 2px 2px 2px;
        border: 1px solid #E4E4E4;
        padding: 15px 0;
        position: relative;
        margin-bottom: 15px;

        .del_btn {
            position: absolute;
            right: 8px;
            top: 4px;
            cursor: pointer;
            font-size: 18px;
        }
    }

}</style>