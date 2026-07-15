<!-- 巡查命令单 -->
<template>
  <div class="cgxc">
    <el-button v-print="print" type="primary">打印</el-button>
    <el-button @click="$router.go(-1)">返回</el-button>
    <div id="printWrap">
      <div class="content_info">
        <div class="title">
          {{ title }}
        </div>
        <div class="secondary_title">
          <div class="title_item">
            <span class="font_bold">值班负责人:</span> {{ detailInfo.signer }}
          </div>
          <div class="title_item">
            <!-- 拿的巡查日期 -->
            {{ patrolDate }}
          </div>
          <div class="title_item">
            <span style="font-weight: bold;">NO:</span> {{ businessNo }}
          </div>
        </div>

        <table border="1" cellspacing="0px" align="center">

          <!-- 分为6列 -->
          <tr>
            <td class="font_bold">巡查车号</td>
            <td colspan="2">{{ detailInfo.patrolNub }}</td>
            <td class="font_bold">巡查员</td>
            <td colspan="2">{{ detailInfo.patrolUserName }}</td>
          </tr>

          <tr>
            <td class="font_bold">出车时间</td>
            <td colspan="2">{{ detailInfo.startTime || detailInfo.yksTime }}</td>
            <td class="font_bold">出车里程指数</td>
            <td colspan="2">{{ detailInfo.startMileage }}</td>
          </tr>

          <tr>
            <td class="font_bold">收车时间</td>
            <td colspan="2">{{ detailInfo.endTime }}</td>
            <td class="font_bold">收车里程指数</td>
            <td colspan="2">{{ detailInfo.endMileage }}</td>
          </tr>

          <tr>
            <td class="font_bold">巡查路段</td>
            <td colspan="5">{{ detailInfo.patrolRoadName }} {{ detailInfo.roadDescStr }}</td>
          </tr>
          <tr v-if="detailInfo.childList && detailInfo.childList.length>0&& detailInfo.childList[0].remark ">
            <td class="font_bold">备注</td>
            <td colspan="5">{{ detailInfo.childList[0].remark ||''}}</td>
          </tr>
          <tr>
            <td :rowspan="[0, 2, '0', '2'].includes(detailInfo.patrolType) ? 10 : patrolTypeList.length + 1" class="font_bold ">
              <div class="col_text">
                <span>巡</span>
                <span>查</span>
                <span>记</span>
                <span>事</span>
              </div>

            </td>

            <td class="font_bold " v-if="[0, 2].includes(detailInfo.patrolType)">天气</td>
            <td colspan="4" class="text_left" v-if="[0, 2, '0', '2'].includes(detailInfo.patrolType)">
              {{ detailInfo.weatherName }}
            </td>

            <td class="text_left" v-else rowspan="10" colspan="6" style="padding-left: 25px;">

              <p v-for="(t, i) in jdNodeList" :key="i">
                {{ t.time }}:{{ t.text }}
              </p>
            </td>

          </tr>

          <!-- 常规巡查的类型 -->
          <tr v-for="t in dict.type.patrol_type_v1" :key="t.value" v-show="detailInfo.patrolType == 0 && t.label != '天气'">
            <td class="font_bold ">{{ t.label }}</td>
            <!-- 交通事故对应的是小程序的事故  要单独处理 -->
            <td v-if="t.label != '交通事故' && t.label != '天气'" colspan="4" class="text_left" style="white-space: pre-line;">
              <!-- {{ detailInfo.nodeList &&
      (detailInfo.nodeList.find(item =>
        item.patrolType == t.value)) ?
      detailInfo.nodeList.find(item => item.patrolType == t.value).patrolAnomalyDesc : '正常' }} -->
              {{ setCgNodeList(detailInfo.nodeList, t.value).map(t => t.patrolAnomalyDesc).join('\n') || '正常' }}

              <template v-if="t.label != '施工作业' && t.label != '天气'&&detailInfo.nodeList">
                <el-image v-for="(item, index) in setCgImgList(detailInfo.nodeList, t.value)" :key="index" style="width: 70px; height: 70px;margin: 0 8px;"
                  :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]">
                </el-image>
              </template>
              <template v-if="t.label == '施工作业'&&detailInfo.nodeList">
                <p>处理前照片</p>
                <p v-if="setCgImgList(detailInfo.nodeList, t.value)&&setCgImgList(detailInfo.nodeList, t.value).length&&setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'before').length">
                  <el-image v-for="(item, index) in setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'before')" :key="index"
                    style="width: 70px; height: 70px;margin: 0 8px;" :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]">
                  </el-image>
                </p>
                <p v-else>无</p>
                <p>处理后照片</p>
                <p v-if="setCgImgList(detailInfo.nodeList, t.value)&&setCgImgList(detailInfo.nodeList, t.value).length&&setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'after').length">
                  <el-image v-for="(item, index) in setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'after')" :key="index"
                    style="width: 70px; height: 70px;margin: 0 8px;" :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]">
                  </el-image>
                </p>
                <p v-else>无</p>
              </template>
            </td>

            <!-- <td v-if="t.label == '施工作业' " colspan="4" class="text_left" style="white-space: pre-line;">
           
              {{ setCgNodeList(detailInfo.nodeList, t.value).map(t => t.patrolAnomalyDesc).join('\n') || '正常' }}
            </td> -->

            <td v-if="t.label == '交通事故'" colspan="4" class="text_left">
              {{ detailInfo.nodeList && (detailInfo.nodeList.find(item => item.patrolType == t.value)) ?
      detailInfo.nodeList.filter(item => item.patrolType == t.value).map(item => item.patrolAnomalyDesc).join('\n ')  : '正常' }}

            </td>

          </tr>

          <!-- 专项巡查的类型 -->
          <tr v-for="t in dict.type.structure_type" :key="t.value" v-show="detailInfo.patrolType == 2">
            <td class="font_bold ">{{ t.label }}</td>
            <td colspan="4" class="text_left">{{ detailInfo.nodeList && detailInfo.nodeList.find(item =>
      item.structureType == t.value) ?
      detailInfo.nodeList.find(item => item.structureType == t.value).patrolAnomalyDesc :
      hasArr.includes(t.label) ? '无' : '正常' }}

              <template v-if="t.label != '施工作业' && t.label != '天气'&&detailInfo.nodeList">
                <el-image v-for="(item, index) in setCgImgList(detailInfo.nodeList, t.value)" :key="index" style="width: 70px; height: 70px;margin: 0 8px;"
                  :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]">
                </el-image>
              </template>
              <template v-if="t.label == '施工作业'&&detailInfo.nodeList">
                <p>处理前照片</p>
                <p v-if="setCgImgList(detailInfo.nodeList, t.value)&&setCgImgList(detailInfo.nodeList, t.value).length&&setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'before').length">
                  <el-image v-for="(item, index) in setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'before')" :key="index"
                    style="width: 70px; height: 70px;margin: 0 8px;" :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]">
                  </el-image>
                </p>
                <p v-else>无</p>
                <p>处理后照片</p>
                <p v-if="setCgImgList(detailInfo.nodeList, t.value)&&setCgImgList(detailInfo.nodeList, t.value).length&&setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'after').length">
                  <el-image v-for="(item, index) in setCgImgList(detailInfo.nodeList, t.value).filter(t => t.remark == 'after')" :key="index"
                    style="width: 70px; height: 70px;margin: 0 8px;" :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]">
                  </el-image>
                </p>
                <p v-else>无</p>
              </template>

            </td>
          </tr>

          <!-- 调度机动巡查 -->
          <tr v-for="t in 9" :key="t + new Date()">

          </tr>

          <template v-if="conserseList && conserseList.length > 0">
            <template v-for="(item) in conserseList">
              <tr>
                <td rowspan="12" class="font_bold ">
                  <div class="col_text">
                    <span>养</span>
                    <span>护</span>
                    <span>巡</span>
                    <span>查</span>
                  </div>

                </td>
              </tr>

              <tr>
                <td class="font_bold">问题大类</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">{{ (item.inspectionIssues&&item.inspectionIssues.problemCategoryName) || ' ' }}
                </td>
              </tr>
              <tr>
                <td class="font_bold">时间</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">{{ item.time || ' ' }}
                </td>
              </tr>
              <tr>
                <td class="font_bold">方向</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;"> {{ item.inspectionIssues.direction == 1 ? '上行' : item.inspectionIssues.direction ==
                  2 ? '下行' :item.inspectionIssues.direction == 3?'双向':'' }}
                </td>
              </tr>
              <tr>
                <td class="font_bold">桩号</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">
                  <div v-if="item.mileageLocationType == 0">
                    {{ item.rampCode || '' }}{{ item.startZh || '' }}
                  </div>
                  <div v-else-if="item.mileageLocationType == 1">
                    <div>
                      起点桩号:<span>{{ item.rampCode || '' }}{{ item.startZh || '' }}</span>
                    </div>
                    <div>
                      终点桩号:<span>{{ item.rampCode || '' }}{{ item.endZh || '' }}</span>
                    </div>
                  </div>
                  <div v-else-if="item.mileageLocationType == 2">
                    {{ item.mileageDesc || '无桩号' }}
                  </div>
                </td>
              </tr>
              <tr>
                <td class="font_bold">问题名称</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">{{ (item.inspectionIssues&&item.inspectionIssues.problemName) || ' '}}
                </td>
              </tr>
              <tr>
                <td class="font_bold">问题描述</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">{{ (item.inspectionIssues&&item.inspectionIssues.contentOrCompute) || ' ' }}
                </td>
              </tr>
              <tr>
                <td class="font_bold">问题数量</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">{{ (item.inspectionIssues&&item.inspectionIssues.problemCount) || ' ' }}
                </td>
              </tr>
              <tr>
                <td class="font_bold">养护工区</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">{{ (item.inspectionIssues&&item.inspectionIssues.areaName) || ' ' }}
                </td>
              </tr>
              <tr>
                <td class="font_bold">问题程度</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">{{ item.inspectionIssues.disposeDegree == 1 ? '轻' : item.inspectionIssues.disposeDegree ==
                  2 ? '中' : item.inspectionIssues.disposeDegree == 3?'重':'' }}
                </td>
              </tr>
              <tr>
                <td class="font_bold">问题照片</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;">
                  <el-image v-for="(opt, i) in item.inspectionIssues.problemPicList" :key="i" style="width: 70px; height: 70px;margin: 0 8px;"
                    :src="src + opt.fileUrl" :preview-src-list="[...(src + opt.fileUrl)]">
                  </el-image>
                </td>
              </tr>
              <tr>
                <td class="font_bold">处理状态</td>
                <td colspan="4" class="text_left" style="white-space: pre-line;"> {{ item.processingStatus == 0 ? '无' : item.processingStatus == 1 ? '开始实施' : item.processingStatus
                  ==2?'已完工':item.processingStatus==3?'已验收':'' }}
                </td>
              </tr>
            </template>
          </template>

          <tr v-if="detailInfo.patrolType != 0">
            <td class="font_bold">车辆情况</td>
            <td colspan="2">{{ (detailInfo.childList && detailInfo.childList[0].vehicleDesc) || '良好' }}</td>
            <td class="font_bold">设备情况</td>
            <td colspan="2">{{ (detailInfo.childList && detailInfo.childList[0].equipmentDesc) || '良好' }}</td>
          </tr>

          <tr v-if="detailInfo.patrolType != 0">
            <td colspan="6" class="text_left font_bold">
              备注：巡查记录应据实详细填写，各类异常情况需留存相应的影像资料。
            </td>
          </tr>

        </table>
      </div>

    </div>
  </div>
