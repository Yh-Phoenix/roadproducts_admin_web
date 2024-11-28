<template>
    <div class="push_message_list">
        <appealList></appealList>
    </div>
</template>

<script>
import appealList from '@/components/PushMessage/appeal/appealList'
export default {
    watch: {
    },
    components: { appealList },

    computed: {

    },

    data() {
        return {
        };
    },

    mounted() {

    },

    methods: {
    },
};
</script>

<style>
.push_message_notify_list.el-notification {
    padding: 0;
    border-radius: 0;
    width: 400px;
    margin-bottom: 25px;
    /* background-color: rgba(255,255,255, 0.1); */
    /* max-height: 70vh; */
    /* overflow: auto; */

}

.push_message_notify_list.el-notification .el-notification__group {
    margin: 0;
}

.push_message_notify_list.el-notification .el-notification__group .el-notification__content {
    margin: 0;
    background-color: rgba(255,255,255, 0.1);

}
</style>

<style lang="scss" scoped>
.push_message_list {
    display: flex;
    flex-direction: column;
    // justify-content: flex-end;
    width: 100%;
    max-height: 45vh;
    overflow-y: auto;
    overflow-x: hidden;

    .push-message {
        background-color: #fff;
        margin-top: 10px;

        &:first-child {
            margin-top: 0;
        }
    }

}
</style>