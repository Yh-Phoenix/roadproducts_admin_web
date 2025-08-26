import router from './router'
import store from './store'
import { Message } from 'element-ui'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { getToken } from '@/utils/auth'
import { isRelogin } from '@/utils/request'
import {authLogin} from '@/api/login'
import { setToken } from '@/utils/auth'
// 自动登录方法
import { login } from '@/utils/login'

NProgress.configure({ showSpinner: false })

const whiteList = ['/login', '/register']

router.beforeEach((to, from, next) => {
  NProgress.start()

  if (to.query.isLogin) {
    // 加个判断 是否之前已经登录过账号  如果有就清空token 退出登录
    document.cookie = "Admin-Token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  }

  if (getToken()) {
    to.meta.title && store.dispatch('settings/setTitle', to.meta.title)
    /* has token*/
    if (to.path === '/login') {
      next({ path: '/' })
      NProgress.done()
    } else {
      if (store.getters.roles.length === 0) {
        isRelogin.show = true
        // 判断当前用户是否已拉取完user_info信息
        store.dispatch('GetInfo').then(() => {
          isRelogin.show = false
          store.dispatch('GenerateRoutes').then(accessRoutes => {
            // 根据roles权限生成可访问的路由表
            router.addRoutes(accessRoutes) // 动态添加可访问路由表
            next({ ...to, replace: true }) // hack方法 确保addRoutes已完成
          })
        }).catch(err => {
          store.dispatch('LogOut').then(() => {
            Message.error(err)
            next({ path: '/' })
          })
        })
      } else {
        next()
      }
    }
  } else {
    // 没有token
    if (whiteList.indexOf(to.path) !== -1) {
      // 在免登录白名单，直接进入
      next()
    } else {
      // 判断是否有code参数，走单点登录
      if(to.query.code){
        authLogin({
        "clientId": "09c0370f055e4369aa4cc6d63dfb19c9",
        "grantType": "ssoCode",
        "ssoCode": to.query.code
        }).then(res=>{
          if(res.code == 200){
                setToken(res.data.access_token)
                store.commit('SET_TOKEN', res.data.access_token)
                // 跳转首页
                router.push({ path: "/" }).catch(() => { });
          }else{
            next(`/login?redirect=${to.fullPath}`) // 否则全部重定向到登录页
            NProgress.done()
          }
        })
        return
      }




      // 是否需要免登录
      // if (to.query.isLogin) {
      //   // 如果有该传值  则不需要跳到登录页登录 直接用内部账号密码登录
      //   // let isLookDataAccount = to.query.lookData ? true : false
      //   let isLookDataAccount = false
      //   // 只查看首页账号
      //   let queryUserName = to.query.userName ? to.query.userName : undefined
      //   login({isLookDataAccount,queryUserName})
      //   return
      // }
      next(`/login?redirect=${to.fullPath}`) // 否则全部重定向到登录页
      NProgress.done()
    }
  }
})

router.afterEach(() => {
  NProgress.done()
})
