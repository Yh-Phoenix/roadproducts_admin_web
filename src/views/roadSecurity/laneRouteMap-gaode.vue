<template>
  <!-- 百度地图  -->
  <div id="bai-du-map">
    <!-- 技术支持和联系方式  -->

  </div>
</template>

<script>
import AMapLoader from "@amap/amap-jsapi-loader";
import {getFindLatestGps, searchStory} from "@/api/home.js";
// 设置安全密钥
window._AMapSecurityConfig = {
  securityJsCode: 'c956bdc32e13f2921d054c8d2843daf1',
}
export default {
  data() {
    return {
      map: null,
      mouseTool: null,
      overlays: [],
      auto: null,
      placeSearch: null,
      path:null,
    }
  },
  methods: {
    // initMap() {
    //
    //
    // },
  async  getData(data){
    await AMapLoader.load({
        "key": "f5b928f607865239efdb5c2ff7a50bde",
        "version": "2.0",   // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        "plugins": [],           // 需要使用的的插件列表，如比例尺'AMap.Scale'等
      }).then((AMap) => {
        // 初始化地图
        this.map = new AMap.Map('bai-du-map', {
          viewMode: "2D",  //  是否为3D地图模式
          zoom: 13,   // 初始化地图级别
          center: [112.534529, 37.890675], //中心点坐标  郑州
          resizeEnable: true
        });
        this.path = new AMap.Polyline({
          path: [[116.478935,39.997761],[116.478939,41.997825]],
          isOutline: false,     //线条是否带描边，默认false
          outlineColor: '#ffeeff',//线条描边颜色，此项仅在isOutline为true时有效，默认：#000000
          borderWeight: 1,    //描边的宽度，默认为1
          strokeColor: "#3366FF", //线条颜色，使用16进制颜色代码赋值。默认值为#006600
          strokeOpacity: 1,   //线条透明度，取值范围[0,1]，0表示彻底透明，1表示不透明。默认为0.9
          strokeWeight: 2,    //线条宽度，单位：像素
          // 折线样式还支持 'dashed'
          strokeStyle: "dashed",  //线样式，实线:solid，虚线:dashed
          // strokeStyle是dashed时有效
          strokeDasharray: [10, 5],//勾勒形状轮廓的虚线和间隙的样式，此属性在strokeStyle 为dashed 时有效
          lineJoin: 'round',    //折线拐点的绘制样式，默认值为'miter'尖角，其余可选值：'round'圆角、'bevel'斜角
          lineCap: 'round',   //折线两端线帽的绘制样式，默认值为'butt'无头，其余可选值：'round'圆头、'square'方头
          zIndex: 50,       //折线覆盖物的叠加顺序。默认叠加顺序，先添加的线在底层，后添加的线在上层。经过该属性可调整叠加顺序，使级别较高的折线覆盖物在上层显示默认zIndex：50、
        })
        // 将折线添加至地图实例
        this.map.add(this.path);
      }).catch(e => {
        console.log(e,'@@');
      });
  // await searchStory(data).then(
  //     res=>{
  //       let arr = []
  //       res.rows.map((item)=>{
  //      arr.push([item.longitude,item.latitude])
  //       })
  //       this.path.$x = arr
  //       this.path.show()
  //     }
  //   )
  //   console.log(this.path)
      searchStory(data).then(res=>{
        console.log(res)
        let trackPath = []
        res.rows.forEach((item,index) => {
          trackPath.push(new AMap.LngLat(item.longitude,item.latitude))
        });
        this.path.setPath(trackPath)
        this.path.show()
        // 将最后一条记录添加marker标记
        // let lastTrack = new AMap.LngLat(this.list[0].lng,this.list[0].lat)
        // this.map.setCenter(lastTrack)
        // this.marker.setPosition(lastTrack)
        // this.marker.show()
        console.log(this.path)
      })
    }
  },
  mounted() {
    // this.initMap()
    this.getData({relationId: '4370bb48-391a-4655-823e-0c75ce846f15', pageSize: 5000})
  }
}
</script>

<style scoped>
#bai-du-map {
  overflow: hidden;
  width: 1000px;
  height:800px;
  margin: 0;
  font-family: "微软雅黑";
}
</style>
<style>

</style>
