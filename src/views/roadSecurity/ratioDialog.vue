<template>
    <!-- 巡查率提交弹窗 -->
    <el-dialog title="巡查率提交" :visible.sync="show" width="30%" :before-close="cancelRecord" label-width="100px">
        <el-form :model="mendDataObj">
            <el-row>
                <el-col :span="24">
                    <el-form-item label="巡查日期" >
                            <el-date-picker type="date" placeholder="巡查日期" v-model="mendDataObj.patrolDate" value-format="yyyy-MM-dd"
                            ></el-date-picker>
                    </el-form-item>
                </el-col>
                <el-col :span="24">
                    <el-form-item label="证明材料" prop="name">
                        <uploadfile :attachName="'mend'" :objParams="{ replaceBtn: true, newStyleClass: true }"
                            :atmLimit="999" :filesList="mendDataObj.supportingDocumentsList" @returnRes="_returnOverRes"
                            @returnResDel="_returnOverResDel">
                            <div class="attach_btn">
                                上传附件
                            </div>
                        </uploadfile>
                    </el-form-item>
                </el-col>
                <el-col :span="24">
                    <el-form-item label="情况说明" >
                        <el-input type="textarea" v-model="mendDataObj.situationDescription"></el-input>
                    </el-form-item>
                </el-col>

            </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
            <!-- <el-button type="danger" v-if="isAdmin" @click="deleteOver">删除</el-button> -->
            <el-button @click="cancelRecord">取 消</el-button>
            <el-button type="primary" @click="confirmRecord">确 定</el-button>
        </span>
    </el-dialog>
</template>
<script>
const uploadfile = () => import("@/components/upload/uploadFile");
import {
    patrolRateSubmit,
} from "@/api/roadSecurity/index.js";
export default {
    components: { uploadfile },
    data() {
        const that = this
        return {
            mendDataObj: {
                orgId: null,
                patrolDate: null,
                situationDescription: null,
                supportingDocuments: null,
                supportingDocumentsList:[]
            },//巡查率数据对象
        }
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
    },
    watch: {

    },
    methods: {

        // 补录材料确定
        async confirmRecord() {
            this.mendDataObj.orgId = this.$store.state.user.userInfo.deptId
            if (this.mendDataObj.supportingDocumentsList && this.mendDataObj.supportingDocumentsList.length > 0) {
                let arr = this.mendDataObj.supportingDocumentsList.map(i => i.attachId)
                this.mendDataObj.supportingDocuments = arr.join(',')
            }
            await patrolRateSubmit({ ...this.mendDataObj}).then(res => {
                this.$message.success("填报成功")
                this.$emit('updateData', false);
            }).catch((reason) => {
                this.$message.console.error("填报失败");
                this.$emit('updateData', false);
            })
        },
        cancelRecord() {
            this.$emit('updateData', false);
        },
        // 附件上传
        _returnOverRes(row) {
            const obj = {
                name: row.fileName,
                attachId: row.id,
            };
            this.mendDataObj.supportingDocumentsList.push(obj)
        },
        // 附件删除
        _returnOverResDel(items) {
            const obj = {
                name: items.name,
                attachId: items.attachId
            };
            this.mendDataObj.supportingDocumentsList = this.mendDataObj.supportingDocumentsList.filter(t => t.attachId != obj.attachId)
        }
    }
}


</script>
<style></style>