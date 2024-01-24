<template>
    <div class="kcpmt-com">
        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning" icon="el-icon-printer"
                @click="printTitle = '公路赔偿事件现场勘察报告'">打印文书</el-button>
        </el-col>

        <div id="print">
            <div class="top-img-list">
                <div class="img-div" v-if="data.kcpmt.path" style=" margin: 15px 0; width:700px; height:350px;object-fit: cover;" >
                    <el-image style="width: 100%; height: 100%" :src="imgPath + data.kcpmt.path"
                        :preview-src-list="[imgPath + data.kcpmt.path]">
                    </el-image>
                </div>

            </div>

            <div class="tr">
                <span>时间：{{ data ? data.date : '' }}</span>
            </div>
            <div class="tr">
                <span>地点：{{ data ? data.location : '' }}</span>
            </div>
            <div class="tr">
                <span> 车辆：{{ data ? data.car : '' }}</span>
            </div>
            <div class="tr">
                <span>出事人：{{ data ? data.dsr : '' }}</span>
            </div>

            <div class="tr">
                <span> 勘查单位：{{ data ? data.unit : '' }}</span>
                <span> 勘查人：{{ data ? data.kcr : '' }}</span>
                <span> 被勘查人：{{ data ? data.bkcr : '' }}</span>
                <span> {{ date ? date : '_____年_____月_____日' }}</span>
            </div>
        </div>

    </div>
</template>

<script>
import moment from "moment";
export default {
    props: ['data'],
    data() {
        return {
            date: '',
            imgPath: '',
            print: {
                id: 'print',
                popTitle: '高速公路现场勘察平面图', // 打印配置页上方标题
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

    mounted() {

        // console.log(this.data);
        this.imgPath = process.env.VUE_APP_BASE_API
        this.date = this.data.recordDate ? moment(this.data.recordDate).format("YYYY年MM月DD日") : ''

    }
}
</script> 

<style lang="scss" scoped>
.kcpmt-com {
    width: 60%;
    margin: 15px auto;
}

#print {
    .top-img-list {
        border: 1px solid black !important;
        min-height: 300px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 15px;
    }

    .tr {
        padding: 15px;
        border: 1px solid black !important;

        display: flex;
        justify-content: space-between;


        span {
            // min-width: 25%;

        }
    }
}


@media print {
    #print {
        width: 210mm;
        /* A4 纸张宽度 */
        height: 297mm;
        /* A4 纸张高度 */
        margin: 0 auto;
        transform: scale(1) translateY(3%);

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


    }
}
</style>