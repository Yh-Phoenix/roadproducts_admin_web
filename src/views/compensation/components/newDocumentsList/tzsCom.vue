<template>
    <div class="tzs-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-tzs">

            <div class="dsr" v-for="(t, i) in dataObj.inners" :key="i">


                <div class="row" style="margin-bottom: 50px;">
                    <div class="right">
                        编号：<div class="border_b">{{ dataObj && dataObj.caseNumber }}</div>
                    </div>
                </div>

                <div class="row">

                    <div class="left">
                        赔偿义务人：<div class="border_b">{{ t.dsr.name || '' }}</div>
                    </div>

                    <div class="right">
                        地 &nbsp;址：<div class="border_b">{{ t.dsr.address || '' }}</div>
                    </div>


                </div>

                <div class="row">

                    <div class="left">
                        联系电话：<div class="border_b">{{ t.dsr.phone || '' }}</div>
                    </div>

                    <div class="right">
                        身份证号：<div class="border_b">{{ t.dsr.idNumber || '' }}</div>
                    </div>


                </div>


                <div class="row" style="line-height: 2;">
                    <div>
                        <div class="border_b" style="min-width: 40px;margin-left: 20px;">{{ YYYY }}</div>
                        年
                        <div class="border_b" style="min-width: 40px;">{{ MM }}</div>
                        月
                        <div class="border_b" style="min-width: 40px;">{{ dd }}</div>
                        日
                        <div class="border_b" style="min-width: 40px;">{{ hh }}</div>
                        时
                        <div class="border_b" style="min-width: 40px;">{{ mm }}</div>
                        分许,
                        <div class="border_b" style="min-width: 40px;">{{ t.dsr.name }}</div>
                        驾驶
                        <div class="border_b">{{ t.dsr.carPlate }}{{ t.dsr.carBrand }}{{ t.dsr.carModel }}</div>
                        行驶至
                        <div class="border_b" :style="{
            minWidth: dataObj && dataObj.baseData &&
                dataObj.baseData.accidentLocation ? '100px' : '300px'
        }">{{ dataObj && dataObj.baseData &&
            dataObj.baseData.accidentLocation }}</div>
                        处发生事故，造成公路路产损失如下：
                        <span v-if="t.dsr.lossesRecord"
                            style="text-decoration: underline;min-height: 24px;display: inline-block;">
                            <!-- {{
            t.dsr.lossesRecord }} -->
            {{formattedLossesRecord}}
                        </span>
                        <div v-else class="border_b" style="min-width: 840px;display: inline-block;">

                        </div>
   <!-- <div style="text-align: left;" v-html="formattedLossesRecord"></div> -->

                        
                        事件,
                        由高速公路现场勘查记录及现场照片予以佐证。本单位认为，赔偿义务人<div class="border_b"
                            :style="{ lineHeight: t.dsr.name ? 1.5 : 2 }">{{
            t.dsr.name }}
                        </div>
                        违反了<div class="border_b"> 《中华人民共和国公路法》第 <span style="padding: 0 4px;">{{ dataObj &&
            dataObj.flfg1
                                }}</span> 条、《公路安全保护条例》第
                            <span style="padding: 0 4px;">{{ dataObj && dataObj.flfg2 }}</span> 条。
                        </div>

                    </div>



                    <div style="text-indent: 2em; ">
                        依据 <div class="border_b">《中华人民共和国公路法》第 <span style="padding: 0 4px;">{{ dataObj && dataObj.lcpc1
                                }}</span> 条第 <span style="padding: 0 4px;">{{ dataObj && dataObj.lcpc2 }}</span>
                            款、《公路安全保护条例》第
                            <span style="padding: 0 4px;">{{ dataObj && dataObj.lcpc3 }}</span> 条第 <span
                                style="padding: 0 4px;">{{ dataObj && dataObj.lcpc4 }}</span> 款
                        </div>之规定，赔偿义务人应赔（补）偿人民币
                        <div class="border_b">{{ t.uppercaseTotalAmount }}(￥ {{ t.dsr.totalAmount }} )</div>
                    </div>

                    <div>
                        赔偿义务人收到本通知书之日起30日内，到<div class="border_b">{{ dataObj && dataObj.payFeeAddress }}</div>
                        缴纳公路路产损坏赔（补）偿费。如有疑义，可在收到本通知书之日起10日内，向本单位申请复核。赔偿义务人超过30日不予赔（补）偿的，本单位将依法通过民事诉讼程序解决。
                    </div>



                </div>

                <table border="1" cellspacing="0px" align="center" width="700px">

                    <tr>
                        <td>签收人</td>
                        <td>签收日期</td>
                        <td>备注</td>
                    </tr>

                    <tr>
                        <td>（指印）</td>
                        <td>{{ dataObj && dataObj.ysTime }}</td>
                        <td></td>
                    </tr>

                </table>

                <div class="row" style="width: 60%;">
                    <div>注：1、一般由赔偿义务人直接签收，也可以由其委托代理人签收；</div>
                    <div>2、赔偿义务人拒收的，在备注中写明拒收事由及有关情况。</div>
                    <div>（本通知书一式两份，办理单位和赔偿义务人各执一份）</div>
                </div>


                <div class="row">
                    <div class="right">
                        {{env==='production'?'山西交控集团':'测试'}} <div class="border_b">{{ (dataObj && dataObj.baseData && dataObj.baseData.companyName) ||
            '公司' }}</div>
                    </div>
                </div>

                <div class="row">
                    <div class="right">
                        路网运行保障 <div class="border_b">{{ (dataObj && dataObj.baseData && dataObj.baseData.deptName) ||
            '队' }}</div>(印章)
                    </div>
                </div>

                <div class="row">
                    <div class="right" v-if="ysTime">
                        <span style="display: inline-block;margin: 0  15px;">{{ ysTime}}</span>
                    </div>
                    <div class="right" v-else>
                        <span style="display: inline-block;margin: 0  15px;">年</span>
                        <span style="display: inline-block;margin: 0  15px;">月</span>
                        <span style="display: inline-block;margin: 0 15px;">日</span>
                    </div>
                </div>

            </div>



        </div>
    </div>
