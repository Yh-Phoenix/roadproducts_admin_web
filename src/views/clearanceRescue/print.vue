<!-- 清障命令 -->
<template>
  <div class="app-container" v-if="info.companyId">
    <el-button v-print="print" type="primary">打印</el-button>
    <el-button @click="goback">返回</el-button>
    <div id="printWrap">
      <!-- <h2 style="margin-bottom:20px">清障命令</h2>
      <div class="title">
        <div>签发人:{{ info.signer }}</div>
        <div>{{ info.singDate }}</div>
        <div>No:{{ info.workNumber }}</div>
      </div>
      <div class="th1" style="margin-top:0px">
        <span class="left">清障车号</span>
        <span>{{ info.wreckerNumber }}</span>
        <span class="left">司&emsp;机</span>
        <span>{{ info.driver }}</span>
        <span class="left">命令由来</span>
        <span>{{ info.sourceValue }}</span>
      </div>
      <div class="th1">
        <span class="left" style="flex:2.5">清障路段</span>
        <span style="flex:5.5">{{ info.section }}</span>
        <span class="left" style="flex:3">清障员</span>
        <span style="flex:5.5">{{ info.personnel }}</span>
      </div>
      <div class="th1">
        <span class="left" style="flex:8">{{ info.rescuedWreckerNumber }}被清车辆</span>
        <span class="left" style="flex:3">出车时间</span>
        <span style="flex:5.5">{{ info.departureDate }}</span>
      </div>
      <div class="th1 th2">
        <span class="left" style="flex:1">车号</span>
        <span class="left" style="flex:3">{{ info.wreckerNumber }}</span>
        <div style="flex:4;border-right: 1px solid #000;">
          <div style="height: 40px;display: flex;border-bottom: 1px solid #000;">
            <span style="height: 40px;flex: 1;">方向</span>
            <span style="height: 40px;flex: 3;">{{ info.direction }}</span>
          </div>
          <div style="height: 40px;display: flex;">
            <span style="height: 40px;flex: 1;">车型</span>
            <span style="height: 40px;flex: 3;"> {{ info.rescueVehicleList.map(t => t.vehicleTypeName).join(',') }}</span>
          </div>
        </div>
        <span class="left" style="flex:3">出车里程指数</span>
        <span style="flex:5.5">{{ info.departureMileage }}</span>
      </div>
      <div class="line">
        <div class="xuxian"></div>
        <div class="text">装</div>
        <div class="dxian"></div>
        <div class="text">订</div>
        <div class="dxian"></div>
        <div class="text">线</div>
        <div class="xuxian"></div>
                                                                                                                                                          </div> -->
      <div v-for="(item, index) in info.clearanceRescueInvoice.childList" :key="index">
        <h2 style="margin-top: 60px;margin-bottom: 40px;">清障命令</h2>
        <div class="title">
          <div>签发人:{{ info.signer || info.singLssue }}</div>
          <div>{{ info.singDate }}</div>
          <div>No:{{ info.workNumber }}</div>
        </div>
        <div class="th1">
          <span>被清车辆</span>
        </div>
        <!-- <div class="th1">
          <span class="left">车号</span>
          <span>{{ info.rescueVehicleList.map(t => t.rescuedWreckerNumber).join(',') }}</span>
          <span class="left">方向</span>
          <span>{{ info.direction }}</span>
          <span class="left">车型</span>
          <span>{{ info.rescueVehicleList.map(t => t.vehicleTypeName).join(',') }}</span>
                                              </div> -->


        <div class="border_r ">
          <div class="left" style="flex: 2.5;">车号</div>
          <div style="flex: 3;">{{ info.rescueVehicleList.map(t => t.rescuedWreckerNumber).join(',') }}</div>
          <div class="left" style="flex: 2.5;">方向</div>
          <div>{{ info.direction }}</div>
          <div class="left" style="flex: 2.5;">车型</div>
          <div style="flex: 3;">{{ info.rescueVehicleList.map(t => t.vehicleTypeName).join(',') }}</div>
        </div>

        <div class="th1">
          <span class="left">托运地点</span>
          <span style="flex:14;"> {{ info.bydd }}</span>
        </div>
        <div class="th1">
          <span class="left">出车时间</span>
          <span>{{ info.departureDate }}</span>
          <span class="left">出车里程指数</span>
          <span>{{ info.departureMileage }}</span>
          <span style="flex:5.5">出车延误时间说明</span>
        </div>

        <div class="border_r ">
          <div class="left" style="flex: 2.5;">收车时间</div>
          <div>{{ info.collectionDate }}</div>
          <div class="left" style="flex: 2.5;">收车里程指数</div>
          <div>{{ info.collectionMileage }}</div>
          <div>{{ info.departureDelayTimeDesc }}</div>
        </div>

        <div class="th1">
          <span class="left" style="flex:4">清障路段</span>
          <span style="flex:12">{{ info.section }}</span>
        </div>
        <div class="th1">
          <span class="left" style="flex:4">清障注意事项</span>
          <span style="flex:12">{{ info.record }}</span>
        </div>
        <!-- <div class="th1">
          <span class="left">清障由来</span>
          <span>{{ info.sourceValue }}</span>
          <span class="left">清障车号</span>
          <span>{{ info.wreckerNumber }}</span>
          <span class="left">司机</span>
          <span>{{ info.driver }}</span>
                                              </div> -->


        <div class="border_r ">
          <div class="left" style="flex: 2.5;">清障由来</div>
          <div style="flex: 3;">{{ info.sourceValue }}</div>
          <div class="left" style="flex: 2.5;">清障车号</div>
          <div>{{ info.wreckerNumber }}</div>
          <div class="left" style="flex: 2.5;">司机</div>
          <div style="flex: 3;">{{ info.driver }}</div>
        </div>


        <div class="th1">
          <span class="left">清障员</span>
          <span style="flex:8.5">{{ info.personnel }}</span>
          <span class="left">加油</span>
          <span>{{ info.refuel || '无' }}</span>
        </div>

        <div class="border_r " style="min-height: 121px;">
          <div class="left">清障记事</div>
          <div style="display: block;">
            <div v-for="(item, index) in clearRecord" :key="index" style="text-align: left; display: block;">
              {{ item.systemMsg }} <span v-if="item.userName && item.userName.remark && item.userName.remark != '无'">
                备注：{{
                  item.userName.remark }}</span></div>
          </div>
        </div>

        <!-- <div class="th1 th4" style="min-height: 121px;">
        <div class="text" style="height: auto;min-height: 121px;">
          清障记事
        </div>
        <div class="text2" style="min-height: 121px;">
          清障记事
          <div v-for="(item, index) in info.jsArr" :key="index">{{ item.title }}：{{ item.content }} </div>
        </div>
                                                                                                            </div> -->
        <div class="th1">
          <span class="left">清障人员签名</span>
          <span style="flex:14;">{{ info.personnel }}</span>
        </div>
        <div class="th1" style="border-bottom: 1px solid #000;">
          <span class="left" style="height: 60px;line-height:60px;">备注</span>
          <div style="flex:14;">
            <div style="height: 30px;line-height:30px;display: flex;border-bottom: 1px solid #000;">
              <span style="height:30px;line-height:30px">
                <el-checkbox-group v-model="check">
                  <el-checkbox :label="2">故障车</el-checkbox>
                  <el-checkbox :label="1">事故车</el-checkbox>
                  <el-checkbox :label="4">空驶</el-checkbox>
                </el-checkbox-group>
              </span>
            </div>
            <div style="height:30px;line-height:30px;display: flex;">
              <span style="height:30px;line-height:30px;flex: 1;">费用收取情况</span>
              <span style="height:30px;line-height:30px;flex: 1;">
                <el-checkbox-group v-model="checkfy">
                  <el-checkbox :label="1">是</el-checkbox>
                  <el-checkbox :label="0">否</el-checkbox>
                </el-checkbox-group>
              </span>
              <span style="height:30px;line-height:30px;flex: 1.5;text-align: left;"> 备注：</span>
            </div>
          </div>
        </div>
        <div class="line">
          <!-- <div class="xuxian"></div>
        <div class="text">装</div>
        <div class="dxian"></div>
        <div class="text">订</div>
        <div class="dxian"></div>
        <div class="text">线</div>
                                                                                                                                                <div class="xuxian"></div> -->
        </div>

        <div class="box">
          <div class="binding-line">
            <span>装</span>
            <span>订</span>
            <span>线</span>
          </div>
          <!-- <div style="height:100px"></div> -->
          <div class="th1">
            <!-- style="height: 60px;line-height:60px;" -->
            <span class="left"
              style="height: 347px;line-height:344px;display: flex;flex-direction: column;justify-content: center;">
              <span style="border:none;">备</span>
              <span style="border:none;">注</span>
              <span style="border:none;">(续)</span>
            </span>
            <div style="flex:14;">
              <div style="height: 60px;display: flex;border-bottom: 1px solid #000;">
                <span style="height:60px;text-align: left;">
                  车辆安全检查情况：
                </span>
              </div>
              <div style="display: flex;">
                <span class="left"
                  style="height: 123px;line-height:123px;flex:1;display: flex;flex-direction: column;border-bottom: 1px solid #000;">
                  <span style="border:none">费</span>
                  <span style="border:none">用</span>
                </span>
                <div style="flex:14;">
                  <div style="display: flex;border-bottom: 1px solid #000;">
                    <span style="flex:1">票号</span>
                    <span>{{
                      item && item.invoiceNum
                    }}</span>
                    <span style="flex:1">金额</span>
                    <span>{{
                      item && item.invoiceAmount
                    }}</span>
                  </div>
                  <div style="display: flex;border-bottom: 1px solid #000;">
                    <span>空驶(元)</span>
                    <span>{{ kongShiCost }}</span>
                    <span>重驶(元)</span>
                    <span>{{ zhongShiCost }}</span>
                    <!-- <span>{{
                      info.rescueCostList.length > 0 ? (info.rescueCostList[getIndexByCarnumber(item.brescueLicensePlate,
                        info.rescueCostList)] && info.rescueCostList[getIndexByCarnumber(item.brescueLicensePlate,
                          info.rescueCostList)].baseCost ? info.rescueCostList[getIndexByCarnumber(item.brescueLicensePlate,
                            info.rescueCostList)].baseCost : '') : ''
                                }}</span> -->
                    <span>吊车(元)</span>
                    <span>{{ info.rescueCostList[index] && info.rescueCostList[index].jycType == 2 ?
                      info.rescueCostList[index].totalCost : 0 }}</span>
                  </div>
                  <div style="display: flex;border-bottom: 1px solid #000;">
                    <span>基价</span>
                    <!-- <span v-if="info.rescueCostList && info.rescueCostList.length > 0"> -->
                    <span v-if="info.rescueCostList[index]">
                      {{ info.rescueCostList[index].basePrice }}
                      <!-- {{
                        info.rescueCostList.length > 0 ? (info.rescueCostList[getIndexByCarnumber(item.brescueLicensePlate,
                          info.rescueCostList)] && info.rescueCostList[getIndexByCarnumber(item.brescueLicensePlate,
                            info.rescueCostList)].basePrice ? info.rescueCostList[getIndexByCarnumber(item.brescueLicensePlate,
                              info.rescueCostList)].basePrice : '') : ''
                        }} -->

                    </span>
                    <!-- <span v-else>{{ kongShiCost === 0 ? kongShiCost :
                      info.rescueCostList.length > 0 ? info.rescueCostList[getIndexByCarnumber(item.brescueLicensePlate,
                        info.rescueCostList)].basePrice : ''
                      }}</span> -->
                    <span>清障里程</span>
                    <span>{{ info.rescueCostList.length > 0 ? info.rescueCostList[0].trailerMileage : '' }}</span>
                    <span>行驶里程</span>
                    <span>{{ info.totalMileage }}</span>
                  </div>
                </div>
              </div>
              <div style="display: flex;">
                <span class="left"
                  style="height: 82px;line-height:82px;flex:1;display: flex;flex-direction: column;border-bottom: 1px solid #000;">
                  <span style="border:none">事</span>
                  <span style="border:none">故</span>
                </span>
                <div style="flex:14;">
                  <div style="display: flex;border-bottom: 1px solid #000;">
                    <span>天气情况</span>
                    <span
                      v-if="info.rescueCostList && info.rescueCostList[0] && info.rescueCostList[0].weatherTypeName">{{
                        info.rescueCostList[0].weatherTypeName }}</span>
                    <span>清障用时</span>
                    <!-- <span>{{ info.sumConsumeTime }}</span> -->
                    <span>{{ totalTime }}</span>

                  </div>
                  <div style="display: flex;border-bottom: 1px solid #000;">
                    <span>接警时间</span>
                    <span>{{ info.incomingCallDate }}</span>
                    <span>到达现场时间</span>
                    <span>{{ info.yddTime }}</span>
                    <!-- <span>{{ info.departureDate }}</span> -->

                  </div>
                </div>
              </div>
              <div style="display: flex;">
                <span class="left" style="height: 82px;line-height:82px;flex:1;display: flex;flex-direction: column;">
                  <span style="border:none">空</span>
                  <span style="border:none">驶</span>
                </span>
                <div style="flex:14;">
                  <div style="text-align: left;padding: 8px;">
                    说明：{{ kongShiRemark }}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div
              v-if="(info.ddimg && info.ddimg.length > 1) || (info.xcimg && info.xcimg.length > 1) || (info.jsimg && info.jsimg.length) > 1 || (item.picList && item.picList.length > 1)">
              <div class="border_r " style="min-height: 121px;">
                <div class="left">到达照片</div>
                <div style="display: block; text-align: left;">
                  <!--  style=" object-fit: fill; object-fit: contain;object-fit: scale-down;" 保证图片放大缩小不失真 -->
                  <img :style="{ width: '25%', height: '120px' }"
                    style=" object-fit: fill; object-fit: contain;object-fit: scale-down;" :key="img.id"
                    v-for="img in info.ddimg" :src="imgUrl + img.fileUrl" alt="">
                </div>
              </div>
              <div class="border_r " style="min-height: 121px;">
                <div class="left">现场作业照片</div>
                <div style="display: block; text-align: left;">
                  <img :style="{ width: '25%', height: '120px' }"
                    style=" object-fit: fill; object-fit: contain;object-fit: scale-down;" :key="img.id"
                    v-for="img in info.xcimg" :src="imgUrl + img.fileUrl" alt="">
                </div>
              </div>
              <div class="border_r " style="min-height: 121px;">
                <div class="left">被清车辆拖至目的地照片</div>
                <div style="display: block; text-align: left;">
                  <img :style="{ width: '25%', height: '120px' }"
                    style=" object-fit: fill; object-fit: contain;object-fit: scale-down;" :key="img.id"
                    v-for="img in info.jsimg" :src="imgUrl + img.fileUrl" alt="">
                </div>
              </div>
              <div class="border_r " style="min-height: 121px;border-bottom: 1px solid #000;">
                <div class="left">收费凭证照片</div>
                <div style="display: block; text-align: left;">
                  <img :style="{ width: '25%', height: '120px' }"
                    style=" object-fit: fill; object-fit: contain;object-fit: scale-down;" :key="img.id"
                    v-for="img in item.picList" :src="imgUrl + img.fileUrl" alt="">
                </div>
              </div>
            </div>
            <div v-else>
              <div class="th1">
                <span style="flex:8">到达照片</span>
                <span style="flex:8.5">现场作业照片</span>
              </div>
              <div class="th1 th10">
                <div class="imgx" style="flex:8">
                  <img :style="{ width: info.ddimg.length > 1 ? '49%' : '80%', }" :key="img.id"
                    v-for="img in info.ddimg" :src="imgUrl + img.fileUrl" alt="">
                  <!-- <img v-for="img in info.ddimg" :src="imgUrl + img.fileUrl" alt="">
                                                                                              <img v-for="img in info.ddimg" :src="imgUrl + img.fileUrl" alt=""> -->
                </div>

                <div class="imgx" style="flex:8.5">
                  <img :style="{ width: info.xcimg.length > 1 ? '49%' : '80%', }" v-for="img in info.xcimg"
                    :src="imgUrl + img.fileUrl" alt="">
                </div>

              </div>
              <div class="th1">
                <span style="flex:8">被清车辆拖至目的地照片</span>
                <span style="flex:8.5">收费凭证照片</span>
              </div>
              <div class="th1 th10" style="border-bottom: 1px solid #000;">
                <div class="imgx" style="flex:8">
                  <!-- <img :src="imgUrl + info.jsimg" style="height:auto;max-height: 80%;max-width: 200px;object-fit: cover;"
                                                                                                      alt=""> -->
                  <img :style="{ width: info.jsimg.length > 1 ? '49%' : '80%', }" v-for="img in info.jsimg"
                    :src="imgUrl + img.fileUrl" alt="">
                </div>
                <div class="imgx" style="flex:8.5">
                  <!-- <img v-if="item.picList" :src="imgUrl + item.picList[0].fileUrl" style="height:auto;max-height: 80%;max-width: 200px;object-fit: cover;"
                                                                                                      alt=""> -->

                  <img :style="{ width: item.picList.length > 1 ? '49%' : '80%', }" v-for="img in item.picList"
                    :src="imgUrl + img.fileUrl" alt="">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- <div style="height:100px"></div> -->
  <!-- </div>
  </div>
  </div>
            </div> -->
