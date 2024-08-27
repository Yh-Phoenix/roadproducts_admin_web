<template>
    <div class="container">
        <img src="@/assets/images/index.png" />
        <img src="@/assets/images/v1.6_home/qz_car2.png" alt="" class="car_img" @click="enterTip">
        <img src="@/assets/images/v1.6_home/qz_car2.png" alt="" class="car_img" @click="enterTip"  style="top:52%;left:43%">
        <div class="map_tooltip" v-if="showTip">
            <div class="close_btn" @click="icon_click">×</div>
            <div class="tooltip_title">
                <div class="tooltip_title_name">汾石高速清障一中队</div>
                <!-- <div class="tooltip_title_vehcli">222</div> -->
            </div>
            <div class="tooltip_location">
                <span class="tooltip_title_item">S66汾石高速</span>
                <span class="tooltip_start">已开始</span>
            </div>

            <div class="tooltip_info">
                <ul>
                    <li>
                        <div class="info_left">车牌号码:</div>
                        <div class="info_right" style="background-color: #2f7ef5;padding:0px 5px;line-height:25px;" >晋J112233</div>
                    </li>
                    <li>
                        <div class="info_left">任务类型:</div>
                        <div class="info_right">清障救援</div>
                    </li>
                    <li>
                        <div class="info_left">速度:</div>
                        <div class="info_right">10km/h</div>
                    </li>
                    <li>
                        <div class="info_left">清障人员:</div>
                        <div class="info_right">张三、李四、王五</div>
                    </li>
                    <li>
                        <div class="info_left">清障开始时间:</div>
                        <div class="info_right">2024-08-28 10:25</div>
                    </li>
                    <li>
                        <div class="info_left">设备平台:</div>
                        <div class="info_right">路产保护平台</div>
                    </li>
                </ul>
            </div>

            <div class="icon-list">
                <div class="icon video"></div>
                <div class="icon trajectory"></div>
                <div class="icon detail" @click="enterDetail"></div>
            </div>

        </div>
    </div>
</template>
<script>
export default{
    data(){
        return {
            showTip:false,
        }
    },
    methods: {
        enterTip(){
            this.showTip = true
        },
        icon_click(){
            this.showTip = false
        },
        enterDetail(){
            this.$router.push(`/clearanceRescue/clearanceDetails?id=98f932eec41343be92da161d4895ae3a`)
        }
    },
}
</script>
<style lang="scss" scoped>
    .container{
        position: relative;
        .car_img{
            position: absolute;
            top:50%;
            left:45%;
        }
        .map_tooltip {
        background-image: url('../assets/images/v1.6_home/tooltip_kuang2.png');
        position: absolute;
        top:15%;
        left:35%;
        background-size: 100% 100%;
        background-repeat: no-repeat;
        color: #fff;
        width: 360px;
        height: 340px;
        padding: 20px;
        padding-top: 25px;
        box-sizing: border-box;
        font-size: 12px;


        .close_btn {
            position: absolute;
            right: 18px;
            top: 19px;
            padding: 6px;
            color: #ccc;
            font-size: 16px;
            box-sizing: border-box;
            cursor: pointer;
        }



        .tooltip_title {
            color: #B6CEEF;
            line-height: 18px;
            font-size: 14px;
            font-weight: 900;
            box-sizing: border-box;
            z-index: 2;

            display: flex;
            align-items: center;

            .tooltip_title_name {
                max-width: 75%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                margin-right: 5px;
            }

            .tooltip_title_vehcli {
                max-width: 25%;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }

        }

        .tooltip_location {

            display: flex;
            align-items: center;
            margin: 10px 5px;

            .tooltip_title_item {
                background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                -webkit-background-clip: text;
                color: transparent;
                font-size: 16px;
                line-height: 16px;
                margin-right: 8px;
                padding-left: 8px;
                position: relative;
                box-sizing: border-box;
                max-width: 77%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;

                &::before {
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-40%);
                    display: block;
                    content: '';
                    width: 2px;
                    height: 12px;
                    background-color: #2F7EF5;
                }
            }

            .tooltip_start {
                border-radius: 999px;
                padding: 0px 9px;
                color: rgba(255, 255, 255, .8);
                background-color: #fabf49;
                width: 55px;
            }


        }


        .tooltip_info {
            padding: 0 15px;

            ul {
                padding: 0;

                li {
                    list-style: none;
                    display: flex;
                    align-items: center;
                    width: 100%;
                    line-height: 30px;
                    color: rgba(255, 255, 255, .8);

                    .info_left {
                        margin-right: 5px;
                    }
                }
            }
        }


        .icon-list {
            display: flex;
            justify-content: flex-start;
            padding: 0px 15px 10px;
            box-sizing: border-box;

            .icon {
                width: 25px;
                height: 25px;
                background: rgba(4, 39, 138, 0.8);
                border: 1px solid rgba(255, 255, 255, .2);
                border-radius: 2px;
                box-sizing: border-box;
                cursor: pointer;
                position: relative;
                margin-right: 8px;

                &::after {
                    display: block;
                    content: '';
                    width: 21px;
                    height: 19px;
                    background-image: url('../assets/images/v1.6_home/video.png');
                    background-size: 100% 100%;
                    background-repeat: no-repeat;
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                }

                &:nth-child(2) {
                    &::after {
                        background-image: url('../assets/images/v1.6_home/trajectory.png');
                    }
                }

                &:nth-child(3) {
                    &::after {
                        background-image: url('../assets/images/v1.6_home/detail.png');
                    }
                }
            }
        }
    }
    }
</style>
