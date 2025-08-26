<template>
    <div class="kybg-com">

        <div style="margin: 0 auto;width:700px;padding-left: 15px;display: flex;">
            单位：{{env==='production'?'山西交控集团':'测试'}}
            <div class="border_b">{{ data && data.baseData && data.baseData.companyName }}</div>
            公司路网运行保障
            <div class="border_b">{{ data && data.baseData && data.baseData.deptName }}</div>
            队（印章）
        </div>
        <table border="1" cellspacing="0px" align="center" width="700px">
            <tr>
                <td colspan="3">事件类别</td>
                <td colspan="3">{{ data ? data.category : '' }}</td>
                <td colspan="3">事件来源</td>
                <td colspan="3">{{ data ? data.source : '' }}</td>
            </tr>

            <tr>
                <td colspan="3">事件地点</td>
                <td colspan="3">{{ data && data.baseData && data.baseData.accidentLocation }}</td>
                <td colspan="3">发生时间</td>
                <td colspan="3">{{ (data && data.baseData && data.baseData.accidentTime) || '___年___月___日___时___分' }}
                </td>
            </tr>

            <tr>
                <td colspan="3">初次或补充勘查</td>
                <td colspan="3">{{ data && data.count }}</td>
                <td colspan="3">到达现场时间</td>
                <td colspan="3">{{ (data && data.ddTime) ? data.ddTime : '___年___月___日___时___分' }}</td>
            </tr>


            <tr>
                <td colspan="3" rowspan="4">
                    <div class="col-center" style="justify-content: space-around;height: 80%;">
                        <span>承</span>
                        <span>办</span>
                        <span>人</span>
                    </div>
                </td>

                <td colspan="3">
                    姓名
                </td>
                <td colspan="6">
                    单位
                </td>

            </tr>

            <tr v-for="(t, i) in 3" :key="i">
                <td colspan="3">
                    {{ data && data.cbrPersonList && data.cbrPersonList[i] && data.cbrPersonList[i].name }}
                </td>

                <td colspan="6">
                    {{ data && data.cbrPersonList && data.cbrPersonList[i] && data.cbrPersonList[i].deptName }}
                </td>
            </tr>

            <tr>
                <td colspan="3">
                    <div class="col-center">
                        <span>现场</span>
                        <span>勘查</span>
                        <span>时间</span>
                    </div>
                </td>

                <td colspan="9" v-if="data && data.kcStartTime">
                    <p>自 {{ data.kcStartTime }} 起</p>
                    <p>至 {{ data.kcEndTime }} 止</p>
                </td>

                <td colspan="9" v-else>
                    <p>自____年____月___日___时___分起</p>
                    <p>至____年____月___日___时___分止</p>
                </td>
            </tr>


            <tr>
                <td colspan="3">
                    <div class="col-center">
                        <span>现场有无</span>
                        <span>变动或变</span>
                        <span>动记录</span>
                    </div>
                </td>

                <td colspan="9">
                    {{ (data && data.changeRecord)||'无变动' }}
                </td>
            </tr>


            <tr>
                <td colspan="3"
                    :rowspan="data && data.ywrPersonList && data.ywrPersonList.length > 2 ? data.ywrPersonList.length : '3'">
                    <div class="col-center">
                        <span>赔</span>
                        <span>偿</span>
                        <span>义</span>
                        <span>务</span>
                        <span>人</span>
                    </div>
                </td>

                <td colspan="2">
                    姓名
                </td>

                <td colspan="1">
                    性别
                </td>


                <td colspan="1">
                    年龄
                </td>


                <td colspan="3">
                    所在单位及职业
                </td>


                <td colspan="2">
                    签名
                </td>

            </tr>


            <tr v-for="i in 2" :key="(i + 1) * Math.random() * 10">
                <td colspan="2">
                    {{ data && data.ywrPersonList && data.ywrPersonList[i - 1] && data.ywrPersonList[i - 1].name }}
                </td>

                <td>
                    {{ data && data.ywrPersonList && data.ywrPersonList[i - 1] && data.ywrPersonList[i - 1].gender }}
                </td>


                <td>
                    {{ data && data.ywrPersonList && data.ywrPersonList[i - 1] && data.ywrPersonList[i - 1].age }}

                </td>


                <td colspan="3">
                    {{ data && data.ywrPersonList && data.ywrPersonList[i - 1] && data.ywrPersonList[i - 1].occupation
                    }}
                </td>


                <td colspan="2">
                    <!-- {{ data && data.ywrPersonList && data.ywrPersonList[i - 1] && data.ywrPersonList[i - 1].name }} -->
                </td>
            </tr>

            <tr v-show="data && data.ywrPersonList" v-for="t in ywrPersonListSlice" :key="t.id">
                <td colspan="2">
                    {{ t.name }}
                </td>

                <td>
                    {{ t.gender }}
                </td>


                <td>
                    {{ t.age }}

                </td>


                <td colspan="3">
                    {{ t.occupation }}
                </td>


                <td colspan="2">
                    {{ t.name }}
                </td>
            </tr>




            <tr>
                <td colspan="3" rowspan="2">
                    <div class="col-center">
                        <span>见</span>
                        <span>证</span>
                        <span>人</span>
                    </div>
                </td>

                <td colspan="2">
                    {{ data && data.jzPersonList && data.jzPersonList[0] && data.jzPersonList[0].name }}
                </td>

                <td>
                    {{ data && data.jzPersonList && data.jzPersonList[0] && data.jzPersonList[0].gender }}
                </td>


                <td>
                    {{ data && data.jzPersonList && data.jzPersonList[0] && data.jzPersonList[0].age }}

                </td>


                <td colspan="3">
                    {{ data && data.jzPersonList && data.jzPersonList[0] && data.jzPersonList[0].occupation }}

                </td>


                <td colspan="2">
                    {{ data && data.jzPersonList && data.jzPersonList[0] && data.jzPersonList[0].name }}
                </td>
            </tr>

            <tr>
                <td colspan="2">
                    {{ data && data.jzPersonList && data.jzPersonList[1] && data.jzPersonList[1].name }}
                </td>

                <td>
                    {{ data && data.jzPersonList && data.jzPersonList[1] && data.jzPersonList[1].gender }}
                </td>


                <td>
                    {{ data && data.jzPersonList && data.jzPersonList[1] && data.jzPersonList[1].age }}

                </td>


                <td colspan="3">
                    {{ data && data.jzPersonList && data.jzPersonList[1] && data.jzPersonList[1].occupation }}

                </td>


                <td colspan="2">
                    {{ data && data.jzPersonList && data.jzPersonList[1] && data.jzPersonList[1].name }}
                </td>
            </tr>

            <tr>
                <td colspan="3">备注</td>

                <td colspan="8">
                    {{ data && data.remark }}
                </td>

            </tr>






        </table>

        <div class="line">
            <div class="xuxian"></div>
            <div class="text">装</div>
            <div class="dxian"></div>
            <div class="text">订</div>
            <div class="dxian"></div>
            <div class="text">线</div>
            <div class="xuxian"></div>
        </div>

        <table border="1" cellspacing="0px" align="center" width="700px">

            <tr>
                <td colspan="1" rowspan="5">
                    <div class="col-center">
                        <span>事</span>
                        <span>件</span>
                        <span>描</span>
                        <span>述</span>
                    </div>
                </td>
                <td colspan="11" rowspan="5">{{ data && data.eventDesc }}</td>
            </tr>

            <tr></tr>
            <tr></tr>
            <tr></tr>
            <tr></tr>


            <tr>
                <td colspan="1" rowspan="14">
                    <div class="col-center" style="height: 80%;justify-content: space-around;">
                        <span>公</span>
                        <span>路</span>
                        <span>路</span>
                        <span>产</span>
                        <span>损</span>
                        <span>坏</span>
                        <span>详</span>
                        <span>情</span>


                    </div>
                </td>

                <td colspan="1">
                    编号
                </td>
                <td colspan="4">
                    项目
                </td>
                <td colspan="1">
                    单位
                </td>
                <td colspan="1">
                    数量
                </td>

                <td colspan="1">
                    单价(元)
                </td>
                <td colspan="1">
                    金额(元)
                </td>
                <td colspan="2">
                    备注
                </td>

            </tr>

            <tr v-for="i in 12" :key="(i + 1) * 10">
                <td colspan="1">
                    {{ data && data.baseData && data.baseData.lossesInfoList && data.baseData.lossesInfoList[i - 1] &&
                        data.baseData.lossesInfoList[i - 1].number }}
                </td>
                <td colspan="4">
                    {{ data && data.baseData && data.baseData.lossesInfoList && data.baseData.lossesInfoList[i - 1] &&
                        data.baseData.lossesInfoList[i - 1].name }}

                </td>
                <td colspan="1">
                    {{ data && data.baseData && data.baseData.lossesInfoList && data.baseData.lossesInfoList[i - 1] &&
                        data.baseData.lossesInfoList[i - 1].unit }}

                </td>
                <td colspan="1">
                    {{ data && data.baseData && data.baseData.lossesInfoList && data.baseData.lossesInfoList[i - 1] &&
                        data.baseData.lossesInfoList[i - 1].count }}

                </td>

                <td colspan="1">
                    {{ data && data.baseData && data.baseData.lossesInfoList && data.baseData.lossesInfoList[i - 1] &&
                        data.baseData.lossesInfoList[i - 1].unitPrice }}

                </td>
                <td colspan="1">
                    {{ data && data.baseData && data.baseData.lossesInfoList && data.baseData.lossesInfoList[i - 1] &&
                        data.baseData.lossesInfoList[i - 1].subtotal }}

                </td>
                <td colspan="2">
                    {{ data && data.baseData && data.baseData.lossesInfoList && data.baseData.lossesInfoList[i - 1] &&
                        data.baseData.lossesInfoList[i - 1].remark }}

                </td>

            </tr>

            <tr>
                <td colspan="1">
                    合计
                </td>
                <td colspan="11">
                    {{ data && data.baseData && data.baseData.totalAmount }}
                </td>
            </tr>






        </table>
    </div>
