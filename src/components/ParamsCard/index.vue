<template>
    <div class="params-card">


        <el-form :inline="true" :model="formInline" style="display: flex;align-items: center;">
            <el-row>
                <el-col :span="radio == 'CUSTOM' ? 11:9">
                    <el-form-item label="统计时间">
                        <el-radio-group v-model="radio" @input="changeRadio">
                            <el-radio :label="'MONTH'">本月</el-radio>
                            <el-radio :label="'YEAR'">本年</el-radio>
                            <el-radio :label="'CUSTOM'">自定义</el-radio>
                        </el-radio-group>
                    </el-form-item>
                </el-col>

                <el-col :span="radio == 'CUSTOM' ? 11:14">
                    <el-form-item>

                        <el-date-picker style="width: 150px;margin-right: 8px;" :disabled="radio == 'CUSTOM' ? false : true"     
                            v-model="startTime" :type="timeType==1?'date':'datetime'" placeholder="开始日期">
                        </el-date-picker>
                        <el-date-picker style="width: 150px;margin-right: 8px;" :disabled="radio == 'CUSTOM' ? false : true"     
                            v-model="endTime" :type="timeType==1?'date':'datetime'" placeholder="结束日期">
                        </el-date-picker>
                        <el-date-picker
                                    style="width: 130px;"
                                    v-if="radio == 'MONTH'"
                                    v-model="formInline.statDateStr"
                                    type="month"
                                    value-format="yyyy-MM"
                                    placeholder="选择月">
                                    </el-date-picker>
                                <el-date-picker
                                   style="width: 130px;"
                                    v-if="radio == 'YEAR'"
                                    v-model="formInline.statDateStr"
                                    type="year"
                                    value-format="yyyy"
                                    placeholder="选择年">
                                    </el-date-picker>

                        <!-- <el-date-picker :disabled="radio == 'CUSTOM' ? false : true" v-model="formInline.date"
                    :type="Datetimerange ? 'datetimerange' : 'daterange'" range-separator="至" start-placeholder="开始日期"
                    end-placeholder="结束日期">
                </el-date-picker> -->

                    </el-form-item>
                </el-col>
                <!-- <el-form-item label="年" v-if="radio == 1">
                <el-date-picker v-model="formInline.year" value-format="yyyy" type="year" placeholder="选择年">
                </el-date-picker>
            </el-form-item>

            <el-form-item label="月" v-else>
                <el-date-picker v-model="formInline.month" value-format="MM" type="month" placeholder="选择月">
                </el-date-picker>
            </el-form-item> -->

                <el-col :span="1">
                    <el-form-item>
                        <el-button type="primary" @click="queryFn">查询</el-button>
                    </el-form-item>
                </el-col>

            </el-row>
        </el-form>
    </div>
</template>

<script>
import moment from "moment";
export default {
    data() {
        return {
            formInline: {
                year: moment(new Date()).format("YYYY"),
                month: moment(new Date()).format("MM"),
                date: ''
            },

            startTime: '',
            endTime: '',
            radio: 'MONTH'
        };
    },
    props: ['Datetimerange','timeType'],
    methods: {
        changeRadio(e){
           this.formInline.statDateStr = null
        },

        queryFn() {
            console.log(this.formInline.statDateStr,'@@@');
            
            // if (this.radio == 'CUSTOM') {
            //     if (!this.startTime) {
            //         this.$message.warning('请选择开始时间')
            //         return
            //     }
            //     if (!this.endTime) {
            //         this.$message.warning('请选择结束时间')
            //         return
            //     }
                this.formInline.date = [this.startTime, this.endTime]
            // }else {
            //     this.startTime = ''
            //     this.endTime = ''
            // }
            // console.log(this.startTime);
            // console.log(this.formInline.date);
            // console.log(moment(this.formInline.date[0]).format('YYYY-MM-DD'));

            let formatDate=this.timeType==1?'YYYY-MM-DD':'YYYY-MM-DD HH:mm:ss'

           
            if (this.radio == 'CUSTOM' && !this.Datetimerange) {
                if (this.formInline.date && this.formInline.date.length > 0) {
                    this.$emit('parentQueryFn', {
                        timeType: 'CUSTOM',
                        startTime: this.formInline.date[0] ? moment(this.formInline.date[0]).format(formatDate) : '',
                        endTime: this.formInline.date[1] ? moment(this.formInline.date[1]).format(formatDate) : ''
                    })
                } else {
                    this.$emit('parentQueryFn', {
                        timeType: 'CUSTOM',
                    })
                }
            } else if (this.radio == 'CUSTOM' && this.Datetimerange) {
                if (this.formInline.date && this.formInline.date.length > 0) {
                    this.$emit('parentQueryFn', {
                        timeType: 'CUSTOM',
                        startTime: this.formInline.date[0] ? moment(this.formInline.date[0]).format(formatDate) : '',
                        endTime: this.formInline.date[1] ? moment(this.formInline.date[1]).format(formatDate) : ''
                    })
                } else {
                    this.$emit('parentQueryFn', {
                        timeType: 'CUSTOM',
                    })
                }
            } else {
                this.$emit('parentQueryFn', { timeType: this.radio,statDateStr:this.formInline.statDateStr })
            }
            // this.radio == 1 ? this.$emit('parentQueryFn', radio == 1 ? this.formInline.year : this.formInline.month) : this.$emit('parentQueryFn', this.formInline.month)
        },
        // changeTJSJ(){
        //     console.log(this.radio);
        // }
    },

}
</script>

<style lang="scss" scoped>
.my-radio {
    width: 100%;
    height: 100%;
}

.params-card ::v-deep .el-form-item {
    margin-bottom: 0;
}
</style>