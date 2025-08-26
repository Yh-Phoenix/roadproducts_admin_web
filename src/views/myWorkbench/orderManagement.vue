<template>
    <div class="order_management">
        <el-tabs v-model="activeName" @tab-click="handleClick">
            <el-tab-pane label="调度任务列表" name="OrderList"></el-tab-pane>
            <el-tab-pane label="值班人员通讯录" name="ActiveName"></el-tab-pane>
        </el-tabs>

        <component :is="activeName"></component>
    </div>
</template>

<script>
import OrderList from './components/orderList.vue';
import ActiveName from './components/addressBook.vue'
export default {
    name: 'OrderManagement',
    components: { OrderList, ActiveName },
    data() {
        return {
            activeName: 'OrderList',
        };
    },

    mounted() {

    },

    methods: {
        handleClick(tab, event) {
            this.activeName = tab.name
        }
    },
};
</script>

<style lang="scss" scoped>

.order_management {
    padding: 0 25px;
}

</style>