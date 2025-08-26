<template>
    <div class="zfyj-com" style="width: 60%;margin: 0 auto; ">

        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-zfyj">
        <div class="top-promt" style="color: #ff0000;margin-bottom: 30px;">
            （原则提供以下所列的全部证件，若因其他原因无法提供，至少提供两样证件复印件）
        </div>

        <div class="content" v-for="(t, i) in data.inners" :key="i" style="margin-bottom: 100px;">
            <div class="card" style="min-height: 130px;">
                <p class="lebel">
                    车辆行驶证复印件：
                </p>

                <div class="img-list" v-for="img in t.xszList" :key="img.id" style="display: flex;justify-content: space-around;">
                    <el-image v-if="img.path" style="width: 100px; height: 100px" :src="imgPath + img.path"
                        :preview-src-list="[imgPath + img.path]">
                    </el-image>
                </div>

            </div>

            <!-- <div class="card" style="min-height: 130px;">
                <p class="lebel">
                    驾驶员驾驶证复印件：
                </p>

                <div class="img-list" style="display: flex;justify-content: space-around;" v-for="img in t.jszList" :key="img.id">
                    <el-image v-if="img.path" style="width: 100px; height: 100px" :src="imgPath + img.path"
                        :preview-src-list="[imgPath + img.path]">
                    </el-image>
                </div>

            </div> -->


            <div class="card" style="min-height: 130px;">
                <p class="lebel">
                    赔偿义务人身份证复印件：
                </p>

                <div class="img-list" style="display: flex;justify-content: space-around;" v-for="img in t.sfzList" :key="img.id">
                    <el-image v-if="img.path" style="width: 100px; height: 100px" :src="imgPath + img.path"
                        :preview-src-list="[imgPath + img.path]">
                    </el-image>
                </div>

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
            imgPath: process.env.VUE_APP_BASE_API,
            print: {
                id: 'print-zfyj',
                popTitle: '高速公路驾驶证行车证复印件', // 打印配置页上方标题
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
        // console.log(this.data);
    },
}
</script>


<style lang="scss" scoped>

@media print {
    #print-zfyj {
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
    }
}

</style>

