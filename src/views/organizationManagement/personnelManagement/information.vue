<!-- 人员管理/人员信息 -->
<template>
    <div class="information" style="padding: 25px;">
        <el-form :inline="true" ref="ruleForm" :model="formInline" class="demo-form-inline">
            <el-form-item label="公司名称：" prop="companyId" label-width="140px">
                <el-select :disabled="isChoice" v-model="formInline.companyId" clearable @change="changeCompany"
                    placeholder="请选择">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                        :value="item.deptId"></el-option>
                </el-select>
            </el-form-item>
        </el-form>

        <personnenfo v-if="depList.length > 0" :isChoice="isChoice" @changeCompanyName="changeCompany"
            :currentData="currentData"></personnenfo>
    </div>
</template>


<script>
import { getDeptListByUser } from "@/api/common.js";
import personnenfo from '../unitDetails/personnelnfo/index.vue'
export default {
    components: { personnenfo },
    data() {
        return {
            formInline: {
                companyId: ''
            },
            depList: [],
            currentData: {},
            curretnCompanyId: '',
            // 公司名称下拉框是否可选
            isChoice: false
        };
    },

    mounted() {
        // this.$nextTick(function () {
        //     if (this.$route.query.companyId) {
        //         this.formInline.companyId = Number(this.$route.query.companyId)
        //     }
        // });
    },

    created() {
        this.curretnCompanyId = this.$store.getters.userInfo.companyId;
        this.initData();
    },
    methods: {
        async initData() {
            const res2 = await getDeptListByUser();
            this.depList = res2.data;

            // 如果是通过机构信息点击进来 就用传过来的公司id
            if (this.$route.query.companyId) {
                let companyId = Number(this.$route.query.companyId)
                this.changeCompany(companyId)
                this.formInline.companyId = companyId
                return
            }

            this.depList.map(t => {
                if (t.deptId == this.curretnCompanyId) {
                    this.changeCompany(t.deptId)
                    this.formInline.companyId = t.deptId
                    this.isChoice = true

                }
            })
            // console.log(res2);

        },

        changeCompany(e) {

            if (!e) {
                this.formInline.companyId = ''
                return
            }

            let arr = this.depList.filter((item) => {
                return item.deptId == e;
            });
            this.currentData = arr[0];
        },
    },
}
</script>