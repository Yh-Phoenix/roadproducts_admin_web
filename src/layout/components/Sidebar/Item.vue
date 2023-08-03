<script>

// 最新一套icon图标数据
import { glyphs } from '@/assets/font_4180268_h626eyyou36/iconfont.json'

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
      glyphs.map(item => {
        // console.log(item.font_class);
        if (item.font_class == icon) {
          flag = true
          newIcon = 'icon-' + icon
          return
        }

      })

      // iconData.map(item => {
      //   if (item.className == icon) {
      //     flag = true
      //     return
      //   }

      // })

      flag ? vnodes.push(<div ref="myIcon" class={'icon-box'} style={"margin:10px 10px ;width:33px;height:33px; display:inline-block; position: relative;  border-radius: 50%; "}  ><i style=" position: absolute; left: 50%;top: 50% ;transform: translate(-42%,-140%); width:20px;height:20px; color:#fff;" class={'icon iconfont ' + (newIcon || icon)} /></div>) : icon == 'dashboard' ? vnodes.push(<span ref="myIcon" style="margin:10px 10px;width:33px;height:33px; display:inline-block; position: relative;  border-radius: 50%; background-color:#fc0;"  ><i style=" position: absolute; left: 50%;top: 50% ;transform: translate(-42%,-140%); width:20px;height:20px; color:#fff;" class={'icon iconfont icon-shouye'} /></span>) : ''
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
