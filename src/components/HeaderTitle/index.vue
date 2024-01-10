<template>
    <div class="l_header">
        {{ title }}
        <slot></slot>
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
    margin: 4px 0;
    width: 280px;
    height: 28px;
    line-height: 28px;
    background: linear-gradient(to right, #BCD7FF 0%, rgba(255, 255, 255, 0) 100%);
    border-left: 4px solid #2F7EF5;
    padding-left: 5px;
    font-size: 16px;
    font-weight: 700;
    color: #222222;
}
</style>