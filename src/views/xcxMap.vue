<template>
    <div class="homepage">
        <div class="home home_middle">
            <!-- <div class="car-tip" :style="{ justifyContent: isPower ? 'space-between' : 'space-around' }"
                    style="align-items: center">


                    <div class="tip-road" id="kuang">在线巡查车辆：<p class="tip-p" id="home_num_font">{{ roadNum
                || 0 }}</p>辆
                    </div>
                    <div class="tip-road tip-clear" id="kuang">在线清障车辆：<p class="tip-p" id="home_num_font">{{ clearNum
                || 0 }}</p>辆
                    </div>
                    <div class="tip-select tip-road" v-if='isPower' id="kuang" style="padding: 0 10px;">
                        <el-select v-model="companyId" placeholder="请选择公司" popper-class="home_cascader1"
                            @change='changeComapny' clearable>
                            <el-option v-for="item in companyList" :key="item.deptId" :label="item.deptName"
                                :value="item.deptId">
                            </el-option>
                        </el-select>
                    </div>
                </div> -->
            <div class="amapBox">
                <div id="container" class="amap-box" style="position: relative;width: 100%;height: 100%;"></div>
                <el-amap v-if="false" id="container2" class="amap-box" :vid="'hunan-amap'"
                    style="width: 100%; height: 95%" :zooms="[7, 8]" ref="map" mapStyle="light">

                </el-amap>
            </div>
        </div>
    </div>
</template>
<script>
// 文字字体
import '@/assets/text/home_characters/index.css';
// 数字字体
import '@/assets/text/home_number/index.css';

import 'echarts-gl';
import * as echarts from 'echarts';
import { getUser } from '@/api/system/user.js'
import { getDeptList, getDeptListByUser, getDepartmentList2 } from '@/api/common.js'
import { getInfo, reqGetCount, clearRescuePosition, getAverageTime } from '@/api/clearanceRescue/index.js'

import { gettReportRoadInfo } from '@/api/roadSecurity/index.js'
import AMapLoader from "@amap/amap-jsapi-loader";
import Arrmap from './map'
import axios from 'axios'

