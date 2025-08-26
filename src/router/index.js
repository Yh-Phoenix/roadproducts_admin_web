import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

/* Layout */
import Layout from '@/layout'

/**
 * Note: 路由配置项
 *
 * hidden: true                     // 当设置 true 的时候该路由不会再侧边栏出现 如401，login等页面，或者如一些编辑页面/edit/1
 * alwaysShow: true                 // 当你一个路由下面的 children 声明的路由大于1个时，自动会变成嵌套的模式--如组件页面
 *                                  // 只有一个时，会将那个子路由当做根路由显示在侧边栏--如引导页面
 *                                  // 若你想不管路由下面的 children 声明的个数都显示你的根路由
 *                                  // 你可以设置 alwaysShow: true，这样它就会忽略之前定义的规则，一直显示根路由
 * redirect: noRedirect             // 当设置 noRedirect 的时候该路由在面包屑导航中不可被点击
 * name:'router-name'               // 设定路由的名字，一定要填写不然使用<keep-alive>时会出现各种问题
 * query: '{"id": 1, "name": "ry"}' // 访问路由的默认传递参数
 * roles: ['admin', 'common']       // 访问路由的角色权限
 * permissions: ['a:a:a', 'b:b:b']  // 访问路由的菜单权限
 * meta : {
    noCache: true                   // 如果设置为true，则不会被 <keep-alive> 缓存(默认 false)
    title: 'title'                  // 设置该路由在侧边栏和面包屑中展示的名字
    icon: 'svg-name'                // 设置该路由的图标，对应路径src/assets/icons/svg           //2024-01-17 已修改为图标库的类名
    breadcrumb: false               // 如果设置为false，则不会在breadcrumb面包屑中显示
    activeMenu: '/system/user'      // 当路由设置了该属性，则会高亮相对应的侧边栏。
  }
 */