</template>

<script>
export default {
    props: ['data'],
    computed: {
        kyStartTime() {
            let time = ['年', '月', '日', '时', '分']
            if (this.data.kyStartTime) {
                time = [this.data.kyStartTime]

            }

            return time;
        },

        kyEndTime() {
            let time = ['年', '月', '日', '时', '分']
            if (this.data.kyEndTime) {

                time = [this.data.kyEndTime]
            }

            return time;
        },

        ywrPersonListSlice() {
            return this.data && this.data.ywrPersonList ? this.data.ywrPersonList.slice(2) : []
        },

    },
    mounted() {
        // console.log(this.data);
    },
    data(){
        return{
                env:process.env.NODE_ENV,
        }
    }

}
</script>


<style lang="scss" scoped>
.border_b {
    min-width: 100px;
    box-sizing: border-box;
    display: inline-block;
    border-bottom: 1px solid black;
    padding: 0 3px;
    text-align: center;
}

.line {
    margin: 80px 0;
    display: flex;
    justify-content: center;
    width: 100%;
    font-size: 12px;
    font-weight: bold;

    .xuxian {
        width: 140px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
    }

    .dxian {
        width: 60px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
    }

    .text {
        padding: 0 2px;
    }
}

td {
    text-align: center;
}


.col-center {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 8px 0;

    span {
        line-height: 20px;
    }
}

.kybg-com {
    width: 100%;

    table {
        margin: 10px auto;

        td {
            width: 12.33%;
            height: 65px;
        }
    }
}
</style>