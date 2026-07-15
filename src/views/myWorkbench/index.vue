<template>
    <div class="my_workbench">
        <div class="params">
            <ParamsCard @parentQueryFn="getBusinessToDo"></ParamsCard>
        </div>

        <div class="content">

            <div class="row_content">
                <div class="card" v-loading="messageLoading">

                    <div class="card_title">
                        <HeaderTitle :title="'系统公告'">
                        </HeaderTitle>
                        <span class="more_text" @click="goMessageView">更多>>></span>
                    </div>

                    <div class="message_list">

                        <div class="message_content" v-for="t in announcementMessageList" :key="t.id">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <!-- <i :class="{ message_icon:t.isRead,message_iconred:!t.isRead}"></i> -->
                                    <div :class="t.isRead ? '' : 'message_icon'"
                                        style="display: flex; align-items: center; justify-content: center;">
                                        <img src="@/assets/message.png" style="margin-right: 6px;" />
                                    </div>
                                    <!-- <span class="message_text" :style="{fontWeight:t.isRead?'400':'900'}" :title="t.content">{{ t.content }}</span> -->
                                    <!-- <span class="message_text" style="font-weight: 900;" :title="t.title"
                                        @click="messageDetails(t)">{{ t.title
                                        }}</span> -->
                                    <span class="message_text" style="font-weight: 900;" :title="t.title"
                                        @click="messageDetails(t)">{{ t.title
                                        }}</span>
                                    <div style="height: 28px;"><el-tag
                                            :type="t.businessTypeDesc == '管理文件' ? '' : 'warning'">{{ t.businessTypeDesc
                                            }}</el-tag>
                                    </div>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发送人：{{ t.senderName }}</span>
                                    <span>发送时间：{{ t.createTime }}</span>
                                </div>
                            </div>

                            <div style="height: 100%;">
                                <div style="height: 28px;"><el-tag v-if="t.isTop == '1'" type="danger">置顶</el-tag></div>
                                <div class="message_content_right" @click="messageDetails(t)">查看</div>
                            </div>

                        </div>




                    </div>


                </div>
                <div class="card">

                    <div class="card_item">
                        <HeaderTitle :title="`待审核（${pendingReviewTotal}）`">
                        </HeaderTitle>

                        <div class="item_content">

                            <div class="item_list">
                                <div class="item" v-for="(t, i) in (createData.slice(0, createData.length - 1))"
                                    :key="i + Date.now() * 10">
                                    <p @click="pendingReviewTopage(t)">{{ t.toBeReviewed || 0 }}</p>
                                    <span>{{ t.title }}</span>
                                </div>

                            </div>

                        </div>

                    </div>
                    <div class="card_item" v-show="!isShow" style="margin-top: 20px;">
                        <HeaderTitle :title="`已审核（${jtCheckTotal}）`">
                        </HeaderTitle>

                        <div class="item_content">

                            <div class="item_list">
                                <div class="item"v-for="(t, i) in (createData.slice(0, createData.length - 1))"
                                    :key="i + Date.now() * 10">
                                    <p @click.stop="pendingisCheckedTopage(t)">{{ t.jtChecked || 0 }}</p>
                                    <span>{{ t.title }}</span>
                                </div>

                            </div>

                        </div>

                    </div>

                    <div class="card_item" v-show="isShow">
                        <HeaderTitle :title="`执行中（${inProgressTotal}）`">
                        </HeaderTitle>

                        <div class="item_content">

                            <div class="item_list">
                                <div class="item" v-for="(t, i) in (createData.slice(0, createData.length - 1))"
                                    :key="i + Date.now() * 10">
                                    <p @click="inProgressTopage(t)" style="color: #25a275;">{{ t.cntInProgress || 0 }}
                                    </p>
                                    <span>{{ t.title }}</span>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </div>

            <!-- 消息详情弹窗 -->
            <el-dialog class="message_dialog" :visible.sync="isShowMessageDetails" width="35%">
                <span slot="title" class="dialog-title">
                    消息详情
                </span>
                <div class="message_details">

                    <div class="message_details_conten">
                        <div class="content_left">发 送 人:</div>
                        <div class="content_right">{{ currentDetailsData.senderName }}</div>
                    </div>

                    <!-- <div class="message_details_conten">
                        <div class="content_left">接 收 人:</div>
                        <div class="content_right">{{ currentDetailsData.senderName }}</div>
                    </div> -->

                    <div class="message_details_conten">
                        <div class="content_left">消息类型:</div>
                        <div class="content_right">公告消息</div>
                    </div>

                    <div class="message_details_conten">
                        <div class="content_left">发送时间:</div>
                        <div class="content_right">{{ currentDetailsData.createTime }}</div>
                    </div>

                    <div class="message_details_conten">
                        <div class="content_left" style="word-spacing: 24px;">内 容:</div>
                        <div class="content_right">
                            {{ currentDetailsData.content }}
                        </div>
                    </div>

                    <div class="message_details_conten">
                        <div class="content_left" style="word-spacing: 24px;">附 件:</div>
                        <div class="content_right" v-if="currentDetailsData && currentDetailsData.attachList">
                            <span @click="handlePreview(t)" style="cursor: pointer;color: #017aeb;margin-right: 10px;"
                                v-for="(t, i) in currentDetailsData.attachList" :key="i">{{ t.fileName }}</span>
                        </div>
                    </div>

                </div>
                <span slot="footer" class="dialog-footer">
                    <el-button @click="isShowMessageDetails = false" style="">关 闭</el-button>
                </span>


                <el-dialog append-to-body :title="fileName" :visible.sync="perviewFile" width="80vw">
                    <div style="text-align: center;margin-bottom: 10px;">
                        <el-button type="primary" @click="handleDownLoad({ relationId, fileName })">
                            下载
                        </el-button>
                        <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
                            打印
                        </el-button>
                        <el-button type="primary" v-else v-print="print">
                            打印
                        </el-button>
                        <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
                            v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
                        <el-button type="primary" size="mini" @click="nextPage"
                            v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
                                class="el-icon-arrow-right el-icon--right"></i></el-button>
                        <el-button type="primary" @click.stop="clock" class="mr10"
                            v-if="fileUrl.split('.')[1] == 'pdf'">
                            顺时针</el-button>
                        <el-button type="primary" @click.stop="counterClock" class="mr10"
                            v-if="fileUrl.split('.')[1] == 'pdf'">
                            逆时针</el-button>
                        <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
                        <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button>
                        <div style="margin-top: 10px; color: #409EFF" v-if="fileUrl.split('.')[1] == 'pdf'">{{ pageNum
                        }} /
                            {{
                                pageTotalNum }}
                        </div>
                    </div>
                    <div :style="{ height: '70vh', overflow: 'auto' }" @scroll="handleDiaScroll"
                        ref="scrollDiaContainer">
                        <vue-office-docx id="print-hz" ref="wordContent"
                            v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl"
                            style="height: auto;" />
                        <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                            style="height: 100%;" />
                        <!-- <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'" :page="pageNum"
                            @num-pages="pageTotalNum = $event" :rotate="pageRotate" :src="fileUrl"
                            :style="{ transform: `scale(${pdfscale})` }">
                        </pdf> -->
                        <iframe :src="fileUrl" v-if="fileUrl.split('.')[1] == 'pdf'" style="width: 100%;height: 100%;">
                        </iframe>
                        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                            style="display: flex;justify-content: center;align-items: center;">
                            <el-image style="width: 200px; height: 200px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                            </el-image>
                        </div>
                    </div>
                    <!-- <div>
                        <vue-office-docx v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl"
                            style="height: 80vh;" />
                        <vue-office-excel v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 80vh;" />
                        <vue-office-pdf v-if="fileUrl.split('.')[1] == 'pdf'" style="height: 80vh;" :src="fileUrl" />
                        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                            style="display: flex;justify-content: center;align-items: center;">
                            <el-image style="width: 200px; height: 200px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                            </el-image>
                        </div>

                    </div> -->
                </el-dialog>


            </el-dialog>
            <el-dialog :title="fileName" :visible.sync="perviewFile2" :width="dialogWidth" :show-close="false"
                v-dialogDrag class="aboutDia">
                <div slot="title" class="dialog-title">
                    <div class="title-text">{{ fileName || '' }}</div>
                    <div class="title_icon">
                        <svg t="1747898183406" class="icon" @click="lessenDialog(true)" style="cursor: pointer;"
                            viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3641"
                            width="24" height="24">
                            <path
                                d="M319.978667 304.622933V173.085867c-0.085333-23.633067 6.0672-43.204267 29.678933-43.2896h0.196267c23.748267 0.029867 34.082133 19.626667 34.146133 43.392v170.624a41.7536 41.7536 0 0 1-41.9584 41.984H171.003733c-23.739733-0.029867-42.973867-10.752-43.003733-34.5088-0.029867-23.633067 19.089067-29.568 42.7008-29.597867H302.912a17.066667 17.066667 0 0 0 17.066667-17.066667z m0 418.346667a17.066667 17.066667 0 0 0-17.066667-17.066667H170.7008c-23.611733-0.0256-42.730667-5.960533-42.7008-29.5936 0.029867-23.761067 19.264-34.478933 43.003733-34.513066H342.208a41.7536 41.7536 0 0 1 41.792 41.984v170.628266c-0.064 23.765333-10.397867 43.362133-34.146133 43.392h-0.196267c-23.611733-0.085333-29.76-19.6608-29.678933-43.2896v-131.541333z m384.042666-418.346667a17.066667 17.066667 0 0 0 17.066667 17.066667H853.2992c23.611733 0.029867 42.730667 5.9648 42.7008 29.597867-0.029867 23.7568-19.264 34.478933-43.003733 34.5088H681.792a41.7536 41.7536 0 0 1-41.792-41.984v-170.624c0.064-23.765333 10.397867-43.362133 34.146133-43.392h0.196267c23.611733 0.085333 29.76 19.656533 29.678933 43.2896v131.541333z m0 418.346667v131.541333c0.085333 23.6288-6.0672 43.204267-29.678933 43.285334h-0.196267c-23.748267-0.0256-34.082133-19.618133-34.146133-43.387734v-170.624a41.7536 41.7536 0 0 1 41.9584-41.984h171.037867c23.739733 0.029867 42.973867 10.752 43.003733 34.5088 0.029867 23.633067-19.089067 29.568-42.7008 29.597867H721.088a17.066667 17.066667 0 0 0-17.066667 17.066667z"
                                fill="#fff" p-id="3642"></path>
                        </svg>
                        <svg t="1747898210111" @click="closeDialog(true)" style="cursor: pointer;" class="icon"
                            viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4634"
                            width="24" height="24">
                            <path
                                d="M512 977.454545a462.289455 462.289455 0 0 1-329.122909-136.331636C1.442909 659.642182 1.442909 364.311273 182.877091 182.877091 270.754909 94.952727 387.630545 46.545455 512 46.545455s241.198545 48.407273 329.169455 136.331636c181.387636 181.434182 181.387636 476.765091 0 658.245818A462.568727 462.568727 0 0 1 512 977.454545z m0-861.090909a393.029818 393.029818 0 0 0-279.784727 115.898182c-154.205091 154.251636-154.205091 405.271273 0 559.522909A393.309091 393.309091 0 0 0 512 907.636364a393.309091 393.309091 0 0 0 279.784727-115.851637c154.205091-154.251636 154.205091-405.271273 0-559.522909A393.076364 393.076364 0 0 0 512 116.363636z m176.872727 572.509091a34.909091 34.909091 0 0 0 0-49.384727l-304.407272-304.407273A34.909091 34.909091 0 1 0 335.080727 384.465455l304.407273 304.407272a34.816 34.816 0 0 0 49.384727 0z m-304.407272 0l304.407272-304.407272a34.909091 34.909091 0 1 0-49.384727-49.384728l-304.407273 304.407273A34.909091 34.909091 0 1 0 384.465455 688.872727z"
                                fill="#fff" p-id="4635"></path>
                        </svg>
                    </div>
                </div>
                <div v-loading="loadingFile" style="height: 100%;">
                    <div style="text-align: center;margin-bottom: 10px;" v-if="perviewFile2">
                        <el-button type="primary" @click="handleDownLoad({ relationId, fileName })"
                            v-if="fileUrl.split('.')[1] != 'pdf'">
                            下载
                        </el-button>
                        <!-- <el-button type="primary" v-if="fileUrl.split('.')[1] == 'pdf'" @click="pdfPrintAll">
                            打印
                        </el-button> -->
                        <el-button type="primary" v-if="fileUrl.split('.')[1] != 'pdf'" v-print="print">
                            打印
                        </el-button>
                        <!-- <el-button type="primary" icon="el-icon-arrow-left" size="mini" @click="prePage"
                            v-if="fileUrl.split('.')[1] == 'pdf'">上一页</el-button>
                        <el-button type="primary" size="mini" @click="nextPage" v-if="fileUrl.split('.')[1] == 'pdf'">下一页<i
                                class="el-icon-arrow-right el-icon--right"></i></el-button> -->
                        <!-- <el-button type="primary" @click.stop="clock" class="mr10"
                            v-if="fileUrl.split('.')[1] == 'pdf'">
                            顺时针</el-button>
                        <el-button type="primary" @click.stop="counterClock" class="mr10"
                            v-if="fileUrl.split('.')[1] == 'pdf'">
                            逆时针</el-button>
                        <el-button type="primary" @click="zoomIn" v-if="fileUrl.split('.')[1] == 'pdf'">放大</el-button>
                        <el-button type="primary" @click="zoomOut" v-if="fileUrl.split('.')[1] == 'pdf'">缩小</el-button> -->
                    </div>
                    <div v-if="perviewFile2" :style="{ height: '100%', overflow: 'auto' }" @scroll="handleScroll"
                        ref="scrollContainer">
                        <vue-office-docx id="print-hz" ref="wordContent"
                            v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl"
                            style="height: auto;" />
                        <vue-office-excel id="print-hz" v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl"
                            style="height: 100%;" />
                        <!-- <pdf ref="pdf" id="print-hz" v-if="fileUrl.split('.')[1] == 'pdf'"
                            v-for="(i, index) in pageTotalNum" :page="i" :key="i" :rotate="pageRotate" :src="fileUrl"
                            :style="{ transform: `scale(${pdfscale})` }">
                        </pdf> -->
                        <iframe v-if="fileUrl.split('.')[1] == 'pdf'" :src="fileUrl" style="width: 100%;height: 98%;">
                        </iframe>
                        <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                            style="display: flex;justify-content: center;align-items: center;">
                            <el-image style="width: 200px; height: 200px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                            </el-image>
                        </div>
                    </div>
                </div>
            </el-dialog>

            <!-- <el-dialog title="预览文件" :visible.sync="perviewFile2" width="80vw">
                <div>
                    <vue-office-docx v-if="['docx', 'doc'].includes(fileUrl.split('.')[1])" :src="fileUrl"
                        style="height: 80vh;" />
                    <vue-office-excel v-if="fileUrl.split('.')[1] == 'xlsx'" :src="fileUrl" style="height: 80vh;" />
                    <vue-office-pdf v-if="fileUrl.split('.')[1] == 'pdf'" style="height: 80vh;" :src="fileUrl" />
                    <div v-if="['jpg', 'jpeg', 'png'].includes(fileUrl.split('.')[1])"
                        style="display: flex;justify-content: center;align-items: center;">
                        <el-image style="width: 200px; height: 200px;" :src="fileUrl" :preview-src-list="[fileUrl]">
                        </el-image>
                    </div>

                </div>
            </el-dialog> -->

            <div class="row_content">

                <div class="card" v-loading="documentManageLoading">

                    <div class="card_title">
                        <HeaderTitle :title="'文档管理'">
                        </HeaderTitle>
                        <span class="more_text" @click="goDocumentManageView">更多>>></span>
                    </div>

                    <div class="message_list">

                        <div class="message_content" v-for="d in documentList" :key="d.id">

                            <div class="message_content_left">
                                <div class="top_message">
                                    <svg-icon class-name="doc-icon" :icon-class="`myWorkbench_${d.fileType}`" />
                                    <span class="message_text" :title="d.fileName" @click="documentPreview(d)">{{
                                        d.fileName }}
                                        <i class="message_label" :class="'message_label_' + d.attchType">{{
                                            d.attchTypeName
                                            }}</i>
                                    </span>
                                </div>
                                <div class="bottom_message_information">
                                    <span>发布时间：{{ d.createTime }}</span>
                                </div>
                            </div>

                            <div class="message_content_right" @click="documentPreview(d)">
                                查看
                            </div>

                        </div>




                    </div>


                </div>
                <div class="card" v-if="!isShow">
                    <div class="card_item"  style="margin-top: 0;">
                        <HeaderTitle :title="`已回退（${jtReturnedTotal}）`">
                        </HeaderTitle>

                        <div class="item_content">

                            <div class="item_list">
                                <div class="item" v-for="(t, i) in (createData.slice(0, createData.length - 1))"
                                    :key="i + Date.now() * 10">
                                    <p @click="pendingisReturnTopage(t)">{{ t.jtReturned || 0 }}</p>
                                    <span>{{ t.title }}</span>
                                </div>

                            </div>

                        </div>

                    </div>
                </div>
                <div class="card" v-show="isShow">
                    <div class="card_item">
                        <HeaderTitle :title="`已创建（${createdTotal}）`">
                        </HeaderTitle>

                        <div class="item_content item_content_created">

                            <div class="item_list">
                                <div class="item item_created"
                                    v-for="(c, i) in (createData.slice(0, createData.length - 1))" :key="i">
                                    <div class="item_title">{{ c.title }}</div>
                                    <div class="t_label"> <span>全部创建</span> <span class="t_text1"
                                            @click="createAll(c)">{{
                                                c.totalCnt || 0 }}</span>
                                    </div>
                                    <div class="t_label"> <span>已完结</span> <span class="t_text2"
                                            @click="completedAll(c)">{{
                                                c.completedCnt || 0
                                            }}</span>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div class="card_item" v-show="isShow">
                        <HeaderTitle :title="`已回退（${fallbackTotal}）`">
                        </HeaderTitle>

                        <!-- <div class="item_content">

                            <div class="item_list">

                                <div class="item" v-for="f in fallbackData" :key="f.color">
                                    <p :style="{ color: f.color }">{{ f.data }}</p>
                                    <span>{{ f.title }}</span>
                                </div>

                            </div>

                        </div> -->

                        <div class="item_content item_content_created">

                            <div class="item_list">
                                <div class="item item_created" v-for="(f, i) in fallbackData" :key="i">
                                    <div class="item_title">{{ f.title }}</div>
                                    <div class="t_label">
                                        <span>回退在办</span>
                                        <span class="t_text1" @click="fallbackToView(f, 1)">{{ f.data.inProgress || 0
                                        }}</span>
                                    </div>
                                    <div class="t_label">
                                        <span>回退待审</span>
                                        <span class="t_text2" @click="fallbackToView(f, 2)">{{ f.data.toBeReviewed || 0
                                        }}</span>
                                    </div>
                                    <div class="t_label">
                                        <span>回退办结</span>
                                        <span class="t_text2" @click="fallbackToView(f, 3)">{{ f.data.completed || 0
                                        }}</span>
                                    </div>
                                </div>
                            </div>

                        </div>


                    </div>
                </div>
            </div>

            <!-- 文档在线预览弹窗 -->
            <!-- <el-dialog title="预览文件" :visible.sync="documentManageDialog" width="80vw">
                <div>
                    <vue-office-docx v-if="['docx', 'doc'].includes(documentFileUrl.split('.')[1])" :src="documentFileUrl"
                        style="height: 80vh;" />
                    <vue-office-excel v-if="documentFileUrl.split('.')[1] == 'xlsx'" :src="documentFileUrl"
                        style="height: 80vh;" />
                    <vue-office-pdf v-if="documentFileUrl.split('.')[1] == 'pdf'" style="height: 80vh;"
                        :src="documentFileUrl" />
                    <div v-if="['jpg', 'jpeg', 'png'].includes(documentFileUrl.split('.')[1])"
                        style="display: flex;justify-content: center;align-items: center;">
                        <el-image style="width: 200px; height: 200px;" :src="documentFileUrl"
                            :preview-src-list="[documentFileUrl]">
                        </el-image>
                    </div>

                </div>
            </el-dialog> -->
            <el-dialog :title="fileName" :visible.sync="documentManageDialog" :width="dialogWidth" :show-close="false"
                v-dialogDrag class="aboutDia">
                <div slot="title" class="dialog-title">
                    <div class="title-text">{{ fileName || '' }}</div>
                    <div class="title_icon">
                        <svg t="1747898183406" class="icon" @click="lessenDialog(false)" style="cursor: pointer;"
                            viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3641"
                            width="24" height="24">
                            <path
                                d="M319.978667 304.622933V173.085867c-0.085333-23.633067 6.0672-43.204267 29.678933-43.2896h0.196267c23.748267 0.029867 34.082133 19.626667 34.146133 43.392v170.624a41.7536 41.7536 0 0 1-41.9584 41.984H171.003733c-23.739733-0.029867-42.973867-10.752-43.003733-34.5088-0.029867-23.633067 19.089067-29.568 42.7008-29.597867H302.912a17.066667 17.066667 0 0 0 17.066667-17.066667z m0 418.346667a17.066667 17.066667 0 0 0-17.066667-17.066667H170.7008c-23.611733-0.0256-42.730667-5.960533-42.7008-29.5936 0.029867-23.761067 19.264-34.478933 43.003733-34.513066H342.208a41.7536 41.7536 0 0 1 41.792 41.984v170.628266c-0.064 23.765333-10.397867 43.362133-34.146133 43.392h-0.196267c-23.611733-0.085333-29.76-19.6608-29.678933-43.2896v-131.541333z m384.042666-418.346667a17.066667 17.066667 0 0 0 17.066667 17.066667H853.2992c23.611733 0.029867 42.730667 5.9648 42.7008 29.597867-0.029867 23.7568-19.264 34.478933-43.003733 34.5088H681.792a41.7536 41.7536 0 0 1-41.792-41.984v-170.624c0.064-23.765333 10.397867-43.362133 34.146133-43.392h0.196267c23.611733 0.085333 29.76 19.656533 29.678933 43.2896v131.541333z m0 418.346667v131.541333c0.085333 23.6288-6.0672 43.204267-29.678933 43.285334h-0.196267c-23.748267-0.0256-34.082133-19.618133-34.146133-43.387734v-170.624a41.7536 41.7536 0 0 1 41.9584-41.984h171.037867c23.739733 0.029867 42.973867 10.752 43.003733 34.5088 0.029867 23.633067-19.089067 29.568-42.7008 29.597867H721.088a17.066667 17.066667 0 0 0-17.066667 17.066667z"
                                fill="#fff" p-id="3642"></path>
                        </svg>
                        <svg t="1747898210111" @click="closeDialog(false)" style="cursor: pointer;" class="icon"
                            viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4634"
                            width="24" height="24">
                            <path
                                d="M512 977.454545a462.289455 462.289455 0 0 1-329.122909-136.331636C1.442909 659.642182 1.442909 364.311273 182.877091 182.877091 270.754909 94.952727 387.630545 46.545455 512 46.545455s241.198545 48.407273 329.169455 136.331636c181.387636 181.434182 181.387636 476.765091 0 658.245818A462.568727 462.568727 0 0 1 512 977.454545z m0-861.090909a393.029818 393.029818 0 0 0-279.784727 115.898182c-154.205091 154.251636-154.205091 405.271273 0 559.522909A393.309091 393.309091 0 0 0 512 907.636364a393.309091 393.309091 0 0 0 279.784727-115.851637c154.205091-154.251636 154.205091-405.271273 0-559.522909A393.076364 393.076364 0 0 0 512 116.363636z m176.872727 572.509091a34.909091 34.909091 0 0 0 0-49.384727l-304.407272-304.407273A34.909091 34.909091 0 1 0 335.080727 384.465455l304.407273 304.407272a34.816 34.816 0 0 0 49.384727 0z m-304.407272 0l304.407272-304.407272a34.909091 34.909091 0 1 0-49.384727-49.384728l-304.407273 304.407273A34.909091 34.909091 0 1 0 384.465455 688.872727z"
                                fill="#fff" p-id="4635"></path>
                        </svg>
                    </div>
                </div>
                <div v-loading="loadingFile" style="height: 100%;">
                    <div v-if="documentManageDialog" style="text-align: center;margin-bottom: 10px;">
                        <el-button type="primary" @click="handleDownLoad({ relationId, fileName })"
                            v-if="documentFileUrl.split('.')[1] != 'pdf'">
                            下载
                        </el-button>
                        <el-button type="primary" v-print="print" v-if="documentFileUrl.split('.')[1] != 'pdf'">
                            打印
                        </el-button>
                    </div>
                    <div v-if="documentManageDialog" :style="{ height: '100%', overflow: 'auto' }"
                        @scroll="handleBottomScroll" ref="scrollBootmContainer">
                        <vue-office-docx id="print-hz" ref="wordContent"
                            v-if="['docx', 'doc'].includes(documentFileUrl.split('.')[1])" :src="documentFileUrl"
                            style="height: auto;" />
                        <vue-office-excel id="print-hz" v-if="documentFileUrl.split('.')[1] == 'xlsx'"
                            :src="documentFileUrl" style="height: 100%;" />
                        <!-- <pdf ref="pdf" id="print-hz" v-if="documentFileUrl.split('.')[1] == 'pdf'"
                            v-for="(i, index) in pageTotalNum" :page="i" :key="i" :rotate="pageRotate"
                            :src="documentFileUrl" :style="{ transform: `scale(${pdfscale})` }">
                        </pdf> -->
                        <iframe v-if="documentFileUrl.split('.')[1] == 'pdf'" :src="documentFileUrl"
                            style="width: 100%;height: 97%;">
                        </iframe>
                        <div v-if="['jpg', 'jpeg', 'png'].includes(documentFileUrl.split('.')[1])"
                            style="display: flex;justify-content: center;align-items: center;">
                            <el-image style="width: 200px; height: 200px;" :src="documentFileUrl"
                                :preview-src-list="[documentFileUrl]">
                            </el-image>
                        </div>
                    </div>
                </div>
            </el-dialog>
        </div>
    </div>
