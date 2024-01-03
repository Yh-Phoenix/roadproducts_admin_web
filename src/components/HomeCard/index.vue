<template>
    <div class="home-card">
        <div class="title">
            {{ title }}
        </div>

        <div class="content">

            <div class="left-img">
                <img width="100%" height="100%" :src="require('@/assets/images/homeCard' + imgIndex + '.png')" alt="">

                <div class="text">
                    <span>{{ leftNum * 1 > 0 ? leftNum * 1 : 0 }}</span>
                    <span :style="{ marginTop: imgIndex == 3 ? '15px' : '' }">{{ itemTitle ? itemTitle[0] : '次' }}</span>
                </div>
            </div>

            <div class="right-items">

                <div class="item">

                    <div class="right-img-div"
                        :style="{ background: `linear-gradient(0deg,${iconBgColor[0]} , ${iconBgColor[1]} )` }">
                        <img width="100%" height="100%" src="@/assets/icons/005.png" alt="">
                    </div>

                    <div class="text-item">
                        <span> <b style="color: #007AEB; font-size: 20px;">{{ rightTopNum | formatNum }} </b>
                            {{ type && type == 1 ? itemTitle[1] == '涉路施工赔补偿总金额' ? '万元' : '元' : 'km' }}</span>

                        <span>{{ itemTitle ? itemTitle[1] : '作业总里程' }} </span>
                    </div>

                </div>


                <div class="item">

                    <div class="right-img-div"
                        :style="{ background: `linear-gradient(0deg,${iconBgColor[2]} , ${iconBgColor[3]} )` }">
                        <img width="100%" height="100%" src="@/assets/icons/001.png" alt="">
                    </div>

                    <div class="text-item">
                        <span> <b style="color: #FA766B; font-size: 20px;">
                                <span v-if="itemTitle && itemTitle.length > 2 && itemTitle[3] == '%'">
                                    <i class="el-icon-caret-top" v-if="rightBottomNum > 0" style="color: #FA766B;"></i>
                                    <i class="el-icon-caret-bottom" v-if="rightBottomNum < 0" style="color: #FA766B;"></i>
                                </span>
                                {{ (rightBottomNum >= 0 ? rightBottomNum : rightBottomNum.slice(1)) | formatNum }} </b> {{
                                    itemTitle
                                    &&
                                    itemTitle[3] || '元' }}</span>

                        <span>{{ itemTitle ? itemTitle[2] : '收入总金额' }} </span>
                    </div>

                </div>

            </div>

        </div>

    </div>
</template>

<script>
export default {
    props: ['itemTitle', 'title', 'leftNum', 'rightTopNum', 'rightBottomNum', 'imgIndex', 'iconBgColor', 'type']
}
</script>

<style lang="scss" scoped>
.home-card {
    width: 100%;
    // border: 1px solid black;

    .title {
        padding: 15px 0;

        &::before {
            width: 3px;
            height: 14px;
            content: '';
            display: inline-block;
            background: #0084FF;
            border-radius: 1px;
        }
    }

    .content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 90%;
        margin: 0 auto;
        padding: 15px;

        .left-img {
            flex: 0 0 115px;
            height: 115px;
            border-radius: 50%;
            position: relative;
            margin-right: 30px;

            .text {
                position: absolute;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%);
                display: flex;
                flex-direction: column;
                align-items: center;

                & span:first-child {
                    font-weight: bold;
                }

                & span:last-child {
                    font-size: 12px;
                    color: #888;
                    font-weight: bold;
                    margin-top: 5px;
                }
            }
        }

        .right-items {
            margin-right: 40px;
            width: 230px;

            .item {

                display: flex;
                align-items: center;

                &:first-child {
                    margin-bottom: 20px;
                }

                .right-img-div {
                    width: 41px;
                    height: 41px;
                    box-sizing: border-box;
                    padding: 5px;
                    // background-color: #91dd88;
                    margin-right: 10px;

                }

                .text-item {
                    display: flex;
                    flex-direction: column;

                    span {
                        white-space: nowrap;
                    }

                }

            }

        }

    }

}
</style>

