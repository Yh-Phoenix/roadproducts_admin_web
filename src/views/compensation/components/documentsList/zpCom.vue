<template>
    <div class="zp-com" style="width: 60%;margin: 0 auto; ">

        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-zp">

            <el-row>
                <el-col :span="12">时间：{{ data && data.date }}</el-col>
                <el-col :span="12">桩号：{{ data && data.zh }}</el-col>

            </el-row>

            <el-row style="margin: 10px 0 20px;">
                <el-col :span="12">摄影人：{{ data && data.syr }}</el-col>
                <el-col :span="12">车号：{{ data && data.inners.map(t => t.ch).join(',') }}</el-col>
            </el-row>

            <div class="img-box" v-for="(t, i) in data.inners" :key="i">
                <el-row>
                    <el-col :span="24">{{ t.ch }}：</el-col>
                </el-row>

                <div class="img-list">
                    <el-image v-for="img in t.images" :key="img.id" style="width: 200px; height: 200px;margin: 35px;"
                        :src="imgPath + img.path" :preview-src-list="[imgPath + img.path]">
                    </el-image>
                </div>

            </div>

  

   

        </div>
    </div>
</template>

<script>
export default {

    props: ['data'],
    data() {
        return {
            imgPath: '',
            print: {
                id: 'print-zp',
                popTitle: '高速公路事件现场照片', // 打印配置页上方标题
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


    },


    mounted() {
        this.imgPath = process.env.VUE_APP_BASE_API
        // console.log(this.data);
    },
}
</script>


<style lang="scss" scoped>
.img-box {
    min-height: 300px;
    border: 1px solid black;
    padding: 15px;
}

@media print {
    #print-zp {
        width: 220mm;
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

        .img-box {
            min-height: 300px;
            border: 1px solid black;
            padding: 15px;
      
        }
    }
}
</style>