// 公共路由
export const constantRoutes = [
  {
    path: '/redirect',
    component: Layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect')
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/login'),
    hidden: true
  },
  // {
  //   path:'/xcxMap/*',
  //   component:()=>import('@/views/xcxMap')
  // },
  {
    path: '/register',
    component: () => import('@/views/register'),
    hidden: true
  },
  {
    path: '/404',
    component: () => import('@/views/error/404'),
    hidden: true
  },

  {
    path: '/setpassword',
    component: () => import('@/views/setpassword'),
    hidden: true
  },

  {
    path: '/401',
    component: () => import('@/views/error/401'),
    hidden: true
  },

  // 考核统计详情
  {
    path: '/assessment/assessmentDetails',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/assessment/assessmentDetails',
        component: () => import('@/views/assessment/assessmentDetails.vue'),
      },
    ]
  },


  // 人员信息表格详情页
  {
    path: '/organizationManagement/information/details',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/organizationManagement/information/details',
        component: () => import('@/views/organizationManagement/personnelManagement/information'),
      },
    ]
  },
  // 车辆信息表格详情页
  {
    path: '/organizationManagement/information/vehicleDetails',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/organizationManagement/information/vehicleDetails',
        component: () => import('@/views/organizationManagement/vehicleManagement/information'),
      },
    ]
  },


  // 赔补偿办结页面
  {
    path: '/compensationManagement/completionView',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/completionView',
        component: () => import('@/views/compensation/progress/completionView'),
      },
    ]
  },

  // 赔补偿缴费页面-通过消息弹窗跳转 动态id改变
  {
    path: '/compensationManagement/paymentView/:id',
    component: Layout,
    redirect: 'details',
    title: '缴费',
    children: [
      {
        path: '/compensationManagement/paymentView/:id',
        name: 'PaymentView',
        title: '缴费',
        component: () => import('@/views/compensation/progress/paymentView'),
        props: true  // 如果你希望自动将路由参数作为 props 传递到组件中
      },
    ]
  },
  // 赔补偿缴费页面
  {
    path: '/compensationManagement/paymentView',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/paymentView',
        component: () => import('@/views/compensation/progress/paymentView'),
      },
    ]
  },

  // 赔补偿逃逸-缴费页面
  {
    path: '/compensationManagement/escapePayment',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/escapePayment',
        component: () => import('@/views/compensation/progress/escapePayment'),
      },
    ]
  },


  // 赔补偿验收页面
  {
    path: '/compensationManagement/acceptanceView',
    component: Layout,
    redirect: 'details',
    children: [
      {
        name: 'AcceptanceView',
        path: '/compensationManagement/acceptanceView',
        component: () => import('@/views/compensation/progress/acceptanceView'),
        props: true  // 如果你希望自动将路由参数作为 props 传递到组件中
      },
    ]
  },
  // 赔补偿详情页(审核、查看功能)
  {
    path: '/compensationManagement/details',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/details',
        component: () => import('@/views/compensation/progress/details'),
      },
    ]
  },

  // 文书预览页
  {
    path: '/compensationManagement/showDoc',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/showDoc',
        component: () => import('@/views/compensation/showDoc'),
      },
    ]
  },




  // 赔补偿打印页
  {
    path: '/compensationManagement/print',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/print',
        component: () => import('@/views/compensation/list/print'),
      },
    ]
  },
  // 赔补偿月报表页
  {
    path: '/compensationManagement/monthStatist',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/monthStatist',
        component: () => import('@/views/compensation/list/monthStatist'),
      },
    ]
  },

  // 赔补偿旧文书在线编辑页面
  {
    path: '/compensationManagement/oldFileUpload',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/compensationManagement/oldFileUpload',
        component: () => import('@/views/compensation/oldFileUpload'),
      },
    ]
  },



  // 巡查报表打印页
  {
    path: '/roadSecurity/MonthReport/print',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/roadSecurity/MonthReport/print',

        component: () => import('@/views/roadSecurity/MonthReport/print'),
      },
    ]
  },

  // 清障月报表页
  {
    path: '/clearanceRescue/MonthReport/monthStatist',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/clearanceRescue/MonthReport/monthStatist',
        component: () => import('@/views/clearanceRescue/MonthReport/monthStatist'),
      },
    ]
  },

  // 清障报表打印页
  {
    path: '/clearanceRescue/MonthReport/print',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/clearanceRescue/MonthReport/print',

        component: () => import('@/views/clearanceRescue/MonthReport/print'),
      },
    ]
  },

  // 清障救援-假期临时清障救援点-公司列表
  {
    path: '/clearanceRescue/temporaryRescueSite/companyList',
    component: Layout,
    redirect: 'details',
    children: [
      {
        hidden: true,
        name: 'CompanyList',
        path: '/clearanceRescue/temporaryRescueSite/companyList',
        component: () => import('@/views/clearanceRescue/temporaryRescueSite/companyList.vue'),
        meta: { title: '提交公司假期救援点' } // 添加子路由的 title
      },
    ]
  },
   // 清障救援-假期临时清障救援点-部门列表
   {
    path: '/clearanceRescue/temporaryRescueSite/deptList',
    component: Layout,
    redirect: 'details',
    children: [
      {
        hidden: true,
        name: 'CompanyList',
        path: '/clearanceRescue/temporaryRescueSite/deptList',
        component: () => import('@/views/clearanceRescue/temporaryRescueSite/deptList.vue'),
        meta: { title: '提交部门假期救援点' } // 添加子路由的 title
      },
    ]
  },
  // 清障救援-假期临时清障救援点-救援点列表
  {
    path: '/clearanceRescue/temporaryRescueSite/rescueList',
    component: Layout,
    redirect: 'details',
    children: [
      {
        hidden: true,
        name: 'RescueList',
        path: '/clearanceRescue/temporaryRescueSite/rescueList',
        component: () => import('@/views/clearanceRescue/temporaryRescueSite/rescueList.vue'),
        meta: { title: '清障救援点假期列表' } // 添加子路由的 title
      },
    ]
  },

  // 涉路施工月报表页
  {
    path: '/roadRelatedConstuction/MonthReport/monthStatist',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/roadRelatedConstuction/MonthReport/monthStatist',
        component: () => import('@/views/roadRelatedConstuction/MonthReport/monthStatist'),
      },
    ]
  },

  //涉路施工报表打印页
  {
    path: '/roadRelatedConstuction/MonthReport/print',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/roadRelatedConstuction/MonthReport/print',

        component: () => import('@/views/roadRelatedConstuction/MonthReport/print'),
      },
    ]
  },

  // 巡查月报表页
  {
    path: '/roadSecurity/MonthReport/monthStatist',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/roadSecurity/MonthReport/monthStatist',
        component: () => import('@/views/roadSecurity/MonthReport/monthStatist'),
      },
    ]
  },

  // 巡查-专项巡查和机动巡查修改页
  {
    path: '/roadSecurity/editPatrol',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/roadSecurity/editPatrol',
        component: () => import('@/views/roadSecurity/patrolType/editPatrol'),
      },
    ]
  },

  // 巡查-专项巡查和机动巡查详情页
  {
    path: '/roadSecurity/detailsPatrol',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/roadSecurity/detailsPatrol',
        component: () => import('@/views/roadSecurity/patrolType/detailsPatrol'),
      },
    ]
  },


  // 车辆轨迹地图详情页
  {
    path: '/interface/laneRouteMap',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/interface/laneRouteMap',
        component: () => import('@/views/roadSecurity/laneRouteMap.vue'),
      },
    ]
  },

  // 路产台账详情页
  {
    path: '/propertyInfo/list',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/propertyInfo/list',
        component: () => import('@/views/propertyInfo/ledgerList/list.vue'),
      },
    ]
  },

  // 清障补录
  {
    path: '/clearanceRescue/supplementary',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/clearanceRescue/supplementary',
        component: () => import('@/views/clearanceRescue/supplementary.vue'),
      },
    ]
  },

  // 清障社会救援修改
  {
    path: '/clearanceRescue/socialAssistanceEdit',
    hidden: true,
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/clearanceRescue/socialAssistanceEdit',
        component: () => import('@/views/clearanceRescue/socialAssistanceEdit.vue'),
      },
    ]
  },



  // 清障救援-假期临时清障救援点-公司列表
  {
    path: '/clearanceRescue/temporaryRescueSite/companyList',
    component: Layout,
    redirect: 'details',
    children: [
      {
        hidden: true,
        name: 'CompanyList',
        path: '/clearanceRescue/temporaryRescueSite/companyList',
        component: () => import('@/views/clearanceRescue/temporaryRescueSite/companyList.vue'),
        meta: { title: '提交公司假期救援点' } // 添加子路由的 title
      },
    ]
  },

  // 清障救援-假期临时清障救援点-救援点列表
  {
    path: '/clearanceRescue/temporaryRescueSite/rescueList',
    component: Layout,
    redirect: 'details',
    children: [
      {
        hidden: true,
        name: 'RescueList',
        path: '/clearanceRescue/temporaryRescueSite/rescueList',
        component: () => import('@/views/clearanceRescue/temporaryRescueSite/rescueList.vue'),
        meta: { title: '清障救援点假期列表' } // 添加子路由的 title
      },
    ]
  },

  //我的工作-调度任务详情
  {
    path: '/orderList/datails',
    component: Layout,
    redirect: 'details',
    children: [
      {
        path: '/orderList/datails',
        component: () => import('@/views/myWorkbench/orderDatails.vue'),
      },
    ]
  },




  //   {
  //   path: '/allMessage',
  //   component: Layout,
  //   redirect: 'allMessage',
  //   children: [
  //     {
  //       path: '/allMessage',
  //       component: () => import('@/views/allMessage'),
  //     },
  //   ]
  // },


  {
    path: '',
    component: Layout,
    redirect: 'index',
    children: [
      {
        path: 'index',
        component: () => import('@/views/index'),
        name: 'Index',
        meta: { title: '首页', icon: 'fangzi', affix: true }
      }
    ]
  },
  // 我的工作菜单
  {
    path: '/myWorkbench',
    component: Layout,
    redirect: 'myWorkbench',
    children: [
      {
        path: '/myWorkbench',
        name: 'MyWorkbench',
        component: () => import('@/views/myWorkbench'),
        meta: { title: '我的工作', icon: 'a-gongzuotai4', affix: true }
      },
    ]
  },
  // {
  //   path: '/orderList',
  //   component: Layout,
  //   redirect: 'orderList',
  //   children: [
  //     {
  //       path: '/orderList',
  //       name: 'OrderList',
  //       component: () => import('@/views/myWorkbench/orderManagement'),
  //       meta: { title: '调度任务列表', icon: 'luchantaizhang', affix: true }
  //     },
  //   ]
  // },
  {
    path: '/user',
    component: Layout,
    hidden: true,
    redirect: 'noredirect',
    children: [
      {
        path: 'profile',
        component: () => import('@/views/system/user/profile/index'),
        name: 'Profile',
        meta: { title: '个人中心', icon: 'user' }
      }
    ]
  },
  // // 在线用户查看各公司登录人数页面
  // {
  //   path: '/system',
  //   component: Layout,
  //   redirect: 'details',
  //   children: [
  //     {
  //       path: 'online',
  //       component: () => import('@/views/monitor/logininfor/online'),
  //     },
  //   ]
  // },
]