</template>

<script>
import HeaderTitle from '@/components/HeaderTitle';
import ParamsCard from '@/components/ParamsCard';
import { reqMessageNoticeList, setMessageNoticeState } from "@/api/common.js";
import { getStandardizationList } from '@/api/documentManage/index.js'
import { businessToDo } from '@/api/myWorkbench/index.js'
import moment from 'moment';


//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import VueOfficePdf from '@vue-office/pdf'
import pdf from 'vue-pdf'
import { mapMutations } from 'vuex'
export default {
    name: 'MyWorkbench',
    components: { ParamsCard, HeaderTitle, VueOfficeDocx, VueOfficeExcel, VueOfficePdf, pdf },

    data() {
        return {
            isShow: true,
            dialogWidth: '50vw',
            // 权限集合
            permissionslist: ['路网巡查', '清障救援', '路产赔补偿', '其他'],
            // 消息文件在线预览弹窗
            perviewFile: false,
            perviewFile2: false,
            fileUrl: '',

            // 消息详情弹窗是否显示
            isShowMessageDetails: false,
            // 用户信息
            user: null,
            // 消息数据
            announcementMessageList: [],
            // 文档数据
            documentList: [],

            queryData: {
                timeType: 'MONTH',
                beginTime: undefined,
                endTime: undefined,
            },
            // 右边业务数据
            createData: [
                {
                    title: '路网巡查',
                    // 全部创建
                    totalCnt: 0,
                    // 已完结
                    completedCnt: 0,
                    // 执行中
                    cntInProgress: 0,
                    // 待审核
                    toBeReviewed: 0,
                    // 集团已审核
                    jtChecked: 0,
                    // 集团已回退
                    jtReturned: 0,
                },
                {
                    title: '清障救援',
                    totalCnt: 0,
                    completedCnt: 0,
                    cntInProgress: 0,
                    toBeReviewed: 0,
                    jtChecked: 0,
                    jtReturned: 0,

                },
                {
                    title: '路产赔补偿',
                    totalCnt: 0,
                    completedCnt: 0,
                    cntInProgress: 0,
                    toBeReviewed: 0,
                    jtChecked: 0,
                    jtReturned: 0,
                },
                {
                    title: '涉路施工',
                    totalCnt: 0,
                    completedCnt: 0,
                    cntInProgress: 0,
                    toBeReviewed: 0,
                    jtChecked: 0,
                    jtReturned: 0,
                },
                {
                    title: '其他',
                    totalCnt: 0,
                    completedCnt: 0,
                    cntInProgress: 0,
                    toBeReviewed: 0,
                    qtCnt: 0,
                },
            ],

            // 已回退数据
            fallbackData: [
                {

                    title: '路网巡查',
                    color: '#e22f2f',
                    data: {},
                    total: 0
                },
                {
                    title: '清障救援',
                    color: '#ff8108',
                    data: {},
                    total: 0

                },
                {
                    title: '路产赔补偿',
                    color: '#109968',
                    data: {},
                    total: 0
                },
                {
                    title: '涉路施工',
                    color: '#109968',
                    data: {},
                    total: 0
                },
            ],
            // 当前详情页的数据
            currentDetailsData: {},

            // 文档预览窗口
            documentManageDialog: false,
            documentFileUrl: '',

            // 消息列表 loading
            messageLoading: true,
            // 文档列表 loading
            documentManageLoading: true,
            print: {
                id: 'print-hz'
            },
            pdfscale: 1,
            pageNum: 1,
            pageTotalNum: 1,
            pageRotate: 0,
            relationId: '',
            fileName: '',
            loadingFile: false,
        };
    },

    computed: {
        // 待审核总数
        pendingReviewTotal() {
            return this.calculateTotal(this.createData, 'toBeReviewed')
        },

        // 执行中总数
        inProgressTotal() {
            return this.calculateTotal(this.createData, 'cntInProgress')
        },

        // 已创建总数
        createdTotal() {
            return this.calculateTotal(this.createData, 'totalCnt')
        },
        // 已回退总数
        fallbackTotal() {
            return this.calculateTotal(this.fallbackData, 'total')
        },
        // 集团已审核总数
        jtCheckTotal(){
            return this.calculateTotal(this.createData, 'jtChecked')
        },
        // 集团已退回总数
        jtReturnedTotal(){
            return this.calculateTotal(this.createData, 'jtReturned')
        }
    },

    mounted() {
        this.user = this.$store.getters.userInfo;
        this.getData()
        // 权限判断
        this.$store.getters.permissions.map(t => {
            if (t == '*') {
                this.permissionslist = ['路网巡查', '清障救援', '路产赔补偿', '涉路施工', '其他']
                return
            }
            if (t == 'myWorkbench:roadConstructionList') {
                this.permissionslist.push('涉路施工')
            }
        })
        // 集团审核角色不显示执行中等卡片
        if (this.user.roles && this.user.roles.length > 0) {
            this.user.roles.map((item) => {
                if (item.roleKey == 'jt_sh') this.isShow = false
            })
        }
    },
    activated(){
  this.getData()
    },
    methods: {
        ...mapMutations(['setIsperviewFile', 'setIsfileName', 'setIsfileUrl', 'setIsShow']),
        closeDialog(bol) {
            if (bol) {
                this.perviewFile2 = false
            } else {
                this.documentManageDialog = false
            }
        },
        lessenDialog(bol) {
            if (bol) {
                this.setIsfileName(this.fileName)
                this.setIsfileUrl(this.fileUrl)
                this.setIsShow(true)
                this.closeDialog(true)
            } else {
                this.setIsfileName(this.fileName)
                this.setIsfileUrl(this.documentFileUrl)
                this.setIsShow(true)
                this.closeDialog(false)
            }
        },
        getNumPages(url) {
            const scrollContainer = this.$refs.scrollContainer;
            scrollContainer && scrollContainer.scrollTo(0, 50)
            this.loadingFile = true
            let loadingTask = pdf.createLoadingTask(url);
            loadingTask.promise
                .then((pdf) => {
                    this.pageTotalNum = pdf.numPages;
                    // setTimeout(() => {
                    //     this.loadingFile = false
                    // }, 1000)

                    const pagePromises = [];
                    for (let i = 1; i <= this.pageTotalNum; i++) {
                        pagePromises.push(pdf.getPage(i));
                    }

                    return Promise.all(pagePromises);

                })
                .then(() => {

                    this.loadingFile = false; // 所有页面加载完成，更新状态
                    console.log(`PDF加载完成，总页数: ${this.pageTotalNum}`);
                })
                .catch((err) => {
                    // this.loadingFile = false;
                    console.error("pdf 加载失败", err);
                });
        },
        // 上方滚动翻页
        handleScroll(e) {
            return
            if (this.fileUrl.split('.')[1] != 'pdf') return
            const scrollContainer = this.$refs.scrollContainer;
            if (e.target.scrollTop === 0 && this.pageNum > 1) {
                this.pageNum = this.pageNum - 1
                scrollContainer.scrollTo(0, 50);
            }
            if (this.pageNum >= this.pageTotalNum) return
            const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
            if (bottomOfContainer) {
                this.pageNum = this.pageNum + 1
                scrollContainer.scrollTo(0, 50);
            }
        },
        // 下方滚动翻页
        handleBottomScroll(e) {
            return
            if (this.documentFileUrl.split('.')[1] != 'pdf') return
            const scrollContainer = this.$refs.scrollBootmContainer;
            if (e.target.scrollTop === 0 && this.pageNum > 1) {
                this.pageNum = this.pageNum - 1
                scrollContainer.scrollTo(0, 50);
            }
            if (this.pageNum >= this.pageTotalNum) return
            const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
            if (bottomOfContainer) {
                this.pageNum = this.pageNum + 1
                scrollContainer.scrollTo(0, 50);
            }
        },
        // 弹窗滚动翻页
        handleDiaScroll(e) {
            if (this.fileUrl.split('.')[1] != 'pdf') return
            const scrollContainer = this.$refs.scrollDiaContainer;
            if (e.target.scrollTop === 0 && this.pageNum > 1) {
                this.pageNum = this.pageNum - 1
                scrollContainer.scrollTo(0, 50);
            }
            if (this.pageNum >= this.pageTotalNum) return
            const bottomOfContainer = Math.abs(e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight) <= 1
            if (bottomOfContainer) {
                this.pageNum = this.pageNum + 1
                scrollContainer.scrollTo(0, 50);
            }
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

        async handleDownLoad(data) {
            // this.$confirm('是否下载文件?', '提示', {
            //     confirmButtonText: '确定',
            //     cancelButtonText: '取消',
            //     type: 'warning'
            // }).then(async () => {
            await this.downloadGet(`/roadProducts/attach/download/${data.relationId}`, data.fileName)

            // }).catch(() => {
            //     // this.$message({
            //     //   type: 'info',
            //     //   message: '已取消删除'
            //     // });
            // });
        },
        // 权限处理 如果没有权限就过滤掉
        ermissionJudgment() {
            this.createData = this.createData.filter(t => this.permissionslist.indexOf(t.title) != -1)
            this.fallbackData = this.fallbackData.filter(t => this.permissionslist.indexOf(t.title) != -1)

        },

        // 获取一个月有多少天 返回的就是最后一天
        getMonthDay(year, month) {
            // console.log(new Date(year, month , 0));
            let days = new Date(year, month, 0).getDate()
            return days
        },

        // 计算开始时间和结束时间 用于跳转页面
        getBusinessTime() {
            let startTime = undefined
            let endTime = undefined
            let Y = moment(new Date).format('yyyy')
            let M = moment(new Date).format('MM')

            // 判断本月、本年、自定义时间
            switch (this.queryData.timeType) {
                case 'MONTH':
                    startTime = `${Y}-${M}-01 00:00:00`
                    endTime = `${Y}-${M}-${this.getMonthDay(Y, M)} 23:59:59`
                    break;
                case 'YEAR':
                    startTime = `${Y}-01-01 00:00:00`
                    endTime = `${Y}-12-31 23:59:59`
                    break;
                case 'CUSTOM':
                    startTime = this.queryData.beginTime
                    endTime = this.queryData.endTime
                    break;
                default:
                    break;
            }
            return { startTime, endTime }
        },


        // 计算总数方法
        calculateTotal(arr, key) {
            let num = 0
            arr.map(t => {
                if (Number(t[key]) >= 0) {
                    num += t[key]
                }
            })

            return num
        },

        // 待审核业务跳转  isFallback:用来判断是否是 已回退业务点击
        pendingReviewTopage(item, isFallback = false) {
      
            let { startTime, endTime } = this.getBusinessTime()
            if (item.title == '路网巡查') {
                this.$router.push({
                    path: '/roadSecurity/roadSecurityQuery',
                    query: {
                        statusList: 3,
                        optReturn: isFallback ? 1 : undefined,
                        patrolBeginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        patrolEndTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType,
                    }
                })
            }
            // 待审核中的其他 也是跳转清障救援
       
            if ((item.title == '清障救援' || item.title == '其他') && this.$store.state.user.userInfo.dept.type !=0) {
                this.$router.push({
                    path: '/clearanceRescue/query',
                    query: {
                        // 延后救援待审核-10  普通待审核-5  
                        statusList: item.title == '其他' ? 10 : 5,
                        optReturn: isFallback ? 1 : undefined,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType
                    }
                })
            }
            // 集团账号跳转
            if ((item.title == '清障救援' || item.title == '其他') && this.$store.state.user.userInfo.dept.type == 0) {
                this.$router.push({
                    path: '/clearanceRescue/querys',
                    query: {
                        isShowJtDsh: 1,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType
                    }
                })
            }

            if (item.title == '路产赔补偿') {
                this.$router.push({
                    path: '/compensationManagement/list',
                    query: {
                        timeType: this.queryData.timeType,
                        statusList: 3,
                        optReturn: isFallback ? 1 : undefined,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null
                    }
                })
            }

            if (item.title == '涉路施工') {
                let isJt = this.$store.getters.userInfo.dept.type == 0?true:false
                if (isJt) {
                    this.$router.push({
                        path: '/roadRelatedConstuction/roadConstructionList/workEnter',
                        query: {
                            statusList: '3',
                            optReturn: isFallback ? 1 : undefined,
                            startTime,
                            endTime,
                            timeType: this.queryData.timeType,
                            isRoad: true
                        }
                    })
                } else {
                    this.$router.push({
                        path: '/roadRelatedConstuction/roadConstructionList/workEnter',
                        query: {
                            statusList: '2',
                            optReturn: isFallback ? 1 : undefined,
                            startTime,
                            endTime,
                            timeType: this.queryData.timeType,
                            isRoad: true
                        }
                    })
                }
            }
        },

          // 已审核业务跳转  isFallback:用来判断是否是 已回退业务点击
        pendingisCheckedTopage(item, isFallback = false) {
                console.log(item, this.$store.state.user.userInfo.companyType);
            let { startTime, endTime } = this.getBusinessTime()
              
            if (item.title == '路网巡查') {
                return
            }
              
            // 集团账号跳转
            if ((item.title == '清障救援' || item.title == '其他') && this.$store.state.user.userInfo.companyType == 0) {
                this.$router.push({
                    path: '/clearanceRescue/querys',
                    query: {
                        jtYsh: 1,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType
                    }
                })
            }

                 if ((item.title == '清障救援' || item.title == '其他') && this.$store.state.user.userInfo.companyName =='集团总部') {
                this.$router.push({
                    path: '/clearanceRescue/querys',
                    query: {
                        jtYsh: 1,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType
                    }
                })
            }

            if (item.title == '路产赔补偿') {
                return
            }

            if (item.title == '涉路施工') {
                let arr = this.$store.state.user.userInfo.roles.map(i => i.roleKey)
                if (arr.includes('jt_sh')) {
                    this.$router.push({
                        path: '/roadRelatedConstuction/roadConstructionList/workEnter',
                        query: {
                            phaseType:'3,4',
                            isRoad:true,
                            startTime,
                            endTime,
                            timeType: this.queryData.timeType,
                        }
                    })
                }
            }
        },
        // 集团已退回业务跳转
        pendingisReturnTopage(item, isFallback = false) {
            let { startTime, endTime } = this.getBusinessTime()
            if (item.title == '路网巡查') {
                return
            }
            
            // 集团账号跳转
            if ((item.title == '清障救援' || item.title == '其他') && this.$store.state.user.userInfo.companyType == 0) {
                this.$router.push({
                    path: '/clearanceRescue/querys',
                    query: {
                        jtYth: 1,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType
                    }
                })
            }

            if ((item.title == '清障救援' || item.title == '其他') && this.$store.state.user.userInfo.companyName =='集团总部') {
                this.$router.push({
                    path: '/clearanceRescue/querys',
                    query: {
                        jtYth: 1,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType
                    }
                })
            }
            

            if (item.title == '路产赔补偿') {
                return
            }

            if (item.title == '涉路施工') {
                let arr = this.$store.state.user.userInfo.roles.map(i => i.roleKey)
                if (arr.includes('jt_sh')) {
                    this.$router.push({
                        path: '/roadRelatedConstuction/roadConstructionList/workEnter',
                        query: {
                            jtYth:true,
                            isRoad:true,
                            startTime,
                            endTime,
                            timeType: this.queryData.timeType,
                        }
                    })
                }
            }
        },


        // 执行中 业务跳转
        inProgressTopage(item, isFallback = false) {
            let createBy = this.user.userId
            let { startTime, endTime } = this.getBusinessTime()
            if (item.title == '路网巡查') {
                this.$router.push({
                    path: '/roadSecurity/roadSecurityQuery',
                    query: {
                        statusList: isFallback ? '5' : '0,1,2',
                        optReturn: isFallback ? 1 : undefined,
                        patrolBeginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        patrolEndTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType,
                        userId: this.$store.state.user.userInfo.userId
                    }
                })
            }

            if (item.title == '清障救援') {
                this.$router.push({
                    path: `/clearanceRescue/query`,
                    query: {
                        statusList: isFallback ? '7' : '0,1,2,3,4',
                        optReturn: isFallback ? 1 : undefined,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType,
                        userId: this.$store.state.user.userInfo.userId
                    }
                })
            }
            if (item.title == '路产赔补偿') {
                this.$router.push({
                    path: `/compensationManagement/list`,
                    query: {
                        statusList: isFallback ? '1' : '0,2',
                        optReturn: isFallback ? 1 : undefined,
                        beginTime: this.queryData.timeType == 'CUSTOM' ? startTime : null,
                        endTime: this.queryData.timeType == 'CUSTOM' ? endTime : null,
                        timeType: this.queryData.timeType,
                        userId: this.$store.state.user.userInfo.userId,
                    }
                })
            }

            if (item.title == '涉路施工') {
                this.$router.push({
                    path: '/roadRelatedConstuction/roadConstructionList',
                    query: {
                        statusList: isFallback ? '1' : '0',
                        optReturn: isFallback ? 1 : undefined,
                        startTime,
                        endTime,
                        timeType: this.queryData.timeType,
                        userId: this.$store.state.user.userInfo.userId
                    }
                })
            }
        },

        // 已创建-全部创建业务跳转
        createAll(item) {
            let createBy = this.user.userId
            let { startTime, endTime } = this.getBusinessTime()

            if (item.title == '路网巡查') {
                this.$router.push({
                    path: '/roadSecurity/roadSecurityQuery',
                    query: {
                        createBy,
                        startTime,
                        endTime,
                        statusList: '0,1,2,3,4,5',
                    }
                })
            }

            if (item.title == '清障救援') {
                this.$router.push({
                    path: `/clearanceRescue/query`,
                    query: {
                        createBy,
                        startTime,
                        endTime,
                        statusList: '0,1,2,3,4,5,6,7,9',
                    }
                })
            }
            if (item.title == '路产赔补偿') {
                this.$router.push({
                    path: `/compensationManagement/list`,
                    query: {
                        createBy,
                        startTime,
                        endTime,
                        statusList: '0,1,2,3,4,5',

                    }
                })
            }

            if (item.title == '涉路施工') {
                this.$router.push({
                    path: '/roadRelatedConstuction/roadConstructionList',
                    query: {
                        createBy,
                        startTime,
                        endTime,
                        statusList: '0,1,2,3,4,5',

                    }
                })
            }
        },

        // 已创建-已完结业务跳转
        completedAll(item, isFallback = false) {
            let createBy = this.user.userId


            let { startTime, endTime } = this.getBusinessTime()

            // console.log(this.getMonthDay('2024','02'));
            if (item.title == '路网巡查') {
                this.$router.push({
                    path: '/roadSecurity/roadSecurityQuery',
                    query: {
                        // 如果是已回退业务跳的就不用传创建人
                        createBy: !isFallback ? createBy : undefined,
                        optReturn: isFallback ? 1 : undefined,
                        statusList: 4,
                        startTime,
                        endTime,
                    }
                })
            }

            if (item.title == '清障救援') {
                this.$router.push({
                    path: `/clearanceRescue/query`,
                    query: {
                        createBy: !isFallback ? createBy : undefined,
                        optReturn: isFallback ? 1 : undefined,
                        statusList: 6,
                        startTime,
                        endTime,
                    }
                })
            }
            if (item.title == '路产赔补偿') {
                this.$router.push({
                    path: `/compensationManagement/list`,
                    query: {
                        createBy: !isFallback ? createBy : undefined,
                        optReturn: isFallback ? 1 : undefined,
                        statusList: 4,
                        startTime,
                        endTime,
                    }
                })
            }

            if (item.title == '涉路施工') {
                this.$router.push({
                    path: '/roadRelatedConstuction/roadConstructionList',
                    query: {
                        createBy: !isFallback ? createBy : undefined,
                        optReturn: isFallback ? 1 : undefined,
                        statusList: 5,
                        startTime,
                        endTime,
                    }
                })
            }
        },

        // 已回退业务跳转
        fallbackToView(item, i) {
            switch (i) {
                case 1:
                    this.inProgressTopage(item, true)
                    break;
                case 2:
                    this.pendingReviewTopage(item, true)
                    break;
                case 3:
                    this.completedAll(item, true)
                    break;
                default:
                    break;
            }

        },

        // 跳转文档页
        goDocumentManageView() {
            this.$router.push('/documentManage/lawList')
        },
        // 跳转消息页
        goMessageView() {
            this.$router.push('/allMessage/allMessage')
        },

        // 文档在线预览
        documentPreview(data) {
            // console.log(data);
            let flag = ['jpg', 'jpeg', 'png', 'pdf', 'xlsx', 'xls', 'doc', 'docx'].includes(data.fileUrl.split('.')[1])
            this.pageNum = 1
            // 除去以上几种文件格式 其他的点击就下载
            if (!flag) {
                this.downloadGet(
                    `/roadProducts/attach/download/${data.relationId}`,
                    data.fileName.split('.')[0] + '.' + data.fileName.split('.')[1],

                );
                return
            }
            this.fileName = data.fileName
            this.relationId = data.relationId
            this.pdfscale = 1
            this.documentFileUrl = process.env.VUE_APP_BASE_API + data.fileUrl
            let isPdf = this.documentFileUrl.split('.')[1] == 'pdf' ? true : false
            // if (isPdf) this.getNumPages(this.documentFileUrl)
            if (isPdf) {
                this.dialogWidth = '100vw'
            } else {
                this.dialogWidth = '50vw'
            }
            this.documentManageDialog = true
        },

        // 消息在线预览
        handlePreview(data, type = undefined) {
            let flag = ['jpg', 'jpeg', 'png', 'pdf', 'xlsx', 'xls', 'doc', 'docx'].includes(data.fileUrl.split('.')[1])
            this.pageNum = 1
            // console.log(data);
            // console.log(data.fileName.split('.')[0]);

            // 除去以上几种文件格式 其他的点击就下载
            if (!flag) {
                this.downloadGet(
                    `/roadProducts/attach/download/${data.id}`,
                    data.fileName
                );
                return
            }
            this.fileName = data.fileName
            this.relationId = data.id
            this.fileUrl = process.env.VUE_APP_BASE_API + data.fileUrl
            let isPdf = this.fileUrl.split('.')[1] == 'pdf' ? true : false
            // 为PDF文件时 需要打开iframe
            // if (isPdf) this.fileUrl = process.env.VUE_APP_BASE_API_ONLINE+process.env.VUE_APP_BASE_API+data.fileUrl 
            if (isPdf) {
                this.dialogWidth = '100vw'
            } else {
                this.dialogWidth = '50vw'
            }

            // 判断是直接点查看打开的 还是在消息详情窗口点文件名打开的
            type ? this.perviewFile2 = true : this.perviewFile = true

        },

        // 消息已读
        readFn(id) {
            setMessageNoticeState(id)
        },

        // 消息详情
        messageDetails(item) {
            item.isRead = 1
            this.readFn(item.id)
            // 如果是文档新增文件的消息 就直接预览 不需要打开详情
            if (item.businessType == "NEW_FILE" || (item.attachList && item.attachList.length > 0)) {
                // 如果没有文件 或者文件被删除了 就提示一下
                if (!item.attachList || item.attachList.length <= 0) {
                    this.$message({
                        message: '文件为空',
                        type: 'warning'
                    })
                    return
                }
                this.fileName = item.attachList[0].fileName
                this.relationId = item.attachList[0].id
                // 调用预览
                this.handlePreview(item.attachList[0], true)
                return
            } else if (item.businessType == 'SL_DSH') {
                this.$router.push({
                    path: `/roadRelatedConstuction/roadConstructionDetails`,
                    query: {
                        id: item.businessId,
                        type: 'edit'
                    }
                })
                return
            } else if (item.businessType == 'QZ_BL_DSH' || item.businessType == 'QZ_CF_DSH' || item.businessType == 'QZ_DD_DSH') {
                this.$router.push({
                    path: `/clearanceRescue/clearanceDetails`,
                    query: {
                        id: item.businessId,
                        type: 'overTimeAudit'
                    }
                })
                return
            }
            this.isShowMessageDetails = true
            this.currentDetailsData = item
            // console.log(this.currentDetailsData);
        },

        // 获取消息列表
        async getMessageList() {
            this.messageLoading = true
            const res = await reqMessageNoticeList({
                queryType: 1,
                receiverId: this.user.userId,
                senderId: this.user.userId,
                pageNum: 1,
                pageSize: 100,
            });
            // this.tableData.loading = false;
            // this.tableData.page.total = res.total;

            // console.log(res);
            let arr=[]
            res.rows.map((t) => {
                t.attachName = t.attachName ? t.attachName.split(",") : "";
                // if (t.createBy == this.user.userName) {
                //   t.isRead = 1
                // }
                if(t.businessTypeDesc.indexOf('补录')==-1){
                    arr.push(t)
                }
            });

            // businessTypeDesc

            this.announcementMessageList = arr;
            this.messageLoading = false

        },

        // 获取文档列表
        async getDocumentList() {
            this.documentManageLoading = true

            let { rows } = await getStandardizationList({ modelName: 'bzwd', attchType: "1,2,4,6" })

            // let modelNameList = ['lwxc', 'qzjy', 'lcpbc', 'slsg']
            // 过滤出文档列表
            // this.documentList = rows.filter(t => modelNameList.indexOf(t.model) == -1 || t.attchType)

            this.documentList = rows
            this.documentList.map(t => {
                t.fileType = t.fileName.split('.')[1]
                if (!t.attchTypeName) {
                    t.attchTypeName = '业务模板'
                }
                if (['zip', '7zip', 'rar', 'doc', 'docx', 'xlsx', 'xls', 'pdf',].indexOf(t.fileType) == -1) {
                    t.fileType = 'qt'
                    return
                }

                // 压缩文件都换成zip格式
                if (['zip', '7zip', 'rar'].indexOf(t.fileType) != -1) {
                    t.fileType = 'zip'
                }

                // 文档都换成doc格式
                if (['doc', 'docx'].indexOf(t.fileType) != -1) {
                    t.fileType = 'doc'
                }

                // 表格都换成xls格式
                if (['xlsx', 'xls'].indexOf(t.fileType) != -1) {
                    t.fileType = 'xls'
                }



            })
            this.documentManageLoading = false

        },

        // 获取右边业务数据
        async getBusinessToDo(propsObj) {
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                // 是否是自定义时间
                this.queryData.timeType = propsObj.timeType
                // 判断是否是 勾选了自定义时间 但是没有选时间
                // if (!propsObj.startTime || !propsObj.endTime) {
                //     this.$message({
                //         message: '请选择时间',
                //         type: 'warning'
                //     });
                //     return
                // }
                this.queryData.beginTime = propsObj.startTime
                this.queryData.endTime = propsObj.endTime
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                // 是否是按 本年 或者 本月查询
                this.queryData.timeType = propsObj.timeType || 'MONTH'
                this.queryData.statDateStr = propsObj.statDateStr || null
            }
            // this.queryData.timeType = propsObj?.timeType || this.queryData.timeType
            let param = { ...this.queryData }

            let { data } = await businessToDo(param)
            

            this.createData[0].totalCnt = data.create.xcTotalCnt
            this.createData[0].completedCnt = data.create.xcCompletedCnt
            this.createData[0].cntInProgress = data.inProgress.xcCnt
            this.createData[0].toBeReviewed = data.toBeReviewed.xcCnt
            this.createData[0].jtChecked = data.jtYsh.xcCnt
            this.createData[0].jtReturned = data.jtYth.xcCnt

            this.createData[1].totalCnt = data.create.qzTotalCnt
            this.createData[1].completedCnt = data.create.qzCompletedCnt
            this.createData[1].cntInProgress = data.inProgress.qzCnt
            this.createData[1].toBeReviewed = data.toBeReviewed.qzCnt
            this.createData[1].jtChecked = data.jtYsh.qzCnt
            this.createData[1].jtReturned = data.jtYth.qzCnt


            this.createData[2].totalCnt = data.create.lpTotalCnt
            this.createData[2].completedCnt = data.create.lpCompletedCnt
            this.createData[2].cntInProgress = data.inProgress.lpCnt
            this.createData[2].toBeReviewed = data.toBeReviewed.lpCnt
            this.createData[2].jtChecked = data.jtYsh.lpCnt
            this.createData[2].jtReturned = data.jtYth.lpCnt


            this.createData[3].totalCnt = data.create.slTotalCnt
            this.createData[3].completedCnt = data.create.slCompletedCnt
            this.createData[3].cntInProgress = data.inProgress.slCnt
            this.createData[3].toBeReviewed = data.toBeReviewed.slCnt
            this.createData[3].jtChecked = data.jtYsh.slCnt
            this.createData[3].jtReturned = data.jtYth.slCnt


            this.fallbackData[0].data = data.xcFallback
            this.fallbackData[1].data = data.qzFallback
            this.fallbackData[2].data = data.lpFallback
            this.fallbackData[3].data = data.slFallback
            this.createData[4].toBeReviewed = data.toBeReviewed.qtCnt

            this.qtCnt = data.toBeReviewed.qtCnt

            // this.fallbackData[0].total = data.xcFallback
            // 集团的单独展示
            if (this.$store.state.user.userInfo.dept.type == 0) {
                this.createData[0].toBeReviewed = 0
                this.createData[1].toBeReviewed = data.jtDsh.qzCnt
                this.createData[2].toBeReviewed = 0
                this.createData[3].toBeReviewed = data.jtDsh.slCnt
            }


            // 处理一下 已回退数 方便计算属性统一调用方法
            this.fallbackData.map(t => {
                t.total = 0
                for (const key in t.data) {
                    if (Number(t.data[key])) {
                        t.total += t.data[key]
                    }

                }

            })

            this.ermissionJudgment()
            // console.log(data);
        },

        getData() {
            this.getMessageList()
            this.getDocumentList()
            this.getBusinessToDo()


        }
    },
};
</script>