export default {

    dicts: ['vehicle_clean'],
    watch: {
    },
    data() {
        return {
            token:'',
            // 当前弹窗对象
            infoWindow: null,
            mapCenter: [112, 37.01610],//地图中心
            mapZoom: 7.3,
            events: {
                // init: this.mapInit
            },//地图事件
            map: null,//地图实例
            // 地图配置项
            mapOption: undefined,
            // 地图对象
            mapChart: null,

            // map: null,
            // BMap: null,

            series: {},
            routeName: '',
            companyList: [],//公司列表
            companyId: null,//地图选中的公司id
        };
    },
    created() {
    },
    mounted() {
        this.token = this.$route.params.pathMatch

        this.setMapMode()
    },
    destroyed() {
        clearInterval(this.timer)
    },
    methods: {

        // 根据账号显示不同地图模块
        setMapMode() {
            this.mapOnload(null)
        },


        //地图的onload方法
        mapOnload(mapObj) {
            this.$nextTick(() => {
                window._AMapSecurityConfig = {
                    securityJsCode: "fee57a77a479d5aad9326f2526991646",
                };
                AMapLoader.load({
                    key: "e6ccaaf7bdcc8d83bb1dbb5f20bc0309", //申请好的 Web 端开发者 Key，首次调用 load 时必填
                    version: "2.0", //指定要加载的 JS API 的版本，缺省时默认为 1.4.15
                    plugins: [
                        "AMap.Geolocation",
                        "AMap.Autocomplete",
                        "AMap.PlaceSearch",
                        "AMap.Scale",
                        "AMap.OverView",
                        "AMap.ToolBar",
                        "AMap.MapType",
                        "AMap.PolyEditor",
                        "AMap.CircleEditor",
                        "AMap.DistrictSearch",
                        "AMap.Object3DLayer",
                        "Map3D"
                    ], //需要使用的的插件列表，如比例尺'AMap.Scale'，支持添加多个如：['AMap.Scale','...','...']
                })
                    .then((AMap) => {
                        this.mapInit(AMap, mapObj)
                    })
                    .catch((e) => {
                        console.log(e);
                    });

            })
        },
        // 地图初始化函数
        mapInit(AMap, obj = null) {
            this.map = new AMap.Map('container', {
                // mask: bounds,
                center: obj ? obj.center : [111.8, 36.62],
                disableSocket: true,
                viewMode: '3D',
                showLabel: false,
                labelzIndex: 100,
                pitch: 40,
                zoom: obj ? obj.zoom : 7.2,
                zooms: [6, 10], // 设置最小缩放级别和最大缩放级别
                mapStyle: "amap://styles/8c6e72a7c3766d3fe1ed27ff7d2a7cf7",
                // 禁止旋转
                rotateEnable: false,
                pitchEnable: false,
            });
            new Promise((resolve, reject) => {
                // 先渲染图层
                this.drawBounds(this.map, resolve, obj ? obj.citys : ['山西省'])

            }).then(() => {
                // 后发请求拿车坐标
                this.getinWorkOrderData(obj)
            })

            this.$nextTick(() => {
                // 监听地图加载完成事件
                if(AMap.event&&AMap.event.addListener){
 AMap.event.addListener(this.map, 'complete', function () {
                }.bind(this));
                }
               


            })
        },


        drawBounds(map, resolve, citys = ['山西省']) {
            var opts = {
                subdistrict: 1,
                extensions: 'all',
                level: 'city'
            };
            //利用行政区查询获取边界构建mask路径
            //也可以直接通过经纬度构建mask路径
            var district = new AMap.DistrictSearch(opts);
            let that = this
            let totalHotel = []
            let totalArr = []

            citys.forEach(function (city, index) {
                district.search(city, function (status, result) {
                    var bounds = result.districtList[0].boundaries;
                    let cityBoundaryData = result.districtList[0].districtList;     // 市级边界数据数组
                    //添加高度面
                    // var object3Dlayer = new AMap.Object3DLayer({ zIndex: 141, });
                    // map.add(object3Dlayer)
                    // var height = 15000; 
                    // var color = 'red';//rgba
                    // var wall = new AMap.Object3D.Wall({
                    //     path: bounds,
                    //     height: height,
                    //     color: color,
                    // });
                    // wall.transparent = true
                    // object3Dlayer.add(wall)


                    //那遥远的四个点在这
                    let outer = [
                        new AMap.LngLat(-360, 90, true),
                        new AMap.LngLat(-360, -90, true),
                        new AMap.LngLat(360, -90, true),
                        new AMap.LngLat(360, 90, true),
                    ]
                    let holes = result.districtList[0].boundaries
                    let pathArray = [
                        outer
                    ]
                    totalHotel = [...totalHotel, ...holes]
                    totalArr.push.apply(pathArray, totalHotel)

                    if (index === citys.length - 1) {
                        setTimeout(() => {
                            // 转换为经纬度数组
                            // 遮罩层
                            let polygon2 = new AMap.Polygon({
                                pathL: totalArr,
                                strokeColor: '#04f9c2',
                                strokeWeight: 4,
                                fillColor: '#013aa6',
                                fillOpacity: 0.3,
                                zIndex: 140 + index
                            });
                            polygon2.setPath(pathArray)
                            polygon2.setMap(map);

                            cityBoundaryData?.map((cityData) => {
                                let y = cityData.name == '晋中市' ? 10 : 0
                                // // 添加市名标签
                                var cityName = new AMap.Text({
                                    text: cityData.name,  // 市名
                                    position: cityData.center,  // 标签位置为市级行政区中心点
                                    offset: new AMap.Pixel(0, y),  // 偏移量使标签显示在多边形上方
                                    style: {
                                        color: '#fff',
                                        fontSize: 10,
                                        backgroundColor: 'rgba(255,255,255,0)',
                                        border: 'none',
                                        // zIndex: 11,
                                        padding: 0,

                                    }
                                });
                                cityName.setMap(map);
                            })


                        }, 0)
                        // 监听地图移动事件，限制视角在山西省内
                        // that.lockMapBounds(map)
                    }
                });
            })



            resolve()



        },



        lockMapBounds(map) {
            var bounds = map.getBounds();
            console.log(bounds);
            map.setLimitBounds(bounds);
        },



        // 设置弹窗折线图的配置项
        setDialogOption(xData, yData) {


            this.$nextTick(() => {

                const chartDom = document.getElementById('line_chart');
                let myChart1 = echarts.init(chartDom);
                let option = {
                    textStyle: {
                        color: 'rgba(255,255,255,0.78)',
                    },
                    grid: {
                        top: '70px',
                        right: '30px',
                        bottom: '50px',
                        left: '40px',
                        containLabel: true // 自动适应标签内容
                    },
                    tooltip: {
                        trigger: 'axis',
                        padding: [10, 15, 10, 15],
                        backgroundColor: 'rgba(2, 239, 251,0.1)',
                        borderColor: '#006871',
                        // width: 55,
                        position: 'top',
                        axisPointer: {
                            type: 'line',
                            lineStyle: {
                                width: 0.5,
                                color: 'rgba(2, 239, 251,0.5)',
                                cap: 'none',
                            },
                        },
                        textStyle: {
                            color: 'rgba(255,255,255,1)',
                            fontSize: 15,
                        },
                    },
                    legend: {
                        right: 0,
                        top: '5',
                        show: true,
                        itemWidth: 15,
                        itemHeight: 4,
                        textStyle: {
                            color: 'rgba(255,255,255,0.7)'
                        },
                    },
                    // dataZoom: [{
                    //     type: 'inside', //1平移 缩放
                    //     throttle: '50', //设置触发视图刷新的频率。单位为毫秒（ms）。
                    //     minValueSpan: 1, //用于限制窗口大小的最小值,在类目轴上可以设置为 5 表示 5 个类目
                    //     start: 1, //数据窗口范围的起始百分比 范围是：0 ~ 100。表示 0% ~ 100%。
                    //     end: 10, //数据窗口范围的结束百分比。范围是：0 ~ 100。
                    //     zoomLock: false, //如果设置为 true 则锁定选择区域的大小，也就是说，只能平移，不能缩放。
                    // }],
                    xAxis: {
                        type: 'category',
                        data: xData,
                        axisPointer: {
                            show: true,
                        },
                        axisTick: {
                            show: true,
                            // alignWithLabel: true,
                        },
                        axisLine: {
                            lineStyle: {
                                color: '#fff',
                            }
                        },
                        axisLabel: {
                            fontFamily: 'DIN Alternate-Bold, DIN Alternate',
                            rotate: 30,
                            interval: 0, // 0 表示显示所有标签
                            minInterval: 1,

                        },
                    },
                    yAxis: {
                        type: 'value',
                        name: this.tableDialogTitle == '平均作业时间' ? '分钟' : '百分比(%)',
                        minInterval: 1,
                        splitLine: {
                            show: false
                        },
                        axisTick: {
                            show: true,
                        },
                        axisLine: {
                            show: true, //隐藏X轴轴线
                            lineStyle: {
                                color: "#fff",
                                width: 1,
                            },
                        },
                        axisLabel: {
                            interval: '0',
                            show: true,
                            textStyle: {
                                color: "#BDD8FB",
                                fontSize: 12,
                            },
                        },
                    },
                    series: [
                        {
                            name: '',
                            type: 'line',
                            data: yData,
                            symbol: 'circle',
                            symbolSize: 6,
                            itemStyle: {
                                normal: {
                                    color: '#200202',
                                    borderColor: '#00E4F7',
                                    borderWidth: 1,
                                    lineStyle: {
                                        color: '#00E4F7'
                                    }
                                },
                                emphasis: {
                                    color: '#00E4F7',
                                    borderColor: '#00E4F7',
                                    borderWidth: 2,
                                }
                            },
                            label: {
                                show: true,
                                position: "top",
                                distance: 0,
                                color: "#fff",
                                formatter: "{c}",
                            },
                            areaStyle: {
                                origin: 'start',
                                color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                                    {
                                        offset: 0,
                                        color: 'rgba(0,228,247,0.1)'
                                    },
                                    {
                                        offset: 1,
                                        color: 'rgba(0,228,247,0.5)'
                                    },
                                ]),
                            },
                        },
                    ],
                };

                myChart1.setOption(option);
            })

        },











        // 获取车标列表
        async getinWorkOrderData(propsObj) {
            // 自定义就都传
            let obj = {}
            if (propsObj && propsObj.id) {
                obj.companyId = propsObj.id
            }
            // if (propsObj && propsObj.timeType == 'CUSTOM') {
            //     obj.timeType = propsObj.timeType
            //     obj.startTime = propsObj.startTime
            //     obj.endTime = propsObj.endTime
            // } else if (propsObj && propsObj.timeType != 'CUSTOM') {
            //     obj.timeType = propsObj.timeType || 'MONTH'
            // }

            // const res = await getInWorkVehicleList(obj)
            const res  = await axios({
                method: 'get',
                 url: `/prod-api/index/count/getInWorkVehicle?companyId=${obj.companyId?obj.companyId:""}`,
                headers: { 'Authorization': 'Bearer ' + this.token }
                })
                
            




            // 没经纬度的过滤
            res.data.data = res.data.data.filter(t => t.inWorkVehicleList && t.inWorkVehicleList[0] && t.inWorkVehicleList[0].latitude && t.inWorkVehicleList[0].longitude)

            // 清障车牌 如果一辆车执行多个工单时 坐标会相同 但地图上只会显示一个图标 会导致数量对不上 需要去重
            let clearVehicleNum = []
            let roadVehicleNum = []
            this.clearNum = 0
            this.roadNum = 0
            let arr = []
            res.data.data.map(e => {
                if (e.type == '1' && roadVehicleNum.indexOf(e.vehicleNum) == -1) {
                    roadVehicleNum.push(e.vehicleNum)
                    this.roadNum++
                } else if (e.type == '2' && clearVehicleNum.indexOf(e.vehicleNum) == -1) {
                    clearVehicleNum.push(e.vehicleNum)
                    this.clearNum++
                }
                else if (e.type == '3' && clearVehicleNum.indexOf(e.vehicleNum) == -1) {
                    return
                    clearVehicleNum.push(e.vehicleNum)
                    this.clearNum++
                }
                if (e.inWorkVehicleList?.length > 0) {
                    e.lat = e.inWorkVehicleList[0].latitude
                    e.lng = e.inWorkVehicleList[0].longitude
                    e.vehicleIndexCode = e.inWorkVehicleList[0].vehicleIndexCode
                }
                const obj = {
                    status: e.status,
                    vehicleIndexCode: e.vehicleIndexCode,
                    longitude: e.lng,
                    latitude: e.lat,
                    vehicleNum: e.vehicleNum,
                    relationId: e.id,
                    type: e.type,
                }
                arr.push(obj)
            })
            this.pList = res.data.data

            let that = this

            this.pList.map(e => {
                if (e.type == 1) {
                    e.imgUrl = require('@/assets/images/v1.6_home/xc_car2.png');
                }
                if (e.type == 2) {
                    e.imgUrl = require('@/assets/images/v1.6_home/qz_car2.png');
                }
                if (e.type == 3) {
                    return
                    e.imgUrl = require('@/assets/images/v1.6_home/qz_car2.png');
                }


                e.speed = e.inWorkVehicleList[0]?.speed
                e.value = [e.inWorkVehicleList[0]?.longitude, e.inWorkVehicleList[0]?.latitude]
                e.position = [e.inWorkVehicleList[0]?.longitude, e.inWorkVehicleList[0]?.latitude]
                e.events = {
                }
                if (e.position && e.position.length > 0) {

                    // 高德
                    // 创建一个 Marker 实例
                    var marker = new AMap.Marker({
                        position: e.position,  // 设置图标点的位置坐标
                        icon: e.imgUrl, // 设置图标点的图标样式
                        zIndex: 145,
                    });

                    // 给高德地图图标点绑定点击事件
                    marker.on("click", function (event) {
                        // 给车标加上高亮类
                        let amap_icon_list = document.querySelectorAll('.amap-icon')
                        amap_icon_list.forEach(t => {
                            t.className = 'amap-icon'
                        })
                        event.originEvent.target.parentElement.className = 'amap-icon active_icon'
                        this.handlePoint(e, event)
                    }.bind(this));

                    // 将图标点添加到地图实例中
                    marker.setMap(this.map);

                }


            })
        },
        markerClick(e) {
            console.log('e=>', e);
        },
        handleSP(v) {
            // console.log(v);
            this.videoMap = v;
            this.isVideoPreview = true
        },

        // 车标点的点击事件
        async handlePoint(data, event = undefined) {
            this.show = false
            let res = ''
            this.routeName = 'index'
            let info = {}
            if (data.type == 1) {
                res = await gettReportRoadInfo(data.id)
                info.title = '[' + res.data?.companyDesc + res.data?.orgDesc + ']'
                info.vehcli = res.data.patrolNub
                info.typeName = '路网巡查'
                info.type = data.type
                info.statusName = res.data.statusName
                info.usrName = res.data.patrolUserName
                info.startTime = res.data.yksTime
                info.startTime = res.data.yksTime
                // console.log(res.data.childList[0]);
                info.location = res.data?.patrolRoadName
                info.time = [res.data.yzpTime, res.data.yksTime, res.data.xczTime, res.data.jsTime, res.data.rwjsTime][res.data.status]


                // 如果是巡查工单 需要等待获取电话
                let patrolUserNameList = res.data?.patrolUserName?.split(',') || []
                let arrStr = []
                const userPromises = res.data?.patrolUserId?.split(',').map(async (t) => {
                    return await getUser(t);
                });

                Promise.all(userPromises)
                    .then((results) => {
                        // 所有请求完成后处理结果
                        // 在这里执行后续操作
                        results.map(item => {
                            patrolUserNameList.map(t => {
                                if (item.data.nickName == t) {
                                    let str = t + (item.data.phonenumber ? `-${item.data.phonenumber}` : '')
                                    arrStr.push(str)
                                }

                            })
                        })

                    }).then(res => {
                        info.usrName = arrStr
                        info.speed = data.speed || 0
                        info.id = data.id
                        // 设备平台 1-海康平台、2-平榆公司、3-车载监控平台
                        info.devicePlatform = data.devicePlatform || ''
                        info.devicePlatformDesc = data.devicePlatformDesc || ''
                        // 
                        info.vehicleIndexCode = data.vehicleIndexCode
                        this.info = info
                        console.log(data);


                        if (event) {

                            // 设置高德地图弹窗
                            let infoWindowContent = `
            <div class="map_tooltip">
                              <div class="close_btn" onClick="icon_click('close')">
                                ×
                            </div>
                            <div class="tooltip_title">
                                <div class="tooltip_title_name" title="${info.title}">${info.title}</div>
                            </div>
                            <div class="tooltip_location">
                                <span class="tooltip_title_item" title="${info.location}">${info.location}</span>
                                <span class="tooltip_start">${info.statusName}</span>
                            </div>

                            <div class="tooltip_info">
                                <ul>
                                    <li>
                                        <div class="info_left">车牌号码:</div>
                                        <div class="info_right" style="background-color: #2f7ef5;padding:0px 5px;line-height:25px;" title="${info.vehcli}">${info.vehcli}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">任务类型:</div>
                                        <div class="info_right">${info.typeName}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">速度:</div>
                                        <div class="info_right">${info.speed || 0}km/h</div>
                                    </li>
                                    <li>
                                        <div class="info_left">${info.type == 1 ? '巡查人员' : '清障人员'}:</div>
                                        <div class="info_right">${info.usrName}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">${info.type == 1 ? '巡查开始时间' : '清障开始时间'}:</div>
                                        <div class="info_right">${info.startTime}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">设备平台:</div>
                                        <div class="info_right">${info.devicePlatformDesc}</div>
                                    </li>
                                </ul>
                            </div>

                            <div class="icon-list">
                                <div class="icon video" onClick="icon_click('video')"></div>
                                <div class="icon trajectory" onClick="icon_click('trajectory')"></div>
                            </div>

                        </div>
            `
                            this.infoWindow = new AMap.InfoWindow({
                                content: infoWindowContent,
                                isCustom: true, //自定义窗体，设置为false为默认弹窗
                                // offset: new AMap.Pixel(25, -35), // 设置弹窗的位置
                                offset: new AMap.Pixel(0, 0), // 设置弹窗的位置

                            })
                            // this.infoWindow.open(this.map, event.target.getPosition());
                            this.infoWindow.open(this.map, this.map.getCenter());
                        }



                        setTimeout(() => {
                            this.positionx = { lat: data.lat, lng: data.lng }
                            this.show = true
                            // console.log('data=>',data);
                            // console.log('e=>',event);
                            // console.log(this.positionx);

                        }, 0)
                    })
                    .catch((error) => {
                        console.error('请求失败:', error);
                    });




            } else {
                if (data.id) {
                    res = await getInfo(data.id)
                    info.title = '[' + res.data.company + res.data.orgDesc + ']'
                    info.vehcli = res.data.wreckerNumber
                    info.typeName = '清障救援'
                    info.type = data.type
                    info.statusName = res.data.statusName
                    info.usrName = res.data.personnel
                    info.startTime = res.data.yksTime
                    info.location = res.data.section || '-' // res.data?.nodeList[0]?.locationName
                    info.time = [res.data.ypdTime, res.data.yksTime, res.data.zyzTime, res.data.yjsTime][res.data.status]

                }
                else {
                    info.title = '[平榆高速]'
                    info.vehcli = data.plateNo
                    info.typeName = '清障救援'
                    info.type = data.type
                    info.location = '平榆高速'
                    info.statusName = '在线'
                    info.usrName = '未记录'
                    info.startTime = '-'
                }


                // 如果是清障工单 需要等待获取电话
                let patrolUserNameList = res.data?.personnel?.split(',') || []
                let arrStr = []
                const userPromises = res.data?.personnelIds?.split(',').map(async (t) => {
                    return await getUser(t);
                });

                Promise.all(userPromises)
                    .then((results) => {
                        // 所有请求完成后处理结果
                        // 在这里执行后续操作
                        results.map(item => {
                            patrolUserNameList.map(t => {
                                if (item.data.nickName == t) {
                                    let str = t + (item.data.phonenumber ? `-${item.data.phonenumber}` : '')
                                    arrStr.push(str)
                                }

                            })
                        })

                    }).then(res => {
                        info.usrName = arrStr
                        info.speed = data.speed || 0
                        info.id = data.id
                        // 设备平台 1-海康平台、2-平榆公司、3-车载监控平台
                        info.devicePlatform = data.devicePlatform || ''
                        info.devicePlatformDesc = data.devicePlatformDesc || ''
                        this.info = info


                        if (event) {

                            // 设置高德地图弹窗
                            let infoWindowContent = `
            <div class="map_tooltip">
                              <div class="close_btn" onClick="icon_click('close')">
                                ×
                            </div>
                            <div class="tooltip_title">
                                <div class="tooltip_title_name" title="${info.title}">${info.title}</div>
                            </div>
                            <div class="tooltip_location">
                                <span class="tooltip_title_item" title="${info.location}">${info.location}</span>
                                <span class="tooltip_start">${info.statusName}</span>
                            </div>

                            <div class="tooltip_info">
                                <ul>
                                    <li>
                                        <div class="info_left">车牌号码:</div>
                                        <div class="info_right" style="background-color: #2f7ef5;padding:0px 5px;line-height:25px;" title="${info.vehcli}">${info.vehcli}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">任务类型:</div>
                                        <div class="info_right">${info.typeName}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">速度:</div>
                                        <div class="info_right">${info.speed || 0}km/h</div>
                                    </li>
                                    <li>
                                        <div class="info_left">${info.type == 1 ? '巡查人员' : '清障人员'}:</div>
                                        <div class="info_right">${info.usrName}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">${info.type == 1 ? '巡查开始时间' : '清障开始时间'}:</div>
                                        <div class="info_right">${info.startTime}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">设备平台:</div>
                                        <div class="info_right">${info.devicePlatformDesc}</div>
                                    </li>
                                </ul>
                            </div>

                            <div class="icon-list">
                                <div class="icon video" onClick="icon_click('video')"></div>
                                <div class="icon trajectory" onClick="icon_click('trajectory')"></div>
                            </div>

                        </div>
            `
                            this.infoWindow = new AMap.InfoWindow({
                                content: infoWindowContent,
                                isCustom: true, //自定义窗体，设置为false为默认弹窗
                                // offset: new AMap.Pixel(25, -35), // 设置弹窗的位置
                                offset: new AMap.Pixel(0, 0), // 设置弹窗的位置

                            })
                            // this.infoWindow.open(this.map, event.target.getPosition());
                            this.infoWindow.open(this.map, this.map.getCenter());
                        }



                        setTimeout(() => {
                            this.positionx = { lat: data.lat, lng: data.lng }
                            this.show = true
                            // console.log('data=>',data);
                            // console.log('e=>',event);
                            // console.log(this.positionx);

                        }, 0)
                    })
                    .catch((error) => {
                        console.error('请求失败:', error);
                    });


            }



            return

            info.speed = data.speed || 0
            info.id = data.id
            // 设备平台 1-海康平台、2-平榆公司、3-车载监控平台
            info.devicePlatform = data.devicePlatform || ''
            info.devicePlatformDesc = data.devicePlatformDesc || ''
            this.info = info


            if (event) {

                // 设置高德地图弹窗
                let infoWindowContent = `
            <div class="map_tooltip">
                              <div class="close_btn" onClick="icon_click('close')">
                                ×
                            </div>
                            <div class="tooltip_title">
                                <div class="tooltip_title_name" title="${info.title}">${info.title}</div>
                            </div>
                            <div class="tooltip_location">
                                <span class="tooltip_title_item" title="${info.location}">${info.location}</span>
                                <span class="tooltip_start">${info.statusName}</span>
                            </div>

                            <div class="tooltip_info">
                                <ul>
                                    <li>
                                        <div class="info_left">车牌号码:</div>
                                        <div class="info_right" style="background-color: #2f7ef5;padding:0px 5px;line-height:25px;" title="${info.vehcli}">${info.vehcli}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">任务类型:</div>
                                        <div class="info_right">${info.typeName}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">速度:</div>
                                        <div class="info_right">${info.speed || 0}km/h</div>
                                    </li>
                                    <li>
                                        <div class="info_left">${info.type == 1 ? '巡查人员' : '清障人员'}:</div>
                                        <div class="info_right">${info.usrName}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">${info.type == 1 ? '巡查开始时间' : '清障开始时间'}:</div>
                                        <div class="info_right">${info.startTime}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">设备平台:</div>
                                        <div class="info_right">${info.devicePlatformDesc}</div>
                                    </li>
                                </ul>
                            </div>

                            <div class="icon-list">
                                <div class="icon video" onClick="icon_click('video')"></div>
                                <div class="icon trajectory" onClick="icon_click('trajectory')"></div>
                            </div>

                        </div>
            `
                this.infoWindow = new AMap.InfoWindow({
                    content: infoWindowContent,
                    isCustom: true, //自定义窗体，设置为false为默认弹窗
                    // offset: new AMap.Pixel(25, -35), // 设置弹窗的位置
                    offset: new AMap.Pixel(0, 0), // 设置弹窗的位置

                })
                // this.infoWindow.open(this.map, event.target.getPosition());
                this.infoWindow.open(this.map, this.map.getCenter());
            }



            setTimeout(() => {
                this.positionx = { lat: data.lat, lng: data.lng }
                this.show = true
                // console.log('data=>',data);
                // console.log('e=>',event);
                // console.log(this.positionx);

            }, 0)
        },
        // 地图
        initMap2() {
            // 初始化统计图对象
            this.mapChart = echarts.init(document.getElementById('map_div'));
            // 注册地图(数据放在axios返回对象的data中)
            echarts.registerMap("SHANXI", chinaJSON);
            let series = []
            // this.pList = [
            //     { value: [113.36374, 36.178141], compony: '长治公司', type: 1 },
            //     { value: [113.849611, 40.005919], compony: '晋城公司', type: 1 },
            //     { value: [112.10148, 38.030201], compony: '太原公司', type: 2 },
            //     { value: [112.046445, 37.439448], compony: '测试公司', type: 2 },
            //     { value: [112.65043, 39.710017], compony: '吕梁南公司', type: 1 },
            // ]
            series = this.pList.map(t => {
                return {
                    type: 'scatter',
                    coordinateSystem: 'geo',
                    data: [t],
                    symbolSize: [22, 22],
                    // 设置自定义图片
                    symbol: '',
                    showEffectOn: 'render',
                    rippleEffect: {
                        number: 2, // 波纹数量
                        period: 2, // 动画周期 数值越大，波动越慢
                        scale: 4, // 动画中波纹的最大缩放比例
                        //涟漪特效相关配置
                        brushType: 'stroke', //波纹的绘制方式，可选 'stroke' 和 'fill'
                    },
                    hoverAnimation: true, //是否开启鼠标 hover 的提示动画效果
                    label: {
                        //图形上的文本标签，可用于说明图形的一些数据信息，比如值，名称等，
                        normal: {
                            // 自定义图标显示文字
                            show: false,
                            formatter: (t) => {
                                return t.data.compony
                            },
                            position: 'bottom',
                            fontSize: '10',
                            color: '#fff'
                        },
                    },
                    itemStyle: {
                        //图形样式，normal 是图形在默认状态下的样式；emphasis 是图形在高亮状态下的样式，比如在鼠标悬浮或者图例联动高亮时
                        normal: {
                            //散点的颜色
                            color: {
                                type: 'linear',  // 设置为线性渐变
                                x: 0,           // 渐变起点 x 坐标
                                y: 0,           // 渐变起点 y 坐标
                                x2: 1,          // 渐变终点 x 坐标
                                y2: 1,          // 渐变终点 y 坐标
                                colorStops: [
                                    {  // 渐变颜色的起始值
                                        offset: 0, color: t.companyType == 1 ? 'rgb(251, 191, 59)' : 'rgb(23, 248, 255)'  // 0% 处的颜色
                                    },
                                    {
                                        offset: 1, color: t.companyType == 1 ? 'rgb(251, 191, 59)' : 'rgb(23, 248, 255)'  // 100% 处的颜色
                                    }
                                ],
                                global: false
                            },
                            shadowBlur: 5,
                            shadowColor: 20,
                            fontSize: '16px',
                        },
                    },
                    zlevel: 1,
                }
            })


            // 设置图标
            series.map((t, i) => {
                if (this.pList[i].type == 1) {
                    t.symbol = 'image://' + require('@/assets/images/v1.6_home/xc_car.png')
                } else {
                    t.symbol = 'image://' + require('@/assets/images/v1.6_home/qz_car.png')

                }
            })


            // this.mapOption = {
            //     tooltip: {
            //         // show: true, //是否显示提示框组件，包括提示框浮层和 axisPointer。
            //         trigger: "item", //触发类型。item,axis,none
            //         enterable: true, //鼠标是否可进入提示框浮层中，默认为false，
            //         showContent: true, //是否显示提示框浮层
            //         triggerOn: "click", //提示框触发的条件(mousemove|click|none)
            //         // showDelay: 0, //浮层显示的延迟，单位为 ms，默认没有延迟，也不建议设置。在 triggerOn 为 'mousemove' 时有效。
            //         padding: [0, 0],
            //         position: 'bottom',
            //         hideDelay: 1, //浮层隐藏的延迟
            //         className: 'custom-tooltip-box',
            //         backgroundColor: "rgba(0,0,0,0)", //提示框浮层的背景颜色。
            //         borderColor: "rgba(0,0,0,0)",  //图形的描边颜色
            //         confine: true,//
            //         // alwaysShowContent: true,
            //         formatter: (o, ticket, callback) => {
            //             let data = o.data
            //             let str = ''
            //             let info = {}
            //             if (data.type == 1) {
            //                 gettReportRoadInfo(data.id).then(res => {
            //                     info.title = res.data?.companyDesc + res.data?.orgDesc
            //                     info.vehcli = res.data.patrolNub
            //                     info.typeName = '路网巡查'
            //                     info.type = data.type
            //                     info.statusName = res.data.statusName
            //                     info.usrName = res.data.patrolUserName
            //                     info.startTime = res.data.yksTime
            //                     info.startTime = res.data.yksTime
            //                     // console.log(res.data.childList[0]);
            //                     info.location = res.data?.patrolRoadName
            //                     info.time = [res.data.yzpTime, res.data.yksTime, res.data.xczTime, res.data.jsTime, res.data.rwjsTime][res.data.status]
            //                 }).then(res => {
            //                     getFindLatestGps(data?.inWorkVehicleList[0]?.vehicleIndexCode).then(res2 => {
            //                         info.id = data.id
            //                         info.speed = res2.data[0]?.speed
            //                         this.info = info
            //                         str = `
            //                 <div class="map_tooltip">
            //         <div class="tooltip_title" >
            //              <div class="tooltip_title_name" title="${info.title}">[${info.title}]</div> 
            //         <div class="tooltip_title_vehcli">${info.vehcli}</div>
            //          </div>
            //         <div class="tooltip_location">
            //          <span class="tooltip_title_item" title="${info.location}">${info.location}</span> 
            //          <span class="tooltip_start">${info.statusName}</span>    
            //         </div>

            //         <div class="tooltip_info">
            //             <ul>
            //                 <li>
            //                     <div class="info_left">任务类型:</div>
            //                     <div class="info_right">${info.typeName}</div>
            //                 </li>
            //                 <li>
            //                     <div class="info_left">速度:</div>
            //                     <div class="info_right">${info.speed || 0}km/h</div>
            //                 </li>
            //                 <li>
            //                     <div class="info_left">${info.type == 1 ? '巡查人员' : '清障人员'}:</div>
            //                     <div class="info_right">${info.usrName}</div>
            //                 </li>
            //                 <li>
            //                     <div class="info_left">${info.type == 1 ? '巡查开始时间' : '清障开始时间'}:</div>
            //                     <div class="info_right">${info.startTime}</div>
            //                 </li>
            //             </ul>
            //         </div>

            //         <div class="icon-list">
            //              <div class="icon video" onClick="icon_click('video')"></div>
            //              <div class="icon trajectory" onClick="icon_click('trajectory')"></div>
            //           </div>

            //     </div>

            //                     `
            //                         callback(ticket, str);
            //                     })
            //                 })

            //             } else {
            //                 getInfo(data.id).then(res => {
            //                     info.title = res.data.company + res.data.orgDesc
            //                     info.vehcli = res.data.wreckerNumber
            //                     info.typeName = '清障救援'
            //                     info.type = data.type
            //                     info.statusName = res.data.statusName
            //                     info.usrName = res.data.personnel
            //                     info.startTime = res.data.yksTime
            //                     info.location = res.data?.nodeList[0]?.locationName
            //                     info.time = [res.data.ypdTime, res.data.yksTime, res.data.zyzTime, res.data.yjsTime][res.data.status]
            //                 }).then(res => {
            //                     getFindLatestGps(data?.inWorkVehicleList[0]?.vehicleIndexCode).then(res2 => {
            //                         info.id = data.id
            //                         info.speed = res2.data[0]?.speed
            //                         this.info = info
            //                         str = `
            //                 <div class="map_tooltip">
            //         <div class="tooltip_title" >
            //             <div class="tooltip_title_name" title="${info.title}">[${info.title}]</div> 
            //         <div class="tooltip_title_vehcli">${info.vehcli}</div>
            //             </div>
            //         <div class="tooltip_location">
            //          <span class="tooltip_title_item" title="${info.location}">${info.location}</span> 
            //          <span class="tooltip_start">${info.statusName}</span>    
            //         </div>

            //         <div class="tooltip_info">
            //             <ul>
            //                 <li>
            //                     <div class="info_left">任务类型:</div>
            //                     <div class="info_right">${info.typeName}</div>
            //                 </li>
            //                 <li>
            //                     <div class="info_left">速度:</div>
            //                     <div class="info_right">${info.speed || 0}km/h</div>
            //                 </li>
            //                 <li>
            //                     <div class="info_left">${info.type == 1 ? '巡查人员' : '清障人员'}:</div>
            //                     <div class="info_right">${info.usrName}</div>
            //                 </li>
            //                 <li>
            //                     <div class="info_left">${info.type == 1 ? '巡查开始时间' : '清障开始时间'}:</div>
            //                     <div class="info_right">${info.startTime}</div>
            //                 </li>
            //             </ul>
            //         </div>

            //         <div class="icon-list">
            //              <div class="icon video" onClick="icon_click('video')"></div>
            //              <div class="icon trajectory" onClick="icon_click('trajectory')"></div>
            //           </div>

            //     </div>

            //                     `
            //                         callback(ticket, str);
            //                     })
            //                 })

            //             }

            //             return '-'
            //         }

            //     },
            //     //地理坐标系组件。地理坐标系组件用于地图的绘制，支持在地理坐标系上绘制散点图，线集。
            //     geo: {
            //         show: true,
            //         map: "SHANXI",
            //         roam: false,
            //         // 渲染比例
            //         zoom: 1.25,
            //         label: {
            //             normal: {
            //                 show: true,
            //                 fontSize: '10',
            //                 // 默认地图模块字体颜色（当前代码生效）
            //                 color: '#ccc',
            //                 formatter: function (params) {
            //                     return params.name
            //                 },
            //             },
            //             emphasis: { //动态展示的样式
            //                 // 鼠标悬停地图模块字体颜色（当前代码生效）
            //                 show: true,
            //                 color: '#fff',
            //             },
            //         },

            //         itemStyle: {
            //             normal: {
            //                 borderWidth: 2,
            //                 // 每个模块边框的描述
            //                 borderColor: "#93eefa", //图形的描边颜色
            //                 areaColor: "#2070ed", //图形的颜色 #eee
            //             },
            //         },
            //         // 鼠标悬停高亮配置
            //         emphasis: {
            //             textStyle: {
            //                 show: false,
            //                 color: '#fff',
            //                 fontSize: 16,
            //             },

            //             // 鼠标悬停每个模块高亮样式
            //             itemStyle: {
            //                 //多边形样式
            //                 areaColor: "#21a3f1",
            //                 shadowBlur: 20,//发光图形阴影的模糊大小
            //                 shadowColor: 'rgba(2, 144, 237, 1)'//阴影颜色

            //             },

            //         },


            //     },
            //     series: series,
            // };

            // // 给地图上绑定点击事件
            // // this.mapChart.on('click', function (params) {
            // //     // 判断是否点击的是地图上的车辆图标
            // //     if (params.componentSubType == "scatter") {
            // //         // 把当前点的数据传过去 通过下面方法获取弹窗数据
            // //         this.handlePoint(params.data)
            // //     }
            // // }.bind(this))

            // this.mapChart.setOption(this.mapOption);

            // // 设置默认高亮
            // this.mapChart.dispatchAction({
            //     type: "highlight",
            //     seriesIndex: 0,
            //     dataIndex: 0,
            // });
        },



        getBoundary(city) {

            const { BMap, map } = this;
            const bdary = new BMap.Boundary();
            bdary.get(city, function (rs) {//获取行政区域



                // console.log('rs.boundaries', rs.boundaries)
                const count = rs.boundaries.length;
                if (count === 0) {
                    return;
                }
                map.clearOverlays();        //清除地图覆盖物
                let locPoints = rs.boundaries[0];



                //!!!这个主要解决有些区域遮罩层不全问题
                rs.boundaries.forEach((item) => {
                    if (item.split(";").length > locPoints.length) {
                        locPoints = item;
                    }
                })
                //多边形的坐标点数组
                let plyPoints = [];
                locPoints.split(';').map(item => {
                    item = item.split(',');
                    plyPoints.push(new BMap.Point(item[0], item[1]));
                })




                //!!!!是画边界线的
                const polygon = new BMap.Polygon(plyPoints, { strokeColor: '#069DED', strokeWeight: 4, strokeOpacity: 0, fillColor: '', fillOpacity: 0 })
                polygon.disableMassClear()
                map.addOverlay(polygon);
                const EN_JW = new BMap.Point(180, 90) // 东北角
                const NW_JW = new BMap.Point(-180, 90) // 西北角
                const WS_JW = new BMap.Point(-180, -90) // 西南角
                const SE_JW = new BMap.Point(180, -90) // 东南角
                // 添加环形遮罩层
                if (plyPoints.length > 0) {
                    plyPoints.push(plyPoints[0])
                }
                plyPoints.push(EN_JW)
                plyPoints.push(SE_JW)
                plyPoints.push(WS_JW)
                plyPoints.push(NW_JW)
                plyPoints.push(EN_JW)
                // console.log('plyPoints', plyPoints)
                // 遮罩层配置
                const mask = new BMap.Polygon(plyPoints, {
                    strokeColor: 'none',
                    fillColor: '#013aa6',
                    strokeOpacity: 1,
                    fillOpacity: 1
                })
                mask.disableMassClear()
                map.addOverlay(mask);




            });

            setTimeout(() => {
                this.getRegion();
            }, 200);


        },

        // 绘制市的轮廓
        getRegion() {
            var regionNum = 0;
            var dataArr = [
                {
                    "name": '太原市',
                    "cp": [112.209248, 37.957014]
                },
                {
                    "name": "大同市",
                    "cp": [113.295259, 40.09031]
                },
                {
                    "name": "阳泉市",
                    "cp": [113.583285, 37.961188]
                },
                {
                    "name": "长治市",
                    "cp": [113.013556, 36.491112]
                },
                {
                    "name": "晋城市",
                    "cp": [112.851274, 35.497553]
                },
                {
                    "name": "朔州市",
                    "cp": [112.633387, 39.531261]
                },
                {
                    "name": "晋中市",
                    "cp": [113.106465, 37.396495]
                },
                {
                    "name": "运城市",
                    "cp": [111.003957, 35.022778]
                },
                {
                    "name": "忻州市",
                    "cp": [112.333538, 38.71769]
                },
                {
                    "name": "临汾市",
                    "cp": [111.517973, 36.08415]
                },
                {
                    "name": "吕梁市",
                    "cp": [111.134335, 37.524366]
                },
            ];

            dataArr.forEach(element => {
                regionNum++;
                var bdary = new BMap.Boundary();
                bdary.get(element['name'], rs => {
                    var count = rs.boundaries.length;
                    for (let i = 0; i < count; i++) {
                        var ply = new BMap.Polygon(rs.boundaries[i], {
                            strokeWeight: 1, strokeColor: '#93effa', fillOpacity: 1, fillColor: '#2070ed'
                        });
                        this.map.addOverlay(ply);
                    }
                    this.citySetLabel(new BMap.Point(element['cp'][0], element['cp'][1]), element['name']);
                    regionNum--;
                });
            });
        },

        citySetLabel(cityCenter, cityName) {
            var label = new BMap.Label(cityName, {
                offset: new BMap.Size(-20, -10),
                position: cityCenter
            });
            label.setStyle({
                border: 'none',
                background: 'transparent',
                'font-size': '14px',
                color: '#fff',
            });
            this.map.addOverlay(label);
        },




        handlerMap({ BMap, map }) {
            //	!!!这里解决BMap报undefined
            this.BMap = BMap;
            this.map = map
            this.getBoundary('山西省')

        },




    },
};
</script>