</template>

<script>
import moment from 'moment';
import { getRoadNumReport } from '@/api/businessReport/index.js'
import { getDicts } from '@/api/system/dict/data'

export default {
  dicts: ['patrol_type_v1', 'structure_type'],
  props: {
    dataInfo: {
      type: Object,
      default: {}
    }
  },

  data() {
    return {
      conserseList: [],
      src: process.env.VUE_APP_BASE_API,
      print: {
        id: "printWrap",
        popTitle: "", // 打印配置页上方标题
        extraHead: "", //最上方的头部文字，附加在head标签上的额外标签,使用逗号分隔
        preview: "", // 是否启动预览模式，默认是false（开启预览模式，可以先预览后打印）
        previewTitle: "", // 打印预览的标题（开启预览模式后出现）,
        previewPrintBtnLabel: "", // 打印预览的标题的下方按钮文本，点击可进入打印（开启预览模式后出现）
        zIndex: "", // 预览的窗口的z-index，默认是 20002（此值要高一些，这涉及到预览模式是否显示在最上面）
        previewBeforeOpenCallback() { }, //预览窗口打开之前的callback（开启预览模式调用）
        previewOpenCallback() { }, // 预览窗口打开之后的callback（开启预览模式调用）
        beforeOpenCallback() { }, // 开启打印前的回调事件
        openCallback() { }, // 调用打印之后的回调事件
        closeCallback() { }, //关闭打印的回调事件（无法确定点击的是确认还是取消）
        url: "",
        standard: "",
        extraCss: "",
      },
      detailInfo: {},
      hasArr: [],
      title: '路网运行保障日常巡查记录',
      jdNodeList: [],
      patrolTypeArr: []
    };
  },

  computed: {
    patrolDate() {
      return moment(this.detailInfo.patrolDate).format('YYYY 年 MM 月 DD 日')
    },

    // 编号查询
    businessNo() {
      // 去掉工单id的XC  然后再用正则匹配字母可得到 公司缩写
      let abbreviation = this.detailInfo?.businessId?.substring(2).match(/[a-zA-Z]+/g);
      //  时间
      let time = moment(this.detailInfo.patrolDate).format('YYMMDD')
      // 第几个工单  用时间去切割开  例："XCSTCS102892024061301".split('20240613') 得到 ['XCSTCS10289', '01']
      let num = this.detailInfo?.businessId?.split(moment(this.detailInfo.patrolDate).format('YYYYMMDD'))[1]
      let type = this.detailInfo?.patrolType == 1 ? 'JD' : this.detailInfo?.patrolType == 2 ? 'ZX' : this.detailInfo?.patrolType == 3 ? 'DD' : 'CG';

      let No = abbreviation + '-' + type + '-' + this.detailInfo.orgId + '-' + time + num
      return No
    },

    patrolTypeList() {
      let patrolType = this.detailInfo?.patrolType
      let arr = []
      switch (patrolType) {
        // 常规巡查
        case 0:
          arr = this.dict.type.patrol_type_v1
          this.title = '路网运行保障常规巡查记录'
          break;

        // 专项巡查
        case 2:
          arr = this.dict.type.structure_type
          this.title = '路网运行保障专项巡查记录'
          break;

        // 机动巡查
        case 1, 3:
          this.title = '路网运行保障调度巡查记录'
          break;


        default:
          break;
      }

      return arr
    },

  },

  created() {


  },

  mounted() {


    this.detailInfo = JSON.parse(JSON.stringify(this.dataInfo))



    let patrolType = this.detailInfo?.patrolType
    switch (patrolType) {
      // 常规巡查
      case 0:
        this.title = '路网运行保障常规巡查记录'
        break;
      case 1:
        this.title = '路网运行保障机动巡查记录'
        break;
      // 专项巡查
      case 2:
        this.title = '路网运行保障专项巡查记录'
        break;
      // 机动巡查
      case 1, 3:
        this.title = '路网运行保障调度巡查记录'
        break;
      default:
        break;
    }



    if (this.detailInfo.childList?.[0]?.nodeList?.[0]) {
      let item = this.detailInfo.childList?.[0]?.nodeList?.[0]
      let locationDesc = item.mileageLocationType == 0 ? 'k' + item.locationKm + '+' + item.locationM + 'm' : item.mileageLocationType == 1 ? 'k' + item.locationKm + '+' + item.locationM + 'm' + '--k' + item.endLocationKm + '+' + item.endLocationM + 'm' : item.mileageDesc

      // // 设置巡查路段
      // this.detailInfo.roadDescStr = locationDesc + (item.roadDirectionDesc || '') + '巡查'
      //  console.log(this.detailInfo.roadDescStr);


      //  let locationDesc = this.setLocationDesc(this.detailInfo)


      // 设置巡查路段
      this.detailInfo.roadDescStr = locationDesc + (this.detailInfo.patrolDirection || '') + '巡查';

    }

    this.detailInfo.childList?.[0].nodeList?.forEach((item, index) => {
      if (item.locationKm || item.locationM || item.endLocationKm || item.endLocationM) {
        item.startZh = "K" + (item.locationKm || '0') + "+" + (item.locationM || '0');
        item.endZh = "K" + (item.endLocationKm || '0') + "+" + (item.endLocationM || '0');
      }


    })


    // 外面的nodelist 也就是childList 里面的  但是拿出来用了
    this.detailInfo.nodeList?.forEach((item, index) => {

      // let locationDesc = item.mileageLocationType == 0 ? 'k' + item.locationKm + '+' + item.locationM : item.mileageLocationType == 1 ? 'k' + item.locationKm + '+' + item.locationM + '-k' + item.endLocationKm + '+' + item.endLocationM : item.mileageDesc
      let locationDesc = this.setLocationDesc(item)


      // 具体情况
      item.patrolDesc = '-'

      // 事故和故障只能用这个判断 eventType 1-事故 2-故障 5 3
      if (item.eventType == 1) {
        item.patrolType = 18
        item.patrolTypeDesc = '事故'
        // 备注(对应小程序的异常说明)
        item.patrolAnomalyDesc = `${moment(item.time).format('HH:mm')}${item.roadDesc}${item.roadDirectionDesc}${locationDesc}处发生交通事故,${item.roadClaimId ? '有' : '未'}造成路产损坏。`
      }
      // if (item.eventType == 2) {
      //   item.patrolType = 3
      //   item.patrolTypeDesc = '故障'
      //   item.patrolDesc = `${item.roadDesc}${item.roadDirectionDesc}${locationDesc}处发生故障,需前往确认情况。`
      //   item.patrolAnomalyDesc = '-'

      // }

      if (![1, '1', 2, '2'].includes(item.eventType)) {
        item.patrolAnomalyDesc = `${moment(item.time).format('HH:mm')}发现${item.roadDesc}${item.roadDirectionDesc}方向${locationDesc}处${item.patrolAnomalyDesc || ''}`
      }

    });

    if ([1, '1'].includes(this.detailInfo.patrolType)) {
      // 拼接机动巡查节点
      this.setNodeList()
    }

    if ([3, '3'].includes(this.detailInfo.patrolType)) {
      // 拼接调度巡查节点
      this.setNodeList2()
    }

    // 获取养护数据
    if (this.detailInfo.childList[0].nodeList && this.detailInfo.childList[0].nodeList.length > 0) {
      this.detailInfo.childList[0].nodeList.map((item) => {
        if (item.eventType == 4) {
          this.conserseList.push(item)
        }
      })
    }




    // 判断该中队下是否有巡查类型
    getRoadNumReport({ deptId: this.detailInfo.orgId }).then(res => {
      if (res.data[0]) {
        let obj = res.data[0]
        this.hasArr = []
        // 该中队无桥梁
        if (obj.bridgeTotalCount <= 0) {
          this.hasArr.push('桥下空间')
          this.hasArr.push('桥梁及周围')
        }

        // 该中队无涵洞
        if (obj.culvertTotalCount <= 0) {
          this.hasArr.push('涵洞')
        }

        // 该中队无涵洞
        if (obj.tunnelCount <= 0) {
          this.hasArr.push('隧道口周围')
        }
        this.hasArr.push('其他')

      }
    })

    // console.log(this.detailInfo);
  },

  methods: {

    // 设置路段文本
    setLocationDesc(data) {
      let km = ''
      let m = ''
      let km2 = ''
      let m2 = ''
      let locationDesc = ''
      switch (data.mileageLocationType) {
        case '0':
          km = data.locationKm ? 'K' + data.locationKm : ''
          m = data.locationM ? '+' + data.locationM + 'm' : ''
          locationDesc = km + m
          break;
        case '1':
          km = data.locationKm ? 'K' + data.locationKm : ''
          m = data.locationM ? '+' + data.locationM + 'm' : ''
          km2 = data.endLocationKm ? '--K' + data.endLocationKm : ''
          m2 = data.endLocationM ? '+' + data.endLocationM + 'm' : ''
          locationDesc = km + m + km2 + m2
          break;

        default:
          locationDesc = this.detailInfo.mileageDesc
          break;
      }
      return locationDesc
    },

    // 常规巡查节点
    setCgNodeList(NodeArr = [], patrolType) {
      let patrolTypeArr = []
      NodeArr?.map(t => {
        if (t.patrolType == patrolType) {
          patrolTypeArr.push(t)
        }
      })

      return patrolTypeArr
    },
    setCgImgList(NodeArr = [], patrolType) {
      let patrolTypeArr = []
      NodeArr?.map(t => {
        if (t.patrolType == patrolType) {
          patrolTypeArr.push(t)
        }
      })
      return patrolTypeArr[0]?.fileList
    },

    // 设置调度巡查节点
    setNodeList2() {
      let obj = this.detailInfo
      if (obj.qfrqTime) {
        let text = `接值班人员${obj.signer}通知，${obj.patrolRoadName}-${obj.patrolDirection}方向-${obj.locationKm}+${obj.locationM}发现车辆${obj.accidentType === '1' ? '事故' : '故障'}。`
        let node = {
          time: obj.qfrqTime,
          text
        }
        this.jdNodeList.push(node)
      }

      if (obj.startTime) {
        let node = {
          time: obj.startTime,
          text: `${obj.orgDesc}出车赶往现场`
        }
        this.jdNodeList.push(node)
      }

      if (obj.ddTime) {
        let node = {
          time: obj.ddTime,
          text: '到达现场。'
        }
        this.jdNodeList.push(node)
      }



      if (obj.childList && obj.childList[0] && obj.childList[0].nodeList && obj.childList[0].nodeList.length > 0) {

        obj.childList[0].nodeList.map(t => {

          let locationDesc = t.mileageLocationType == 0 ? 'K' + t.locationKm + '+' + t.locationM : t.mileageLocationType == 1 ? 'K' + t.locationKm + '+' + t.locationM + '-K' + t.endLocationKm + '+' + t.endLocationM : t.mileageDesc

          // 是否创建路赔工单
          let node = {
            time: t.createTime,
            text: `
      报值班人员${obj.signer},现场具体情况为${t.trafficTypeDesc},占用车道为${t.occupancyLaneDesc},${t.roadClaimId ? '有' : '未'}造成路产损坏。
      `

          }
          this.jdNodeList.push(node)


        })

      }


      if (obj.endTime) {
        let node = {
          time: obj.endTime,
          text: `报值班人员${obj.signer},车辆${obj.accidentType === '1' ? '事故' : '故障'}事件处置完毕。`
        }
        this.jdNodeList.push(node)
      }


    },

    // 设置机动巡查节点
    setNodeList() {
      let obj = this.detailInfo

      if (obj.qfrqTime) {
        let text = `接值班人员${obj.signer}通知，对${obj.patrolRoadName}-${obj.patrolDirection}方向-${obj.locationKm}+${obj.locationM}进行巡查。`
        let node = {
          time: obj.qfrqTime,
          text
        }
        this.jdNodeList.push(node)
      }
      if (obj.startTime) {
        let node = {
          time: obj.startTime,
          text: '发车'
        }
        this.jdNodeList.push(node)
      }

      if (obj.ddTime) {
        let node = {
          time: obj.ddTime,
          text: '到达'
        }
        this.jdNodeList.push(node)
      }

      if (obj.childList && obj.childList[0] && obj.childList[0].nodeList && obj.childList[0].nodeList.length > 0) {

        obj.childList[0].nodeList.map(t => {
          // 是否有创建调度任务
          // if (t.clearanceRescueId) {
          //   let locationDesc = t.mileageLocationType == 0 ? 'k' + t.locationKm + '+' + t.locationM : t.mileageLocationType == 1 ? 'k' + t.locationKm + '+' + t.locationM + '-k' + t.endLocationKm + '+' + t.endLocationM : t.mileageDesc
          //   let node = {
          //     time: t.createTime,
          //     text: `${t.roadDesc}${t.roadDirectionDesc}${locationDesc}发生路产损坏，已创建路产赔补偿工单，请前往补充完善。`
          //   }
          //   this.jdNodeList.push(node)

          // }

          let locationDesc = t.mileageLocationType == 0 ? 'K' + t.locationKm + '+' + t.locationM : t.mileageLocationType == 1 ? 'K' + t.locationKm + '+' + t.locationM + '-K' + t.endLocationKm + '+' + t.endLocationM : t.mileageDesc
          // 选了事故
          if (t.eventType == 1) {
            // 是否创建路赔工单
            let node = {
              time: t.createTime,
              text: `
              ${t.roadDesc}${t.roadDirectionDesc}${locationDesc}发生交通事故，${t.roadClaimId ? '有' : '未'}造成路产损坏,${t.clearanceRescueId ? '已通知信息监控中心。' : ''}
              由于${t.trafficTypeDesc},占用车道为${t.occupancyLaneDesc},预计恢复通行时间为${t.resumptionTraffic}。
              `

            }
            this.jdNodeList.push(node)
          } else {
            // 巡查异常选择
            let node = {
              time: t.createTime,
              text: `
              发现${t.roadDesc}${t.roadDirectionDesc}方向${locationDesc}处${t.patrolAnomalyDesc}。
              `

            }
            this.jdNodeList.push(node)
          }

        })

      }

      if (obj.sgTime) {
        let node = {
          time: obj.sgTime,
          text: '发现事故,并做好安全措施',
          fileList: []
        }

        // 拼接照片
        if (obj.scenePhotoList) {
          node.fileList = node.fileList.concat(obj.scenePhotoList)
        }
        if (obj.safetyMeasuresPhotoList) {
          node.fileList = node.fileList.concat(obj.safetyMeasuresPhotoList)
        }
        this.jdNodeList.push(node)
      }

      if (obj.endTime) {
        let node = {
          time: obj.endTime,
          text: '收车'
        }
        this.jdNodeList.push(node)
      }
      if (obj.jsTime) {
        let node = {
          time: obj.jsTime,
          text: '结束'
        }
        this.jdNodeList.push(node)
      }




    },

  },
};
</script>

