<template>
  <div>
    tzs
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
      ruleForm: {},
      loading: true
    };
  },

  mounted() {

  },

  methods: {
    async getData() {
      this.loading = true
      await docDetails({
        businessId: this.$route.query.id,
        docCode: "new_tzs",
      }).then((res) => { 

        

      })
    }

  },
};
</script>

<style lang="scss" scoped></style>