<style>
.home_cascader .el-cascader-panel .el-radio {
    width: 100%;
    height: 100%;
    z-index: 10;
    position: absolute;
    top: 10px;
    right: 10px;
}

/* 选择框背景 */
.home_cascader .el-cascader-panel .el-cascader-menu {
    background-color: #013baa;
    border-color: #013baa;
}

.home_cascader .el-cascader-panel .el-cascader-menu .el-cascader-node {
    color: #fff;
}

/* 鼠标悬停颜色 */
.home_cascader .el-cascader-menu .el-cascader-node:not(.is-disabled):hover {
    background-color: #74c0ff;
}

.home_cascader1 .el-scrollbar .el-scrollbar__view {
    background-color: #013baa;
    border-color: #013baa;
}

.home_cascader1 .el-scrollbar .el-scrollbar__view .el-select-dropdown__item {
    color: #fff;
}

/* 鼠标悬停颜色 */
.home_cascader1 .el-scrollbar .el-scrollbar__view .el-select-dropdown__item:not(.is-disabled):hover {
    background-color: #74c0ff;
}

/* 去掉高德地图logo */
.amap-logo {
    display: none !important;
}

.amap-copyright {
    visibility: hidden !important;
}




.home_cascader .el-cascader-panel .el-radio__input {
    visibility: hidden;
}

