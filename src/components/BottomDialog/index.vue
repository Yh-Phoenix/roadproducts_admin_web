<template>
    <div>
        <div class="bottom_box">
            <div class="top">
                <div>弹窗 </div>
                <div class="top_right">
                    <span class="close_btn" @click="closeDialog">一</span>
                </div>
            </div>
            <div class="content" @click="openDialog">
                {{ fileName }}
            </div>
        </div>



        <el-dialog append-to-body :title="fileName" :visible.sync="showDialog" width="80vw" v-dialogDrag
            :show-close="false" class="aboutDia" :close-on-click-modal="false">
            <div slot="title" class="dialog-title">
                <div class="title-text">{{ fileName || '' }}</div>
                <div class="title_icon">
                    <svg t="1747898183406" class="icon" @click="lessenDialog" style="cursor: pointer;"
                        viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3641" width="24"
                        height="24">
                        <path
                            d="M319.978667 304.622933V173.085867c-0.085333-23.633067 6.0672-43.204267 29.678933-43.2896h0.196267c23.748267 0.029867 34.082133 19.626667 34.146133 43.392v170.624a41.7536 41.7536 0 0 1-41.9584 41.984H171.003733c-23.739733-0.029867-42.973867-10.752-43.003733-34.5088-0.029867-23.633067 19.089067-29.568 42.7008-29.597867H302.912a17.066667 17.066667 0 0 0 17.066667-17.066667z m0 418.346667a17.066667 17.066667 0 0 0-17.066667-17.066667H170.7008c-23.611733-0.0256-42.730667-5.960533-42.7008-29.5936 0.029867-23.761067 19.264-34.478933 43.003733-34.513066H342.208a41.7536 41.7536 0 0 1 41.792 41.984v170.628266c-0.064 23.765333-10.397867 43.362133-34.146133 43.392h-0.196267c-23.611733-0.085333-29.76-19.6608-29.678933-43.2896v-131.541333z m384.042666-418.346667a17.066667 17.066667 0 0 0 17.066667 17.066667H853.2992c23.611733 0.029867 42.730667 5.9648 42.7008 29.597867-0.029867 23.7568-19.264 34.478933-43.003733 34.5088H681.792a41.7536 41.7536 0 0 1-41.792-41.984v-170.624c0.064-23.765333 10.397867-43.362133 34.146133-43.392h0.196267c23.611733 0.085333 29.76 19.656533 29.678933 43.2896v131.541333z m0 418.346667v131.541333c0.085333 23.6288-6.0672 43.204267-29.678933 43.285334h-0.196267c-23.748267-0.0256-34.082133-19.618133-34.146133-43.387734v-170.624a41.7536 41.7536 0 0 1 41.9584-41.984h171.037867c23.739733 0.029867 42.973867 10.752 43.003733 34.5088 0.029867 23.633067-19.089067 29.568-42.7008 29.597867H721.088a17.066667 17.066667 0 0 0-17.066667 17.066667z"
                            fill="#000" p-id="3642"></path>
                    </svg>
                    <svg t="1747898210111" @click="closeDialog" style="cursor: pointer;" class="icon"
                        viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4634" width="24"
                        height="24">
                        <path
                            d="M512 977.454545a462.289455 462.289455 0 0 1-329.122909-136.331636C1.442909 659.642182 1.442909 364.311273 182.877091 182.877091 270.754909 94.952727 387.630545 46.545455 512 46.545455s241.198545 48.407273 329.169455 136.331636c181.387636 181.434182 181.387636 476.765091 0 658.245818A462.568727 462.568727 0 0 1 512 977.454545z m0-861.090909a393.029818 393.029818 0 0 0-279.784727 115.898182c-154.205091 154.251636-154.205091 405.271273 0 559.522909A393.309091 393.309091 0 0 0 512 907.636364a393.309091 393.309091 0 0 0 279.784727-115.851637c154.205091-154.251636 154.205091-405.271273 0-559.522909A393.076364 393.076364 0 0 0 512 116.363636z m176.872727 572.509091a34.909091 34.909091 0 0 0 0-49.384727l-304.407272-304.407273A34.909091 34.909091 0 1 0 335.080727 384.465455l304.407273 304.407272a34.816 34.816 0 0 0 49.384727 0z m-304.407272 0l304.407272-304.407272a34.909091 34.909091 0 1 0-49.384727-49.384728l-304.407273 304.407273A34.909091 34.909091 0 1 0 384.465455 688.872727z"
                            fill="#000" p-id="4635"></path>
                    </svg>
                </div>
            </div>
            <div style="text-align: center;margin-bottom: 10px;">
                <el-button type="primary" v-if="fileUrl.split('.')[1] != 'pdf'"
                    @click="handleDownLoad({ relationId, fileName })">
                    下载
                </el-button>
                <el-button type="primary" v-if="fileUrl.split('.')[1] != 'pdf'" @click="pdfPrintAll">
                    打印
                </el-button>
            </div>
            <div :style="{ height: '100%', overflow: 'scroll' }" ref="scrollDiaContainer" class="dialog_pdf">
                <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])"
                    :src="fileUrl" style="height: auto;" />
                <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                    style="height: 100%;" />
                <iframe :src="fileUrl" v-if="fileUrl.split('.')[1] == 'pdf'" style="width: 100%;height: 100%;">
                </iframe>
                <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                    style="display: flex;justify-content: center;align-items: center;">
                    <el-image style="width: 200px; height: 200px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                    </el-image>
                </div>
            </div>
        </el-dialog>
    </div>
