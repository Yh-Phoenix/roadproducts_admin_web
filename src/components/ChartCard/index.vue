<!-- 待标题的卡片 插槽可以是图表 -->
<template>
    <div class="card">
        <div class="title">
            {{ title }}
        </div>
        <slot></slot>
    </div>
</template>

<script>
export default {
    props:['title']
}
</script>

<style lang="scss" scoped>
.card {
    width: 32%;
    background-color: #fff;
    margin-bottom: 25px;

    .title {
        padding: 15px;
        position: relative;

        &::before {
            display: block;
            content: '';
            width: 3px;
            height: 30%;
            position: absolute;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            background-color: #0087ff;
        }
    }
}
</style>