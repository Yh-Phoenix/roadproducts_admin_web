<template>
  <div class="navbar">

    <hamburger id="hamburger-container" :is-active="sidebar.opened" class="hamburger-container"
      @toggleClick="toggleSideBar" />

    <breadcrumb id="breadcrumb-container" class="breadcrumb-container" v-if="!topNav" />
    <top-nav id="topmenu-container" class="topmenu-container" v-if="topNav" />
    <div class="flow">

      <div class="r_m_message" @click="openBusiness" v-hasPermi="['business:btn']">
        <img src="../../assets/images/flow/business.png" alt="" style="width: 23px; height: 23px;">
        <div class="r_m_name">业务中台</div>
      </div>

      <div class="r_m_message" @click="openBusiness" v-if="isLargeScreenUser">
        <img src="../../assets/images/flow/business.png" alt="" style="width: 23px; height: 23px;">
        <div class="r_m_name">业务中台</div>
      </div>

      <div class="r_m_message" @click="openFlow">
        <img src="../../assets/images/flow/flow.png" alt="" style="width: 23px; height: 23px;">
        <div class="r_m_name">流程图</div>
      </div>
      <div class="r_m_message">
        <!-- <el-badge v-if="messageNoticeNum != 0" class="my-badge item" :value="messageNoticeNum" :max="99">
          <i style="color:#fff" @click="toAllMessage" class="el-icon-message-solid "></i>
        </el-badge> -->
        <span class='r_n_value' v-if="messageNoticeNum > 0">{{ messageNoticeNum }}</span>
        <i style="color:#fff" @click="toAllMessage" class="el-icon-message-solid "></i>
        <div class="r_m_name">消息</div>
      </div>
    </div>
    <div class="login-person" v-if="onlineNumber" @click="toOnline" style="cursor: pointer;">
      <p class="people-p">在线人数:{{ onlineNumber | formatNum }}</p>
      <!-- <P class="people-p num-p">
        <img src="@/assets/text.png" style="margin-right:10px;">
        总登录次数: {{ loginNumber | formatNum }}</P> -->
    </div>

    <div class="right-menu">


      <template v-if="device !== 'mobile'">
        <!-- <search id="header-search" class="right-menu-item" /> -->

        <!-- <el-tooltip content="源码地址" effect="dark" placement="bottom">
          <ruo-yi-git id="ruoyi-git" class="right-menu-item hover-effect" />
        </el-tooltip>

        <el-tooltip content="文档地址" effect="dark" placement="bottom">
          <ruo-yi-doc id="ruoyi-doc" class="right-menu-item hover-effect" />
        </el-tooltip> -->

        <screenfull id="screenfull" class="right-menu-item hover-effect" />

        <!-- <el-tooltip content="布局大小" effect="dark" placement="bottom">
          <size-select id="size-select" class="right-menu-item hover-effect" />
        </el-tooltip> -->
      </template>

      <el-dropdown class="avatar-container right-menu-item hover-effect" trigger="click">
        <div class="avatar-wrapper">
          <!-- <img :src="avatar" class="user-avatar" /> -->
          <span class="right-name">{{ userInfo.nickName }}</span>
          <i style="color:#fff" class="el-icon-caret-bottom" />
        </div>
        <el-dropdown-menu slot="dropdown">
          <router-link to="/user/profile">
            <el-dropdown-item>个人中心</el-dropdown-item>
          </router-link>
          <el-dropdown-item @click.native="setting = true">
            <span>布局设置</span>
          </el-dropdown-item>
          <el-dropdown-item divided @click.native="logout">
            <span>退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
    <!-- 流程图 -->
    <el-dialog title="业务流程图" :visible.sync="dialogVisible" width="70%" class="custom-dialog" :before-close="handleClose">
      <el-radio-group v-model="tabPosition" style="margin-bottom: 30px;">
        <!-- <el-radio-button label="glff">管理办法</el-radio-button> -->
        <el-radio-button label="dd">调度任务</el-radio-button>
        <el-radio-button label="lw">路网巡查</el-radio-button>
        <el-radio-button label="qz">清障救援</el-radio-button>
        <el-radio-button label="pbc">路产赔补偿</el-radio-button>
        <el-radio-button label="sg">涉路施工</el-radio-button>
        <!-- <el-radio-button label="yg">阳光救援</el-radio-button> -->
      </el-radio-group>
      <!-- <div class='dialogDiv' v-show="tabPosition == 'glff'"><img src="../../assets/images/flow/glff.png" alt=""
          style="width: 100%; object-fit: cover;"></div> -->
          <div class='dialogDiv' v-show="tabPosition == 'dd'"><img src="../../assets/images/flow/new_dd.jpg" alt=""
            style="width: 100%; object-fit: cover;"></div>
      <div class='dialogDiv' v-show="tabPosition == 'qz'"><img src="../../assets/images/flow/new_qz.jpg" alt=""
          style="width: 100%; object-fit: cover;"></div>
      <div class='dialogDiv' v-show="tabPosition == 'lw'"><img src="@/assets/images/flow/new_xc.jpg" alt=""
          style="width: 100%; object-fit: cover;"></div>
      <div class='dialogDiv' v-show="tabPosition == 'pbc'"><img src="@/assets/images/flow/new_lp.jpg" alt=""
          style="width: 100%; object-fit: cover;"></div>
      <div class='dialogDiv' v-show="tabPosition == 'sg'"><img src="@/assets/images/flow/new_sg.png" alt=""
          style="width: 100%; object-fit: cover; "></div>
      <!-- <div class='dialogDiv' v-show="tabPosition == 'yg'"><img src="@/assets/images/flow/ygjj.jpg" alt=""
          style="width: 100%; object-fit: cover;"></div> -->
    </el-dialog>
  </div>
