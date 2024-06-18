<template>
    <div class="completion_view" v-loading="loading">
        <div class="card">
            <p style="padding: 15px;">
                <span
                    style="background-color: #ffae00;color: #fff;border-radius: 50%;padding: 2px 8px;font-size: 14px;">!</span>
                注意：全部文书材料必须上传，否则审核可能不通过。
            </p>
        </div>
        <div class="card">
            <div class="title">文书填报</div>
            <el-form :model="ruleForm" label-width="150px" ref="ruleForm">
                <el-row>
                    <el-form-item label="自行恢复或缴费" prop="companyDesc">
                        <el-radio v-model="ruleForm" label="1">缴费</el-radio>
                        <el-radio v-model="ruleForm" label="2">自行恢复</el-radio>
                    </el-form-item>
                </el-row>
            </el-form>
        </div>

    </div>
</template>

<script>
import { submitDoc } from '@/api/compensation/fileUpload'
import { detailTReportClaimInfo } from '@/api/roadProducts/tReportAccidentInfo'
export default {
    data() {
        return {
            ruleForm: {},
            loading: false
        };
    },

    mounted() {
      this.getData()
    },

    methods: {
        async getData() {
            this.loading = true
            let data = await detailTReportClaimInfo(this.$route.query.id)
            console.log(data);
            this.loading = false

        }
    },
};
</script>


<style lang="scss" scoped>
.completion_view {
    padding: 15px;
    background-color: #ecf0f4;
    min-height: 100vh;


    .card {
        background: #ffffff;
        box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
        border-radius: 4px;

        .title {
            font-size: 14px;
            font-weight: bold;
            margin-bottom: 20px;
            min-width: 88px;
            max-width: 150px;
            height: 32px;
            background: #fdeae3;
            border-radius: 4px;
            border-bottom-right-radius: 30px;
            text-align: center;
            line-height: 32px;
            padding-right: 20px;
            position: relative;

            &::before {
                display: block;
                content: "";
                width: 3px;
                height: 14px;
                background: #ff7800;
                border-radius: 1px;
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
            }
        }

    }
}
</style>