<style lang="scss" scoped>
.message_dialog ::v-deep.el-dialog .el-dialog__header {
    border-bottom: 1px solid #ccc;
}

::v-deep .el-dialog__header {
    background-color: #46a6ff;

    .el-dialog__title {
        color: #fff !important;
        padding: 10px;
    }

    .el-dialog__headerbtn .el-dialog__close {
        color: #000;
    }
}

::v-deep .el-dialog__body {
    // padding: 8px auto !important;
    padding-top: 10px !important;
    padding-bottom: 0px !important;
    height: 80vh;
}

.my_workbench {
    // width: 100vw;
    min-height: 100vh;
    padding: 15px;
    box-sizing: border-box;
    background-color: #ecf0f4;

    .message_dialog {
        .message_details {
            padding: 0 20px 15px;
            box-sizing: border-box;

            .message_details_conten {
                display: flex;
                height: 50px;

                .content_left {
                    width: 60px;
                    margin-right: 20px;
                    word-spacing: 3px;
                    white-space: nowrap;
                    color: #aaa;
                }

                .content_right {
                    font-weight: bold;
                }
            }
        }

    }

    .params {
        background-color: #fff;
        padding: 15px;
        height: 65px;
        box-sizing: border-box;

        .el-radio {
            margin-right: 10px;
        }
    }

    .content {


        .row_content {
            display: flex;
            flex-wrap: nowrap;

            .card {
                // flex:  0 0 50%;
                width: 49.5%;
                background-color: #fff;
                margin-top: 15px;
                height: 420px;

                &:nth-child(2n) {
                    margin-left: 15px;
                    background-color: #ecf0f4;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }


                .card_title {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-right: 15px;
                    box-sizing: border-box;

                    .more_text {
                        color: #017aeb;
                        font-size: 14px;
                        cursor: pointer;
                    }
                }


                .message_list {
                    padding: 15px 25px;
                    max-height: 380px;
                    overflow-y: auto;

                    &::-webkit-scrollbar {
                        width: 1px;
                        height: 1px;
                    }

                    .message_content {
                        display: flex;
                        height: 64px;
                        justify-content: space-between;
                        align-items: center;
                        border-bottom: 1px solid #ccc;
                        margin-bottom: 15px;

                        &:last-child {
                            border-bottom: none;
                        }

                        .message_content_left {
                            flex: 0 0 90%;

                            .top_message {
                                width: 100%;

                                color: #000;
                                font-weight: bold;
                                display: flex;
                                align-items: center;

                                .message_icon {
                                    // display: inline-block;
                                    // width: 14px;
                                    // height: 14px;
                                    // border-radius: 50%;
                                    // background-color: #8eb6ff;
                                    position: relative;
                                    // margin-right: 5px;

                                    &::before {
                                        width: 7px;
                                        height: 7px;
                                        content: '';
                                        position: absolute;
                                        right: -10%;
                                        top: 5%;
                                        transform: translate(-50%, -50%);
                                        background-color: #D01D1D;
                                        border-radius: 50%;
                                    }
                                }

                                .message_iconred {
                                    display: inline-block;
                                    width: 14px;
                                    height: 14px;
                                    border-radius: 50%;
                                    background-color: #f87570;
                                    position: relative;
                                    margin-right: 5px;

                                    &::before {
                                        width: 7px;
                                        height: 7px;
                                        display: inline-block;
                                        content: '';
                                        position: absolute;
                                        left: 50%;
                                        top: 50%;
                                        transform: translate(-50%, -50%);
                                        background-color: #f10909;
                                        border-radius: 50%;
                                    }
                                }

                                .message_text {
                                    max-width: 600px;
                                    overflow: hidden;
                                    white-space: nowrap;
                                    text-overflow: ellipsis;
                                    position: relative;
                                    padding-right: 70px;
                                    cursor: pointer;

                                    .message_label {
                                        font-style: normal;
                                        position: absolute;
                                        z-index: 1;
                                        right: 0px;
                                        top: 1px;
                                        font-size: 12px;
                                        padding: 2px 4px;
                                        color: #c793f6;
                                        background-color: #f5ebfe;

                                        // 默认是业务模板 2-标准化文档  1-法律法规    4-操作规范 6-其他
                                        &.message_label_1 {
                                            color: #4fb488;
                                            background-color: #e3f9e9;

                                        }

                                        &.message_label_2 {
                                            color: #018ff0;
                                            background-color: #f5f6ff;

                                        }

                                        &.message_label_4 {
                                            color: #faa369;
                                            background-color: #fff1e9;

                                        }

                                        &.message_label_6 {
                                            color: #fb8e80;
                                            background-color: #feeae6;

                                        }

                                    }
                                }

                                .message_top_text {
                                    max-width: 600px;
                                    overflow: hidden;
                                    white-space: nowrap;
                                    text-overflow: ellipsis;
                                    position: relative;
                                    padding-right: 10px;
                                }
                            }

                            .bottom_message_information {
                                display: flex;
                                margin: 8px 16px;

                                span {
                                    min-width: 150px;
                                    color: #aaa;
                                    font-size: 14px;
                                }
                            }
                        }

                        .message_content_right {
                            margin: 8px 16px;
                            // margin-left: 15px;
                            color: #017aeb;
                            font-size: 14px;
                            cursor: pointer;
                            white-space: nowrap;
                        }
                    }
                }



                .card_item {
                    // height: 210px;
                    flex: 1;
                    background-color: #fff;

                    &:last-child {
                        margin-top: 15px;
                    }

                    .item_content {
                        height: calc(80% - 28px);
                        display: flex;
                        justify-content: center;
                        align-items: center;

                        &.item_content_created {
                            height: calc(100% - 36px);
                        }

                        .item_list {
                            display: flex;
                            align-items: center;
                            width: 100%;
                            text-align: center;
                            // padding: 0 15px 20px 15px;

                            .item {
                                flex: 1;

                                p {
                                    font-size: 22px;
                                    color: #ff7d00;
                                    font-weight: bold;
                                    cursor: pointer;
                                }

                                &.item_created {
                                    border-radius: 3px;
                                    background-color: #f2f3f5;
                                    padding: 10px 8px 15px;
                                    height: 130px;
                                    margin: 15px;
                                    display: flex;
                                    flex-direction: column;
                                    justify-content: space-between;

                                    .item_title {
                                        font-weight: bold;
                                        text-align: left;
                                    }

                                    .t_label {
                                        display: flex;
                                        align-items: center;
                                        font-size: 14px;
                                        justify-content: space-between;
                                        text-align: right;
                                        padding-left: 15px;
                                        padding-right: 8px;

                                        span {
                                            white-space: nowrap;
                                        }


                                        .t_text1,
                                        .t_text2 {
                                            font-size: 18px;
                                            cursor: pointer;
                                        }

                                        .t_text1 {
                                            color: #4d8ff5;
                                        }

                                        .t_text2 {
                                            color: #149a6b;
                                        }
                                    }

                                }


                            }
                        }

                    }
                }

            }
        }


    }

}

.dialog-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;

    .title-text {
        color: #fff;
        font-weight: 700;
    }

    .title_icon {
        width: 5%;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
}
</style>