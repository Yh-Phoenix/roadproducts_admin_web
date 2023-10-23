<template>
  <div class="dept-tree" v-show="DWList">
    <el-cascader
      ref="cascader"
      :options="DWList"
      @change="handleChange"
    ></el-cascader>
  </div>
</template>


<script>
import {deptTreeSelect} from "@/api/system/user.js"
export default {

    data() {
        return {
            DWList: {},
        };
    },

    mounted() {
        this.getData()
    },
    
  methods: {

    handleChange(id){
      console.log(id);
      this.formInline.orgId = id[id.length-1]
    },

    async getData() {
      let  data  = await deptTreeSelect({type:1});
      this.DWList = data
    },
  },
};
</script>