.home_cascader .el-cascader-panel .el-cascader-node__postfix {
    top: 10px;
}


/* 日期选择框 */
.home_picker.el-picker-panel {
    background-color: #013baa;
    color: #fff;
}

.home_picker.el-picker-panel .el-date-picker__header .el-picker-panel__icon-btn {
    color: #fff;
}

.home_picker .el-date-picker__header-label {
    color: #fff;
}

.home_picker .el-picker-panel__content .el-date-table tbody tr:first-child th {
    color: #fff !important;
}
</style>

<style lang="scss" scoped>
.amapBox {
    width: 100%;
    height: calc(100% - 48px);
    position: relative;

    .default_btn {
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 999;
        padding: 0px 10px;
        display: flex;
        justify-content: center;
        align-content: center;
        color: #85E1FF;
        font-size: 14px;
        cursor: pointer;
        background: rgba(6, 77, 148, .3);
        border-radius: 999px;
        opacity: 1;
        border: 1px solid #85E1FF;
    }

}


// 表格弹窗
.table_dialog::v-deep .el-dialog__wrapper {
    // background-color: rgba(255, 255, 255, 0) !important;

    .el-dialog {
        background-color: transparent;
        background-image: url('../assets/images/v1.6_home/video_kuang.png');
        background-size: 100% 100%;
        background-repeat: no-repeat;

        &:not(.is-fullscreen) {
            margin-top: 20vh !important;

        }

        /*修改表头背景色*/
        .vxe-table--header-wrapper,
        .vxe-header--row,
        .vxe-table--header {
            background-color: #03357c;
        }

        /*调整表格 单元格背景颜色*/
        .vxe-table .vxe-table--body-wrapper,
        .vxe-table .vxe-table--footer-wrapper {
            background-color: #002c6b;
        }

        /*调整表格文字及位置*/
        .vxe-table .vxe-body--column,
        .vxe-table .vxe-footer--column,
        .vxe-table .vxe-header--column {
            position: relative;
            line-height: 24px;
            text-align: center;
            color: #ffffff;
            background-color: #002c6b;

        }

        /*调整表头首行  line 的颜色*/
        .vxe-table .vxe-table--header-wrapper .vxe-table--header-border-line {
            position: absolute;
            left: 0;
            bottom: 0;
            height: 0;
            border-bottom: 1px solid #e8eaec;
        }

        .vxe-body--row.row--hover {
            background-color: rgba(255, 255, 255, 0.3) !important;
        }

        .vxe-table--main-wrapper .vxe-table--body-wrapper {

            min-height: 0 !important;
        }

        /*表格滚动条样式*/
        .vxe-table--body-wrapper::-webkit-scrollbar {
            width: 8px;
        }

        .vxe-table--body-wrapper::-webkit-scrollbar-thumb {
            border-radius: 5px;
            height: 50px;
            background-color: #5C6974 !important;
            border-radius: 30px !important;
        }

        .vxe-table--body-wrapper::-webkit-scrollbar-track {
            box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2);
            border-radius: 2px;
            background: rgba(0, 0, 0, 0.4);
        }


        .vxe-table.border--default .vxe-table--header-wrapper,
        .vxe-table.border--full .vxe-table--header-wrapper,
        .vxe-table.border--outer .vxe-table--header-wrapper {
            background-color: #113238;

        }

        /*有垂直 垂直下拉时  右上角处多出块状 背景色调整*/
        .vxe-table--header-wrapper {
            background-color: transparent !important;
        }


        .el-dialog__header {
            // height: 0;
            // padding: 0;
            padding-top: 30px;
            padding-bottom: 0;

            .header-title {
                display: flex;
                align-items: center;
                justify-content: space-between;

                .title-text {
                    font-size: 16px;
                    color: #FFFFFF;
                    font-weight: bold;
                }

                .title_right {
                    display: flex;

                    .title-close {
                        border-radius: 50%;
                        border: 1px solid #2F7EF5;
                        color: #2F7EF5;
                        padding: 0 8px;
                        text-align: center;
                        cursor: pointer;
                    }

                    .indicator_analysis {
                        color: #fff;
                        border-radius: 999px;
                        padding: 5px 15px;
                        cursor: pointer;
                        border-radius: 999px;
                        background-image: url('../assets/images/v1.6_home/type_name.png');
                        background-size: 100% 100%;
                        background-repeat: no-repeat;
                        font-size: 12px;
                        margin-right: 12px;
                    }
                }
            }


        }

        .el-dialog__body {
            padding: 10px 20px;
            color: #a8c0e1;

            .table_div {
                padding: 15px;
            }

            .el_body_content {
                .dialog_title {
                    display: flex;
                    justify-content: space-between;
                    font-size: 16px;
                    border-bottom: 1px solid rgba(255, 255, 255, .2);
                    padding-bottom: 8px;


                }


            }
        }

        .el-dialog__footer {
            display: flex;
            justify-content: center;

            .dialog-footer {
                display: flex;

                .dialog-footer_btn {
                    color: #fff;
                    border-radius: 999px;
                    padding: 3px 15px;
                    border: 3px solid #1c53a2;
                    cursor: pointer;
                }

                .black_btn {
                    margin-right: 8px;
                }
            }

        }
    }

}


