<!-- 清障服务详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <div class="title_wrap">
        <div class="title">基本信息</div>
        <div>
          <div class="btn-right">
            <!-- <el-button slot="reference" type="primary" class="btn1" icon="el-icon-video-camera-solid"
                            @click="toLaneVideoMap(detailInfo)">视频回放</el-button> -->
            <el-button type="warning" icon="el-icon-map-location" v-if="homeObj.id" class="btn1"
              @click="toLaneRouteMap(detailInfo)">查看轨迹</el-button>
          </div>
          <div style="padding:16px 0 16px 44px">
            <el-row>
              <el-col :span="4">
                <div class="tb_list" style="margin-top: 0">
                  <div class="tb_item">
                    <div class="left">工单编号:</div>
                    <div class="right" :title="detailInfo.workNumber">{{ detailInfo.workNumber }}</div>
                  </div>
                </div>
              </el-col>
              <el-col :span="4">
                <div class="tb_list" style="margin-top: 0">
                  <div class="tb_item">
                    <div class="left">报警电话:</div>
                    <div class="right" :title="detailInfo.policePhone">{{ detailInfo.policePhone }}</div>
                  </div>
                </div>
              </el-col>
              <el-col :span="4">
                <div class="tb_list" style="margin-top: 0">
                  <div class="tb_item">
                    <div class="left">信息来源:</div>
                    <div class="right" :title="detailInfo.sourceId">{{ setRenTxt(detailInfo.sourceId, xxlyList) }}</div>
                  </div>
                </div>
              </el-col>
              <el-col :span="4">
                <div class="tb_list" style="margin-top: 0">
                  <div class="tb_item">
                    <div class="left">来电时间:</div>
                    <div class="right" :title="detailInfo.incomingCallDate">{{ detailInfo.incomingCallDate }}</div>
                  </div>
                </div>
              </el-col>
            </el-row>
          </div>
        </div>
      </div>

      <div class="carMessage">
        <div class="title">被救援车辆信息</div>
        <div style="padding:16px 0 16px 44px">
          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障路段:</div>
                <div class="right" :title="detailInfo.section">{{ detailInfo.section }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">位置类型:</div>
                <div class="right" :title="detailInfo.roadSectionTypeDesc">{{ detailInfo.roadSectionTypeDesc }}</div>
              </div>
            </el-col>
            <!-- 主线路段 -->
            <el-col :span="4" v-if="detailInfo.roadSectionType == 1">
              <div class="tb_item">
                <div class="left">路线方向:</div>
                <div class="right" :title="detailInfo.direction">{{ detailInfo.direction }}</div>
              </div>
            </el-col>
            <!-- 互通匝道 -->
            <el-col :span="4" v-if="detailInfo.roadSectionType == 2">
              <div class="tb_item">
                <div class="left">所属互通:</div>
                <div class="right" :title="detailInfo.interflowDesc">{{ detailInfo.interflowDesc }}</div>
              </div>
            </el-col>
            <el-col :span="4" v-if="detailInfo.roadSectionType == 2">
              <div class="tb_item">
                <div class="left">匝道名称（方向）:</div>
                <div class="right" :title="detailInfo.direction">{{ detailInfo.direction }}</div>
              </div>
            </el-col>
            <!-- 连接线 -->
            <el-col :span="4" v-if="detailInfo.roadSectionType == 3">
              <div class="tb_item">
                <div class="left">所属连接线:</div>
                <div class="right" :title="detailInfo.linkDesc">{{ detailInfo.linkDesc }}</div>
              </div>
            </el-col>
            <!-- 其他 -->
            <el-col :span="4" v-if="detailInfo.roadSectionType == 4">
              <div class="tb_item">
                <div class="left">位置描述:</div>
                <div class="right" :title="detailInfo.direction">{{ detailInfo.direction }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">桩号位置:</div>
                <div class="right" :title="'K' + detailInfo.locationKm + '+' + detailInfo.locationM">
                  <!-- K{{
                    detailInfo.locationKm
                  }}+{{ detailInfo.locationM }} -->
                  {{ detailInfo.locationKm ? 'K' + detailInfo.locationKm + '+' + detailInfo.locationM : '' }}
                </div>
              </div>
            </el-col>
          </el-row>
          <div class="kehu" v-for="(item, index) in detailInfo.rescueVehicleList" :key="item.id">
            <el-row>
              <el-col :span="4">
                <div class="tb_item">
                  <div class="left">客户姓名:</div>
                  <div class="right" :title="item.rescuedName">{{ item.rescuedName }}</div>
                </div>
              </el-col>
              <el-col :span="4">
                <div class="tb_item">
                  <div class="left">车牌号码:</div>
                  <div class="right" :title="item.rescuedWreckerNumber">{{ item.rescuedWreckerNumber }}</div>
                </div>
              </el-col>
              <el-col :span="4">
                <div class="tb_item">
                  <div class="left">车辆类型:</div>
                  <div class="right" :title="item.vehicleTypeName">{{ item.vehicleTypeName }}</div>
                </div>
              </el-col>
              <el-col :span="4" v-if="index == 0">
                <div class="tb_item">
                  <div class="left">清障类型:</div>
                  <div class="right" :title="item.qzLxName">{{ item.qzLxName }}</div>
                </div>
              </el-col>
            </el-row>
          </div>
          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">事件描述:</div>
                <div class="right" :title="detailInfo.note">{{ detailInfo.note }}</div>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <div class="tb_item">
                <div class="left">注意事项:</div>
                <div class="right" :title="detailInfo.record">{{ detailInfo.record }}</div>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <div class="paifa">
        <div class="title">派发信息</div>
        <div style="padding:16px 0 16px 44px">
          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">单位名称:</div>
                <div class="right" :title="detailInfo.company + ' ' + detailInfo.orgDesc">{{ detailInfo.company }} {{
                  detailInfo.orgDesc }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障车号:</div>
                <div class="right" :title="detailInfo.wreckerNumber">{{ detailInfo.wreckerNumber }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障车类型:</div>
                <div class="right"
                  v-if="detailInfo.rescueCostList && detailInfo.rescueCostList.length > 0 && detailInfo.rescueCostList[0].jycTypeName"
                  :title="detailInfo.rescueCostList[0].jycTypeName">{{ detailInfo.rescueCostList[0].jycTypeName }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障司机:</div>
                <div class="right" :title="detailInfo.driver">{{ detailInfo.driver }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障人员:</div>
                <div class="right" :title="detailInfo.personnel">{{ detailInfo.personnel }}</div>
              </div>
            </el-col>
          </el-row>


          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">签发人:</div>
                <div class="right" :title="detailInfo.singLssue">{{ detailInfo.singLssue }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">派发时间:</div>
                <div class="right" :title="detailInfo.ypdTime">{{ detailInfo.ypdTime }}</div>
              </div>
            </el-col>

            <el-col :span="4">
              <div class="tb_item">
                <div class="left">空驶:</div>
                <div class="right" :title="isEmpty">{{ isEmpty }}</div>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>

      <div class="paifa" v-if="cooperateInformation && cooperateInformation.length > 0">
        <div class="title">配合信息</div>
        <div style="padding:16px 0 16px 44px" v-for="c in cooperateInformation" :key="c.id">

          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">单位名称:</div>
                <div class="right" :title="c.company + ' ' + c.orgDesc">{{ c.company }} {{ c.orgDesc }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障车号:</div>
                <div class="right" :title="c.wreckerNumber">{{ c.wreckerNumber }}
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障司机:</div>
                <div class="right" :title="c.driver">{{ c.driver }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">清障人员:</div>
                <div class="right" :title="c.personnel">{{ c.personnel }}</div>
              </div>
            </el-col>
          </el-row>


          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">签发人:</div>
                <div class="right" :title="c.singLssue">{{ c.singLssue }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">派发时间:</div>
                <div class="right" :title="c.ypdTime">{{ c.ypdTime }}</div>
              </div>
            </el-col>


          </el-row>

          <el-row>
            <el-col :span="24">
              <div class="tb_item">
                <div class="left">配合原因:</div>
                <div class="right" :title="c.coordinateReason">{{ c.coordinateReason }}</div>
              </div>
            </el-col>
          </el-row>
        </div>


      </div>


      <div class="progress">
        <div class="title">流程进度</div>
        <!-- 基础信息 -->
        <div style="padding: 0 20px 20px 20px;">
          <div class="table-title">基础信息</div>
          <table class="el-table">
            <thead>
              <tr>
                <th>出车里程</th>
                <th>到达里程</th>
                <th>结束里程</th>
                <th>收车里程</th>
                <th>行驶里程</th>
                <th>拖行里程</th>
                <th>超出里程</th>
                <th>天气</th>
                <th>加油情况</th>
                <th>加油描述</th>
              </tr>
            </thead>
            <tbody v-if="detailInfo.id">
              <tr>
                <td class='center'>{{ detailInfo.departureMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.arrivedMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.endMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.collectionMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.totalMileage || '-' }}</td>
                <td class='center'>{{ (detailInfo.rescueCostList[0] && detailInfo.rescueCostList[0].trailerMileage) || '-'
                }}</td>
                <td class='center'>{{ (detailInfo.rescueCostList[0] && detailInfo.rescueCostList[0].exceedingKm) || '-' }}
                </td>
                <td class='center'>{{ (detailInfo.rescueCostList[0] && detailInfo.rescueCostList[0].weatherTypeName) ||
                  '-' }}</td>
                <td class='center'> {{ detailInfo.isRefuel == '1' ? "是" : '否' }}</td>
                <td class='center'>{{ detailInfo.isRefuel == '1' ? detailInfo.refuel + '升' : '-' }}</td>
              </tr>

            </tbody>
          </table>
        </div>
        <!-- 清障记事 -->
        <div style="padding: 0 20px 20px 20px;">
          <div class="table-title">清障记事</div>
          <el-table :data="clearRecord" stripe style="width: 100%;">
            <el-table-column prop="processTime" align="center" label="时间" width="180">
            </el-table-column>
            <el-table-column prop="systemMsg" align="center" label="工作内容">
            </el-table-column>
            <el-table-column align="center" label="照片">
              <template slot-scope="scope">
                <div v-if="scope.row.userName">
                  <el-image style="width: 100px; height: 100px;margin-left: 10px;"
                    v-for="(item, index) in scope.row.userName.fileList" :key="index" :src="imgUrl + item.fileUrl"
                    :preview-src-list="[imgUrl + item.fileUrl]">
                  </el-image>
                </div>
                <div v-else></div>
              </template>
            </el-table-column>
            <el-table-column align="center" label="备注">
              <template slot-scope="scope">
                <div v-if="scope.row.userName">
                  {{ scope.row.userName.remark }}
                </div>
                <div v-else></div>
              </template>
            </el-table-column>
          </el-table>
        </div>



        <!-- <div style="padding:16px 0 16px 30px">
          <div style="margin: 20px 0; display: flex; border-left: 5px solid #409eff">
          <div style="margin-right: 50px; margin-left: 10px">
           执行任务的总耗时：{{ detailInfo.sumConsumeTime }}
          </div> -->
        <!-- <div>巡查班长：{{ detailInfo.leader }}</div> -->
        <!-- </div>
          <el-steps space="14%" :active="active">
            <el-step v-for="(item, index) in stepList" :key="index" :title="item.title" :status="item.status">
              <template slot="description">
                <div>{{ item.time }}</div>
              </template>
            </el-step>
          </el-steps>
        </div>
      </div>

      <div class="record">
        <div class="title">清障记录</div>
        <div class="record-item">
          <div class="item-left">
            <div class="radio">
              <p>1</p><span>到达</span>
            </div>


            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">出车时间:</div>
                  <div class="right" :title="detailInfo.departureDate">{{ detailInfo.departureDate }}</div>
                </div>
              </el-col>
              <el-col :span="8">
                <div class="tb_item">
                  <div class="left">出车里程:</div>
                  <div class="right" :title="detailInfo.departureMileage">{{ detailInfo.departureMileage }}</div>
                </div>
              </el-col>
            </el-row>

            <el-row> -->
        <!-- <el-col :span="10">
                <div class="tb_item">
                  <div class="left">当前位置:</div>
                  <div class="right" :title="arriveObj.locationName">{{ arriveObj.locationName }}</div>
                </div>
                            </el-col> -->
        <!-- <el-col :span="10">
                <div class="tb_item">
                  <div class="left">桩号位置:</div>
                  <div class="right" :title="'K' + detailInfo.locationKm + '+' + detailInfo.locationM">K{{
                    detailInfo.locationKm }}+{{ detailInfo.locationM }}</div>
                </div>
              </el-col>
            </el-row>

            <el-row>
              <div style="display: flex;" v-for="(item, index) in arriveObj.fileList" :key="index">
                <el-image style="width: 100px; height: 100px;object-fit: cover;" :src="imgUrl + item.fileUrl"
                  :preview-src-list="[imgUrl + item.fileUrl]">
                </el-image>
              </div>
            </el-row>
          </div>

          <div class="item-left">
            <div class="radio">
              <p>2</p><span>作业</span>
            </div>
            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">作业时间:</div>
                  <div class="right" :title="detailInfo.zyzTime">{{ detailInfo.zyzTime }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">现场描述:</div>
                  <div class="right" :title="workObj.onsiteRecord">{{ workObj.onsiteRecord }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row>
              <div style="display: flex;" v-for="(item, index) in workObj.fileList" :key="index + item.fileUrl">
                <el-image style="width: 100px; height: 100px;object-fit: cover;" :src="imgUrl + item.fileUrl"
                  :preview-src-list="[imgUrl + item.fileUrl]">
                </el-image>
              </div>
            </el-row>
          </div>
        </div>
        <div class="record-item">
          <div class="item-left">
            <div class="radio">
              <p>3</p><span>结束</span>
            </div>
            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">结束时间:</div>
                  <div class="right" :title="detailInfo.yjsTime">{{ detailInfo.yjsTime }}</div>
                </div>
              </el-col> -->
        <!-- <el-col :span="10">
                <div class="tb_item">
                  <div class="left">结束桩号:</div>
                  <div class="right" :title="'K' + detailInfo.endLocationKm + '+' + detailInfo.endLocationM">
                    K{{ detailInfo.endLocationKm }}+{{ detailInfo.endLocationM }}</div>
                </div>
                    </el-col> -->
        <!-- </el-row>
            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">拖车里程:</div>
                  <div class="right" v-if="detailInfo.rescueCostList && detailInfo.rescueCostList.length > 0"
                    :title="detailInfo.rescueCostList[0].trailerMileage || ''">
                    {{ detailInfo.rescueCostList[0].trailerMileage || '' }}</div>
                </div>
              </el-col>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">超出里程:</div>
                  <div class="right" v-if="detailInfo.rescueCostList && detailInfo.rescueCostList.length > 0"
                    :title="detailInfo.rescueCostList[0].exceedingKm">
                    {{ detailInfo.rescueCostList[0].exceedingKm }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="10"> -->
        <!-- <div class="tb_item">
                  <div class="left">结束位置:</div>
                  <div class="right" :title="overObj.locationName">{{ overObj.locationName }}</div>
                              </div> -->
        <!-- </el-col>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">救援服务费:</div>
                  <div class="right" :title="detailInfo.qzfwf">{{ detailInfo.qzfwf }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">现场描述:</div>
                  <div class="right" :title="overObj.onsiteRecord">{{ overObj.onsiteRecord }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row>
              <div style="display: flex;" v-for="(item, index) in overObj.fileList" :key="index">
                <el-image style="width: 100px; height: 100px;object-fit: cover;" :src="imgUrl + item.fileUrl"
                  :preview-src-list="[imgUrl + item.fileUrl]">
                </el-image>
              </div>
            </el-row>
          </div>

          <div class="item-left">
            <div class="radio">
              <p>4</p><span>收车</span>
            </div>
            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">收车时间:</div>
                  <div class="right" :title="detailInfo.collectionDate">{{ detailInfo.collectionDate }}</div>
                </div>
              </el-col>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">收车里程:</div>
                  <div class="right" :title="detailInfo.collectionMileage">{{ detailInfo.collectionMileage }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row> -->
        <!-- <el-col :span="10">
                <div class="tb_item">
                  <div class="left">收车位置:</div>
                  <div class="right" :title="homeObj.locationName">{{ homeObj.locationName }}</div>
                </div>
                            </el-col> -->
        <!-- <el-col :span="10">
                <div class="tb_item">
                  <div class="left">加油情况:</div>
                  <div class="right">{{ detailInfo.refuel > 0 ? detailInfo.refuel + ' L' : '否' }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="10">
                <div class="tb_item">
                  <div class="left">现场描述:</div>
                  <div class="right" :title="homeObj.onsiteRecord">{{ homeObj.onsiteRecord }}</div>
                </div>
              </el-col>
            </el-row>
            <el-row>
              <div style="display: flex;" v-for="(item, index) in homeObj.fileList" :key="index">
                <el-image style="width: 100px; height: 100px;object-fit: cover;" :src="imgUrl + item.fileUrl"
                  :preview-src-list="[imgUrl + item.fileUrl]">
                </el-image>
              </div>
            </el-row>
          </div>
        </div> -->
      </div>










      <!-- <div class="title">清帐记录存档</div>
      <div style="margin-top:20px">
        <el-table :data="detailInfo.attachDocList" style="width: 100%">
          <el-table-column prop="id" align="center" label="被救援车牌号">
          </el-table-column>
          <el-table-column prop="fileType" align="center" label="存档记录">
          </el-table-column>
          <el-table-column prop="" align="center" label="操作">
            <el-button type="text">预览</el-button>
            <el-button type="text">打印</el-button>
            <el-button type="text">下载</el-button>
          </el-table-column>
        </el-table>
      </div>
                    <el-divider></el-divider> -->

      <div class="cost-details card"
        v-if="$route.query.id && (detailInfo.rescueCostList && detailInfo.rescueCostList.length > 0)">
        <div class="title">救援费用详情</div>
        <el-row style="padding: 25px 35px 15px;" v-for="(r, i) in detailInfo.rescueCostList" :key="r.id">
          <el-row>
            <div class="tb_item">
              <div class="left">救援费用{{ i + 1 }}：</div>
            </div>
          </el-row>

          <!-- <el-col :span="4">
            <div class="tb_item">
              <div class="left">基价:</div>
              <div class="right" :title="r.basePrice">{{ r.basePrice }}</div>
            </div>
          </el-col> -->

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">基本救援费用:</div>
              <div class="right" :title="r.baseCost">{{ r.baseCost }}</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">其他救援服务:</div>
              <div class="right" :title="r.otherService">{{ r.otherService }}
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">其它救援费用:</div>
              <div class="right" :title="r.otherCost">{{ r.otherCost }}</div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">总计:</div>
              <div class="right" :title="r.totalCost + '(基价:' + r.basePrice + ')'">{{ r.totalCost }} (基价:{{ r.basePrice
              }})
              </div>
            </div>
          </el-col>

          <el-col :span="10" v-if="r.remark">
            <div class="tb_item">
              <div class="left">修改金额原因:</div>
              <div class="right" :title="r.remark">{{ r.remark }}</div>
            </div>
          </el-col>

        </el-row>

        <el-row style="padding: 25px 35px 15px;">

          <el-col :span="5">
            <div class="tb_item" style="font-weight: bold;">
              <div class="left">总价:</div>
              <div class="right">{{ rescueCostListTotal }}</div>
            </div>
          </el-col>

          <el-col :span="5">
            <div class="tb_item">
              <div class="left">是否收取费用:</div>
              <div class="right">{{ detailInfo.isChargeFees == 1 ? '是' : detailInfo.isChargeFees == 2 ? '否' : '-' }}</div>
            </div>
          </el-col>
          <el-col :span="5" v-if="detailInfo.isChargeFees == 2">
            <div class="tb_item">
              <div class="left">未收取费用原因:</div>
              <div class="right">{{ detailInfo.notChargeFeesReason ? detailInfo.notChargeFeesReason : '-' }}</div>
            </div>
          </el-col>
        </el-row>
      </div>

      <div class="card"
        v-if="$route.query.id && (detailInfo.clearanceRescueInvoice && detailInfo.clearanceRescueInvoice.childList && detailInfo.clearanceRescueInvoice.childList.length > 0)">
        <div class="title">发票信息</div>


        <vxe-grid style="padding: 15px;" ref="table" highlight-hover-row stripe resizable auto-resize max-height="600"
          :columns="columns" :data="tableData">
          <template #invoicePic="{ row }">
            <el-image style="width: 100px; height: 100px;margin-left: 10px;" v-for="(item, index) in row.picList"
              :key="index" :src="imgUrl + item.fileUrl" :preview-src-list="[imgUrl + item.fileUrl]">
            </el-image>
          </template>
          <template #operation="{ row }">
            <el-button type="text" @click="handleInvoice(row)">编辑</el-button>
            <el-button type="text" @click="removeInvoice(row)">删除</el-button>
          </template>
        </vxe-grid>


        <!-- 发票弹窗 -->
        <el-dialog :title="'新增发票'" width="550px" :visible.sync="dialogFormVisible">

          <el-form ref="form" style="box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);padding: 20px 15px; margin-top: 15px;"
            :model="form" label-width="120px">

            <el-form-item label="被清障车牌号" prop="bRescueLicensePlate" :rules="rules.bRescueLicensePlate">
              <el-select v-model="form.bRescueLicensePlate" placeholder="请选择车牌号">
                <el-option v-for="item in bRescueLicensePlateList" :key="item" :label="item" :value="item">
                </el-option>
              </el-select>
            </el-form-item>

            <el-form-item label="发票号" prop="invoiceNum" :rules="rules.invoiceNum">
              <el-input v-model="form.invoiceNum" placeholder="请输入发票号"></el-input>
            </el-form-item>
            <el-form-item label="开票时间" prop="invoiceTime" :rules="rules.invoiceTime">
              <el-date-picker v-model="form.invoiceTime" type="datetime" placeholder="请选择开票时间"
                value-format="yyyy-MM-dd HH:mm" />
            </el-form-item>
            <el-form-item label="发票金额" prop="invoiceAmount" :rules="rules.invoiceAmount">
              <el-input v-model="form.invoiceAmount" placeholder="请输入金额"></el-input>
            </el-form-item>

            <el-form-item label="状态" prop="status">
              <el-radio :disabled="form.disabledRadio" v-model="form.status" label="0">未开票</el-radio>
              <el-radio :disabled="form.disabledRadio" v-model="form.status" label="1">已开票</el-radio>
            </el-form-item>

            <el-form-item label="发票照片" prop="invoicePic" :rules="rules.invoicePic">
              <upload v-model="form.invoicePic" :imgsList="imgsList" :filesList="filesList" @returnRes="_returnRes"
                @returnResDel="_returnResDel" />
            </el-form-item>


            <el-form-item label="备注：" prop="remark">
              <el-input v-model="form.remark" type="textarea" placeholder="请输入" />
            </el-form-item>


          </el-form>


          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button type="primary" @click="handleSave">确 定</el-button>
          </div>
        </el-dialog>


      </div>


      <div class="title_wrap" style="margin-top: 25px;" v-if="fallbackInfoData.length > 0">
        <div class="title">回退操作记录</div>
        <div style="padding:16px 0 0 44px;" v-for=" f  in  fallbackInfoData " :key="f.id + Date.now()">
          <el-row>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">时间:</div>
                  <div class="right" :title="f.updateTime">{{ f.updateTime }}</div>
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">操作人:</div>
                  <div class="right" :title="f.operator">{{ f.operator }}</div>
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">提交时间:</div>
                  <div class="right" :title="f.createTime">{{ f.createTime }}</div>
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">回退原因:</div>
                  <div class="right" :title="f.returnReason">{{ f.returnReason }}</div>
                </div>
              </div>
            </el-col>
          </el-row>
        </div>

      </div>

      <div class="title_wrap" style="margin-top: 25px;"
        v-if="detailInfo.processList && detailInfo.processList.length > 0">
        <div class="title">审核记录</div>
        <div style="padding:0 0 0 44px;" v-for=" p  in  detailInfo.processList " :key="p.id + Date.now()">
          <el-row>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">时间:</div>
                  <div class="right" :title="p.updateTime">{{ p.processTime }}</div>
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">操作人:</div>
                  <div class="right" :title="p.userName">{{ p.userName }}</div>
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">审批状态:</div>
                  <div class="right" :title="p.processStatus">{{ p.processStatus }}</div>
                </div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_list" style="margin-top: 0">
                <div class="tb_item">
                  <div class="left">审批意见:</div>
                  <div class="right" :title="p.systemMsg">{{ p.systemMsg }}</div>
                </div>
              </div>
            </el-col>
          </el-row>
        </div>

      </div>


      <div class="shenpi" v-if="edit || info">
        <div class="title">工单审批</div>
        <div class="shenpi-item">
          <div v-if="edit">
            审批结果：
            <template>
              <el-button style="margin-left:20px" size="small" v-for="( item, index ) in  statusList " :key="index"
                @click="handleType(item.type)" :type="item.type == param.status ? 'primary' : ''">{{ item.title
                }}</el-button>
            </template>
          </div>

          <div style="margin-top:20px;display: flex;" v-if="edit">
            <div style="flex-shrink: 0;margin-right: 20px;"> 审批意见：</div>
            <el-input required v-if="edit" type="textarea" :rows="2" placeholder="请输入内容" v-model="param.spyj">
            </el-input>
          </div>
          <div v-if="info">
            {{ detailInfo.status < 6 ? '清障结果：' : '审批结果：' }} {{ detailInfo.statusName }} </div>
              <div style="margin-top:20px;display: flex;" v-if="info && detailInfo.status > 6">
                审批意见：
                {{ detailInfo.spyj }}
              </div>
          </div>
        </div>
        <!-- 回访 -->
        <div class="service-evaluation" v-if="hf == 1 || hf == 2 || detailInfo.rate || detailInfo.customerCommt">
          <div class="title">服务质量评价</div>

          <div class="content">

            <div class="star-rating" v-if="hf == 1">
              <el-rate v-model="zlfw.rate"></el-rate>
            </div>

            <div class="star-rating" v-if="hf == 2 || detailInfo.rate"><el-rate disabled
                v-model="detailInfo.rate"></el-rate></div>

            <div class="customer-view" v-if="hf == 1"><el-input type="textarea" :rows="4" placeholder="客户意见"
                v-model="zlfw.customerCommt"></el-input>
            </div>
            <div class="customer-view" v-if="hf == 2 || detailInfo.customerCommt">
              意见：{{ detailInfo.customerCommt }}
            </div>
          </div>

        </div>

        <div class="btn">
          <el-button @click="setUp" type="primary" v-if="edit">提交</el-button>
          <el-button @click="handleHF" type="primary" v-if="hf == 1">回访提交</el-button>
          <el-button @click="goBack">返回</el-button>
        </div>

      </div>
      <!--  -->
      <template v-if="isVideoPreview">
        <video-preview :type="1" :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
      </template>
    </div>
</template>

<script>
import moment from "moment";
import { getDictList } from '@/api/common.js'
import { getInfo, addClearanceRescue, editHF, editInvoice, fallbackInformation, getIddnfoByParentId, invoiceInfo } from '@/api/clearanceRescue/index.js'
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import upload from "@/components/upload/upload";

export default {
  components: { VideoPreview, upload },
  data() {
    return {

      //<发票操作>
      // 车牌列表
      bRescueLicensePlateList: [],
      // 是否展示窗口
      dialogFormVisible: false,
      // 发票数据
      form: {
        status: "0",
        bRescueLicensePlate: '',
        invoiceNum: '',
        invoiceTime: '',
        invoiceAmount: '',
        remark: '',
        // 单选框是否禁用
        disabledRadio: false,
      },
      imgsList: [],
      filesList: [],
      // 用来存储详情
      invoiceParam: {},

      rules: {
        bRescueLicensePlate: [{ required: true, message: "请输入车牌号", trigger: "blur" }],
        invoiceNum: [{ required: true, message: "请输入发票号", trigger: "blur" }],
        invoiceTime: [{ required: true, message: "请选择开票时间", trigger: "blur" }],
        invoiceAmount: [{ required: true, message: "请输入金额", trigger: "blur" }],
        status: [{ required: true, message: "请选择状态", trigger: "blur" }],
      },

      columns: [
        {
          title: "被清障车牌号",
          field: "bRescueLicensePlate",
          align: "center",
        },
        {
          title: "发票号",
          field: "invoiceNum",
          align: "center",
        },
        {
          title: "发票金额",
          field: "invoiceAmount",
          align: "center",
        },
        {
          title: "照片",
          slots: { default: 'invoicePic' },
          align: "center",
        },

        {
          title: "备注",
          field: "remark",
          align: "center",
        },
        {
          title: "操作",
          slots: { default: 'operation' },
          align: "center",
        },

      ],
      tableData: [],
      //<发票操作/>


      // 清障记事信息
      clearRecord: [],
      // 配合信息
      cooperateInformation: [],
      // 当前哪个流程空驶
      optNotDrive: '',
      active: null,
      imgUrl: process.env.VUE_APP_BASE_API,
      zlfw: {
        rate: 0,
        customerCommt: '',
        hfStatus: 1
      },
      imgList: [],
      hf: '',
      edit: false,
      info: false,
      param: {
        status: 6,
        spyj: "",
      },
      detailInfo: {},
      xxlyList: [],
      cxList: [],
      sglxList: [],
      visible: false,
      isVideoPreview: false,
      videoDate: [],
      videoMap: {},

      stepList: [
        {
          title: '通知',
          time: '',
          status: ''
        },
        {
          title: '出发',
          time: '',
          status: ''
        },
        {
          title: '到达',
          time: '',
          status: ''
        },
        {
          title: '作业',
          time: '',
          status: ''
        },
        {
          title: '结束',
          time: '',
          status: ''
        },
        {
          title: '收车',
          time: '',
          status: ''
        },
      ],
      statusList: [
        {
          title: "通过",
          type: 6,
        },
        {
          title: "不通过",
          type: 7,
        },
        // {
        //   title: "终止",
        //   type: 6,
        // },
        // {
        //   title: "忽略",
        //   type: 9,
        // },
      ],
      // 到达对象
      arriveObj: {},
      // 作业对象
      workObj: {},
      // 结束对象
      overObj: {},
      // 收车对象
      homeObj: {},
      // 回退信息
      fallbackInfoData: [],
    }
  },

  computed: {

    rescueCostListTotal() {
      let num = 0
      this.detailInfo.rescueCostList.map(t => {
        num += t.totalCost ? Number(t.totalCost) : 0
      })
      return num + '.00'
    },

    isEmpty() {
      let str = ''
      if (this.optNotDrive == 2) {
        str = '是（在到达流程中发现有空驶的情况）'
      } else if (this.optNotDrive == 1) {
        str = '是（在出发流程中发现有空驶的情况）'
      } else {
        str = '否'

      }
      return str
    },

  },

  mounted() {
    this.edit = this.$route.query.type == 'edit' ? true : false
    this.info = this.$route.query.type == 'info' ? true : false;
    this.hf = this.$route.query.type == 'hf' ? 1 : this.$route.query.type == 'xhf' ? 2 : '';
    this.getData()
    this.getCdList()
  },
  methods: {

    _returnRes(row) {
      const obj = {
        name: row.fileName,
        attachId: row.id,
        fileUrl: row.fileUrl,
      };
      this.imgsList.push(obj);
    },
    _returnResDel(items) {
      this.imgsList = this.imgsList.filter(t => t.attachId != items.id)
    },

    // 删除发票
    async removeInvoice(row) {

      this.$confirm(`是否确认删除发票号为 ${row.invoiceNum || ''} 的数据项?`, '系统提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        // 手动把表格中的发票删除掉 这样就不需要调 getData
        this.invoiceParam.childList = this.invoiceParam.childList.filter(t => t.id != row.id)
        this.tableData = this.tableData.filter(t => t.id != row.id)
        let res = await editInvoice(this.invoiceParam)
        if (res.code == 200) {
          this.$message.success('删除成功！')
        }

      })

    },

    // 添加发票
    async handleSave() {
      let param = { ...this.form }

      // 处理图片和图片id
      if (this.imgsList.length > 0) {
        param.invoicePic = this.imgsList.map(t => t.attachId).join(',')
        // 由于传id后端不处理了 所以也得传图片列表
        param.picList = this.imgsList.map(t => {
          t.fileName = t.name
          t.id = t.attachId
          t.fileUrl = t.fileUrl
          return t
        })

      } else {
        param.invoicePic = ''
        param.picList = []
      }



      this.invoiceParam.childList.map((t, i) => {
        if (t.id == param.id) {
          this.invoiceParam.childList[i] = param
        }
      })
      // console.log(param);
      // console.log(this.invoiceParam.childList);

      let res = await editInvoice(this.invoiceParam)
      if (res.code == 200) {
        this.$message.success('操作成功！')
        this.dialogFormVisible = false
        this.resetForm('form')
        this.imgsList = []
        this.filesList = []
        this.getData()
      }
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      this.imgList = []
      this.fileList = []
    },
    // 处理发票数据
    async handleInvoice(row) {
      this.dialogFormVisible = true
      this.invoiceParam.childList.map(f => {
        if (row.id == f.id) {
          f.status = f.status == 0 || f.status == 1 ? String(f.status) : ''
          f.disabledRadio = f.status == 1 ? true : false
          this.filesList = []
          this.imgsList = []
          // 图片数据设置
          if (f.picList) {
            this.imgsList = [...f.picList]
            f.picList.map((t, j) => {

              let obj = {
                response: {
                  data: {}, 
                },
              }
              // let row = {}

              obj.name = t.fileName;
              obj.fileName = t.fileName;
              obj.id = t.id;
              obj.fileUrl = t.fileUrl;
              obj.url = process.env.VUE_APP_BASE_API + (t.fileUrl);

              obj.response.data.name = t.fileName;
              obj.response.data.fileName = t.fileName;
              obj.response.data.id = t.id;
              obj.response.data.fileUrl = t.fileUrl;
              obj.response.data.url = process.env.VUE_APP_BASE_API + (t.fileUrl);


              this.imgsList[j].name = t.fileName;
              this.imgsList[j].attachId = t.id;
              this.imgsList[j].fileUrl = t.fileUrl;

              this.filesList.push(obj);
            })




          }

          this.form = f


        }
      })

    },



    setShowStatus() {
      for (let i = 0; i < this.statusList.length; i++) {
        if (this.statusList[i].type == this.param.status) {
          return this.statusList[i].title;
        }
      }
    },
    async handleHF() {
      this.zlfw.id = this.$route.query.id
      const res = await editHF(this.zlfw)
      if (res.code == 200) {
        this.$message.success('回访成功')
        this.goBack();
      }
    },
    toLaneRouteMap(row) {
      console.log(row)
      this.$router.push({
        path: "/roadSecurity/laneRouteMap",
        query: {
          type: 2,
          id: row.id
        }
      })
    },
    setUp() {

      if (this.param.status == 7 && !this.param.spyj) {
        this.$message.warning('请填写审批意见')
        return
      }

      let title = "";
      for (let i = 0; i < this.statusList.length; i++) {
        if (this.statusList[i].type == this.param.status) {
          title = `确认${this.statusList[i].title}审批吗?`;
          break;
        }
      }
      this.$confirm(title, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const user = this.$store.getters.userInfo
          let obj = {
            id: this.$route.query.id,
            status: this.param.status,
            spyj: this.param.spyj,
            // singLssue: user.userName,
            singLssueId: user.userId,
            approver: user.userName
          };

          console.log(obj);
          addClearanceRescue(obj, "edit")
            .then((res) => {
              let { code, msg } = res;
              if (code == 200) {
                this.$message({
                  message: msg,
                  type: "success",
                });
                this.goBack();
              }
            })
            .catch((err) => {
            });
        })
        .catch(() => { });
    },
    toLaneVideoMap(row) {
      // this.visible = !this.visible
      // if(this.videoDate.length != 2){
      //     this.$notify({
      //     title: '警告',                                                                         
      //     message: '请选择回放日期！',
      //     type: 'warning'
      //   });
      //   return;
      // };
      let startTime = new Date(this.detailInfo.yksTime).getTime()
      let endTime = new Date(this.detailInfo.yjsTime).getTime()

      this.videoMap = {
        vehcli: row.wreckerNumber,
        // startTimeStamp: this.videoDate[0]/1000,
        // endTimeStamp: this.videoDate[1]/1000,
        startTimeStamp: startTime / 1000,
        endTimeStamp: endTime / 1000,
        playTimeStamp: startTime / 1000,
      };
      console.log(this.videoMap);
      // this.visible = false;
      this.isVideoPreview = true;
    },
    handleType(type) {
      this.param.status = type;
    },
    async getData() {
      this.imgList = []
      const id = this.$route.query.id
      const res = await getInfo(id)
      if (res.data.rate) {
        res.data.rate = Number(res.data.rate)
      }

      // 手动给发票子项加id
      res.data.clearanceRescueInvoice.childList.map(t => {
        t.id = Math.random() * 10 + '' + Math.random() * 10 + '' + Math.random() * 10 + '' + Math.random() * 10
      })

      this.detailInfo = res.data;
      // 用来存储发票信息 方便修改发票信息
      this.invoiceParam = { ...this.detailInfo.clearanceRescueInvoice }
      // 被清车牌号集合
      this.bRescueLicensePlateList = this.detailInfo.rescueVehicleList?.map(t => t.rescuedWreckerNumber)

      this.tableData = this.detailInfo.clearanceRescueInvoice.childList.filter(t => t.status == 1)

      // 清障记事
      res.data.clearanceRecordList.map((item) => {
        res.data.nodeList.map((item1) => {
          if (item.processStatus == item1.rStatus) {
            item.userName = item1
          }
        })
        this.clearRecord.push(item)
      })

      const res2 = await getIddnfoByParentId(this.detailInfo.parentId)
      this.cooperateInformation = res2.data.filter(t => t.id != this.$route.query.id)
      // console.log(this.detailInfo);
      // let { data } = await fallbackInformation({ id: this.$route.query.id })
      // 回退信息
      let { data } = await fallbackInformation({ businessId: this.detailInfo.workNumber, businessType: 'QZ' })
      this.fallbackInfoData = data
      // console.log(data);

      res.data.nodeList?.map((item) => {

        if (item.rStatus == 2) {
          this.arriveObj = item
        } else if (item.rStatus == 3) {
          this.workObj = item
        } else if (item.rStatus == 4) {
          this.overObj = item
        } else if (item.rStatus == 5) {
          this.homeObj = item
        }
        // 处理空驶
        if (item.optNotDrive == 1) {
          this.optNotDrive = item.rStatus
        }

      })
      this.param.status = res.data.status;
      this.param.spyj = res.data.spyj;
      if (this.detailInfo?.nodeList?.length > 0) {
        this.detailInfo.nodeList.forEach(e => {
          this.imgList = [...this.imgList, ...e.fileList]

          // 桩号都是在节点字段里面的 拿出来方便用
          if (e.rStatus == 2) {
            this.detailInfo.locationKm = e.locationKm || this.detailInfo.locationKm
            this.detailInfo.locationM = e.locationM || this.detailInfo.locationM
          }
          // if (e.rStatus == 4) {
          //   this.detailInfo.endLocationKm = e.locationKm || this.detailInfo.endLocationKm
          //   this.detailInfo.endLocationM = e.locationM || this.detailInfo.endLocationM
          // }
        })
      };

      let sss = 0;
      if (this.detailInfo.transfer != null) {
        this.stepList.unshift({
          title: '转单',
          time: '',
          status: 'success'
        })
        sss++
        // this.stepList[0].time = this.detailInfo.ypdTime
        // this.stepList[0].status = 'success'
      }
      if (this.detailInfo.ypdTime) {
        this.stepList[0 + sss].time = this.detailInfo.incomingCallDate
        this.stepList[0 + sss].status = 'finish'
        this.active = 1
      }
      if (this.detailInfo.yksTime) {
        this.stepList[1 + sss].time = this.detailInfo.departureDate
        this.stepList[1 + sss].status = 'finish'
        this.active = 2
      }
      if (this.detailInfo.yddTime) {
        this.stepList[2 + sss].time = this.detailInfo.yddTime
        this.stepList[2 + sss].status = 'finish'
        this.active = 3
      }
      if (this.detailInfo.zyzTime) {
        this.stepList[3 + sss].time = this.detailInfo.zyzTime
        this.stepList[3 + sss].status = 'finish'
        this.active = 4
      }
      if (this.detailInfo.yjsTime) {
        this.stepList[4 + sss].time = this.detailInfo.yjsTime
        this.stepList[4 + sss].status = 'finish'
        this.active = 5
      }
      if (this.detailInfo.collectionDate) {
        this.stepList[5 + sss].time = this.detailInfo.collectionDate
        this.stepList[5 + sss].status = 'finish'
        this.active = 6
      }
    },
    setRenTxt(v, ls) {
      // console.log(v, ls)
      let n = '';
      ls.forEach((item) => {
        if (item.dictValue == v) n = item.dictLabel
      })
      return n;
    },
    async getCdList() {
      const res1 = await getDictList({ dictType: 'qzjy_xxly' })
      this.xxlyList = res1.rows
      const res3 = await getDictList({ dictType: 'qzjy_bjyc_type' })
      this.cxList = res3.rows
      const res2 = await getDictList({ dictType: 'qzjy_sglx' })
      this.sglxList = res2.rows
    },
    handleType(type) {
      this.param.status = type
    },
    goBack() {
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="scss" scoped>
.table-title {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 39px;
  background-color: #f5f7fa;
}

/* 表格样式 */
.el-table {
  width: 100%;
  border-collapse: collapse;
  font-family: Arial, sans-serif;
}

/* 内容居中样式 */
.center {
  text-align: center;
}

/* 表头样式 */
.el-table th {
  padding: 10px;
  text-align: center;
  font-weight: bold;
  border-bottom: 1px solid #ebeef5;
}

/* 表格内容样式 */
.el-table td {
  background-color: #f5f7fa;
  padding: 10px;
  border-bottom: 1px solid #ebeef5;
}

// /* 鼠标悬停时的行样式 */
// .el-table tbody tr:hover {
//   background-color: #f5f5f5;
// }


.com_details {
  box-sizing: border-box;

  .title_wrap {
    position: relative;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    .btn-right {
      position: absolute;
      right: 19px;
      top: 17px;
    }
  }

  .service-evaluation {
    margin-top: 21px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    min-height: 100px;

    .content {
      padding: 0px 44px 16px;
      display: flex;
      flex-direction: column;

      .star-rating {
        height: 35px;
        margin-bottom: 10px;
      }
    }
  }

  .carMessage {
    margin-top: 21px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
  }

  .paifa {
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    margin-top: 20px;
  }

  .progress {
    margin-top: 20px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
  }

  // 基础类 
  .card {
    margin-top: 20px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;
  }

  .record {
    margin-top: 20px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    .record-item {
      display: flex;

      .item-left {
        padding-left: 44px;
        width: 50%;
        padding-bottom: 16px;
      }

      .radio {
        text-align: center;
        line-height: 22px;
        display: flex;

        p {
          margin: 0;
          width: 22px;
          height: 22px;
          background: #BCD8FE;
          border-radius: 50%;
        }

        span {
          margin-left: 6px;
          color: #0084FF;
        }
      }
    }

  }

  .shenpi {
    margin-top: 21px;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    .shenpi-item {
      padding: 0 0 16px 44px;
    }

    ::v-deep .el-textarea__inner {
      width: 584px;
    }
  }

  .title {
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 20px;
    min-width: 108px;
    max-width: 150px;
    height: 32px;
    background: #E1F1FF;
    border-radius: 4px;
    border-bottom-right-radius: 30px;
    text-align: center;
    line-height: 32px;
    padding-right: 20px;
    position: relative;

    &::before {
      display: block;
      content: '';
      width: 3px;
      height: 14px;
      background: #349DFF;
      border-radius: 1px;
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
    }
  }

  .btn1 {
    height: 34px;
    color: #ffffff;
  }

  .tb_item {
    display: flex;
    height: 40px;
    line-height: 40px;

    .left {
      margin-right: 10px;
      color: #333;
    }

    .right {
      color: #000000;
      //width:200px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      flex: 1;
    }
  }

  .status {
    margin-right: 40px;
    font-size: 20px;

    .top {
      color: #666;
      font-size: 14px;
    }
  }

  .imgList {
    display: flex;
    width: 80px;
    height: 100px;
    margin-top: 20px;

    .img_item {
      margin-right: 20px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      border: 1px solid #ccc;
      border-radius: 4px;
    }
  }

  .btn {
    margin-top: 40px;
    text-align: center;
  }

  ::v-deep .el-rate__icon {
    font-size: 35px;
  }
}
</style>