</template>

<script>
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import VueOfficePdf from '@vue-office/pdf'
import { watch } from 'vue-demi'
import { mapMutations } from 'vuex'
export default {

    data() {
        return {
            print: {
                id: 'print-hz',
            },
            showDialog: false
        }
    },
    components: { VueOfficeDocx, VueOfficeExcel, VueOfficePdf, },
    computed: {
        fileUrl() {
            return this.$store.state.user.fileUrl
        },
        perviewFile() {
            return this.$store.state.user.perviewFile
        },
        fileName() {
            return this.$store.state.user.fileName
        },
    },
    methods: {
        ...mapMutations(['setIsperviewFile', 'setIsfileName', 'setIsfileUrl', 'setIsShow']),
        lessenDialog() {
            this.setIsfileName(this.fileName)
            this.setIsfileUrl(this.fileUrl)
            this.setIsShow(true)
            this.setIsperviewFile(false)
        },
        openDialog() {
            this.setIsperviewFile(true)
        },
        closeDialog() {
            this.setIsperviewFile(false)
            this.setIsShow(false)
        },
        // 打印
        pdfPrintAll() {
            this.$nextTick(() => {
                this.$refs.pdf[0].print()
            })
        },
        // 放大
        zoomIn() {
            if (this.pdfscale > 1.7) return
            this.pdfscale += 0.1
        },
        // 缩小
        zoomOut() {
            if (this.pdfscale < 0.7) return
            this.pdfscale -= 0.1
        },
        // 页面顺时针翻转90度。
        clock() {
            this.pageRotate += 90
        },
        // 页面逆时针翻转90度。
        counterClock() {
            this.pageRotate -= 90
        },
        // 上一页
        prePage() {
            let page = this.pageNum
            page = page > 1 ? page - 1 : this.pageTotalNum
            this.pageNum = page
        },
        // 下一页
        nextPage() {
            let page = this.pageNum
            page = page < this.pageTotalNum ? page + 1 : 1
            this.pageNum = page
        },
    },
    watch: {
        perviewFile: function (new1, old) {
            this.showDialog = new1

        }
    }
}
</script>
<style lang="scss" scoped>
.bottom_box {
    position: fixed;
    bottom: 20px;
    left: 240px;
    width: 200px;
    z-index: 99;
    .top {
        width: 200px;
        background-color: #2e74ee;
        display: flex;
        padding: 10px;
        height: 40px;
        justify-content: space-between;
        align-items: center;
        font-weight: bold;
        color: #fff;
        box-sizing: border-box;
        z-index: 1;

        .top_right {
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
        }
    }

    .content {
        cursor: pointer;
        background-color: #fff;
        padding: 20px 10px;
        box-shadow: 10px 10px 15px rgba(0, 0, 0, 0.3);
        white-space: nowrap;
        /* 防止文本换行 */
        overflow: hidden;
        /* 隐藏超出的部分 */
        text-overflow: ellipsis;
        /* 显示省略号 */
        width: 100%;
    }
}

.dialog-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;

    .title-text {
        color: #000;
        font-weight: 700;
    }

    .title_icon {
        width: 5%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
}

.aboutDia::v-deep.el-dialog__wrapper {
    .el-dialog__body {
        height: 70vh;
    }
}
</style>