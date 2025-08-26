<!-- 借鉴链接https://blog.csdn.net/weixin_43787651/article/details/140692234 -->
<template>
    <div class="video_container" ref="container" @dblclick="fullscreenSwich"
        style=" background-color: #000000; margin: 0 auto; position: relative">
        <div class="buttons-box" id="buttonsBox">
            <div class="buttons-box-left" style="display: flex;align-items: center;">
                <!-- 暂停按钮 -->
                <svg v-if="playing" @click="pause" t="1727405977062" class="icon jessibuca-btn" viewBox="0 0 1024 1024"
                    version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="3930" width="20" height="20">
                    <path
                        d="M686.480358 119.560026c0-32.377408 26.325575-58.644655 58.644655-58.644655 32.386618 0 58.645678 26.420743 58.645678 58.644655l0 781.930779c0 32.376385-26.325575 58.644655-58.645678 58.644655-32.385595 0-58.644655-26.419719-58.644655-58.644655L686.480358 119.560026zM217.321072 119.560026c0-32.377408 26.325575-58.644655 58.645678-58.644655 32.385595 0 58.644655 26.420743 58.644655 58.644655l0 781.930779c0 32.376385-26.325575 58.644655-58.644655 58.644655-32.385595 0-58.645678-26.419719-58.645678-58.644655L217.321072 119.560026z"
                        fill="#ffffff" p-id="3931"></path>
                </svg>
                <!-- 播放按钮 -->
                <svg v-if="!playing" @click="playBtnClick" t="1727405883930" class="icon jessibuca-btn"
                    viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="2874" width="20"
                    height="20">
                    <path
                        d="M844.704269 475.730473L222.284513 116.380385a43.342807 43.342807 0 0 0-65.025048 37.548353v718.692951a43.335582 43.335582 0 0 0 65.025048 37.541128l622.412531-359.342864a43.357257 43.357257 0 0 0 0.007225-75.08948z"
                        fill="#ffffff" p-id="2875"></path>
                </svg>
                <!-- 关闭声音 -->
                <svg v-if="isNotMute" t="1727405537616" class="icon jessibuca-btn" @click="mute()"
                    viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1485" width="20"
                    height="20">
                    <path
                        d="M260.256 356.576l204.288-163.968a32 32 0 0 1 52.032 24.96v610.432a32 32 0 0 1-51.968 24.992l-209.92-167.552H96a32 32 0 0 1-32-32v-264.864a32 32 0 0 1 32-32h164.256zM670.784 720.128a32 32 0 0 1-44.832-45.664 214.08 214.08 0 0 0 64.32-153.312 213.92 213.92 0 0 0-55.776-144.448 32 32 0 1 1 47.36-43.04 277.92 277.92 0 0 1 72.416 187.488 278.08 278.08 0 0 1-83.488 198.976zM822.912 858.88a32 32 0 1 1-45.888-44.608A419.008 419.008 0 0 0 896 521.152c0-108.704-41.376-210.848-114.432-288.384a32 32 0 0 1 46.592-43.872c84.16 89.28 131.84 207.04 131.84 332.256 0 127.84-49.76 247.904-137.088 337.728z"
                        fill="#ffffff" p-id="1486"></path>
                </svg>
                <!-- 开启声音 -->
                <svg v-if="!isNotMute" @click="cancelMute()" t="1727405654346" class="icon jessibuca-btn"
                    viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="1822" width="20"
                    height="20">
                    <path
                        d="M257.493333 322.4l215.573334-133.056c24.981333-15.413333 57.877333-7.914667 73.493333 16.746667 5.301333 8.373333 8.106667 18.048 8.106667 27.914666v555.989334C554.666667 819.093333 530.784 842.666667 501.333333 842.666667c-9.994667 0-19.786667-2.773333-28.266666-8L257.493333 701.6H160c-41.237333 0-74.666667-33.013333-74.666667-73.738667V396.138667c0-40.725333 33.429333-73.738667 74.666667-73.738667h97.493333z m26.133334 58.4a32.298667 32.298667 0 0 1-16.96 4.8H160c-5.888 0-10.666667 4.714667-10.666667 10.538667v231.733333c0 5.813333 4.778667 10.538667 10.666667 10.538667h106.666667c5.994667 0 11.872 1.664 16.96 4.8L490.666667 770.986667V253.013333L283.626667 380.8zM832.565333 518.4l86.474667 86.474667a30.570667 30.570667 0 1 1-43.232 43.242666L789.333333 561.653333l-86.474666 86.474667a30.570667 30.570667 0 1 1-43.232-43.242667l86.474666-86.474666-86.474666-86.474667a30.570667 30.570667 0 1 1 43.232-43.232L789.333333 475.178667l86.474667-86.474667a30.570667 30.570667 0 1 1 43.232 43.232l-86.474667 86.474667z"
                        fill="#ffffff" p-id="1823"></path>
                </svg>
                <!-- <i v-if="!playing" class="jessibuca-btn el-icon-video-play" @click="playBtnClick"></i> -->
                <!-- <i style="color: #fff;" v-if="playing" class=" jessibuca-btn el-icon-video-pause" @click="pause"></i> -->
                <!-- <i class="iconfont icon-stop jessibuca-btn" @click="destroy"></i> -->
                <!-- <i v-if="isNotMute" class="iconfont icon-audio-high jessibuca-btn" @click="mute()"></i> -->
                <!-- <i v-if="!isNotMute" class="iconfont icon-audio-mute jessibuca-btn" @click="cancelMute()"></i> -->
            </div>
            <div class="buttons-box-right" style="display: flex;align-items: center;">
                <!-- <span class="jessibuca-btn">{{ kBps }} kb/s</span> -->
                <!-- <i class="iconfont icon-camera1196054easyiconnet jessibuca-btn" @click="screenshot"
                    style="font-size: 1rem !important"></i>
                <i class="iconfont icon-shuaxin11 jessibuca-btn" @click="playBtnClick"></i> -->

                <!-- <i v-if="!fullscreen" class="iconfont icon-weibiaoti10 jessibuca-btn" @click="fullscreenSwich"></i>
                <i v-if="fullscreen" class="iconfont icon-weibiaoti11 jessibuca-btn" @click="fullscreenSwich"></i>
                <i style="font-size: 28px" class="iconfont icon-video-close jessibuca-btn" @click="closeVideo()"></i> -->

                <!-- 全屏 -->
                <svg @click="fullscreenSwich" v-if="!fullscreen" t="1727406488741" class="icon jessibuca-btn"
                    viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4978" width="20"
                    height="20">
                    <path fill="#ffffff"
                        d="M240.8 196l178.4 178.4-45.6 45.6-177.6-179.2-68 68V128h180.8l-68 68z m133.6 408.8L196 783.2 128 715.2V896h180.8l-68-68 178.4-178.4-44.8-44.8zM715.2 128l68 68-178.4 178.4 45.6 45.6 178.4-178.4 68 68V128H715.2z m-65.6 476.8l-45.6 45.6 178.4 178.4-68 68H896V715.2l-68 68-178.4-178.4z"
                        p-id="4979"></path>
                </svg>
                <!-- 取消全屏 -->
                <svg v-if="fullscreen" @click="fullscreenSwich" t="1727406720763" class="icon jessibuca-btn"
                    viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5164" width="20"
                    height="20">
                    <path fill="#ffffff"
                        d="M354.133333 682.666667H256v-42.666667h170.666667v170.666667H384v-98.133334L243.2 853.333333l-29.866667-29.866666L354.133333 682.666667z m358.4 0l140.8 140.8-29.866666 29.866666-140.8-140.8V810.666667h-42.666667v-170.666667h170.666667v42.666667h-98.133334zM354.133333 384L213.333333 243.2l29.866667-29.866667L384 354.133333V256h42.666667v170.666667H256V384h98.133333z m358.4 0H810.666667v42.666667h-170.666667V256h42.666667v98.133333L823.466667 213.333333l29.866666 29.866667L712.533333 384z"
                        p-id="5165"></path>
                </svg>

            </div>
        </div>
    </div>
