<template>
    <div class="information" style="padding: 25px;">
        <el-form :inline="true" ref="ruleForm" :model="formInline" class="demo-form-inline">
            <el-form-item label="公司名称：" prop="companyId" label-width="140px">
                <el-select v-model="formInline.companyId" clearable @change="changeCompany" placeholder="请选择">
                    <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                        :value="item.deptId"></el-option>
                </el-select>
            </el-form-item>
        </el-form>

        <companyInfo :currentData="currentData"></companyInfo>

    </div>
</template>


<script>
import { getDeptListByUser } from "@/api/common.js";
import companyInfo from '../unitDetails/common/companyInfo.vue'
export default {
    components: { companyInfo },
    data() {
        return {
            formInline: {
                companyId: ''
            },
            depList: [],
            currentData: {},
            curretnCompany: ''
        };
    },

    created() {
        this.curretnCompany = this.$store.getters.userInfo;
        this.initData();
    },
    methods: {
        async initData() {
            const res2 = await getDeptListByUser();
            this.depList = res2.data;
            this.depList.map(t => {
                if (t.deptId == this.curretnCompany.companyId) {
                    this.formInline.companyId = t.deptId
                    this.changeCompany(this.curretnCompany.companyId)
                }
            })

             

            // console.log(res2);

        },

        changeCompany(e) {
            let arr = this.depList.filter((item) => {
                return item.deptId == e;
            });
            this.currentData = arr[0] 

            console.log(this.currentData);
        },
    },
}
</script>