<template>
    <div class="home">
        <!-- <Toolbar /> -->

        <main>
            <!-- 左侧组件列表 -->
            <section class="left">
                <ComponentList />
                <!-- <RealTimeComponentList /> -->
            </section>
            <!-- 中间画布 -->
            <section class="center">
                <div style="margin-bottom:16px;margin-left: 14px;">
                    <el-button type="primary" @click="handleSaveCanvas">完成绘制并上传</el-button>
                </div>
                <div class="content" id="content" @drop="handleDrop" @dragover="handleDragOver" @mousedown="handleMouseDown"
                    @mouseup="deselectCurComponent">
                    <EditorX />
                </div>
            </section>
            <!-- 右侧属性列表 -->
            <!-- <section class="right">
              <el-tabs v-if="curComponent" v-model="activeName">
                  <el-tab-pane label="属性" name="attr">
                      <component :is="curComponent.component + 'Attr'" />
                  </el-tab-pane>
                  <el-tab-pane label="动画" name="animation" style="padding-top: 20px;">
                      <AnimationList />
                  </el-tab-pane>
                  <el-tab-pane label="事件" name="events" style="padding-top: 20px;">
                      <EventList />
                  </el-tab-pane>
              </el-tabs>
              <CanvasAttr v-else></CanvasAttr>
          </section> -->
        </main>
    </div>
</template>

<script>
import EditorX from '@/components/EditorX/index'
import ComponentList from '@/components/ComponentList' // 左侧列表组件
// import AnimationList from '@/components/AnimationList' // 右侧动画列表
// import EventList from '@/components/EventList' // 右侧事件列表
import componentList from '@/custom-component/component-list' // 左侧列表数据
// import Toolbar from '@/components/Toolbar'
import { deepCopy, base64toFile } from '@/utils/utils'
import { mapState } from 'vuex'
import generateID from '@/utils/generateID'
import { listenGlobalKeyDown } from '@/utils/shortcutKey'
// import RealTimeComponentList from '@/components/RealTimeComponentList'
// import CanvasAttr from '@/components/CanvasAttr'
import { changeComponentSizeWithScale } from '@/utils/changeComponentsSizeWithScale'
// import { setDefaultcomponentData } from '@/store/snapshot'
//  AnimationList, EventList, CanvasAttr, RealTimeComponentList, Toolbar
import html2canvas from 'html2canvas'
import { uploadFile } from '@/api/common.js'
export default {
    components: { EditorX, ComponentList },
    data() {
        return {
            activeName: 'attr',
            reSelectAnimateIndex: undefined,
        }
    },
    computed: mapState([
        'componentData',
        'curComponent',
        'isClickComponent',
        'canvasStyleData',
        'editor',
    ]),
    created() {
        this.restore()
        // 全局监听按键事件
        listenGlobalKeyDown()
        // 进入页面时让画布置空
        this.$store.commit('setComponentData', [])
    },
    methods: {
        handleSaveCanvas() {
            const loading = this.$loading({
                lock: true,
                text: '绘制中',
                spinner: 'el-icon-loading',
                background: 'rgba(0, 0, 0, 0.7)'
            });
            const that = this
            html2canvas(document.getElementById("content")).then(async function (canvas) {
                let str = canvas.toDataURL("image/png").split(",")[1]
                let file = base64toFile(str, '现场勘测平面图', 'image/png');
                // console.log(file)
                const formData = new FormData()
                formData.append('file', file)
                const res = await uploadFile(formData)
                //   console.log(res)
                loading.close();
                localStorage.setItem('pmtUrl', JSON.stringify({ url: res.data.fileUrl, id: res.data.id, lpId: that.$route.query.id }))
                that.$router.replace({ path: '/compensationManagement/compensationFileUpload', query: { id: that.$route.query.id } })
            });
        },
        restore() {
            // 用保存的数据恢复画布
            // if (localStorage.getItem('canvasData')) {
            //     setDefaultcomponentData(JSON.parse(localStorage.getItem('canvasData')))
            //     this.$store.commit('setComponentData', JSON.parse(localStorage.getItem('canvasData')))
            // }

            // if (localStorage.getItem('canvasStyle')) {
            //     this.$store.commit('setCanvasStyle', JSON.parse(localStorage.getItem('canvasStyle')))
            // }
        },

        handleDrop(e) {
            e.preventDefault()
            e.stopPropagation()

            const index = e.dataTransfer.getData('index')
            const rectInfo = this.editor.getBoundingClientRect()
            if (index) {
                const component = deepCopy(componentList[index])
                if (component?.component == 'zhixian') {
                    component.style.width = 1150
                    component.style.height = 95
                }
                component.style.top = e.clientY - rectInfo.y
                component.style.left = e.clientX - rectInfo.x
                component.id = generateID()

                // 根据画面比例修改组件样式比例 https://github.com/woai3c/visual-drag-demo/issues/91
                changeComponentSizeWithScale(component)

                this.$store.commit('addComponent', { component })
                this.$store.commit('recordSnapshot')
            }
        },

        handleDragOver(e) {
            e.preventDefault()
            e.dataTransfer.dropEffect = 'copy'
        },

        handleMouseDown(e) {
            e.stopPropagation()
            this.$store.commit('setClickComponentStatus', false)
            this.$store.commit('setInEditorStatus', true)
        },

        deselectCurComponent(e) {
            if (!this.isClickComponent) {
                this.$store.commit('setCurComponent', { component: null, index: null })
            }

            // 0 左击 1 滚轮 2 右击
            if (e.button != 2) {
                this.$store.commit('hideContextMenu')
            }
        },
    },
}
</script>

<style lang="scss">
.home {
    height: 100%;
    background: #fff;
    // overflow: hidden;

    main {
        height: calc(100vh - 64px);
        // position: relative;
        display: flex;

        .left {
            // position: absolute;
            // left: 0;
            // top: 0;
            height: 100%;
            width: 200px;

            &>div {
                overflow: auto;

                &:first-child {
                    border-bottom: 1px solid #ddd;
                }
            }
        }

        // .right {
        //     position: absolute;
        //     height: 100%;
        //     width: 200px;
        //     right: 0;
        //     top: 0;

        //     .el-select {
        //         width: 100%;
        //     }
        // }

        .center {
            // margin-left: 200px;
            // margin-right: 240px;
            width: 80%;
            background: #f5f5f5;
            height: 100%;
            box-sizing: border-box;
            // overflow: auto;
            padding: 20px;

            .content {
                width: 100%;
                height: 100%;
                overflow-x: hidden;
            }
        }
    }

    .placeholder {
        text-align: center;
        color: #333;
    }

    .global-attr {
        padding: 10px;
    }
}
</style>
