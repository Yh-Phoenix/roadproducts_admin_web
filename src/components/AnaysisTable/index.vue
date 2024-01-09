<template>
    <div class="b_table">
        <div class="t_item header">
            <div class="item" v-for="(item, index) in tableHeader" :key="index">{{ item }}</div>
        </div>
        <div class="t_item" v-for="(item, index) in tableData" :key="index">
            <div class="item">
                <div :class="[
                    index + 1 == 1
                        ? 'one'
                        : index + 1 == 2
                            ? 'two'
                            : index + 1 == 3
                                ? 'three'
                                : '',
                ]">
                    {{ index + 1 }}
                </div>
            </div>
            <div class="item">{{ item.name }}</div>
            <div class="item">{{ item.value }}</div>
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

        .one {
            width: 22px;
            height: 22px;
            background: #ff0202;
            border-radius: 50%;
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .two {
            width: 22px;
            height: 22px;
            background: #ff7302;
            color: #fff;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .three {
            width: 22px;
            height: 22px;
            background: #ffaf02;
            border-radius: 50%;
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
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