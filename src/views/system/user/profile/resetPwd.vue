<template>
  <el-form ref="form" :model="user" :rules="rules" label-width="80px">
    <el-form-item label="旧密码" prop="oldPassword">
      <el-input v-model="user.oldPassword" placeholder="请输入旧密码" type="password" show-password />
    </el-form-item>
    <el-form-item label="新密码" prop="newPassword">
      <el-input v-model="user.newPassword" placeholder="请输入新密码" type="password" show-password />
    </el-form-item>
    <el-form-item label="确认密码" prop="confirmPassword">
      <el-input v-model="user.confirmPassword" placeholder="请确认新密码" type="password" show-password />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" size="mini" @click="submit">保存</el-button>
      <el-button type="danger" size="mini" @click="close">关闭</el-button>
    </el-form-item>
  </el-form>
</template>

<script>
import { updateUserPwd } from "@/api/system/user";
import { getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
export default {
  data() {
    const equalToPassword = (rule, value, callback) => {
      if (this.user.newPassword !== value) {
        callback(new Error("两次输入的密码不一致"));
      } else {
        callback();
      }
    };
    return {
      user: {
        oldPassword: undefined,
        newPassword: undefined,
        confirmPassword: undefined
      },
      // 表单校验/^\S*(?=\S{6,})(?=\S*\d)(?=\S*[A-Z])(?=\S*[a-z])(?=\S*[!@#$%^&*? ])\S*$/
      rules: {
        oldPassword: [
          { required: true, message: "旧密码不能为空", trigger: "blur" }
        ],
        newPassword: [
          // { required: true, message: "密码包括字母大小写（区分大小写）、数字、符号，最少12位数！", trigger: "blur" },
          // { min: 12, max: 20, message: "长度在 12 到 20 个字符", trigger: "blur" },
          {
            required: true,
            pattern: sessionStorage.getItem('passwordComplexity') || /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{12,}$/,
            message: (() => {
              try {
                const complexity = String(sessionStorage.getItem('passwordComplexity'));
                // 切割出最小位数 如: {12}
                const minLengthMatch = complexity.match(/\{(\d+),\}/)[1];
                return `密码包括字母大小写（区分大小写）、数字、符号，最少 ${minLengthMatch || 12} 位数！`;
              } catch (e) {
                // 如果发生错误，则回退到默认值 12
                return `密码包括字母大小写（区分大小写）、数字、符号，最少 12 位数！`;
              }
            })(),
            trigger: 'blur'
          }
        ],
        confirmPassword: [
          { required: true, message: "确认密码不能为空", trigger: "blur" },
          { required: true, validator: equalToPassword, trigger: "blur" }
        ]
      }
    };
  },
  methods: {
    submit() {
      // this.$router.push({path:'/login'})
      // Cookies.remove("password");



      this.$refs["form"].validate(valid => {
        if (valid) {
          getPublicKey().then(res => {
            const encryptor = new JSEncrypt();
            encryptor.setPublicKey(res.data); // 设置公钥
            console.log(this.user);
            let oldPassword = encryptor.encrypt(this.user.oldPassword);
            let newPassword = encryptor.encrypt(this.user.newPassword);
            updateUserPwd(oldPassword, newPassword).then(response => {
              this.$modal.msgSuccess("修改成功");
              this.$store.dispatch("LogOut").then(() => {
                location.href = "/index";
              });
            });
          })


        }
      });
    },
    close() {
      this.$tab.closePage();
    }
  },

};
</script>
