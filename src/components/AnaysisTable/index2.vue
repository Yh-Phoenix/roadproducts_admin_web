<template>
    <div class="b_table">
        <div class="t_item header">
            <div class="item" v-for="(item, index) in tableHeader" :key="index">{{ item }}</div>
        </div>
        <div class="t_item" v-for="(item, index) in tableData" :key="index">
            <div class="item">
                <div id="home_num_font" :class="['number_s', index + 1 == 1 ? 'one' : index + 1 == 2 ? 'two' : index + 1 == 3 ? 'three' : '']">
                    {{ index + 1 >= 10 ? index + 1 : '0' + (index + 1) }}
                </div>
            </div>
            <div class="item">{{ item.name }}</div>
            <div class="item"> <span class="item_num" id="home_num_font">{{ item.value | formatNum }}</span> </div>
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
    // background: #ffffff;
    padding: 0 12px;
    font-size: 14px;
    box-sizing: border-box;
    color: #fff;

    #home_num_font {
        font-family: 'home_num_font'; //引入字体
    }


    .t_item {
        height: 40px;
        display: flex;

        .item {
            flex: 1;
            border-bottom: 1px solid #033c6c;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #a9b0b9;

            &:nth-child(1) {
                color: #fff;
            }

            .item_num {
                font-size: 18px;
                margin-right: 3px;
                color: #fff;
                font-weight: bold;

            }
        }

        .number_s {
            width: 22px;
            height: 22px;
            // border-radius: 50%;
            // color: #222222;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: 600;
            padding: 0 20px;
            box-sizing: border-box;
            background-size: 100% 100%;
            background-repeat: no-repeat;
            background-image: url('../../assets/images/v1.6_home/04.png');

        }

        .one {
            // background: #ff0202;
            color: #fff;
            background-image: url('../../assets/images/v1.6_home/01.png');

        }

        .two {
            // background: #ff7302;
            color: #fff;
            background-image: url('../../assets/images/v1.6_home/02.png');

        }


        .three {
            // background: #ffaf02;
            color: #fff;
            background-image: url('../../assets/images/v1.6_home/03.png');

        }
    }

    .t_item.header {
        // background: #F2F3F5;
        color: #fff;
        border: 1px solid #1371d6;
        background-color: #023dab;

        .item {
            color: #fff;
            border: none;
        }
    }
}
</style>