<style scoped lang="scss">
.cgxc {
  #printWrap {
    .content_info {
      width: 800px;
      margin: 0 auto;
      font-size: 16px;

      .font_bold {
        font-weight: bold;
      }

      table {
        width: 100%;

        tr {
          width: 100%;

          td {
            text-align: center;
            border: 1px solid #000;
            box-sizing: border-box;
            padding: 8px 5px;

            &:not([colspan]) {
              width: 16.66%;
            }

            &.text_left {
              text-align: left;
            }

            .col_text {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;

              span {
                line-height: 4;
              }
            }
          }
        }
      }

      .title {
        text-align: center;
        font-weight: bold;
        font-size: 18px;
      }

      .secondary_title {
        display: flex;
        margin-top: 20px;
        padding: 0 8px;

        .title_item {
          flex: 1;

          &:first-child {
            text-align: left;
          }

          &:nth-child(2) {
            padding-left: 50px;
          }

          &:last-child {
            text-align: right;
          }
        }
      }
    }
  }
}

@media print {
  #printWrap {
    width: 210mm;
    /* A4 纸张宽度 */
    height: 297mm;
    /* A4 纸张高度 */
    margin: 0 auto;
    transform: scale(1);

    .no-print {
      display: none;
    }

    @page {
      size: auto A4 landscape;
      /* auto is the initial value */
      margin: 3mm;
      /* this affects the margin in the printer settings */
    }

    .content_info {
      width: 780px;
      margin: 0 auto;
      font-size: 16px;

      .font_bold {
        font-weight: bold;
      }

      table {
        width: 100%;

        tr {
          width: 100%;

          td {
            text-align: center;
            border: 1px solid #000;
            box-sizing: border-box;
            padding: 8px 5px;

            &:not([colspan]) {
              width: 16.66%;
            }

            &.text_left {
              text-align: left;
            }

            .col_text {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;

              span {
                line-height: 4;
              }
            }
          }
        }
      }

      .title {
        text-align: center;
        font-weight: bold;
        font-size: 18px;
      }

      .secondary_title {
        display: flex;
        margin-top: 20px;
        padding: 0 8px;

        .title_item {
          flex: 1;

          &:first-child {
            text-align: left;
          }

          &:nth-child(2) {
            padding-left: 50px;
          }

          &:last-child {
            text-align: right;
          }
        }
      }
    }
  }
}
</style>