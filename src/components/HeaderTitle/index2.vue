<template>
    <div class="l_header">
        <div class="title">
            {{ title }}
            <slot></slot>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        title: {
            type: String,
            default: ''
        }
    }
}
</script>
<style lang="scss" scoped>
.l_header {
    width: 100%;
    height: 40px;
    line-height: 40px;
    // background: linear-gradient(to right, #BCD7FF 0%, rgba(255, 255, 255, 0) 100%);
    background-image: url('../../assets/images/v1.6_home/home_title.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    padding-left: 45px;
    font-size: 16px;
    font-weight: 700;
    box-sizing: border-box;


    .title {
        background: linear-gradient(to bottom, #fff, #fff, #fff , #67eeff, #24d8ff);
        -webkit-background-clip: text;
        color: transparent;
    }


}
</style>