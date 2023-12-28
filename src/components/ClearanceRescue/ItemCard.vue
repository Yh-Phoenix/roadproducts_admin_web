<template>
    <div class="item-card">
        <div class="title">
            <span class="line" :style="{ backgroundColor: list.lineColor }"></span>
            <span class="title-text">{{ list.title }}</span>
            <span class="line" :style="{ backgroundColor: list.lineColor }"></span>
        </div>

        <span class="num" :style="{ color: list.color }">{{ list.num|formatNum }}</span>

        <div class="hb-num" v-if="hbNum">环比上月： <span>{{ list.hbNum |formatNum }}</span></div>
    </div>
</template>

<script>
export default {
    props: {
        list:{
            typeof:Object,
        },
        hbNum:{
            default:true
        }
    },
    data() {
        return {
            property: 'value',
        };
    },

}
</script>


<style lang="scss" scoped>
.item-card {
    background-color: #fff;
    width: 16%;
    height: 128px;
    padding: 15px 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;

    .num {
        font-size: 30px;
        height: 50%;
    }

    .hb-num {
        color: #888888;
        span {
            color: tomato;
        }
    }

    .title {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: nowrap;
        color: #666666;
        height: 10%;
        margin-bottom: 16px;

        .line {
            flex-grow: 1;
            height: 2px;
        }

        .title-text {
            margin: 0 8px;
        }
    }
}
</style>