// 发送弹窗
.send_Dialog ::v-deep .el-dialog__wrapper {
    // 遮罩层透明度

    .el-dialog {
        background-color: rgba(255, 255, 255, 0);
        background-image: url('../assets/images/v1.6_home/juxing.png');
        background-size: 100% 100%;
        background-repeat: no-repeat;
        margin-left: 45vw;

        &:not(.is-fullscreen) {
            margin-top: 40vh !important;

        }

        .el-dialog__header {
            height: 0;
            padding: 0;
        }

        .el-dialog__body {
            padding: 20px 20px 0;
            color: #a8c0e1;

            .el_body_content {
                .dialog_title {
                    display: flex;
                    justify-content: space-between;
                    font-size: 16px;
                    border-bottom: 1px solid rgba(255, 255, 255, .2);
                    padding-bottom: 8px;
                    padding-left: 25px;


                }

                .item_list {
                    display: flex;
                    align-items: center;
                    padding: 15px;
                    font-size: 15px;
                    width: 90%;
                    margin: 0 auto;

                    .item_right {
                        flex: 1;
                        margin-left: 8px;
                        color: #d3d6da;
                        font-weight: 500;
                    }
                }
            }

            .el-input__inner {
                background-color: #0d336a;
                color: #fff;
                border-color: rgba(47, 126, 245, 1);

                &::placeholder {
                    color: #fff;
                }
            }
        }

        .el-dialog__footer {
            display: flex;
            justify-content: center;

            .dialog-footer {
                display: flex;

                .dialog-footer_btn {
                    color: #fff;
                    border-radius: 999px;
                    padding: 5px 15px;
                    cursor: pointer;
                    border-radius: 999px;
                    background-image: url('../assets/images/v1.6_home/type_name.png');
                    background-size: 100% 100%;
                    background-repeat: no-repeat;
                    font-size: 12px;
                }

                .black_btn {
                    margin-right: 8px;

                }
            }

        }
    }

}