</template>

<script>
let jessibucaPlayer = null;
export default {
    name: "wkVideoPlayer",
    data() {
        return {
            playing: false,
            isNotMute: false,
            quieting: false,
            fullscreen: false,
            loaded: false, // mute
            speed: 0,
            performance: "", // 工作情况
            kBps: 0,
            btnDom: null,
            newVideoUrl: null,
        };
    },
    props: ["videoUrl", "error", "hasAudio", "height"],
    mounted() {
        this.$nextTick(() => {
            this.updatePlayerDomSize();
            this.btnDom = document.getElementById("buttonsBox");
            window.onresize = () => {
                this.updatePlayerDomSize();
            };
            if (this.videoUrl) {
                this.newVideoUrl = this.videoUrl
                this.play(this.videoUrl);
            } else {
                return;
            }
        });
    },
    watch: {
        videoUrl: {
            deep: true,
            handler(newData, oldValue) {
                this.newVideoUrl = newData
                this.play(this.newVideoUrl);
            },
        },

    },
    methods: {
        updatePlayerDomSize() {
            let dom = this.$refs.container;
            let width = dom.parentNode.clientWidth;
            let height = dom.parentNode.clientHeight;

            const clientHeight = Math.min(
                document.body.clientHeight,
                document.documentElement.clientHeight
            );
            if (height > clientHeight) {
                height = clientHeight;
                width = (16 / 9) * height;
            }

            dom.style.width = width + "px";
            dom.style.height = height + "px";
        },
        create() {
            let options = {};
            jessibucaPlayer = new window.Jessibuca(
                Object.assign(
                    {
                        container: this.$refs.container,
                        autoWasm: true, // 在使用MSE或者Webcodecs 播放H265的时候，是否自动降级到wasm模式。
                        background: "", //背景图片
                        controlAutoHide: false, //底部控制台是否自动隐藏
                        debug: false, //是否开启控制台调试打印
                        decoder: "/jessibuca/decoder.js",
                        hasAudio: typeof this.hasAudio == "undefined" ? true : this.hasAudio, // 是否有音频，如果设置false，则不对音频数据解码，提升性能。
                        hasVideo: true, //  是否开启控制台调试打印
                        heartTimeout: 5, //设置超时时长, 单位秒播放中途,如果超过设定时长无数据返回,则回调timeout事件
                        heartTimeoutReplay: true, //是否开启心跳超时之后自动再播放
                        heartTimeoutReplayTimes: 3, //重试次数  heartTimeoutReplay 重试失败之后，不再重新播放视频地址。如果想无限次重试，可以设置为-1
                        hiddenAutoPause: false, //是否开启当页面的'visibilityState'变为'hidden'的时候，自动暂停播放。
                        hotKey: false, //是否开启键盘快捷键 esc -> 退出全屏；arrowUp -> 声音增加；arrowDown -> 声音减少；
                        isFlv: false, //当为true的时候：ws协议不检验是否以.flv为依据，进行协议解析。
                        isFullResize: false, //当为true的时候：视频画面做等比缩放后,完全填充canvas区域,画面不被拉伸,没有黑边,但画面显示不全
                        isNotMute: this.isNotMute, // 是否开启声音，默认是关闭声音播放的。
                        isResize: false, //当为true的时候：视频画面做等比缩放后,高或宽对齐canvas区域,画面不被拉伸,但有黑边。 当为false的时候：视频画面完全填充canvas区域,画面会被拉伸。
                        keepScreenOn: false, //开启屏幕常亮，在手机浏览器上, canvas标签渲染视频并不会像video标签那样保持屏幕常亮。PC端不会生效，仅手机端生效
                        loadingText: "请稍等, 视频加载中......", // 视频加载转圈时的提示文字
                        loadingTimeout: 10, //当play()的时候，如果没有数据返回，则回调
                        loadingTimeoutReplay: true, ///是否开启loading超时之后自动再播放
                        loadingTimeoutReplayTimes: 3, //loadingTimeoutReplay 重试失败之后，不再重新播放视频地址。
                        operateBtns: {
                            // 配置操作按钮 其中
                            fullscreen: false, //全屏按钮
                            screenshot: false, //截图按钮
                            play: false, //播放暂停按钮
                            audio: false, //声音按钮
                            record: false, //录制按钮
                        },
                        recordType: "webm", //默认录制的视频格式
                        rotate: 0, //设置旋转角度
                        showBandwidth: false, // 显示网速
                        supportDblclickFullscreen: false, // 是否支持屏幕的双击事件，触发全屏，取消全屏事件。
                        timeout: 10, //设置超时时长, 单位秒在连接成功之前(loading)和播放中途(heart),如果超过设定时长无数据返回,则回调timeout事件
                        useMSE: location.hostname !== "localhost" && location.protocol !== "https:", //是否开启MediaSource硬解码
                        useWCS: location.hostname === "localhost" || location.protocol === "https", //是否开启Webcodecs硬解码
                        useWebFullScreen: false, //是否使用web全屏(旋转90度)（只会在移动端生效）。
                        videoBuffer: 0, // 设置最大缓冲时长，单位秒，播放器会自动消除延迟。
                        wasmDecodeErrorReplay: true, // 是否开启解码失败重新播放
                        wcsUseVideoRender: true, //webcodecs硬解码是否通过video标签渲染
                    },
                    options
                )
            );
            let jessibuca = jessibucaPlayer;
            let _this = this;

            // 监听 jessibuca 初始化事件。
            jessibuca.on("load", function () {
                // console.log("on load init");
            });

            // 信息，包含错误信息
            jessibuca.on("log", function (msg) {
                // console.log("on log", msg);
            });

            // 触发暂停事件
            jessibuca.on("pause", function () {
                _this.playing = false;
            });

            // 触发播放事件
            jessibuca.on("play", function () {
                _this.playing = true;
            });

            // 当前是否全屏
            jessibuca.on("fullscreen", function (msg) {
                // console.log("on fullscreen", msg);
                _this.fullscreen = msg;
            });

            // 触发声音事件，返回boolean值
            jessibuca.on("mute", function (msg) {
                // console.log("on mute", msg);
                _this.isNotMute = !msg;
            });

            // 当解析出音频信息时回调，2个回调参数
            // numOfChannels：声频通道
            // sampleRate 采样率
            // encTypeCode 音频编码类型(10:aac,7:ALAW(g711a),8:MULAW(g711u))
            // encType 音频编码类型(字符串)
            jessibuca.on("audioInfo", function (msg) {
                // console.log("audioInfo", msg);
            });

            let _ts = 0;
            // 当前视频帧pts，单位毫秒ms
            jessibuca.on("timeUpdate", function (ts) {
                _ts = ts;
            });

            // 当解析出视频信息时回调，2个回调参数
            //width：视频宽
            //height：视频高
            //encTypeCode 视频编码类型(10:h264,12:h265)
            //encType 视频编码类型(字符串)
            jessibuca.on("videoInfo", function (info) {
                // console.log("videoInfo", info);
            });

            // 错误信息
            // 目前已有的错误信息：
            // jessibuca.ERROR.playError ;播放错误，url 为空的时候，调用play方法
            // jessibuca.ERROR.fetchError ;http 请求失败
            // jessibuca.ERROR.websocketError; websocket 请求失败
            // jessibuca.ERROR.webcodecsH265NotSupport; webcodecs 解码 h265 失败
            // jessibuca.ERROR.mediaSourceH265NotSupport; mediaSource 解码 h265 失败
            // jessibuca.ERROR.wasmDecodeError ; wasm 解码失败
            jessibuca.on("error", function (error) {
                // console.log("error", error);
            });

            // 当设定的超时时间内无数据返回,则回调
            jessibuca.on("timeout", function () {
                // console.log("timeout");
            });

            // 渲染开始
            jessibuca.on("start", function () {
                // console.log("start");
            });

            // 渲染性能统计，流开始播放后回调，每秒1次。
            // 0: 表示卡顿
            // 1: 表示流畅
            // 2: 表示非常流程
            jessibuca.on("performance", function (performance) {
                let show = "卡顿";
                if (performance === 2) {
                    show = "非常流畅";
                } else if (performance === 1) {
                    show = "流畅";
                }
                _this.performance = show;
            });

            // 流状态统计，流开始播放后回调，每秒1次。
            // buf: 当前缓冲区时长，单位毫秒,
            // fps: 当前视频帧率,
            // abps: 当前音频码率，单位byte,
            // vbps: 当前视频码率，单位byte，
            // ts:当前视频帧pts，单位毫秒
            jessibuca.on("stats", function (stats) { });

            // 当前网速， 单位KB 每秒1次,
            jessibuca.on("kBps", function (kBps) {
                _this.kBps = Math.round(kBps);
            });

        },
        playBtnClick: function (event) {
            this.play(this.newVideoUrl);
        },
        play: function (url) {
            if (jessibucaPlayer) {

                new Promise((res, rej) => {
                    if (jessibucaPlayer) {
                        jessibucaPlayer.destroy().then(res2 => {
                            if (document.getElementById("buttonsBox") == null) {
                                this.$refs.container.appendChild(this.btnDom);
                            }
                            jessibucaPlayer = null;
                            this.playing = false;
                            this.err = "";
                            this.performance = "";
                            res()
                        });
                    }

                }).then(res => {
                    this.create();
                    jessibucaPlayer.on("play", () => {
                        this.playing = true;
                        this.loaded = true;
                        this.quieting = jessibuca.quieting;
                    });
                    if (jessibucaPlayer.hasLoaded()) {
                        jessibucaPlayer.play(url);
                    } else {
                        jessibucaPlayer.on("load", () => {
                            console.log("load 播放");
                            jessibucaPlayer.play(url);
                        });
                    }
                })

                return
            }



            this.create();
            jessibucaPlayer.on("play", () => {
                this.playing = true;
                this.loaded = true;
                this.quieting = jessibuca.quieting;
            });
            if (jessibucaPlayer.hasLoaded()) {
                jessibucaPlayer.play(url);
            } else {
                jessibucaPlayer.on("load", () => {
                    console.log("load 播放");
                    jessibucaPlayer.play(url);
                });
            }
        },
        pause: function () {
            if (jessibucaPlayer) {
                jessibucaPlayer.pause();
            }
            this.playing = false;
            this.err = "";
            this.performance = "";
        },
        screenshot: function () {
            if (jessibucaPlayer) {
                jessibucaPlayer.screenshot();
            }
        },
        mute: function () {
            if (jessibucaPlayer) {
                jessibucaPlayer.mute();
            }
        },
        cancelMute: function () {
            if (jessibucaPlayer) {
                jessibucaPlayer.cancelMute();
            }
        },
        destroy: function (res) {
            if (jessibucaPlayer) {
                jessibucaPlayer.destroy();
            }
            if (document.getElementById("buttonsBox") == null) {
                this.$refs.container.appendChild(this.btnDom);
            }
            jessibucaPlayer = null;
            this.playing = false;
            this.err = "";
            this.performance = "";

        },
        eventcallbacK: function (type, message) { },
        fullscreenSwich: function () {
            let isFull = this.isFullscreen();
            jessibucaPlayer.setFullscreen(!isFull);
            this.fullscreen = !isFull;
        },
        isFullscreen: function () {
            return (
                document.fullscreenElement ||
                document.msFullscreenElement ||
                document.mozFullScreenElement ||
                document.webkitFullscreenElement ||
                false
            );
        },
        closeVideo: function () {
            this.destroy();
            this.$emit("videoClose");
        },

    },

    beforeDestroy() {
        if (jessibucaPlayer) {
            jessibucaPlayer.destroy();
            jessibucaPlayer = null
        }
    }
};
</script>

