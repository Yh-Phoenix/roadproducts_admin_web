<template>
    <div class="b_table">
        <div class="t_item header">
            <div class="item" v-for="(item, index) in tableHeader" :key="index">{{ item }}</div>
        </div>
        <div class="t_item" v-for="(item, index) in tableData" :key="index">
            <div class="item">
                <div :class="['number_s', index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">
                    {{ index + 1 }}
                </div>
            </div>
            <div class="item" @click="enterCompanyList(item.name)">{{ item.name }}</div>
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