// 去掉百度地图logo
::v-deep {
    .BMap_cpyCtrl {
        display: none;
    }

    .anchorBL {
        display: none;
    }
}

// 百度地图的tooltip

::v-deep .BMap_pop {
    padding: 0;
    background-color: transparent !important;



    // 给子盒子自定义样式
    .map_tooltip {
        background-image: url('../assets/images/v1.6_home/tooltip_kuang2.png');

        background-size: 100% 100%;
        background-repeat: no-repeat;
        color: #fff;
        width: 360px;
        height: 100%;
        padding: 20px;
        padding-top: 25px;
        box-sizing: border-box;
        position: relative;
        left: 0;
        top: 0;
        font-size: 12px;



        .tooltip_title {
            color: #B6CEEF;
            line-height: 18px;
            font-size: 14px;
            font-weight: 900;
            box-sizing: border-box;
            z-index: 2;

            display: flex;
            align-items: center;

            .tooltip_title_name {
                max-width: 75%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                margin-right: 5px;
            }

            .tooltip_title_vehcli {
                max-width: 25%;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }

        }

        .tooltip_location {

            display: flex;
            align-items: center;
            margin: 10px 5px;

            .tooltip_title_item {
                background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                -webkit-background-clip: text;
                color: transparent;
                font-size: 16px;
                line-height: 16px;
                margin-right: 8px;
                padding-left: 8px;
                position: relative;
                box-sizing: border-box;
                max-width: 77%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;

                &::before {
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-40%);
                    display: block;
                    content: '';
                    width: 2px;
                    height: 12px;
                    background-color: #2F7EF5;
                }
            }

            .tooltip_start {
                border-radius: 999px;
                padding: 0px 9px;
                color: rgba(255, 255, 255, .8);
                background-color: #fabf49;
                width: 55px;
            }


        }


        .tooltip_info {
            padding: 0 15px;

            ul {
                padding: 0;

                li {
                    list-style: none;
                    display: flex;
                    align-items: center;
                    width: 100%;
                    line-height: 30px;
                    color: rgba(255, 255, 255, .8);

                    .info_left {
                        margin-right: 5px;
                    }
                }
            }
        }


        .icon-list {
            display: flex;
            justify-content: flex-start;
            padding: 0px 15px 10px;
            box-sizing: border-box;

            .icon {
                width: 25px;
                height: 25px;
                background: rgba(4, 39, 138, 0.8);
                border: 1px solid rgba(255, 255, 255, .2);
                border-radius: 2px;
                box-sizing: border-box;
                cursor: pointer;
                position: relative;
                margin-right: 8px;

                &::after {
                    display: block;
                    content: '';
                    width: 21px;
                    height: 19px;
                    background-image: url('../assets/images/v1.6_home/video.png');
                    background-size: 100% 100%;
                    background-repeat: no-repeat;
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                }

                &:nth-child(2) {
                    &::after {
                        background-image: url('../assets/images/v1.6_home/trajectory.png');
                    }
                }

                // &:nth-child(3) {
                //     &::after {
                //         background-image: url('../assets/images/v1.6_home/发送.png');
                //     }
                // }
            }
        }
    }

    .BMap_bubble_title {
        color: #fff;
        font-size: 18px;
        /*font-weight: bold;*/
        text-align: left;
        background: transparent !important;
    }


    .BMap_top {
        background: transparent !important;
        border: 0 !important;
    }

    .BMap_center {
        width: 251px !important;
        border: 0 !important;
        background: transparent !important;
    }

    .BMap_bottom {
        border: 0 !important;
        background: transparent !important;
    }

    div:nth-child(3) {
        background: transparent !important;
    }

    div:nth-child(3) div {
        border-radius: 7px;
        background: transparent !important;
        border: 0 !important;
    }

    &>div:nth-child(1) {
        border-radius: 7px 0 0 0;
        background: transparent !important;
        border: 0 !important;
    }

    &>div:nth-child(1)>div {
        border-radius: 7px 0 0 0;
        background: transparent !important;
        border: 0 !important;
    }


    div:nth-child(5) {
        border-radius: 0 0 0 7px;
        background: transparent !important;
        border: 0 !important;
    }

    div:nth-child(5)>div {
        background: transparent !important;
        border: 0 !important;
    }

    div:nth-child(5) div {
        border-radius: 7px;
        background: transparent !important;
    }

    div:nth-child(7) {
        background: transparent !important;

    }

    div:nth-child(7)>div {
        background: transparent !important;
        border: 0 !important;

    }

    div:nth-child(7) div {
        border-radius: 7px;
        background: transparent !important;
    }

    div:nth-child(8) div {
        /*border-radius:7px;*/
        background: transparent !important;
    }



}



// 给高亮车标加动画
@keyframes upDown {
    0% {
        transform: translateY(-30%);
    }

    ;

    100% {
        transform: translateY(0%);

    }
}

::v-deep .amap-box .amap-marker {
    .amap-icon.active_icon {
        &::before {
            display: inline-block;
            content: '';
            position: absolute;
            left: 5px;
            top: -5px;
            border: 10px solid #06cdc2;
            border-right-color: transparent;
            border-left-color: transparent;
            border-bottom-color: transparent;
            animation: upDown 1s infinite alternate;

        }
    }
}

// 高德地图的tooltip
::v-deep .amap-info-contentContainer {

    // 给子盒子自定义样式
    .map_tooltip {
        background-image: url('../assets/images/v1.6_home/tooltip_kuang2.png');

        background-size: 100% 100%;
        background-repeat: no-repeat;
        color: #fff;
        width: 360px;
        height: 100%;
        padding: 20px;
        padding-top: 25px;
        box-sizing: border-box;
        position: relative;
        left: 0;
        top: 0;
        font-size: 12px;


        .close_btn {
            position: absolute;
            right: 6px;
            top: 16px;
            padding: 6px;
            color: #ccc;
            font-size: 16px;
            box-sizing: border-box;
            cursor: pointer;
        }



        .tooltip_title {
            color: #B6CEEF;
            line-height: 18px;
            font-size: 14px;
            font-weight: 900;
            box-sizing: border-box;
            z-index: 2;

            display: flex;
            align-items: center;

            .tooltip_title_name {
                max-width: 75%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                margin-right: 5px;
            }

            .tooltip_title_vehcli {
                max-width: 25%;
                overflow: hidden;
                white-space: nowrap;
                text-overflow: ellipsis;
            }

        }

        .tooltip_location {

            display: flex;
            align-items: center;
            margin: 10px 5px;

            .tooltip_title_item {
                background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                -webkit-background-clip: text;
                color: transparent;
                font-size: 16px;
                line-height: 16px;
                margin-right: 8px;
                padding-left: 8px;
                position: relative;
                box-sizing: border-box;
                max-width: 77%;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;

                &::before {
                    position: absolute;
                    left: 0;
                    top: 50%;
                    transform: translateY(-40%);
                    display: block;
                    content: '';
                    width: 2px;
                    height: 12px;
                    background-color: #2F7EF5;
                }
            }

            .tooltip_start {
                border-radius: 999px;
                padding: 0px 9px;
                color: rgba(255, 255, 255, .8);
                background-color: #fabf49;
                width: 55px;
            }


        }


        .tooltip_info {
            padding: 0 15px;

            ul {
                padding: 0;

                li {
                    list-style: none;
                    display: flex;
                    align-items: center;
                    width: 100%;
                    line-height: 30px;
                    color: rgba(255, 255, 255, .8);

                    .info_left {
                        margin-right: 5px;
                    }
                }
            }
        }


        .icon-list {
            display: flex;
            justify-content: flex-start;
            padding: 0px 15px 10px;
            box-sizing: border-box;

            .icon {
                width: 25px;
                height: 25px;
                background: rgba(4, 39, 138, 0.8);
                border: 1px solid rgba(255, 255, 255, .2);
                border-radius: 2px;
                box-sizing: border-box;
                cursor: pointer;
                position: relative;
                margin-right: 8px;

                &::after {
                    display: block;
                    content: '';
                    width: 21px;
                    height: 19px;
                    background-image: url('../assets/images/v1.6_home/video.png');
                    background-size: 100% 100%;
                    background-repeat: no-repeat;
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    transform: translate(-50%, -50%);
                }

                &:nth-child(2) {
                    &::after {
                        background-image: url('../assets/images/v1.6_home/trajectory.png');
                    }
                }

                // &:nth-child(3) {
                //     &::after {
                //         background-image: url('../assets/images/v1.6_home/发送.png');
                //     }
                // }
            }
        }
    }



}


// 筛选条件的样式
::v-deep .params .el-form-item {
    .el-form-item__label {

        color: #fff;
        font-weight: 400;
        font-size: 14px;
    }

    .el-form-item__content {

        // 下拉输入框的样式
        .el-input__inner {
            background-color: #124fbc;
            color: rgba(47, 126, 245, 1);
            border-color: rgba(47, 126, 245, 1);
            border-radius: 8px;

            &::placeholder {
                color: #36bcf9;
            }
        }

        .el-radio-group {
            font-family: Microsoft YaHei;

            .el-radio__inner {
                background-color: #003391;
                border-color: #022f5b;

            }

            .el-radio__label {
                color: rgba(57, 197, 255, 1);
            }

            .el-radio__input.is-checked .el-radio__inner {
                background-color: #82b4ff;
                border-color: #82b4ff;

                &::after {
                    background-color: #022f5b;
                }
            }

            .el-radio.is-checked .el-radio__label {
                color: #fff;
            }

        }
    }

}