</template>

<script>
import { mapGetters, mapMutations, mapState } from "vuex";
import Breadcrumb from "@/components/Breadcrumb";
import TopNav from "@/components/TopNav";
import Hamburger from "@/components/Hamburger";
import Screenfull from "@/components/Screenfull";
import SizeSelect from "@/components/SizeSelect";
import Search from "@/components/HeaderSearch";
import RuoYiGit from "@/components/RuoYi/Git";
import RuoYiDoc from "@/components/RuoYi/Doc";
import { getMessageNoticeNum } from "@/api/common.js";
import { onlineAndLoginNumber } from '@/api/home.js'

export default {
  data() {
    return {
      tabPosition: 'dd',
      dialogVisible: false,
      // messageNoticeNum: '',
      timer: null,
      // onlineNumber: null,
      loginNumber: null,
      isLargeScreenUser:false,
    };
  },
  watch: {
    isPushMessage(n) {
      if (n) {
        this.notificationFn()
      }
    }
  },
  components: {
    Breadcrumb,
    TopNav,
    Hamburger,
    Screenfull,
    SizeSelect,
    Search,
    RuoYiGit,
    RuoYiDoc,
  },
  computed: {
    ...mapGetters(["sidebar", "avatar", "device", "userInfo"]),
    ...mapState(['messageNoticeNum', 'isPushMessage']),
    // 在线人数
    ...mapState('settings', {
      onlineNumber: state => state.onlineNumber
    }),
    setting: {
      get() {
        return this.$store.state.settings.showSettings;
      },
      set(val) {
        this.$store.dispatch("settings/changeSetting", {
          key: "showSettings",
          value: val,
        });
      },
    },
    topNav: {
      get() {
        return this.$store.state.settings.topNav;
      },
    },
  },

  mounted() {

    
    // 判断是否是大屏演示账号
    if (this.$store.state.user.userInfo.userId==5826||this.$store.state.user.userInfo.nickName=='大屏演示'||this.$store.state.user.userInfo.userName=='大屏演示') {
      this.isLargeScreenUser = true
    }

    this.pollingGetNum()
    getMessageNoticeNum({ businessType: 'NEW_FILE,XT' }).then(({ data }) => {
      this.modifyMessageNoticeNum(data)
    })
    onlineAndLoginNumber().then(res => {
      // this.onlineNumber = res.data.onlineNumber
      this.loginNumber = res.data.loginNumber
      this.$store.commit('settings/setOnlineNumber',res.data.onlineNumber)
    })
  },


  methods: {
    ...mapMutations(['modifyMessageNoticeNum']),
    handleClose() {
      this.tabPosition = 'glff'
      this.dialogVisible = false
    },
    openFlow() {
      this.dialogVisible = !this.dialogVisible
    },
    openBusiness() {
      window.location.href = 'http://211.142.13.49:8099/indexumw/#/userindexpage'
      // window.location.href = 'http://tunnelmid.natapp1.cc/indexumw/#/home'
    },
    toOnline() {
      let isEnter = false
      this.$store.state.permission.routes.map((item) => {
        if (item.children && item.children.length > 0) {
          item.children.map((item1) => {
            if (item1.path == '/online') isEnter = true
          })
        }
      })
      if (!isEnter) {
        return
      } else {
        this.$router.push('/online')
      }
    },
    notificationFn() {
      const h = this.$createElement
      this.notifyInstance = this.$notify({
        title: '数据处理进度',
        duration: 0,
        dangerouslyUseHTMLString: true,
        message: h('pushMessage', { // 使用自定义组件
          ref: 'pushMessage',
          props: {
            // progress: this.progress,
            // ...this.hiveData,
          },
        }),
      })
    },

    // 轮询获取未读消息
    pollingGetNum() {
      if (!this.timer) {
        this.timer = setInterval(() => {
          getMessageNoticeNum({ businessType: 'NEW_FILE,XT' }).then(({ data }) => {
            // this.messageNoticeNum = data
            this.modifyMessageNoticeNum(data)

          })
        }, 3600000) //1小时更一次
      }
    },

    toAllMessage() {
      this.$router.push({
        path: "/allMessage/allMessage",
      })
    },
    toggleSideBar() {
      this.$store.dispatch("app/toggleSideBar");
    },
    async logout() {
      this.$confirm("确定注销并退出系统吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          window.pushMessageWebSocket && window.pushMessageWebSocket.onclose()
          window.pushMessageWebSocket = undefined
          this.$store.dispatch("LogOut").then(() => {
            // location.href = "/index";
            this.$router.push('/login')
          });
        })
        .catch(() => { });
    },
  },
};
</script>

