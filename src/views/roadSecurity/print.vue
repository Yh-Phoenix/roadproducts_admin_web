<!-- 巡查行车命令 -->
<template>
  <div v-if="info" class="app-container">
    <el-button v-print="print" type="primary">打印</el-button>
    <el-button @click="goback">返回</el-button>
    <div id="printWrap">
      <!-- <h2>巡查行车命令</h2>
      <div class="title">
        <div>签发人:{{ info.signer }}</div>
        <div>{{ info.qfrqTime }}</div>
        <div>No:{{ info.businessId }}</div>
      </div>
      <div class="th1">
        <span class="left">巡查车号</span>
        <span style="flex:7">{{ info.patrolNub }}</span>
        <span class="left">巡查人员</span>
        <span style="flex:4.5">{{ info.patrolUserName }}</span>
     
      </div>
      <div class="th1">
        <span class="left">巡查路段</span>
        <span>{{ info.patrolRoadName }}</span>
        <span class="left">出车时间</span>
        <span>{{ info.startTime }}</span>
        <span class="left">出车里程指数</span>
        <span>{{ info.startMileage }}</span>
      </div>
      <div class="th1 th2">
        <span>
          <div>车</div>
          <div>况</div>
        </span>
        <span style="display: flex; flex-direction: column">
          <p contenteditable>{{ info.carCondition }}</p>
        </span>
        <span>备注</span>
        <span> {{ info.remark }} </span>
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
      <h2 style="margin-top: 40px">巡查行车命令</h2>
      <div class="title">
        <div>签发人:{{ info.signer }}</div>
        <div>{{ info.qfrqTime }}</div>
        <div>No:{{ info.businessId }}</div>
      </div>

      <div class="th1" v-if="info.companyDesc == '榆和公司'">
        <span class="left">创建人员</span>
        <span style="flex: 7">{{ info.creatorName }}</span>
        <span class="left">创建时间</span>
        <span style="flex: 4.5">{{ info.createTime }}</span>
      </div>

      <div class="th1">
        <span class="left">巡查车号</span>
        <span style="flex: 7">{{ info.patrolNub }}</span>
        <span class="left">巡查人员</span>
        <span style="flex: 4.5">{{ info.patrolUserName }}</span>
        <!-- <span class="left">驾驶员</span>
                      <span>{{ info.patrolUserName }}</span> -->
      </div>
      <!-- <div class="th1">
        <span class="left">巡查路段</span>
        <span>{{ info.patrolRoadName }}</span>
        <span class="left">出车时间</span>
        <span>{{ info.startTime }}</span>
        <span class="left">出车里程指数</span>
        <span>{{ info.startMileage }}</span>
      </div> -->
      <div class="box_div ">
        <div class="left" style="flex: 2.5;">巡查路段</div>
        <div>{{ info.patrolRoadName }}</div>
        <div class="left">出车时间</div>
        <div style="flex: 3;">{{ info.startTime }}</div>
        <div class="left">出车里程指数</div>
        <div style="flex: 3;">{{ info.startMileage }}</div>
      </div>

      <div class="th1">
        <span class="left">巡查趟次名称</span>
        <span>{{ info.patrolTimesName }}</span>
        <span class="left">收车时间</span>
        <span>{{ info.endTime }}</span>
        <span class="left">收车里程指数</span>
        <span>{{ info.endMileage }}</span>
      </div>
      <!-- <div class="th1 th3">
        <span>巡查注意事项</span>
        <span>
          {{ info.inspectionPrecautions }}巡查注意事项巡查注意事项巡查注意事项巡查注意事项巡查注意事项巡查注意事项
        </span>

        <span>天气</span>
        <span>
          {{ info.weatherName }}
        </span>
        </div> -->

      <div class="box_div ">
        <div class="left" style="flex: 2.5;">巡查注意事项</div>
        <div>{{ info.inspectionPrecautions }}</div>
        <div class="left">天气</div>
        <div style="flex: 3;">{{ info.weatherName }}</div>
      </div>



      <div class="th1 th3">
        <div style="width: 9.3%; border-right: 1px solid #000"></div>
        <div style="
                          width: 90%;
                          display: flex;
                          justify-content: space-around;
                          padding: 15px 0px;
                        ">
          <div>时间</div>
          <div>内容</div>
          <div>桩号</div>
          <div>方向</div>
          <div>具体情况</div>
          <div>处理结果</div>
        </div>
      </div>
      <div class="th1 th4">
        <div class="text">
          <div>巡</div>
          <div>查</div>
          <div>记</div>
          <div>事</div>
        </div>
        <!-- <div class="text2">
          <div class="js_xz">
            <div>天气：{{ info.weatherName }}</div>
            <div>路况：{{ info.roadConditions }}</div>
            <div>桥隧：{{ info.bridgesTunnels }}</div>
          </div>
          <div class="js_xz">
            <div>控制区：{{ info.controlArea }}</div>
            <div>路产设施：{{ info.roadFacilities }}</div>
            <div>涉路施工：{{ info.roadConstruction }}</div>
          </div>
          <div style="display: flex;justify-content: flex-start;padding: 12px;">{{ info.patrolDesc }}</div>
                      </div> -->

        <div class="inspection-record-right">
          <!-- <div class="items">
            路况信息:{{ info.roadConditions }}
          </div>
          <div class="items">
            施工情况：{{ info.roadConstruction }}
          </div>

          <div class="items">
            故障车处理：
                        </div> -->

          <div class="accident">
            <div class="left-label">路况信息：</div>
            <div class="right-item">
              <ul v-show="n.patrolType == 1" style="margin-bottom: 15px; list-style: none" v-for="n in info.nodeList"
                :key="n.id">
                <li>时间:{{ n.time }}</li>
                <li>内容:{{ n.patrolTypeDesc }}</li>
                <li v-if="!n.endLocationKm">桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
                <li v-if="n.endLocationKm">起点桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
                <li v-if="n.endLocationKm">终点桩号:k{{ n.endLocationKm }}+{{ n.endLocationM }}</li>

                <li>方向:{{ n.roadDirectionDesc }}</li>
                <li>具体情况:{{ n.patrolDesc }}</li>
                <li>处理结果:{{ n.processingResult }}</li>
              </ul>

              <p v-if="!patrolTypeDescList[1]">正常</p>

            </div>
          </div>

          <div class="accident">
            <div class="left-label">施工情况：</div>
            <div class="right-item" style="display: flex; flex-direction: column">
              <ul v-show="n.patrolType == 2" style="margin-bottom: 15px; list-style: none" v-for="n in info.nodeList"
                :key="n.id">
                <li>时间:{{ n.time }}</li>
                <li>内容:{{ n.patrolTypeDesc }}</li>
                <li>桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
                <li>方向:{{ n.roadDirectionDesc }}</li>
                <li v-if="n.constructionSituation == '异常'">
                  具体情况:{{ n.patrolDesc }}
                </li>
                <li v-if="n.constructionSituation == '异常'">
                  处理结果:{{ n.processingResult }}
                </li>
                <li v-else>备注：{{ n.remark }}</li>
              </ul>

              <p v-if="!patrolTypeDescList[2]">无</p>

            </div>
          </div>

          <div class="accident" style="border-bottom: none">
            <div class="left-label">故障车处理：</div>
            <div class="right-item" style="display: flex; flex-direction: column">
              <ul v-for="n in info.nodeList" :key="n.id" v-show="n.patrolType == 3"
                style="margin-bottom: 15px; list-style: none">
                <li>时间:{{ n.time }}</li>
                <li>内容:{{ n.patrolTypeDesc }}</li>
                <li>桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
                <li>方向:{{ n.roadDirectionDesc }}</li>
                <li>具体情况:{{ n.patrolDesc }}</li>
                <li>处理结果:{{ n.processingResult }}</li>
              </ul>

              <p v-if="!patrolTypeDescList[3]">无</p>

            </div>
          </div>
        </div>
      </div>
      <div class="th1 th5">
        <span>车辆运行和设备器材使用情况</span>
        <span>{{ info.healthDesc }}</span>
      </div>
      <div class="th1 th6">
        <span class="name">加油</span>
        <span class="text">{{ info.refuelDesc || '否' }}</span>
        <span class="name">巡查人员签名</span>
        <span class="text">{{ info.patrolUserName }}</span>
      </div>
      <div class="th1 " :class="{ 'th7': info.companyDesc != '榆和公司' }">
        <span class="name">备注</span>
        <span> {{ info.remark }} </span>
      </div>

      <div class="th1 th7" v-if="info.companyDesc == '榆和公司'">
        <span class="left">审核人</span>
        <span style="flex: 7">{{ processInfo.userName }}</span>
        <span class="left">审核时间</span>
        <span style="flex: 4.5">{{ processInfo.processTime }}</span>
      </div>

      <div class="line" style="margin: 180px 0">
        <!-- <div class="xuxian"></div>
        <div class="text">装</div>
        <div class="dxian"></div>
        <div class="text">订</div>
        <div class="dxian"></div>
        <div class="text">线</div>
                  <div class="xuxian"></div> -->
      </div>

      <div class="inspection-record-continued box">
        <div class="binding-line">
          <span>装</span>
          <span>订</span>
          <span>线</span>
        </div>
        <div class="continued-title">巡查记事栏（续）</div>

        <ul class="head-lis">
          <!-- <li>时间：{{ info.qfrqTime }}</li>
          <li>内容：{{ info.childList[0].roadConstruction }}</li>
          <li>桩号：</li>
          <li>方向：{{ info.patrolRoadName }}</li>
          <li>具体情况：</li>
                        <li>处理结果：{{ info.statusName }}</li> -->

          <li>时间</li>
          <li>内容</li>
          <li>桩号</li>
          <li>方向</li>
          <li>具体情况</li>
          <li>处理结果</li>
        </ul>

        <div class="accident" style="border-top: none">
          <div class="left-label">建筑控制区：</div>
          <div class="right-item" style="display: flex; flex-direction: column">
            <ul v-show="n.patrolType == 4" style="margin-bottom: 15px; list-style: none" v-for="n in info.nodeList"
              :key="n.id">
              <li>时间:{{ n.time }}</li>
              <li>内容:{{ n.patrolTypeDesc }}</li>
              <li>桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
              <li>方向:{{ n.roadDirectionDesc }}</li>
              <li>具体情况:{{ n.patrolDesc }}</li>
              <li>处理结果:{{ n.processingResult }}</li>
            </ul>
            <p v-if="!patrolTypeDescList[4]">正常</p>

          </div>
        </div>

        <div class="accident">
          <div class="left-label">事故：</div>
          <div class="right-item" style="display: flex; flex-direction: column">
            <ul v-show="n.patrolType == 5" style="margin-bottom: 15px; list-style: none" v-for="n in info.nodeList"
              :key="n.id">
              <li>时间:{{ n.time }}</li>
              <li>内容:{{ n.patrolTypeDesc }}</li>
              <li>桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
              <li>方向:{{ n.roadDirectionDesc }}</li>
              <li>具体情况:{{ n.patrolDesc }}</li>
              <li>处理结果:{{ n.processingResult }}</li>
            </ul>

            <p v-if="!patrolTypeDescList[5]">无</p>

          </div>
        </div>

        <div class="accident">
          <div class="left-label">路产设施情况：</div>
          <div class="right-item" style="display: flex; flex-direction: column">
            <ul v-show="n.patrolType == 6" style="margin-bottom: 15px; list-style: none" v-for="n in info.nodeList"
              :key="n.id">
              <li>时间:{{ n.time }}</li>
              <li>内容:{{ n.patrolTypeDesc }}</li>
              <li>桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
              <li>方向:{{ n.roadDirectionDesc }}</li>
              <li>具体情况:{{ n.patrolDesc }}</li>
              <li>处理结果:{{ n.processingResult }}</li>
            </ul>

            <p v-if="!patrolTypeDescList[6]">正常</p>

          </div>
        </div>

        <div class="accident">
          <div class="left-label">桥隧：</div>
          <div class="right-item" style="display: flex; flex-direction: column">
            <ul v-show="n.patrolType == 7" style="margin-bottom: 15px; list-style: none" v-for="n in info.nodeList"
              :key="n.id">
              <li>时间:{{ n.time }}</li>
              <li>内容:{{ n.patrolTypeDesc }}</li>
              <li>桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
              <li>方向:{{ n.roadDirectionDesc }}</li>
              <li>具体情况:{{ n.patrolDesc }}</li>
              <li>处理结果:{{ n.processingResult }}</li>
            </ul>

            <p v-if="!patrolTypeDescList[7]">正常</p>

          </div>
        </div>

        <div class="accident">
          <div class="left-label">其他：</div>
          <div class="right-item" style="display: flex; flex-direction: column">
            <ul v-show="n.patrolType == 8" style="margin-bottom: 15px; list-style: none" v-for="n in info.nodeList"
              :key="n.id">
              <li>时间:{{ n.time }}</li>
              <li>内容:{{ n.patrolTypeDesc }}</li>
              <li>桩号:k{{ n.locationKm }}+{{ n.locationM }}</li>
              <li>方向:{{ n.roadDirectionDesc }}</li>
              <li>具体情况:{{ n.patrolDesc }}</li>
              <li>处理结果:{{ n.processingResult }}</li>
            </ul>

            <p v-if="!patrolTypeDescList[8]">正常</p>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { gettReportRoadInfo } from "@/api/roadSecurity/index.js";