// 动态路由，基于用户权限动态去加载
export const dynamicRoutes = [
  // 赔补偿查询设置动态路由
  // {
  //   path: '/compensationManagement/list',
  //   component: Layout,
  //   // hidden: true,
  //   permissions: ['compensation:list'],
  //   children: [
  //     {
  //       path: '/compensationManagement/list/:id',
  //       component: () => import('@/views/compensation/list'),
  //       name: 'List',
  //       meta: { title: '路产赔补偿查询' }

  //     }
  //   ]
  // },

  {
    path: '/system/user-auth',
    component: Layout,
    hidden: true,
    permissions: ['system:user:edit'],
    children: [
      {
        path: 'role/:userId(\\d+)',
        component: () => import('@/views/system/user/authRole'),
        name: 'AuthRole',
        meta: { title: '分配角色', activeMenu: '/system/user' }
      }
    ]
  },
  {
    path: '/system/role-auth',
    component: Layout,
    hidden: true,
    permissions: ['system:role:edit'],
    children: [
      {
        path: 'user/:roleId(\\d+)',
        component: () => import('@/views/system/role/authUser'),
        name: 'AuthUser',
        meta: { title: '分配用户', activeMenu: '/system/role' }
      }
    ]
  },
  {
    path: '/system/dict-data',
    component: Layout,
    hidden: true,
    permissions: ['system:dict:list'],
    children: [
      {
        path: 'index/:dictId(\\d+)',
        component: () => import('@/views/system/dict/data'),
        name: 'Data',
        meta: { title: '字典数据', activeMenu: '/system/dict' }
      }
    ]
  },
  {
    path: '/monitor/job-log',
    component: Layout,
    hidden: true,
    permissions: ['monitor:job:list'],
    children: [
      {
        path: 'index/:jobId(\\d+)',
        component: () => import('@/views/monitor/job/log'),
        name: 'JobLog',
        meta: { title: '调度日志', activeMenu: '/monitor/job' }
      }
    ]
  },
  {
    path: '/tool/gen-edit',
    component: Layout,
    hidden: true,
    permissions: ['tool:gen:edit'],
    children: [
      {
        path: 'index/:tableId(\\d+)',
        component: () => import('@/views/tool/gen/editTable'),
        name: 'GenEdit',
        meta: { title: '修改生成配置', activeMenu: '/tool/gen' }
      }
    ]
  }
]

// 防止连续点击多次路由报错
let routerPush = Router.prototype.push;
let routerReplace = Router.prototype.replace;
// push
Router.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(err => err)
}
// replace
Router.prototype.replace = function push(location) {
  return routerReplace.call(this, location).catch(err => err)
}

export default new Router({
  mode: 'history', // 去掉url中的#
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes,
  // base:'/lcbh'
})
