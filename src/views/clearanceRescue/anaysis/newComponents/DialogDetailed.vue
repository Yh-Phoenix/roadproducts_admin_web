<template>
    <div>
        <ParamsCom :handerQuery="queryFn"></ParamsCom>
    </div>
</template>

<script>
import ParamsCom from "./ParamsCom"
export default {
    components: { ParamsCom },
    data() {
        return {

        };
    },

    mounted() {

    },

    methods: {
        queryFn(){},
    },
};
</script>