<template>
  <div class="pcxy_comp">
    <el-form :model="ruleForm" :rules="rules" label-width="120px" ref="ruleForm">
    </el-form>

    <section style="display: flex; justify-content: center; padding: 25px 0">
      <el-button @click="$emit('close')">关闭</el-button>
      <el-button type="primary" @click="submitForm('ruleForm')">确定</el-button>
    </section>
  </div>
</template>

<script>
import { docDetails, saveDoc } from "@/api/compensation/fileUpload.js";

export default {
  props: {
    close: {
      type: Function,
      require: true
    },
    show: {
      type: Boolean
    }
  },

  watch: {
    show: {
      handler(newVal, oldVal) {
        if (!newVal) {
          // 如果关闭弹窗就重置绑定表单数据
          this.ruleForm = {}
          return
        }

        !this.loading && this.getData()
      },
      deep: true,
    },
  },

  data() {
    return {
      ruleForm: {

      },
      rules: {},
      loading:true,
    };
  },

  mounted() {

  },

  methods: {

    submitForm() { },

    async getData() {
      this.loading = true
      await docDetails({
        businessId: this.$route.query.id,
        docCode: "new_pcxy",
      }).then((res) => {
        let newObj = {
          inners: []
        }
        this.ruleForm = res.data.pcxy || newObj;
      })
    }
  },
};
</script>

<style lang="scss" scoped>
.pcxy_comp {}
</style>