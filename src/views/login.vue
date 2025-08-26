<template>
  <div class="login">
    <div class="login_title">
      <div class="login_logo">
        <img class="login_logo" src="@/assets/images/logo.png" alt=""  v-if="env === 'production'"/>
      </div>
      <div class="title">
        <span class="top">{{ title }}</span>
        <span class="bottom" v-if="env === 'production'">Shanxi Expressway Production Protection System</span>
      </div>
    </div>
    <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form"> 
      <h3 class="title1">用户登录</h3>
      <el-form-item prop="username">
        <el-input v-model="loginForm.username" type="text" auto-complete="off" placeholder="账号">
          <svg-icon slot="prefix" icon-class="user" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input v-model="loginForm.password" type="password" auto-complete="off" placeholder="密码"
          @keyup.enter.native="handleLogin" >
          <svg-icon slot="prefix" icon-class="password" class="el-input__icon input-icon" />
        </el-input>
      </el-form-item>

      <el-form-item prop="code" v-if="captchaEnabled">
        <el-input v-model="loginForm.code" auto-complete="off" placeholder="验证码" style="width: 63%"
          @keyup.enter.native="handleLogin">
          <svg-icon slot="prefix" icon-class="validCode" class="el-input__icon input-icon" />
        </el-input>
        <div class="login-code">
          <img :src="codeUrl" @click="getCode" class="login-code-img" />
        </div>
      </el-form-item>


      <!-- <el-checkbox v-model="loginForm.rememberMe" style="margin: 0px 0px 25px 0px">记住密码</el-checkbox> -->
      <el-form-item style="width: 100%">
        <el-button :loading="loading" @keyup.enter="handleLogin" size="medium" type="primary" style="width: 100%"
          @click.native.prevent="handleLogin">
          <span v-if="!loading">登 录</span>
          <span v-else>登 录 中...</span>
        </el-button>
        <div style="float: right" v-if="register">
          <router-link class="link-type" :to="'/register'">立即注册</router-link>
        </div>
      </el-form-item>
    </el-form>
    <!--  底部  -->
    <!-- <div class="el-login-footer">
      <span>Copyright@2023 山西高速 All Rights Reserved.</span>
    </div> -->
  </div>
</template>