<style lang="scss" scoped>
.my-badge {
  position: relative;
  top: -17px;
  right: 24px;
  width: 30px;
  height: 30px;

  i {
    width: 30px;
    height: 30px;
  }
}

.el-icon-message-solid {
  height: 75%;
  font-size: 23px;
  vertical-align: text-bottom;
  // margin-right: 10px;
  position: relative;
}

.el-icon-message-solid::after {
  // content: "";
  position: absolute;
  top: -10px;
  right: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  // background-color: red;
}

.navbar {
  // display:flex;
  // justify-content:space-between;
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  background-image: url('../../../src/assets/images/headbg3.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;

  .flow {
    height: 50px;
    position: absolute;
    display: flex;
    padding: 4px;
    box-sizing: border-box;
    left: 77%;

    .r_m_message {
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-right: 20px;
      position: relative;

      .r_m_name {
        font-size: 14px;
        color: #fff;
        font-weight: 700;
      }

      .r_n_value {
        position: absolute;
        border-radius: 50%;
        top: -2px;
        z-index: 999;
        right: -6px;
        background-color: red;
        padding: 0px 4px;
        color: #fff;
        font-size: 12px;
      }
    }
  }

  .login-person {
    display: flex;
    position: absolute;
    top: 50%;
    left: 72%;
    transform: translate(-50%, -50%);

    .people-p {
      margin: 0 52px 0 0;
      font-size: 14px;
      font-weight: 400;
      color: #FFFFFF;

      &::before {
        content: "";
        width: 8px;
        height: 8px;
        background: #1AB74A;
        opacity: 1;
        position: absolute;
        left: -20px;
        top: 24%;
        border-radius: 50%;
      }
    }

    .num-p {
      display: flex;
      align-items: center;
    }
  }

  .hamburger-container {
    line-height: 46px;
    height: 100%;
    float: left;
    cursor: pointer;
    transition: background 0.3s;
    -webkit-tap-highlight-color: transparent;

    &:hover {
      background: rgba(0, 0, 0, 0.025);
    }
  }

  .breadcrumb-container {
    float: left;
  }

  .topmenu-container {
    position: absolute;
    left: 50px;
  }

  .errLog-container {
    display: inline-block;
    vertical-align: top;
  }

  .right-menu {
    float: right;
    height: 100%;
    line-height: 50px;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }

    .right-name {
      display: inline-block;
      // height: 100%;
      vertical-align: text-bottom;
      color: #fff;
      font-size: 14px;
    }

    .avatar-container {
      margin-right: 30px;
      position: relative;

      .avatar-wrapper {
        // margin-top: 5px;
        position: relative;

        .user-avatar {
          cursor: pointer;
          width: 40px;
          height: 40px;
          border-radius: 10px;
        }

        .el-icon-caret-bottom {
          cursor: pointer;
          position: absolute;
          right: -20px;
          top: 25px;
          font-size: 12px;
        }
      }
    }
  }

}

.dialogDiv {
  height: 600px;
  overflow-y: scroll;
}
</style>
<style>
.custom-dialog .el-dialog__header {
  border-bottom: 1px solid #ebeef5;
  /* 设置底部边框样式 */
}
</style>