export default {
  data() {
    return {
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
      info: {},
      patrolTypeDescList: [],
      processInfo: {
        userName: '',
        processTime: ''
      }
    };
  },
  mounted() {
    this.getData();
  },
  methods: {
    goback() {
      this.$router.go(-1);
    },
    async getData() {
      const id = this.$route.query.id;
      if (!id) return;
      const res = await gettReportRoadInfo(id);
      // console.log(res.data.childList[0])
      // res.data.carCondition = res.data?.childList[0]?.carCondition
      // res.data.remark2 = res.data?.childList[0]?.remark
      // res.data.startTime = res.data?.childList[0]?.startTime
      // res.data.endTime = res.data?.childList[0]?.endTime
      // res.data.isHealth = res.data?.childList[0]?.isHealth
      // res.data.startMileage = res.data?.childList[0]?.startMileage
      // res.data.endMileage = res.data?.childList[0]?.endMileage
      // res.data.patrolDesc = res.data?.childList[0]?.patrolDesc
      // res.data.refuelDesc = res.data?.childList[0]?.refuelDesc
      if (res.code == 200) {


        // <存在的问题:工单回退了重新跑 有时候nodelist里面的数据没有清空 所以需要根据childList外层字段判断有没有该类型
        //  把有数据的类型加里面
        // let typeArr = []
        // if (res.data.childList && res.data.childList[0] && res.data.childList[0].nodeList) {
        //   let arr = ['无', "正常"]

        //   // 判断是否有该类型 路况
        //   if (arr.indexOf(res.data.childList[0].roadConditions) == -1) {
        //     typeArr.push(1)
        //   }

        //   //  桥梁
        //   if (arr.indexOf(res.data.childList[0].bridgesTunnels) == -1) {
        //     typeArr.push(7)
        //   }
        //   // 建筑控制区
        //   if (arr.indexOf(res.data.childList[0].controlArea) == -1) {
        //     typeArr.push(4)
        //   }
        //   // 路产设施
        //   if (arr.indexOf(res.data.childList[0].roadFacilities) == -1) {
        //     typeArr.push(6)
        //   }

        //   // 施工情况
        //   if (arr.indexOf(res.data.childList[0].roadConstruction) == -1) {
        //     typeArr.push(2)
        //   }

        //   // （事故）
        //   if (arr.indexOf(res.data.childList[0].accident) == -1) {
        //     typeArr.push(5)
        //   }

        //   // 故障车情况
        //   if (arr.indexOf(res.data.childList[0].troubleCarHandling) == -1) {
        //     typeArr.push(3)
        //   }

        //   // 其他
        //   // if (arr.indexOf(res.data.childList[0].troubleCarHandling) == -1) {
        //   //   typeArr.push('3')
        //   // }

        //   // console.log(typeArr);
        //   typeArr.push(8)

        //   // 把没有的过滤掉
        //   res.data.childList[0].nodeList = res.data.childList[0].nodeList.filter(t => typeArr.indexOf(t.patrolType) != -1)

        // }
        // />

        this.info = { ...res.data, ...res.data.childList[0] };

        this.info?.nodeList?.map((t) => {
          this.patrolTypeDescList[t.patrolType] = t.patrolTypeDesc;
        });

        this.info?.processList?.map(t => {
          if (t.processStatus == '审核通过') {
            this.processInfo.userName = t.userName
            this.processInfo.processTime = t.processTime
          }
        })
        // console.log(this.patrolTypeDescList);

      }
    },
  },
};
</script>

