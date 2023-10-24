<template>
  <div class="dept-tree">
    <el-cascader
      v-if="DWList.length > 0"
      ref="cascader"
      :options="DWList"
      @change="handleChange"
      :props="{value:'id'}"
    ></el-cascader>
  </div>
</template>


<script>
import { deptTreeSelect } from "@/api/system/user.js";
export default {
  props:[''],
  data() {
    return {
      DWList: [],
      orgId: "",
    };
  },

  mounted() {
    this.getData();
  },

  methods: {

    handleChange(id) {
      this.orgId = id[id.length - 1];

      this.$emit('changeFn', this.orgId);
    },

    async getData() {
      let { data } = await deptTreeSelect();
      this.DWList = data;
      console.log(this.DWList);
    },
  },
};
</script>