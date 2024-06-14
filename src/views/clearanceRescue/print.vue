<!-- 清障命令 -->
<template>
  <div class="print_view" v-loading="loading">
    <component :dataInfo="info" v-if="!loading" :is="compName"></component>
  </div>

</template>

<script>
import { getInfo } from '@/api/clearanceRescue/index.js'
const Zzjy = () => import('./printComp/zzjy.vue')
const Shjy = () => import('./printComp/shjy.vue')

export default {
  components: { Zzjy,Shjy },
  data() {
    return {
      // 清障记事
      clearRecord: [],
      check: [],
      checkfy: [],
      imgUrl: process.env.VUE_APP_BASE_API,

      info: '',
      // 空驶费用计算
      kongShiCost: 0,
      // 重驶费用计算
      zhongShiCost: '',
      // 吊车总费用计算
      craneCost: 0,
      // 空驶备注
      kongShiRemark: '',

      loading: true,
      // 默认自主救援
      compName: 'zzjy',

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
      this.loading = true
      const id = this.$route.query.id;
      if (!id) return;
      // let {data} = await messageNoticeInfo(id)
      // console.log(data);
      const res = await getInfo(id);
      this.info = res.data
      this.info.nodeList = this.info.nodeList || []
      // 清障记事与节点内容关联到一个对象中
      res.data.clearanceRecordList.map((item) => {
        res.data.nodeList.map((item1) => {
          if (item.processStatus == item1.rStatus) {
            item.userName = item1
          }
        })
        this.clearRecord.push(item)
      })


      this.info.ddimg = this.changePhoto(this.info.nodeList?.filter(e => e.rStatus == 2)[0]?.fileList)
      this.info.xcimg = this.changePhoto(this.info.nodeList?.filter(e => e.rStatus == 3)[0]?.fileList)
      this.info.jsimg = this.changePhoto(this.info.nodeList?.filter(e => e.rStatus == 4)[0]?.fileList)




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


      // 清障救援类型 1-自主救援、2-社会救援
      if (this.info.rescueType==2) {
        this.compName = 'shjy'
      }

      this.loading = false
 

    },

  },
};
</script>



<style scoped lang="scss">
.print_view {
  padding: 15px;
  min-height: 100vh;
  background-color: #ecf0f4;
}
</style>
