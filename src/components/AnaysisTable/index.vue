<template>
    <div class="b_table">
        <div class="t_item header">
            <div class="item" v-for="(item, index) in tableHeader" :key="index">{{ item }}</div>
        </div>
        <div class="t_item" v-for="(item, index) in tableData" :key="index">
            <div class="item" v-if="!isRoad">
                <div :class="['number_s', ['one', 'two', 'three'][index]]">
                    {{ index + 1 }}
                </div>
            </div>
            <div class="item" v-else>{{ item.dept || '' }}</div>


            <div :class="['item',isRoad?'item1':'']"  @click="enterCompanyList(item.name)" :title="item.name">{{ item.name }}</div>
            <div class="item">{{ item.value | formatNum}}</div>
        </div>
    </div>
</template>
<script>
export default {
    props: {
        tableHeader: {
            // 表头,例如 ['排名','公司','补录次数']
            type: Array,
            default: () => {
                return []
            }
        },
        tableData: {
            // 表格数据,例如  tableData: [ { name: '忻州公司', value: 10 }]
            type: Array,
            default: () => {
                return []
            }
        },
        isRoad:{
            type:Boolean,
            default:false
        }
    },
    methods:{
        enterCompanyList(name){
            this.$emit('enterList',name)
        }
    }
}
</script>
<style lang="scss" scoped>
.b_table {
    overflow-y: auto;
    background: #ffffff;
    padding: 0 12px;
    font-size: 14px;
    box-sizing: border-box;
    color: #1D2129;

    .t_item {
        height: 40px;
        display: flex;

        .item {
            flex: 1;
            border-bottom: 1px solid #eaeaea;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .item1{
            white-space: nowrap;      /* 防止文本换行 */
            overflow: hidden;         /* 超出部分隐藏 */
            text-overflow: ellipsis;  /* 超出部分显示省略号 */
            justify-content: flex-start;
        }
        .number_s {
            width: 22px;
            height: 22px;
            border-radius: 50%;
            color:#222222;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .one {
            background: #ff0202;
            color: #fff;
        }

        .two {
            background: #ff7302;
            color: #fff;
        }


        .three {
            background: #ffaf02;
            color: #fff;
        }
    }

    .header {
        background: #F2F3F5;
        font-weight: 700;
        .item {
            border: none;
        }
    }
}
</style>