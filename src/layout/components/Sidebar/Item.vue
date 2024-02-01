<script>

// 最新一套icon图标数据
import { glyphs } from '@/assets/font_qgqk7w4xu8/iconfont.json'

export default {
  name: 'MenuItem',
  functional: true,
  props: {
    icon: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
  },
  render(h, context) {
    const { icon, title } = context.props
    const vnodes = []

    // if (icon) {
    //   vnodes.push(<svg-icon icon-class={icon}/>)
    // }

    if (icon) {
      let flag = false
      let newIcon = undefined
      // console.log(icon);
      glyphs.map(item => {
        if (item.font_class == icon) {
          flag = true
          newIcon = 'icon-' + icon
          // console.log(newIcon);
          return
        }

      })




      // 除了工作台和首页 都按传过来的类名  
      // 工作台目前用的类目:'wendangguanli'
      // flag ? vnodes.push(<div ref="myIcon" class={'icon-box'} style={"margin:10px 10px ;width:33px;height:33px; display:inline-block; position: relative;  border-radius: 50%; "}  ><i style=" position: absolute; left: 50%;top: 50% ;transform: translate(-42%,-140%); width:20px;height:20px; color:#fff;" class={'icon iconfont ' + (newIcon || icon)} /></div>) : icon == 'dashboard'||'myworkbench' ? vnodes.push(<span ref="myIcon" style="margin:10px 10px;width:33px;height:33px; display:inline-block; position: relative;  border-radius: 50%; background-color:#fc0;"  ><i style=" position: absolute; left: 50%;top: 50% ;transform: translate(-42%,-140%); width:20px;height:20px; color:#fff;" class={'icon iconfont icon-shouye'} /></span>) : ''
     
      //  已修改统一换成图标库的
      flag ? vnodes.push(<div ref="myIcon" class={'icon-box'} style={"margin:10px 4px 10px 10px ;width:33px;height:33px; display:inline-block; position: relative;  border-radius: 50%; "}  ><i style=" position: absolute; left: 50%;top: 50% ;transform: translate(-42%,-140%); width:20px;height:20px; color:#fff;" class={'icon iconfont ' + (newIcon || icon)} /></div>) : ''

    }



    if (title) {
      if (title.length > 5) {
        vnodes.push(<span slot='title' title={(title)}>{(title)}</span>)
      } else {
        vnodes.push(<span slot='title'>{(title)}</span>)
      }
    }
    return vnodes
  }
}
</script>