</template>

<script>
import moment from 'moment';
export default {

    props: ['data'],
    data() {
        return {
                   env:process.env.NODE_ENV,
            dataObj: {
            },
            print: {
                id: 'print-tzs',
                popTitle: '高速公路路产赔（补）偿通知书', // 打印配置页上方标题
                extraHead: "", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
                preview: "", // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
                previewTitle: "", // 打印预览的标题（开启预览模式后出现）,
                previewPrintBtnLabel: "", // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
                zIndex: "", // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
                previewBeforeOpenCallback() { }, //预览窗口打开之前的callback（开启预览模式调用）
                previewOpenCallback() { }, // 预览窗口打开之后的callback（开启预览模式调用）
                beforeOpenCallback() { }, // 开启打印前的回调事件
                openCallback() { }, // 调用打印之后的回调事件
                closeCallback() { }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
                url: "",
                standard: "",
                extraCss: "",

            },
        };
    },

    computed: {
        ysTime() {
            let time = (this.dataObj && this.dataObj.ysTime) ? moment(this.dataObj.ysTime).format('YYYY年MM月DD日') : ''
            return time
        },
        YYYY() {
            let y = (this.dataObj && this.dataObj.baseData && this.dataObj.baseData.accidentTime) ? moment(this.dataObj.baseData.accidentTime).format('YYYY') : ''
            return y
        },

        MM() {
            let y = (this.dataObj && this.dataObj.baseData && this.dataObj.baseData.accidentTime) ? moment(this.dataObj.baseData.accidentTime).format('MM') : ''
            return y
        },
        dd() {
            let y = (this.dataObj && this.dataObj.baseData && this.dataObj.baseData.accidentTime) ? moment(this.dataObj.baseData.accidentTime).format('DD') : ''
            return y
        },

        hh() {
            let y = (this.dataObj && this.dataObj.baseData && this.dataObj.baseData.accidentTime) ? moment(this.dataObj.baseData.accidentTime).format('HH') : ''
            return y
        },

        mm() {
            let y = (this.dataObj && this.dataObj.baseData && this.dataObj.baseData.accidentTime) ? moment(this.dataObj.baseData.accidentTime).format('mm') : ''
            return y
        },

   formattedLossesRecord() {
            if (
                this.data &&
                this.data.inners &&
                this.data.inners[0] &&
                this.data.inners[0].dsr &&
                (this.data.inners[0].dsr.lossesRecord)
            ) {
                const lossesRecord =this.data.inners[0].dsr.lossesInfoList;
                let str='';
                lossesRecord.forEach((item,index)=>{

                    //  str+=item.no+" "+item.name+" "+item.unitPrice+"*"+Number(item.number)+"/"+item.unit+'='+item.subtotal+(index==lossesRecord.length-1?'':'     ')
                        str+=item.no+" "+item.name+" "+item.unitPrice+"*"+Number(item.count)+"/"+item.unit+'='+item.subtotal+(index==lossesRecord.length-1?'':'     ')
                })
                
               
                return str;
            }
            return '';
        }

    },


    mounted() {

        console.log(111,this.data)
        this.dataObj = { ...this.data }

        if (!this.dataObj || !this.dataObj.inners || this.dataObj.inners.length == 0) {
            this.dataObj.inners = [
                {
                    dsr: {},
                    uppercaseTotalAmount: ''
                }
            ]
        }

        // console.log(this.dataObj);

    },
}
</script>




