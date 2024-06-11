<template>
  <div class="print_view" v-loading="loading">
    <component v-if="!loading" :is="compName"></component>
  </div>
</template>

<script>
const Cgxc = () => import('./printComp/cgxc.vue')
export default {
  components: { Cgxc },
  data() {
    return {
      loading: true,
      compName: 'cgxc'
    };
  },

  mounted() {
       this.loading = false
  },

  methods: {

  },
};
</script>


<style lang="scss" scoped>

.print_view {
  padding: 15px;
}

</style>