::v-deep .tip-select .el-input__inner {
    background-color: #124fbc;
    color: rgba(47, 126, 245, 1);
    border-color: rgba(47, 126, 245, 1);
    border-radius: 8px;

    &::placeholder {
        color: #36bcf9;
    }
}

// 路网进度条
.roadTop_p ::v-deep .el-progress .el-progress-bar .el-progress-bar__outer {
    // 修改进度条背景色 
    background-color: #1b57c9 !important;

    // 修改当前进度的颜色
    .el-progress-bar__inner {
        background: linear-gradient(89deg, #008AFF 20%, #00F6FF 90%);
    }
}

// 清障进度条
.rate-div ::v-deep .el-progress {

    .el-progress-circle {
        .el-progress-circle__track {
            stroke: #3a5680;
        }
    }

    &.circle2 .el-progress-bar .el-progress-bar__outer {
        background-color: #1b57c9 !important;
    }

    // 修改圆形进度条里面的文字样式
    .el-progress__text {
        font-size: 9px !important;
        color: #fff !important;
        font-weight: 800;
    }
}

// 把清障的圆形进度条的svg换成 #write 的
// .circle2 ::v-deep svg>path:nth-child(2) {
//     stroke: url(#write);
// }

// 设置背景图
#kuang {
    background-image: url('../assets/images/v1.6_home/kuang2.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
}

.homepage {
    height: calc(100vh - 70px);
    box-sizing: border-box;
    padding: 0px 14px 10px;
    font-family: 'home_font'; //引入字体


    font-weight: 400;
    margin-top: -1px;

    // height: 90%;
    overflow: auto;
    // background-color: rgba(1, 59, 169, 1);
    background-image: url('../assets/images/v1.6_home/bg.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;


    #home_num_font {
        font-family: 'home_num_font'; //引入字体
    }

    .params {
        // background-color: #042047;
        padding: 15px;
        margin-bottom: 15px;
        margin-top: 15px;
        color: #fff;
    }


    .content {
        display: flex;
        justify-content: space-between;
        align-items: center;

    }


    .overlay_xx {
        margin: 4px 5px 4px 4px;
        font-size: 14px;
        width: 300px;
        background-color: #FFFFFF;
        color: #000;
        border: 2px solid #FF6000
    }


    // 边框样式
    .card_border {
        border: 1px solid rgba(29, 162, 255, .5);
        flex: 1;
        border-top-color: transparent;
        box-sizing: border-box;
        // background: #45CCF8 linear-gradient(to bottom, #092850 70%, #022754 0%);
        width: 100%;
        display: flex;
        flex-direction: column;
        flex: 1;

    }

    .home_left,
    .home_right {
        height: 812px;
        width: 30%;
        // background-color: #fff;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex-shrink: 0;

        .left-top {
            // height: 49%;
            flex: 1;
            // background-color: #001837;
            display: flex;
            flex-direction: column;



            .road-top {
                margin: 10px 20px 0 20px;
                display: flex;
                justify-content: space-between;
                font-size: 12px;
                // border: 1px dashed #9da6cb;

                .roadTop_p {
                    margin: 0;
                    font-weight: 700;
                    font-size: 18px;
                    line-height: 30px;
                    width: 100%;
                    background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                    -webkit-background-clip: text;
                    color: transparent;


                }

                .roadTop_div {
                    display: flex;
                    align-items: center;

                    .up_arrow {
                        width: 8px;
                        height: 10px;
                        background-image: url('../assets/images/v1.6_home/up_arrow.png');
                        background-size: 100% 100%;
                        background-repeat: no-repeat;
                    }

                    .down_arrow {
                        width: 8px;
                        height: 10px;
                        background-image: url('../assets/images/v1.6_home/down_arrow.png');
                        background-size: 100% 100%;
                        background-repeat: no-repeat;
                    }

                    .roadTop_p2_tb {
                        color: #aec6e6;
                    }

                    .roadTop_p2_tb_data {
                        color: #e24e51;
                        margin-right: 3px;

                        &.roadTop_p2_tb_data2 {
                            color: #3cc93d;
                        }
                    }
                }

                .roadTop_span {
                    font-weight: 400;
                    color: #aec6e6;

                }

                .roadTop_one {
                    // width: 32%;
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    justify-content: center;
                    padding: 15px;
                }

                .roadTop_two {
                    position: relative;

                    &::before {
                        content: '';
                        position: absolute;
                        left: 0;
                        width: 1px;
                        height: 50%;
                        background-color: rgba(47, 126, 245, .4);
                    }

                    &::after {
                        content: '';
                        position: absolute;
                        right: 0;
                        width: 1px;
                        height: 50%;
                        background-color: rgba(47, 126, 245, .4);
                    }
                }

                .roadTop_three {
                    width: 35%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;

                    .roadTop_three_div {
                        width: 100%;
                        display: flex;
                        justify-content: space-between;
                        color: #aec6e6;
                        align-items: center;

                        .roadTop_three_span {
                            font-size: 18px;
                            background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                            -webkit-background-clip: text;
                            color: transparent;
                            font-weight: 600;
                        }
                    }
                }
            }

            .road-middle {
                width: 86%;
                height: 41%;
                // background: #F9F9F9;
                box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.1);
                border-radius: 6px 6px 6px 6px;
                opacity: 1;
                margin: 20px auto;
                position: relative;
                background-image: url('../assets/images/v1.6_home/base.png');
                background-size: 40% 50%;
                background-repeat: no-repeat;
                background-position: 50% 80%;
                // &::before {
                //     content: "";
                //     position: absolute;
                //     top: -15px;
                //     left: 53%;
                //     transform: translateX(-50%);
                //     border-bottom: 20px solid #F9F9F9;
                //     border-left: 20px solid transparent;
                //     border-right: 20px solid transparent;
                // }
            }

            .road-bottom {
                width: 86%;
                height: 20%;
                // background: #EAFAF8;
                border-radius: 4px 4px 4px 4px;
                opacity: 1;
                margin: 0 auto;
                display: flex;
                align-items: center;
                padding: 0 40px;

                .p_list {
                    margin-left: 25px;



                    .first-p {
                        margin: 0;
                        font-weight: 400;
                        font-size: 14px;
                        color: #B6CEEF;

                    }

                    .second-p {
                        margin: 0;
                        font-size: 20px;

                        font-weight: 700;
                        background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                        -webkit-background-clip: text;
                        color: transparent;
                    }
                }


            }
        }

        .left-bottom {
            // height: 49%;
            flex: 1;
            // background-color: #fff;
            display: flex;
            flex-direction: column;
            position: relative;
            margin-top: 15px;

            .clear-top {
                padding: 10px;
                margin: 10px 20px;

                display: flex;
                justify-content: space-between;

                .roadTop_div {
                    display: flex;
                    align-items: center;

                    .up_arrow {
                        width: 8px;
                        height: 10px;
                        background-image: url('../assets/images/v1.6_home/up_arrow.png');
                        background-size: 100% 100%;
                        background-repeat: no-repeat;
                    }

                    .down_arrow {
                        width: 8px;
                        height: 10px;
                        background-image: url('../assets/images/v1.6_home/down_arrow.png');
                        background-size: 100% 100%;
                        background-repeat: no-repeat;
                    }

                    .roadTop_p2_tb {
                        color: #aec6e6;
                    }

                    .roadTop_p2_tb_data {
                        color: #e24e51;
                        margin-right: 3px;

                        &.roadTop_p2_tb_data2 {
                            color: #3cc93d;
                        }
                    }
                }

                .clearTop_one {
                    width: 33%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    color: #B6CEEF;
                    font-size: 12px;

                    .clearTop_p {
                        margin: 5px 0;
                        font-weight: 700;
                        line-height: 30px;
                        font-size: 18px;

                        // color: #222222;
                        background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                        -webkit-background-clip: text;
                        color: transparent;
                    }

                    .clearTop_span {
                        font-weight: 400;
                        // color: #666666;
                    }

                    .clearTop-div {
                        border-radius: 255px 255px 255px 255px;
                        opacity: 1;
                        width: 104px;
                        height: 28px;
                        font-size: 12px;
                        font-weight: 400;
                        text-align: center;
                        line-height: 28px;
                    }
                }
            }

            .clear-middle {
                width: 100%;
                padding: 10px 20px;
                height: 30%;
                box-sizing: border-box;

                .title-p {
                    font-size: 14px;
                    font-weight: 700;
                    color: #B6CEEF;
                    margin: 0 0 7px 0;
                }

                .clearMiddle-div {

                    height: 70%;
                    margin-top: 7px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;

                    .rate-div {
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        height: 100%;
                        width: 49%;
                        // background: #F9F9F9;
                        // box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.1);
                        // border-radius: 4px 4px 4px 4px;
                        opacity: 1;
                        padding: 5px 35px 5px 15px;
                        color: #fff;
                        font-size: 12px;
                        box-sizing: border-box;

                        .rate_title {
                            width: 100%;
                            display: flex;
                            align-items: center;
                            justify-content: space-between;

                            .rate_percentage {
                                color: #aec6e6;


                                span {
                                    font-size: 18px;
                                    background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                                    -webkit-background-clip: text;
                                    color: transparent;
                                    font-weight: 600;
                                    margin-right: 3px;
                                }
                            }
                        }

                        .rate-p {
                            font-weight: 400;
                            // color: #1D2129;  
                        }


                    }
                }
            }

            .clear-bottom {
                width: 86%;
                margin: 0 auto;
                // height: 34%;
                flex: 1;

                .title-p {
                    font-size: 14px;
                    font-weight: 700;
                    color: #B6CEEF;
                    margin: 0 0 7px 0;


                }
            }
        }
    }

    .home_middle {
        height: 100%;
        padding: 10px;
    }

    .home {
        .car-tip {
            margin-bottom: 10px;
            display: flex;
            // background: #F9F9F9;
            // border-radius: 4px 4px 4px 4px;
            opacity: 1;
            width: 100%;
            z-index: 999;
            font-size: 20px;
            font-weight: 900;
            height: 48px;
            // padding: 0 45px;
            justify-content: space-between;
            color: #aec6e6;

            .tip-road {
                position: relative;
                width: 30%;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 12px;
                font-weight: 400;


            }

            .tip-select {
                display: flex;
                justify-content: center;
                align-items: center;
            }


            .tip-p {
                font-weight: 700;
                font-size: 20px;
                margin: 0 4px 0 0;
                background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                -webkit-background-clip: text;
                color: transparent;
            }
        }


        .btn_x {
            z-index: 999;
            position: absolute;
            right: 20px;
            bottom: 20px;
            padding: 6px 10px;
            display: flex;
            justify-content: center;
            align-content: center;
            color: #85E1FF;
            font-size: 14px;
            // background: linear-gradient(to right, #AE2FE1, #034DFE);
            cursor: pointer;

            background: rgba(6, 77, 148, .3);
            border-radius: 14px 14px 14px 14px;
            opacity: 1;
            border: 1px solid #85E1FF;

        }

        .border1 {
            box-sizing: border-box;
            //width: 500px;
            height: 20.5%;
            background: #ffffff;
            border: 1px solid #e4e4e4;
            border-radius: 3px;
            margin-bottom: 16px;
            // padding: 16px 27px;
            color: #444444;

            &:last-child {
                margin-bottom: 0;
            }

            .title {
                display: flex;
                align-items: center;
                padding: 16px 27px 6px;

                .line {
                    width: 5px;
                    height: 14px;
                    background: #2e74ee;
                    border-radius: 2px;
                }

                .title_name {
                    font-size: 16px;
                    color: #1d6dd9;
                    line-height: 22px;
                    margin-left: 6px;
                }
            }

            .kilometer {
                padding: 26px 27px 16px;

                span {
                    font-size: 36px;
                    margin-right: 6px;
                }
            }

            .mileageCompleted {
                padding: 0 27px;
                font-size: 14px;

                .right {
                    margin-left: 30px;

                    .percentage {
                        color: #ec4141;
                    }
                }
            }
        }

        .border2 {
            height: 25%;

            .content {
                display: flex;
                justify-content: space-between;

                .c_left {
                    flex: 1;
                    box-sizing: border-box;
                    height: 120px;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: 20px;
                    text-align: center;

                    span {
                        font-size: 14px;
                    }

                    .num {
                        margin-top: 10px;

                        span {
                            color: #fd3000;
                            font-size: 30px;
                            margin-right: 8px;
                        }
                    }

                    .banjie {
                        font-size: 14px;
                        color: #222222;
                        margin-bottom: 10px;
                    }
                }

                .c_right {
                    text-align: center;
                    border-left: 1px solid #e4e4e4;

                    .money {
                        color: #222222;
                        font-size: 14px;
                        margin-top: 6px;

                        .money_num {
                            color: #ff4800;
                        }
                    }
                }
            }
        }
    }

    .home_right {
        .right-top {
            height: 32%;
            // background-color: #fff;
            display: flex;
            flex-direction: column;

            .pbc-top {
                width: 92%;
                // background: #F3F7FE;
                // box-shadow: 0px 0px 6px 0px rgba(47, 126, 245, 0.3);
                // border-radius: 6px 6px 6px 6px;
                // margin: 10px auto;
                margin: 10px 20px 0 20px;
                display: flex;
                justify-content: space-between;
                font-size: 12px;

                .pbcTop_one {
                    width: 33%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 15px;

                    .roadTop_div {
                        display: flex;
                        align-items: center;

                        .up_arrow {
                            width: 8px;
                            height: 10px;
                            background-image: url('../assets/images/v1.6_home/up_arrow.png');
                            background-size: 100% 100%;
                            background-repeat: no-repeat;
                        }

                        .down_arrow {
                            width: 8px;
                            height: 10px;
                            background-image: url('../assets/images/v1.6_home/down_arrow.png');
                            background-size: 100% 100%;
                            background-repeat: no-repeat;
                        }

                        .roadTop_p2_tb {
                            color: #aec6e6;
                        }

                        .roadTop_p2_tb_data {
                            color: #e24e51;
                            margin-right: 3px;

                            &.roadTop_p2_tb_data2 {
                                color: #3cc93d;
                            }
                        }
                    }

                    .pbcTop_p {
                        margin: 0;
                        font-weight: 700;
                        font-size: 18px;
                        line-height: 30px;
                        background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                        -webkit-background-clip: text;
                        color: transparent;
                    }

                    .pbcTop_span {
                        font-weight: 400;
                        color: #aec6e6;

                    }

                    .pbcTop-div {
                        border-radius: 255px 255px 255px 255px;
                        opacity: 1;
                        width: 104px;
                        height: 28px;
                        font-size: 12px;
                        font-weight: 400;
                        text-align: center;
                        line-height: 28px;
                    }
                }

                .pbcTop_two {
                    position: relative;

                    &::before {
                        content: '';
                        position: absolute;
                        left: 0;
                        width: 1px;
                        height: 35%;
                        background-color: rgba(47, 126, 245, .4);

                    }

                    &::after {
                        content: '';
                        position: absolute;
                        right: 0;
                        width: 1px;
                        height: 35%;
                        background-color: rgba(47, 126, 245, .4);

                    }
                }
            }

            .pbc-bottom {
                width: 100%;
                display: flex;
                // height: 45%;
                flex: 1;
                margin: 0 auto;

                .pbcBottom-left {
                    width: 50%;
                    padding-left: 40px;
                }

                .pbcBottom-right {
                    width: 50%;
                    padding-left: 40px;
                }

                .pbc_p {
                    margin: 6px 0;
                    font-size: 16px;
                    font-family: Source Han Sans, Source Han Sans;
                    font-weight: 700;
                }

                .pbc_span {
                    font-size: 16px;
                    color: #666666;
                    font-weight: 400;
                }
            }

            // 新增办结率与赔付率
            .new_pbc-div {
                width: 92%;
                margin: 20px 20px 0 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;

                .rate-div {
                    width: 47%;

                    .rate_title {
                        width: 80%;
                        margin: 10px auto;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;

                        .rate_text {
                            color: #FFF;
                            font-size: 12px;
                        }

                        .progress_div {
                            font-size: 12px;
                            color: #FFF;

                            .progress_div_span {
                                font-size: 18px;
                                background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                                -webkit-background-clip: text;
                                color: transparent;
                                font-weight: 600;
                            }
                        }
                    }

                }
            }
        }

        .right-middle {
            position: relative;
            width: 100%;
            height: 28%;
            // background-color: #fff;
            display: flex;
            flex-direction: column;
            overflow: hidden;

            .pbc_Statistics {
                position: absolute;
                top: 5px;
                right: 12px;
                width: 200px;
                height: 30px;
                // background: #F2F3F8;
                opacity: 1;
                display: flex;
                align-items: center;
                justify-content: center;

                .statistics_num {
                    padding: 3px 15px;
                    font-size: 14px;
                    font-weight: 500;
                    margin: 2px 4px;
                    cursor: pointer;
                    border-radius: 999px;
                    border: 1px solid rgba(102, 192, 238, .3);
                    color: rgba(102, 192, 238, .3);
                    background-color: rgba(0, 0, 0, .1);
                    box-sizing: border-box;
                    text-align: center;
                }

                .ispbcNum {
                    border: 1px solid rgba(102, 192, 238, 1);
                    color: rgba(102, 192, 238, 1);
                    background-color: rgba(23, 105, 190, 1);

                }
            }
        }

        .right-bottom {
            height: 37%;
            // background-color: #fff;
            display: flex;
            flex-direction: column;

            .road_construction {
                height: 100%;
                display: flex;
                flex-direction: column;

                .pbc-top {
                    width: 93.5%;
                    // background: #F3F7FE;
                    // box-shadow: 0px 0px 6px 0px rgba(47, 126, 245, 0.3);
                    // border-radius: 6px 6px 6px 6px;
                    // margin: 10px auto;
                    margin: 10px 20px 0 20px;
                    display: flex;
                    justify-content: space-between;
                    font-size: 12px;

                    .pbcTop_one {
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                        align-items: flex-start;
                        padding: 15px 10px;
                        position: relative;
                        flex: 1;

                        &::after {
                            content: '';
                            position: absolute;
                            right: 0;
                            width: 1px;
                            height: 35%;
                            background-color: rgba(47, 126, 245, .2);
                        }

                        &:last-child {
                            &::after {
                                background-color: transparent;

                            }
                        }

                        .roadTop_div {
                            display: flex;
                            align-items: center;

                            .up_arrow {
                                width: 8px;
                                height: 10px;
                                background-image: url('../assets/images/v1.6_home/up_arrow.png');
                                background-size: 100% 100%;
                                background-repeat: no-repeat;
                            }

                            .down_arrow {
                                width: 8px;
                                height: 10px;
                                background-image: url('../assets/images/v1.6_home/down_arrow.png');
                                background-size: 100% 100%;
                                background-repeat: no-repeat;
                            }

                            .roadTop_p2_tb {
                                color: #aec6e6;
                                text-wrap: nowrap;
                            }

                            .roadTop_p2_tb_data {
                                color: #e24e51;
                                margin-right: 3px;

                                &.roadTop_p2_tb_data2 {
                                    color: #3cc93d;
                                }
                            }
                        }

                        .pbcTop_p {
                            margin: 0;
                            font-weight: 700;
                            font-size: 18px;
                            line-height: 30px;
                            background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                            -webkit-background-clip: text;
                            color: transparent;
                        }

                        .pbcTop_span {
                            font-weight: 400;
                            color: #aec6e6;

                        }

                        .pbcTop-div {
                            border-radius: 255px 255px 255px 255px;
                            opacity: 1;
                            width: 104px;
                            height: 28px;
                            font-size: 12px;
                            font-weight: 400;
                            text-align: center;
                            line-height: 28px;
                        }
                    }

                    .pbcTop_two {
                        position: relative;

                        // &::before {
                        //     content: '';
                        //     position: absolute;
                        //     left: 0;
                        //     width: 1px;
                        //     height: 35%;
                        //     background-color: rgba(47, 126, 245, .4);

                        // }

                        // &::after {
                        //     content: '';
                        //     position: absolute;
                        //     right: 0;
                        //     width: 1px;
                        //     height: 35%;
                        //     background-color: rgba(47, 126, 245, .4);

                        // }
                    }
                }

                .bottom_echart {
                    flex: 1;

                    .roadRight_echarts {
                        width: 100%;
                        height: 100%;
                    }
                }

            }

        }
    }


    ::v-deep .el-form-item {
        margin-bottom: 0;
    }
}
</style>