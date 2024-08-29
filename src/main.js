import Vue from 'vue'
import BaiduMap from 'vue-baidu-map' //百度地图组件
import Cookies from 'js-cookie'

import Element from 'element-ui'
import './assets/styles/element-variables.scss'
import '@/custom-component' // 注册自定义组件
// 图标库
import '@/assets/iconfont/iconfont.css'
import '@/assets/icon_fonts/iconfont.css'
import '@/assets/font_qgqk7w4xu8/iconfont.css'


import '@/styles/animate.scss'
import VXETable from 'vxe-table'
import 'vxe-table/lib/style.css'
import '@/assets/styles/index.scss' // global css
import '@/assets/styles/ruoyi.scss' // ruoyi css
import App from './App'
import store from './store'
import router from './router'
import directive from './directive' // directive
import plugins from './plugins' // plugins
import { download, downloadGet } from '@/utils/request'
import format from 'vue-text-format';
Vue.use(format);
import Viewer from 'v-viewer'
import 'viewerjs/dist/viewer.css'
Vue.use(Viewer);
Viewer.setDefaults({
  Options: { "inline": true, "button": true, "navbar": true, "title": true, "toolbar": true, "tooltip": true, "movable": true, "zoomable": true, "rotatable": true, "scalable": true, "transition": true, "fullscreen": true, "keyboard": true, "url": "data-source" }
});
import './assets/icons' // icon
import './permission' // permission control
import { getDicts } from "@/api/system/dict/data";
import { getConfigKey } from "@/api/system/config";
import { parseTime, resetForm, addDateRange, selectDictLabel, selectDictLabels, handleTree } from "@/utils/ruoyi";
// 分页组件
import Pagination from "@/components/Pagination";
// 自定义表格工具组件
import RightToolbar from "@/components/RightToolbar"
// 富文本组件
import Editor from "@/components/Editor"
// 文件上传组件
import FileUpload from "@/components/FileUpload"
// 图片上传组件
import ImageUpload from "@/components/ImageUpload"
// 图片预览组件
import ImagePreview from "@/components/ImagePreview"
// 字典标签组件
import DictTag from '@/components/DictTag'
// 头部标签组件
import VueMeta from 'vue-meta'
// 字典数据组件
import DictData from '@/components/DictData'
// 打印
import Print from 'vue-print-nb'

// 封装消息推送的websocket
import { initWebSocket } from '@/utils/webSocket/pushMessage'
// 全局绑定
Vue.prototype.$connectSocket = initWebSocket;
// 引入vue-amap
import VueAMap from 'vue-amap';
Vue.use(VueAMap);



Vue.use(Print)

// 全局方法挂载
Vue.prototype.getDicts = getDicts
Vue.prototype.getConfigKey = getConfigKey
Vue.prototype.parseTime = parseTime
Vue.prototype.resetForm = resetForm
Vue.prototype.addDateRange = addDateRange
Vue.prototype.selectDictLabel = selectDictLabel
Vue.prototype.selectDictLabels = selectDictLabels
Vue.prototype.download = download
Vue.prototype.downloadGet = downloadGet
Vue.prototype.handleTree = handleTree
Vue.use(VXETable)
// 全局组件挂载
Vue.component('DictTag', DictTag)
Vue.component('Pagination', Pagination)
Vue.component('RightToolbar', RightToolbar)
Vue.component('Editor', Editor)
Vue.component('FileUpload', FileUpload)
Vue.component('ImageUpload', ImageUpload)
Vue.component('ImagePreview', ImagePreview)

Vue.use(directive)
Vue.use(plugins)
Vue.use(VueMeta)
DictData.install()

Vue.use(Element, {
  size: Cookies.get('size') || 'medium' // set element-ui default size
})
// 千分符公共方法
Vue.filter('formatNum', function (value) {
  if (!value) return 0
  let num = value.toString().split('.')  //如果有小数点就进行分割
  let numFormat = ''
  if (num[1]) {   //有小数点部分
    numFormat = num[0].replace(/(?!^)(?=(\d{3})+$)/g, ',') + '.' + num[1]
  } else { //无小数点部分
    numFormat = num[0].replace(/(?!^)(?=(\d{3})+$)/g, ',')
  }
  return numFormat
})

Vue.config.productionTip = false
// Vue.use(BaiduMap, {
//   // ak 是在百度地图开发者平台申请的密钥 详见 http://lbsyun.baidu.com/apiconsole/key */
//   ak: 'ZLYk8hGoXN8nI9UEL2AlTUze8H4gsjyV'
// })

// 等地图的资源引入完成 再执行页面
new Promise((resolve, reject) => {
  let dom = document.querySelector('body')
  let script = document.createElement('script')
  script.src = 'https://webapi.amap.com/maps?v=1.4.15&key=0163d3aea02ff95b982d619e6217db19&plugin=AMap.Geolocation,AMap.Autocomplete,AMap.PlaceSearch,AMap.Scale,AMap.OverView,AMap.ToolBar,AMap.MapType,AMap.PolyEditor,AMap.CircleEditor,AMap.DistrictSearch,AMap.Object3DLayer,Map3D'
  let script2 = document.createElement('script')
  script2.innerHTML = `
window._AMapSecurityConfig = {
  securityJsCode: '629d08f774dda1409003d4abb8eda3ee',  //密钥
}
`
  dom.append(script)
  dom.append(script2)

  resolve()

}).then(res => {
  // 初始化vue-amap
  VueAMap.initAMapApiLoader({
    // 高德的key
    key: '0163d3aea02ff95b982d619e6217db19',
    // 插件集合
    plugin: ['AMap.Object3DLayer', 'AMap.Autocomplete', 'AMap.PlaceSearch', 'AMap.Scale', 'AMap.OverView', 'AMap.ToolBar', 'AMap.MapType', 'AMap.PolyEditor', 'AMap.CircleEditor', 'AMap.Geolocation', 'AMap.DistrictSearch'],
    // 高德 sdk 版本，默认为 1.4.4
    v: '1.4.15'
  });
  new Vue({
    el: '#app',
    router,
    store,
    render: h => h(App)
  })
})