<style>
.video_container {
    width: 100%;
    height: 570px;
}

.buttons-box {
    width: 100%;
    height: 28px;
    background-color: rgba(43, 51, 63, 0.7);
    position: absolute;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    align-items: center;
    justify-content: space-between;
    left: 0;
    bottom: 0;
    user-select: none;
    z-index: 10;
}

.jessibuca-btn {
    width: 20px;
    color: rgb(255, 255, 255);
    line-height: 27px;
    margin: 0px 10px;
    padding: 0px 2px;
    cursor: pointer;
    text-align: center;
    font-size: 1.25rem !important;
}

.buttons-box-right {
    /* position: absolute;
    right: 0; */
}

@font-face {
    font-family: "iconfont";
    /* Project id 1291092 */
    src: url("~@/assets/iconfont/iconfont.woff2?t=1673251105600") format("woff2");
}

.iconfont {
    font-family: "iconfont" !important;
    font-size: 16px;
    font-style: normal;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}

.icon-play:before {
    content: "\e603";
}

.icon-pause:before {
    content: "\e6c6";
}

.icon-stop:before {
    content: "\e6a8";
}

.icon-audio-high:before {
    content: "\e793";
}

.icon-audio-mute:before {
    content: "\e792";
}

.icon-shuaxin11:before {
    content: "\e720";
}

.icon-weibiaoti10:before {
    content: "\e78f";
}

.icon-weibiaoti11:before {
    content: "\e790";
}

.icon-camera1196054easyiconnet:before {
    content: "\e791";
}
</style>