<style lang="scss" scoped>
#printWrap {
  // margin-top: -200px;
  // transform: scale(0.8);

  .box_div {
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
  }

  box-sizing: border-box;
  width: 595px;
  // height: 842px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
  font-size: 12px;
  line-height: 1.5;
  // margin-top: -180px;

  .accident {
    text-align: left;
    min-height: 100px;
    padding: 10px 22px;
    border-top: 1px solid #000;
    display: flex;
    align-items: center;

    &:first-child {
      border-top: none;
    }

    &:last-child {
      border-bottom: 1px solid #000;
    }

    .right-item {
      display: flex;
      flex-wrap: wrap;

      ul {
        flex: 49%;
        margin-top: 15px;

        li {
          line-height: 20px;
        }
      }
    }

    .left-label {
      width: 17%;
    }
  }

  .title {
    padding: 0 20px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
  }

  .inspection-record-continued {
    border: 1px solid #000;

    &.box {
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

    .continued-title {
      text-align: center;
      padding: 10px 0;
    }

    .head-lis {
      width: 100%;
      list-style: none;
      border-top: 1px solid #000;
      border-bottom: 1px solid #000;
      display: flex;
      justify-content: space-around;
      padding: 15px 0px;
      box-sizing: border-box;
      margin: 0;
    }
  }

  .th1 {
    border: 1px solid #000;
    border-bottom: none;
    display: flex;

    span {
      flex: 3;
      border-right: 1px solid #000;
      padding: 4px 0;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      // line-height: 40px;

      &:last-child {
        border: none;
      }
    }

    .left {
      flex: 2.5;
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
    min-height: 200px;

    .text {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      border-right: 1px solid #000;

      div {
        margin: 6px 0;
      }
    }

    .text2 {
      flex: 10;

      .js_xz {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px;
      }
    }

    .inspection-record-right {
      flex: 10;

      .items {
        height: 30%;
        text-align: left;
        padding: 15px;
        border-bottom: 1px solid #000;

        &:last-child {
          border-bottom: none;
        }
      }
    }
  }

  .th5 {
    span {
      &:nth-child(1) {
        flex: 1;
      }

      &:nth-child(2) {
        flex: 1.5;
      }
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
    margin: 30px 0;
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
  }
}
</style>