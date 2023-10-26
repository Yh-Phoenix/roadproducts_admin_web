<template>
  <div class="dept-tree">
    <el-cascader
      ref="cascader"
      :options="DWList"
      @change="handleChange"
      :props="{ value: 'id' }"
      :key="cascaderKey"
      @focus="setOrgIsNull"
    ></el-cascader>
  </div>
</template>


<script>
// 部门联级下拉框组件  需要传公司id获取部门列表
import {getDepartmentList } from "@/api/common.js";

export default {
  props: ["cascaderKey",'propsId'],
  watch: {
    propsId: {
      handler(newName, oldName) {
        this.key = 0;
        this.DWList = []
        if (!newName) {
          return
        }
        this.getData(newName)
      },
    },
    cascaderKey(newName, oldName) {
      this.key = newName;
    },
  },
  data() {
    return {
      DWList: [],
      orgId: "",
      key: 0,
    };
  },

  mounted() {
    // this.getData();
  },

  methods: {

    setOrgIsNull(e) {
      if (!this.propsId) {
        this.$message({
          message: "请选择单位!",
          type: "warning",
        });
        return;
      }
    },

    handleChange(id) {
      this.orgId = id[id.length - 1];
      this.$emit("changeFn", this.orgId);
    },

    async getData(e) {
      let { data } = await getDepartmentList(e);
      this.DWList = data;
      // console.log(this.DWList);
    },
  },
};
</script>