</template>

<script>
import { getInfo } from '@/api/clearanceRescue/index.js'
import { messageNoticeInfo } from "@/api/common.js";

export default {
  data() {
    return {
      // 清障记事
      clearRecord: [],
      check: [],
      checkfy: [],
      imgUrl: process.env.VUE_APP_BASE_API,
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
      info: '',
      // 空驶费用计算
      kongShiCost: 0,
      // 重驶费用计算
      zhongShiCost: '',
      // 吊车总费用计算
      craneCost: 0,
      // 空驶备注
      kongShiRemark: ''


    };
  },

  computed: {
    totalTime() {

      // 清障用时的时间戳 转成秒
      let totalTimeStamp = (new Date(this.info.yjsTime).getTime() - new Date(this.info.incomingCallDate).getTime()) / 1000


      // let d = parseInt(totalTimeStamp / (60 * 60) / 24)

      // let h = parseInt((totalTimeStamp / (60 * 60)) % 24) >= 10 ? parseInt(totalTimeStamp / (60 * 60) % 24) : '0' + parseInt(totalTimeStamp / (60 * 60) % 24)

      // let m = parseInt(totalTimeStamp / 60 % 60) >= 10 ? parseInt(totalTimeStamp / 60 % 60) : '0' + parseInt(totalTimeStamp / 60 % 60)
      // let s = parseInt(totalTimeStamp % 60) >= 10 ? parseInt(totalTimeStamp % 60) : '0' + parseInt(totalTimeStamp % 60)

      // let strDate = d > 0 ? d + '天' + h + ':' + m + ':' + s : h + ':' + m + ':' + s
      return Math.floor(totalTimeStamp / 60) > 0 ? Math.floor(totalTimeStamp / 60) + '分钟' : '-'
    },

  },

  mounted() {
    this.getData();
  },
  methods: {
    goback() {
      this.$router.go(-1)
    },

    // 修改图片显示
    changePhoto(dataArr = []) {

      let flag = false

      // 判断是否已经选中显示的图片
      dataArr.map(t => {
        if (t.isSelect == 1) {
          flag = true
        }
      })

      // 如果没有已选中的图片 那就默认显示第一张
      if (!flag && dataArr[0]) {
        dataArr[0].isSelect = 1
      }

      return dataArr.filter(t => t.isSelect == 1)

    },

    async getData() {
      const id = this.$route.query.id;
      if (!id) return;
      // let {data} = await messageNoticeInfo(id)
      // console.log(data);
      const res = await getInfo(id);
      this.info = res.data
      this.info.nodeList = this.info.nodeList || []
      // this.info.ddimg = this.info.nodeList.filter(e => e.rStatus == 2)[0]?.fileList[0]?.fileUrl
      // this.info.xcimg = this.info.nodeList.filter(e => e.rStatus == 3)[0]?.fileList[0]?.fileUrl
      // this.info.jsimg = this.info.nodeList.filter(e => e.rStatus == 4)[0]?.fileList[0]?.fileUrl
      // 清障记事与节点内容关联到一个对象中
      res.data.clearanceRecordList.map((item) => {
        res.data.nodeList.map((item1) => {
          if (item.processStatus == item1.rStatus) {
            item.userName = item1
          }
        })
        this.clearRecord.push(item)
      })

      // this.info.ddimg = this.info.nodeList.filter(e => e.rStatus == 2)[0]?.fileList
      // this.info.xcimg = this.info.nodeList.filter(e => e.rStatus == 3)[0]?.fileList
      // this.info.jsimg = this.info.nodeList.filter(e => e.rStatus == 4)[0]?.fileList


      this.info.ddimg = this.changePhoto(this.info.nodeList?.filter(e => e.rStatus == 2)[0]?.fileList)
      this.info.xcimg = this.changePhoto(this.info.nodeList?.filter(e => e.rStatus == 3)[0]?.fileList)
      this.info.jsimg = this.changePhoto(this.info.nodeList?.filter(e => e.rStatus == 4)[0]?.fileList)





      // this.info.ddimg.push(this.info.ddimg[0])
      // this.info.ddimg.push(this.info.ddimg[0])


      this.check = this.info.rescueVehicleList.map(e => e.qzLx)
      if (this.info.optNotDrive) {
        this.check.push(4)
      }

      // 添加事故类型 1-事故  2-故障
      if (this.info.clearanceType) {
        this.check.push(this.info.clearanceType)
      }

      this.checkfy.push(this.info.rescueCostList.length > 0 ? 1 : 0)
      let arr = []
      this.info.nodeList.map(e => {
        switch (e.rStatus) {
          case 1:
            if (e.onsiteRecord) {
              arr.push({
                title: '出发',
                content: e.onsiteRecord
              })
            }
            break;
          case 2:
            this.info.locationKm = e.locationKm || this.info.locationKm
            this.info.locationM = e.locationM || this.info.locationM
            if (e.onsiteRecord) {
              arr.push({
                title: '到达',
                content: e.onsiteRecord
              })
            }
            break;
          case 3:
            if (e.onsiteRecord) {
              arr.push({
                title: '作业',
                content: e.onsiteRecord
              })
            }
            break;
          case 4:
            // this.info.endLocationKm = e.locationKm || this.info.endLocationKm
            // this.info.endLocationM = e.locationM || this.info.endLocationM
            if (e.onsiteRecord) {
              arr.push({
                title: '结束',
                content: e.onsiteRecord
              })
            }
            break;
          case 5:
            if (e.onsiteRecord) {
              arr.push({
                title: '收车',
                content: e.onsiteRecord
              })
            }
            break;
        }
      })

      let location = this.info.locationKm ? '-K' + this.info.locationKm + '+' + this.info.locationM : ''
      this.info.bydd = this.info.section + '-' + this.info.roadSectionTypeDesc + '-' + this.info.direction + location
      this.info.jsArr = arr

      this.info.nodeList.map(t => {
        if (t.optNotDrive == 1 && t.rStatus == 1) {
          this.kongShiCost = 0
          this.kongShiRemark = t.remark
        } else if (t.optNotDrive == 1 && t.rStatus == 2) {
          this.kongShiRemark = t.remark
        } else if (t.optNotDrive == 1 && t.rStatus == 2 && this.info.qzfwf) {
          this.kongShiCost = this.info.qzfwf
        } else {
          this.zhongShiCost = this.info.qzfwf || ''
        }
      })

      // 计算吊车总价
      if (this.info.rescueCostList.length > 0) {
        this.info.rescueCostList.map(t => {
          if (t.jycType == 2) {
            // *1 将字符串转成数字
            this.craneCost += totalCost * 1
          }
        })

      }

    },
    // 根据车牌号获取数组下标
    getIndexByCarnumber(Carnumber, data) {
      // console.log(Carnumber,data);
      let Index = null
      data.map((item, index) => {
        if (item.carOwnerPlate == Carnumber || item.rescuedWreckerNumber) {
          Index = index
        }
      })
      // console.log(Index);
      return Index
    }
  },
};
</script>

