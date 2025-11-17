<template>
    <!-- 时间修改弹窗 -->
    <el-dialog title="时间修改" :visible.sync="show" width="30%" :before-close="cancelRecord">
        <el-form :model="mendDataObj" label-width="100px">
            <el-row>
                <el-col :span="24">
                    <el-form-item label="签发时间">
                        <el-date-picker type="datetime" placeholder="签发时间" v-model="mendDataObj.qfrqTime"
                            value-format="yyyy-MM-dd HH:mm"   style="width: 200px;"></el-date-picker>
                    </el-form-item>
                </el-col>
                <el-col :span="24">
                    <el-form-item label="开始时间">
                        <el-date-picker type="datetime" placeholder="开始时间" v-model="mendDataObj.startTime"
                            value-format="yyyy-MM-dd HH:mm" style="width: 200px;"></el-date-picker>
                    </el-form-item>
                </el-col>
                <el-col :span="24" v-if="!mendDataObj.ddTime">
                    <el-form-item label="巡查中时间">
                        <el-date-picker type="datetime" placeholder="巡查中时间" v-model="mendDataObj.xczTime"
                            value-format="yyyy-MM-dd HH:mm" style="width: 200px;"></el-date-picker>
                    </el-form-item>
                </el-col>
                <el-col :span="24" v-else>
                    <el-form-item label="到达时间">
                        <el-date-picker type="datetime" placeholder="到达时间" v-model="mendDataObj.ddTime"
                            value-format="yyyy-MM-dd HH:mm" style="width: 200px;"></el-date-picker>
                    </el-form-item>
                </el-col>
                <el-col :span="24">
                    <el-form-item label="结束时间">
                        <el-date-picker type="datetime" placeholder="结束时间" v-model="mendDataObj.endTime"
                            value-format="yyyy-MM-dd HH:mm" style="width: 200px;"></el-date-picker>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
            <el-button @click="cancelRecord">取 消</el-button>
            <el-button type="primary" @click="confirmRecord">确 定</el-button>
        </span>
    </el-dialog>
</template>
<script>
import {
    changeTime
} from "@/api/roadSecurity/index.js";
export default {
    data() {
        const that = this
        return {
            mendDataObj: {
                qfrqTime:null,
                startTime: null,
                xczTime: null,
                endTime: null,
                ddTime:null
            },
        }
    },
    props: {
        show: {
            type: Boolean,
            default: false
        },
        dataObj:{
            type:Object,
            default:{}
        }
    },
    methods: {
        async confirmRecord() {
            await changeTime({ ...this.mendDataObj }).then(res => {
                this.$message.success("修改成功")
                this.$emit('updateData', false);
                this.$emit('getNewList')
            }).catch((reason) => {
                this.$message.console.error("修改失败");
                this.$emit('updateData', false);
            })
        },
        cancelRecord() {
            this.$emit('updateData', false);
        },
    },
    mounted(){
        this.mendDataObj = this.dataObj
    }
}


</script>
<style scoped>
::v-deep .el-input--medium .el-input__inner {
    width: 200px !important;
}
</style>