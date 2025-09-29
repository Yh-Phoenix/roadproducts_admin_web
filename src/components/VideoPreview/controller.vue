<template>
    <div class="operation-box-control" :class="{ 'operation-box-control-show': !showPtz }">
        <div style="display: flex;align-items: center;margin-bottom: 15px;">

            <div class="control-wrapper">
                <div class="control-btn control-top" @mousedown="ptzCamera('up')" @mouseup="ptzCamera('stop')">
                    <i :style="{ color: isClicked['up'] ? 'red' : '' }" class="el-icon-caret-top"></i>
                    <div class="control-inner-btn control-inner"></div>
                </div>
                <div class="control-btn control-left" @mousedown="ptzCamera('left')" @mouseup="ptzCamera('stop')">
                    <i :style="{ color: isClicked['left'] ? 'red' : '' }" class="el-icon-caret-left"></i>
                    <div class="control-inner-btn control-inner"></div>
                </div>
                <div class="control-btn control-bottom" @mousedown="ptzCamera('down')" @mouseup="ptzCamera('stop')">
                    <i :style="{ color: isClicked['down'] ? 'red' : '' }" class="el-icon-caret-bottom"></i>
                    <div class="control-inner-btn control-inner"></div>
                </div>
                <div class="control-btn control-right" @mousedown="ptzCamera('right')" @mouseup="ptzCamera('stop')">
                    <i :style="{ color: isClicked['right'] ? 'red' : '' }" class="el-icon-caret-right"></i>
                    <div class="control-inner-btn control-inner"></div>
                </div>
                <div class="control-round">
                    <div class="control-round-inner"><i class="fa fa-pause-circle"></i></div>
                </div>

            </div>
            <div style="display: flex;flex-direction: column;margin-left: 15px;">
                <div @mousedown="ptzCamera('zoomin')" @mouseup="ptzCamera('stop')"><i
                        :style="{ color: isClicked['zoomin'] ? 'red' : '' }" class="el-icon-zoom-in control-zoom-btn"
                        style="font-size: 1.875rem;"></i></div>
                <div style="font-size: 1.875rem;" @mousedown="ptzCamera('zoomout')" @mouseup="ptzCamera('stop')"><i
                        :style="{ color: isClicked['zoomout'] ? 'red' : '' }"
                        class="el-icon-zoom-out control-zoom-btn"></i>
                </div>
            </div>
        </div>

        <div class="contro-speed" style=" width: 9rem;">
            <el-slider v-model="controSpeed" :max="255"></el-slider>
        </div>
    </div>
</template>

<script>
import { ptzControl } from "@/api/roadSecurity/index";
export default {
    props: ['videoMap'],
    watch: {
        videoMap: {
            handler(newName, oldName) {
                this.licensePlate = newName.licensePlate
                this.channelId = newName.channelId
            },
            immediate: true,
        },
    },
    data() {
        return {
            isClicked: {
                up: false,
                left: false,
                down: false,
                right: false,
                zoomin: false,
                zoomout: false
            },
            // 是否显示云台
            showPtz: true,
            // 灵敏度
            controSpeed: 1,
            licensePlate: '',
            channelId: '',
        };
    },

    mounted() {
        
    },

    methods: {
        // ptz控制
        ptzCamera(command) {

            if (command == 'stop') {
                for (const key in this.isClicked) {
                    this.isClicked[key] = false;
                }
            } else {
                this.isClicked[command] = true;
            }


            let licensePlate = this.licensePlate
            let channelId = this.channelId
            let url = `/roadProducts/gps/ptzControl/${licensePlate}/${channelId}`
            let bodyData = {
                command,
                horizonSpeed: this.controSpeed,
                verticalSpeed: this.controSpeed,
                zoomSpeed: this.controSpeed,
            }
            ptzControl(url, bodyData).then(function (res) {
                console.log(res);
            });
        }
    }

};
</script>

<style>
.control-wrapper {
    position: relative;
    width: 6.25rem;
    height: 6.25rem;
    max-width: 6.25rem;
    max-height: 6.25rem;
    border-radius: 100%;
    display: flex;
    align-items: center;
}

.control-panel {
    position: relative;
    top: 0;
    left: 5rem;
    height: 11rem;
    max-height: 11rem;
}

.control-btn {
    display: flex;
    justify-content: center;
    position: absolute;
    width: 44%;
    height: 44%;
    border-radius: 5px;
    border: 1px solid #78aee4;
    box-sizing: border-box;
    transition: all 0.3s linear;
}

.control-btn:hover {
    cursor: pointer
}

.control-btn i {
    font-size: 20px;
    color: #78aee4;
    display: flex;
    justify-content: center;
    align-items: center;
}

.control-btn i:hover {
    cursor: pointer
}

.control-zoom-btn:hover {
    cursor: pointer
}

.control-round {
    position: absolute;
    top: 21%;
    left: 21%;
    width: 58%;
    height: 58%;
    background: #fff;
    border-radius: 100%;
}

.control-round-inner {
    position: absolute;
    left: 13%;
    top: 13%;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 70%;
    height: 70%;
    font-size: 40px;
    color: #78aee4;
    border: 1px solid #78aee4;
    border-radius: 100%;
    transition: all 0.3s linear;
}

.control-inner-btn {
    position: absolute;
    width: 60%;
    height: 60%;
    background: #fafafa;
}

.control-top {
    top: -8%;
    left: 27%;
    transform: rotate(-45deg);
    border-radius: 5px 100% 5px 0;
}

.control-top i {
    transform: rotate(45deg);
    border-radius: 5px 100% 5px 0;
}

.control-top .control-inner {
    left: -1px;
    bottom: 0;
    border-top: 1px solid #78aee4;
    border-right: 1px solid #78aee4;
    border-radius: 0 100% 0 0;
}

.control-top .fa {
    transform: rotate(45deg) translateY(-7px);
}

.control-left {
    top: 27%;
    left: -8%;
    transform: rotate(45deg);
    border-radius: 5px 0 5px 100%;
}

.control-left i {
    transform: rotate(-45deg);
}

.control-left .control-inner {
    right: -1px;
    top: -1px;
    border-bottom: 1px solid #78aee4;
    border-left: 1px solid #78aee4;
    border-radius: 0 0 0 100%;
}

.control-left .fa {
    transform: rotate(-45deg) translateX(-7px);
}

.control-right {
    top: 27%;
    right: -8%;
    transform: rotate(45deg);
    border-radius: 5px 100% 5px 0;
}

.control-right i {
    transform: rotate(-45deg);
}

.control-right .control-inner {
    left: -1px;
    bottom: -1px;
    border-top: 1px solid #78aee4;
    border-right: 1px solid #78aee4;
    border-radius: 0 100% 0 0;
}

.control-right .fa {
    transform: rotate(-45deg) translateX(7px);
}

.control-bottom {
    left: 27%;
    bottom: -8%;
    transform: rotate(45deg);
    border-radius: 0 5px 100% 5px;
}

.control-bottom i {
    transform: rotate(-45deg);
}

.control-bottom .control-inner {
    top: -1px;
    left: -1px;
    border-bottom: 1px solid #78aee4;
    border-right: 1px solid #78aee4;
    border-radius: 0 0 100% 0;
}

.control-bottom .fa {
    transform: rotate(-45deg) translateY(7px);
}
</style>