<style>
.el-checkbox__input {
  -webkit-print-color-adjust: exact;
  -moz-print-color-adjust: exact;
  color-adjust: exact;
}
</style>

<style lang="scss" scoped>
#printWrap {

  // margin-top: -200px;
  // transform: scale(0.8);
  box-sizing: border-box;
  width: 595px;
  // height: 842px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
  font-size: 12px;
  line-height: 1.5;


  // margin-top: -180px;
  ::v-deep .el-checkbox__label {
    color: #000;
  }

  ::v-deep .el-checkbox__input.is-checked .el-checkbox__inner,
  ::v-deep .el-checkbox__input.is-indeterminate .el-checkbox__inner {
    border-color: #000 !important;
    background-color: #000 !important;
  }

  ::v-deep .el-checkbox__inner:hover {
    border-color: #000 !important;
  }

  ::v-deep .el-checkbox__input.is-focus .el-checkbox__inner {
    border-color: #000 !important;
  }

  .box {
    position: relative;

    &::before {
      display: block;
      content: '';
      position: absolute;
      left: -40px;
      width: 1px;
      height: 100%;
      border-left: 1px solid black;
    }

    .binding-line {
      position: absolute;
      left: -45px;
      top: 15px;
      height: 80%;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      z-index: 2;

      span {
        padding: 15px 0;
        background-color: #ecf0f4;
      }
    }
  }

  .border_r {
    min-height: 50px;
    position: relative;
    border: 1px solid black;
    border-bottom: none;
    display: flex;

    div {
      flex: 3;
      border-right: 1px solid black;
      height: auto;
      line-height: auto;
      display: flex;
      align-items: center;
      justify-content: center;

      &.left {
        flex: 1;
      }

      &:last-child {
        flex: 5.5;
        border-right: none;

      }
    }
  }


  h2 {
    font-weight: bold;
    margin-top: 34px;
  }



  .title {
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
  }

  .th1 {
    border: 1px solid #000;
    border-bottom: none;
    display: flex;

    span {
      flex: 3;
      border-right: 1px solid #000;
      height: 40px;
      line-height: 40px;

      &:last-child {
        border: none;
      }
    }

    .left {
      flex: 2.5;
    }
  }

  .th10 {
    min-height: 300px;

    .imgx {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 300px;
      max-width: 268px;
      flex-wrap: wrap;
      flex: 8.1;

      &:nth-child(1) {
        flex: 8;
        border-right: 1px solid #000;
      }

      img {
        max-height: 80%;
        max-width: 200px;
        object-fit: cover;
        padding: 3px;
        box-sizing: border-box;
      }
    }
  }

  .th2 {
    min-height: 80px;
    border-bottom: 1px solid #000;

    span {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 80px;

      &:nth-child(1) {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      &:nth-child(2) {
        flex: 4;
      }

      &:nth-child(3) {
        flex: 1;
      }

      &:nth-child(4) {
        flex: 3;
      }
    }
  }

  .th3 {
    span {
      &:nth-child(1) {
        flex: 1;
      }

      &:nth-child(2) {
        flex: 4;
      }
    }
  }

  .th4 {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    min-height: 120px;

    .text {
      flex: 2.5;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border-right: 1px solid #000;
      min-height: 120px;

      div {
        margin: 6px 0;
      }
    }

    .text2 {
      flex: 14;
    }
  }


  .th6 {
    .name {
      flex: 2;
    }

    .text {
      flex: 3;
    }
  }

  .th7 {
    min-height: 80px;
    border-bottom: 1px solid #000;

    span {
      height: 80px;
    }

    .name {
      flex: 2;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .text {
      flex: 8;
    }
  }

  .line {
    margin: 60px 0;
    display: flex;
    justify-content: center;
    width: 100%;
    font-size: 12px;
    font-weight: bold;

    .xuxian {
      width: 140px;
      border-bottom: 2px dotted #000;
      margin-bottom: 4px;
    }

    .dxian {
      width: 60px;
      border-bottom: 2px dotted #000;
      margin-bottom: 4px;
    }

    .text {
      padding: 0 2px;
    }
  }
}

@media print {

  #printWrap {

    // margin-top: -200px;
    // transform: scale(0.8);
    box-sizing: border-box;
    width: 595px;
    // height: 842px;
    margin: 0 auto;
    padding: 20px;
    text-align: center;
    font-size: 12px;
    line-height: 1.5;


    // margin-top: -180px;
    ::v-deep .el-checkbox__label {
      color: #000;
    }

    ::v-deep .el-checkbox__input.is-checked .el-checkbox__inner,
    ::v-deep .el-checkbox__input.is-indeterminate .el-checkbox__inner {
      border-color: #000 !important;
      background-color: #000 !important;
    }

    ::v-deep .el-checkbox__inner:hover {
      border-color: #000 !important;
    }

    ::v-deep .el-checkbox__input.is-focus .el-checkbox__inner {
      border-color: #000 !important;
    }

    .box {
      position: relative;

      // &::before {
      //   display: block;
      //   content: '';
      //   position: absolute;
      //   left: -40px;
      //   width: 1px;
      //   height: 100%;
      //   border-left: 1px solid black;
      // }

      // .binding-line {
      //   position: absolute;
      //   left: -45px;
      //   top: 15px;
      //   height: 80%;
      //   display: flex;
      //   flex-direction: column;
      //   justify-content: space-around;
      //   z-index: 2;

      //   span {
      //     padding: 15px 0;
      //     background-color: #ecf0f4;
      //   }
      // }
    }

    .border_r {
      min-height: 50px;
      position: relative;
      border: 1px solid black;
      border-bottom: none;
      display: flex;

      div {
        flex: 3;
        border-right: 1px solid black;
        height: auto;
        line-height: auto;
        display: flex;
        align-items: center;
        justify-content: center;

        &.left {
          flex: 2.5;
        }

        &:last-child {
          flex: 5.5;
          border-right: none;

        }
      }
    }


    h2 {
      font-weight: bold;
      margin-top: 34px;
    }



    .title {
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      margin-bottom: 4px;
    }

    .th1 {
      border: 1px solid #000;
      border-bottom: none;
      display: flex;

      span {
        flex: 3;
        border-right: 1px solid #000;
        height: 40px;
        line-height: 40px;

        &:last-child {
          border: none;
        }
      }

      .left {
        flex: 2.5;
      }
    }

    .th10 {
      min-height: 200px;

      .imgx {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 200px;
        max-width: 268px;
        flex-wrap: wrap;
        flex: 8.1;

        &:nth-child(1) {
          flex: 8;
          border-right: 1px solid #000;
        }

        img {
          max-height: 80%;
          max-width: 200px;
          object-fit: cover;
          padding: 3px;
          box-sizing: border-box;
        }
      }
    }

    .th2 {
      min-height: 80px;
      border-bottom: 1px solid #000;

      span {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 80px;

        &:nth-child(1) {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        &:nth-child(2) {
          flex: 4;
        }

        &:nth-child(3) {
          flex: 1;
        }

        &:nth-child(4) {
          flex: 3;
        }
      }
    }

    .th3 {
      span {
        &:nth-child(1) {
          flex: 1;
        }

        &:nth-child(2) {
          flex: 4;
        }
      }
    }

    .th4 {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      min-height: 120px;

      .text {
        flex: 2.5;
        display: flex;
        flex-direction: column;
        justify-content: center;
        border-right: 1px solid #000;
        min-height: 120px;

        div {
          margin: 6px 0;
        }
      }

      .text2 {
        flex: 14;
      }
    }


    .th6 {
      .name {
        flex: 2;
      }

      .text {
        flex: 3;
      }
    }

    .th7 {
      min-height: 80px;
      border-bottom: 1px solid #000;

      span {
        height: 80px;
      }

      .name {
        flex: 2;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .text {
        flex: 8;
      }
    }

    .line {
      margin: 250px 0 60px;
      display: flex;
      justify-content: center;
      width: 100%;
      font-size: 12px;
      font-weight: bold;

      .xuxian {
        width: 140px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
      }

      .dxian {
        width: 60px;
        border-bottom: 2px dotted #000;
        margin-bottom: 4px;
      }

      .text {
        padding: 0 2px;
      }
    }
  }




}
</style>