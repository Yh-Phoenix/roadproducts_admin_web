<template>
  <div class="road_security_order_noissuance" v-loading="loading">
    <el-form :model="formInline" ref="formInline" label-width="120px">

      <!-- <el-row>
        <el-form-item label="无需签发原因" prop="patrolNotAddReason" :rules="[
          {
            required: true,
            message: '请选择',
            trigger: 'change',
          },
        ]">
          <el-select multiple v-model="formInline.patrolNotAddReason" clearable placeholder="请选择">
            <el-option v-for="item in userList" :key="item.userId" :label="item.nickName"
              :value="item.userId"></el-option>
          </el-select>
        </el-form-item>
      </el-row> -->

      <el-row>
        <el-form-item label="无需签发原因" prop="patrolNotAddReason" :rules="[
          {
            required: true,
            message: '请填写无需签发原因',
            trigger: 'change',
          },
        ]">

          <el-input type="textarea" :rows="4" placeholder="补充说明" v-model="formInline.patrolNotAddReason" />

        </el-form-item>
      </el-row>

    </el-form>

    <el-row style="margin: 40px auto 20px;width: 80%;display: flex;justify-content: center;align-items: center;">
      <el-button @click="handlerClose">取消</el-button>
      <el-button type="primary" @click="submitForm('formInline')">确认</el-button>
    </el-row>
  </div>
</template>

<script>
import { editOrder } from '../../api/index'

export default {
  props: {
    dataList: {
      type: Object,
      default: () => {
        return {};
      },
    },
    // 关闭页面
    close: {
      type: Function
    }
  },
  watch: {
    dataList: {
      handler(n) {
        this.propList = n;
        // this.init()
      },
      immediate: true
    },
  },
  data() {
    return {
      formInline: {
        // 无需签发默认原因
        patrolNotAddReason:'巡查车已在现场'
      },
      userList: [],

      propList: {},
      loading:false

    };
  },

  mounted() {

  },

  methods: {

    // 重置
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },

    // 关闭弹窗
    handlerClose() {
      this.resetForm('formInline')
      this.$emit('close');
    },

    // 提交
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true

          let params = {
            ...this.formInline,
            orderId: this.propList.orderId,
            patrolCount: -1,
          }
          editOrder(params).then(res => {
            if (res.code == 200) {
              this.$message.success('提交成功')
              this.resetForm('formInline')
              this.$emit('close', true);
            }

          })

          this.loading = false

        }
      })
    }

  },
};
</script>