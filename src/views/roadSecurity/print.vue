<template>
  <div class="print_view" v-loading="loading">
    <component :dataInfo="info" v-if="!loading" :is="compName"></component>
  </div>
</template>

<script>
import { gettReportRoadInfo } from "@/api/roadSecurity/index.js";
const Cgxc = () => import('./printComp/cgxc.vue')
export default {
  components: { Cgxc },
  data() {
    return {
      loading: true,
      compName: 'cgxc',
      info: {},
      patrolTypeDescList: [],
      processInfo: {
        userName: '',
        processTime: ''
      }
    };
  },

  mounted() {
    this.getData()
  },

  methods: {
    async getData() {
      this.loading = true
      const id = this.$route.query.id;
      if (!id) return;
      const res = await gettReportRoadInfo(id);

      if (res.code == 200) {

        // this.info = { ...res.data, ...res.data.childList[0] };
        res.data.nodeList = res.data.childList[0]?.nodeList
        res.data.weatherName = res.data.childList[0]?.weatherName
        this.info = res.data;

        this.info?.nodeList?.map((t) => {
          this.patrolTypeDescList[t.patrolType] = t.patrolTypeDesc;
        });

        this.info?.processList?.map(t => {
          if (t.processStatus == '审核通过') {
            this.processInfo.userName = t.userName
            this.processInfo.processTime = t.processTime
          }
        })

        this.loading = false

      }
    },
  },
};
</script>


<style lang="scss" scoped>
.print_view {
  padding: 15px;
  min-height: 100vh;
  background-color: #ecf0f4;
}
</style>