<template>
  <div class="item-card">
    <div class="card" v-for="(t,i) in list" :key="i">
      <p>{{ t.val||0 }}</p>
      <p>{{ t.label }}</p>
    </div>
  </div>
</template>

<script>
import { getStat } from "@/api/monitor/logininfor";

export default {
  props: {
    // [{label:'',val:''}]
    list:{
        type:Array,
    }
  },
  data() {
    return {
      params: {},
    };
  },

//   mounted() {
//     console.log(this.list);
//   },

//   methods: {
//     async getData() {
//       let { data } = getStat(params);
//       console.log(data);
//     },
//   },
};
</script>


<style lang="scss" scoped>
.item-card {
  display: flex;
  justify-content: space-around;
  margin-bottom: 15px;
  background-color: #fff;
  padding: 15px 0;

  .card {
    width: 15%;
    background-color: #fff;
    padding: 15px;
    text-align: center;
    border: 1px solid #ccc;
  }
}
</style>