<script>
import { getCodeImg, getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
import Cookies from "js-cookie";
import { encrypt, decrypt } from "@/utils/jsencrypt";
import { mapMutations } from "vuex";
import { reqMessageNoticeList } from '@/api/common'
import { checkPassword } from '@/api/system/user'

export default {
  name: "Login",
  data() {
    return {
      env:process.env.NODE_ENV,
      title:process.env.VUE_APP_TITLE,
      codeUrl: "",
      loginForm: {
        username: "",
        password: "",
        rememberMe: false,
        code: "",
        uuid: "",
      },
      loginRules: {
        username: [
          { required: true, trigger: "blur", message: "请输入您的账号" },
        ],
        password: [
          { required: true, trigger: "blur", message: "请输入您的密码" },
        ],
        code: [{ required: true, trigger: "change", message: "请输入验证码" }],
      },
      loading: false,
      // 验证码开关
      captchaEnabled: true,
      // 注册开关
      register: false,
      redirect: undefined,
    };
  },
  watch: {
    $route: {
      handler: function (route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true,
    },
  },
  created() {
    this.getCode();
    this.getCookie();
    
  },
  methods: {
    ...mapMutations(['setPushMessageList', 'changeIsShowMessageList']),

    // 获取当前未读消息 
    async getUnreadMessages() {
      // 先清空
      this.setPushMessageList([])

      let data = await reqMessageNoticeList({
        pageNum: 1,
        pageSize: 1000,
        isRead: 0,
        // businessType: 'NEW_FILE'
        queryType: 1
      })

      // console.log(data.rows);
      data.rows.map(t => {
        t.type = 1
      })

      this.setPushMessageList(data.rows)
      // 有数据就打开弹窗
      if (data.rows.length > 0) {
        this.changeIsShowMessageList(true)
      }
    },

    getCode() {
      getCodeImg().then((res) => {
        this.captchaEnabled = res.captchaEnabled === undefined ? true : res.data.captchaEnabled;
        if (this.captchaEnabled) {
          this.codeUrl = "data:image/gif;base64," + res.data.img;
          this.loginForm.uuid = res.data.uuid;
        }
      });
    },
    getCookie() {
      const username = Cookies.get("username");
      const password = Cookies.get("password");
      const rememberMe = Cookies.get("rememberMe");
      const rememberPassword = Cookies.get("rememberPassword");

      this.loginForm = {
        username: username === undefined ? this.loginForm.username : username,
        password:
          password === undefined ? this.loginForm.password : rememberPassword,
        rememberMe: rememberMe === undefined ? false : Boolean(rememberMe),
      };
    },
    handleLogin() {
      this.$refs.loginForm.validate(async (valid) => {
        if (valid) {
          this.loading = true;
          // 暂时去掉记住账号密码
          if (this.loginForm.rememberMe && false) {
            Cookies.set("username", this.loginForm.username, { expires: 120 });
            // 点记住密码存储 密码
            Cookies.set("rememberPassword", this.loginForm.password, { expires: 120, });
            Cookies.set("password", encrypt(this.loginForm.password), { expires: 120 });
            Cookies.set("rememberMe", this.loginForm.rememberMe, {
              expires: 120,
            });
          } else {
            Cookies.remove("username");
            Cookies.remove("password");
            Cookies.remove("rememberMe");
            Cookies.remove("rememberPassword");
          }
          const res = await getPublicKey();
          const encryptor = new JSEncrypt();
          encryptor.setPublicKey(res.data); // 设置公钥
          let encryptPwd = encryptor.encrypt(this.loginForm.password);
          // console.log(encryptPwd)
          // console.log(decrypt(encryptPwd))
          this.$store
            .dispatch("Login", { ...this.loginForm, password: encryptPwd })
            .then(() => {
              let reg =
                /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[\x21-\x2f\x3a-\x40\x5b-\x60\x7B-\x7F])[\da-zA-Z\x21-\x2f\x3a-\x40\x5b-\x60\x7B-\x7F]{8,}$/;

              // 验证密码复杂度
              if (!reg.test(this.loginForm.password)) {
                this.$alert(
                  "当前登录密码过于简单，请先去修改密码！",
                  "系统提示",
                  {
                    confirmButtonText: "确定",
                    type: "warning",
                  }
                ).then((res) => {
                  this.$router.push({ path: "/setpassword" });
                });
                return;
              }
              // 验证是否要强制修改密码(三个月强制修改一次)
              new Promise((resolve, reject) => {

                checkPassword().then(res => {
                  // 返回的res.data   false:跳到修改密码页面 , true：跳到主页
                  if (res.data) {
                    this.$router.push({ path: this.redirect || "/" }).catch(() => { });
                    this.getUnreadMessages()
                    localStorage.clear('passwordNotModified')


                    if (!sessionStorage.getItem('webSocketUrl')) {
                      this.getConfigKey("sys.websocket.url").then(response => {
                        sessionStorage.setItem('webSocketUrl', response.data || '')
                        window.reconnectionNum = 0
                        // 初始化推送消息websocket
                        if (!window.isInitWebSocket) {//判断是否已经初始化了
                          window.isInitWebSocket = true
                          this.$initWebSocket()
                        } else {
                          window.isInitWebSocket = undefined
                        }
                      });
                    }



                  } else {
                    localStorage.setItem('passwordNotModified', true)
                    this.$message.warning('3个月未修改密码，为保障账号的安全，请前往更新！')
                    this.$router.replace({ path: "/setpassword" });
                  }
                })


              })


            })
            .catch(() => {
              this.loading = false;
              if (this.captchaEnabled) {
                this.getCode();
              }
            });
        }
      });
    },
  },
};
</script>

<style rel="stylesheet/scss" lang="scss">
.login {
  display: flex;
  justify-content: center;
  // align-items: center;
  height: 100%;
  background-image: url("../assets/images/login-background3.png");
  background-size: cover;

  .login_title {
    position: fixed;
    top: 10%;
    display: flex;
    align-items: center;

    .login_logo {
      width: 80px;
      height: 80px;
      object-fit: cover;
    }

    .title {
      margin-left: 20px;
      font-family: Microsoft YaHei;
      font-weight: 400;
      color: #fff;
      font-size: 21px;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      text-align: center;

      .top {
        font-size: 41px;
        letter-spacing: 4px;
      }
    }
  }
}

.title1 {
  margin: 0px auto 30px auto;
}

.login-form {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 6px;
  background: #ffffff;
  width: 400px;
  padding: 25px 25px 5px 25px;

  .el-input {
    height: 38px;

    input {
      height: 38px;
    }
  }

  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 2px;
  }
}

.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}

.login-code {
  width: 33%;
  height: 38px;
  float: right;

  img {
    cursor: pointer;
    vertical-align: middle;
  }
}

.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial;
  font-size: 12px;
  letter-spacing: 1px;
}

.login-code-img {
  height: 38px;
}
</style>
