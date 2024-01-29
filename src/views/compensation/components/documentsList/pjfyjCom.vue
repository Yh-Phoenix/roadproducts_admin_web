<template>
    <div class="pjfyj-com" style="width: 60%;margin: 0 auto; ">

        <el-col :span="12" style="display: flex;justify-content: end;position: absolute;right: 30px;top: 0px;">
            <el-button v-print="print" style="margin-left: 10px" size="small" type="warning"
                icon="el-icon-printer">打印文书</el-button>
        </el-col>

        <div id="print-pjfyj">


            <div class="item" v-for="i in 2" :key="i">


                <el-row>

                    <el-col class="tb-border" :span="8">票据名称：</el-col>
                    <el-col class="tb-border" :span="16">{{data.inners[i - 1] && data.inners[i - 1].carPlate }} 高速公路路产赔（补）偿费收据</el-col>

                       
                    <!-- <el-col class="tb-border" :span="6">车牌号码：</el-col>
                    <el-col class="tb-border" :span="6">{{data.inners[i - 1] && data.inners[i - 1].carPlate }}</el-col> -->


                </el-row>

                <el-row v-if="i == 1">

                    <el-col class="tb-border" :span="24" style="color: #ff1313;">
                        要求：1、票据第一联拍照或扫描，电子版保存；
                    </el-col>

                </el-row>

                <el-row v-if="data.inners[i - 1] && data.inners[i - 1].images.length > 0 && data.inners[i - 1].images.length<=2">
                    <el-col class="tb-border" :span="24" style="height: 300px;">
                        <el-image v-for="img in data.inners[i - 1].images" :key="img.id"
                            style="width: 300px; height: 250px;margin: 20px;object-fit: contain" :src="imgPath + img.path"
                            :preview-src-list="[imgPath + img.path]">
                        </el-image>
                    </el-col>
                </el-row>
                <el-row v-else-if="data.inners[i - 1] && data.inners[i - 1].images.length > 0 && data.inners[i - 1].images.length>2">
                    <el-col class="tb-border" :span="24" style="height: 300px;">
                        <el-image v-for="img in data.inners[i - 1].images" :key="img.id"
                            style="width: 100px; height: 100px;margin: 20px;object-fit: contain" :src="imgPath + img.path"
                            :preview-src-list="[imgPath + img.path]">
                        </el-image>
                    </el-col>
                </el-row>
                
                <el-row v-else>
                    <el-col class="tb-border" :span="24" style="height: 300px;">
                      
                    </el-col>
                </el-row>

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
                id: 'print-pjfyj',
                popTitle: '高速公路票据复印件', // 打印配置页上方标题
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
.tb-border {
    border: 1px solid black;
    padding: 10px 15px;
    height: 50px;
    box-sizing: border-box;
    line-height: 30px;
}

@media print {
    #print-pjfyj {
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

