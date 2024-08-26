<template>
    <div>
        <ParamsCom :hasDelayRescue="false" :handerQuery="queryFn"></ParamsCom>
    </div>
</template>

<script>
import ParamsCom from "./paramsCom"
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