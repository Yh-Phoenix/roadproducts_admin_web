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
  components: { Zzjy, Shjy },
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
      // 过滤掉视频的
      let arr = dataArr.filter(t => t.type != 2)
      // 判断是否已经选中显示的图片
      arr.map(t => {
        if (t.isSelect == 1) {
          flag = true
        }
      })

      // 如果没有已选中的图片 那就默认显示第一张
      if (!flag && arr[0]) {
        arr[0].isSelect = 1
      }

      return arr.filter(t => t.isSelect == 1)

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

      // this.checkfy.push(this.info.rescueCostList.length > 0 ? 1 : 0)

      this.checkfy = this.info.isChargeFees == 1 ? [1] : this.info.isChargeFees == 2 ? [0] : []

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

      // this.info.nodeList.map(t => {
      //   if (t.optNotDrive == 1 && t.rStatus == 1) {
      //     this.kongShiCost = 0
      //     this.kongShiRemark = t.remark
      //     // 出发空驶默认收费情况为否
      //     this.checkfy = [0]
      //     this.isOptNotDrive = 1

      //   } else if (t.optNotDrive == 1 && t.rStatus == 2) {
      //     this.kongShiRemark = t.remark
      //     this.isOptNotDrive = 2

      //   } else if (t.optNotDrive == 1 && t.rStatus == 2 && this.info.qzfwf) {
      //     this.kongShiCost = this.info.qzfwf
      //   } else {
      //     this.zhongShiCost = this.info.qzfwf || ''
      //   }
      // })

      // 计算吊车总价
      // if (this.info.rescueCostList.length > 0) {
      //   this.info.rescueCostList.map(t => {
      //     if (t.jycType == 2) {
      //       // *1 将字符串转成数字
      //       this.craneCost += totalCost * 1
      //     }
      //   })

      // }


      // 清障救援类型 1-自主救援、2-社会救援
      if (this.info.rescueType == 2) {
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