<style lang="scss" scoped>
.tzs-com {
    width: 80%;
    margin: 0 auto;
    font-size: 16px;



    #print-tzs {

        .border_b {
            min-width: 100px;
            height: 22px;
            line-height: 1.5;
            box-sizing: border-box;
            display: inline;
            border-bottom: 1px solid black;
            padding: 0 3px;
            text-align: center;
        }

        table {
            margin: 20px auto;

            td {
                width: 12.33%;
                height: 65px;
                text-align: center;
            }
        }

        .row {
            width: 90%;
            margin: 20px auto;


            &:after {
                content: "";
                display: table;
                clear: both;
            }


            .right {
                float: right;
                // display: flex;
                // justify-content: end;
                line-height: 1;
            }

            .left {
                float: left;
                // display: flex;
                // justify-content: start;
                line-height: 1;

            }
        }




    }


}


@media print {
    .border_b {
        min-width: 140px;
        box-sizing: border-box;
        display: inline;
        border-bottom: 1px solid black;
        padding: 0 3px;
        text-align: center;
    }

    #print-tzs {
        width: 220mm;
        /* A4 纸张宽度 */
        height: 297mm;
        /* A4 纸张高度 */
        margin: 0 auto;
        transform: scale(1) translateX(3%);

        flex-wrap: wrap;

        .no-print {
            display: none;
        }

        @page {
            size: auto A4 landscape;
            /* auto is the initial value */
            margin: 3mm;
            /* this affects the margin in the printer settings */
        }



        .border_b {
            min-width: 100px;
            height: 22px;
            line-height: 1.5;
            box-sizing: border-box;
            display: inline;
            border-bottom: 1px solid black;
            padding: 0 3px;
            text-align: center;
        }

        table {
            margin: 20px auto;

            td {
                width: 12.33%;
                height: 65px;
                text-align: center;
            }
        }

        .row {
            width: 90%;
            margin: 20px auto;


            &:after {
                content: "";
                display: table;
                clear: both;
            }


            .right {
                float: right;
                // display: flex;
                // justify-content: end;
                line-height: 1;
            }

            .left {
                float: left;
                // display: flex;
                // justify-content: start;
                line-height: 1;

            }
        }





    }
}
</style>