<!-- 清障服务详情 -->
<template>
  <div class="app-container">
    <div class="com_details">
      <div class="title_wrap">
        <div class="title">基本信息</div>
        <div>
          <div class="btn-right">
            <el-button type="primary" icon="el-icon-map-location" v-if="homeObj.id && hasTrack" class="btn1"
              @click="toLaneRouteMap(detailInfo)">查看轨迹</el-button>
          </div>
          <div style="padding:16px 30px">
            <!-- 工单编号行 -->
            <div class="base_t_title">
              <!-- <img src="@/assets/message.png" class="b_t_t_img" /> -->
              <div class="b_t_t_type" v-if="detailInfo.clearanceTypeDesc">{{ detailInfo.clearanceTypeDesc }}</div>
              <div class="t_t_t_num">工单编号:{{ detailInfo.workNumber }}</div>
              <div class="b_t_t_status">{{ detailInfo.statusName }}</div>
              <!-- 延后救援 -->
              <div v-if="detailInfo.isDelayedRescue == 1 && !edit"
                style="padding: 3px 6px;border-radius: 50%;color: #fff;background-color: #b8741a;margin-left: 8px;">延
              </div>
            </div>
            <!-- 信息来源行 -->
            <div class="base_t_message">
              <div>信息来源:{{ setRenTxt(detailInfo.sourceId, xxlyList) }}</div>
              <div>单位名称:{{ detailInfo.company }} {{ detailInfo.orgDesc }}</div>
              <div>{{ detailInfo.rescueType == 2 ? '签发时间' : '创建时间' }} :{{ detailInfo.createTime }}</div>
              <div>签发人:{{ detailInfo.singLssue }}</div>
              <div>审核人员:{{ detailInfo.approvalUserNames }}</div>
            </div>
            <!-- 基本信息主体内容 -->
            <div class="base_t_body">
              <div class="b_t_b_left">
                <el-row>
                  <!-- 主线路段 -->
                  <el-col :span="24" v-if="detailInfo.roadSectionType == 1">
                    <div class="tb_item">
                      <div class="left">清障位置:</div>
                      <div class="right" :title="detailInfo.direction">{{ detailInfo.section }}{{ detailInfo.locationKm
                        ?
                        'K' + detailInfo.locationKm + '+' + detailInfo.locationM : '' }}</div>
                    </div>
                  </el-col>
                  <!-- 互通匝道 -->
                  <el-col :span="12" v-if="detailInfo.roadSectionType == 2">
                    <div class="tb_item">
                      <div class="left">清障位置:</div>
                      <div class="right" :title="detailInfo.interflowDesc">{{ detailInfo.interflowDesc }}{{
                        detailInfo.locationKm ? 'K' + detailInfo.locationKm : '' + '+' +
                          detailInfo.locationM ? detailInfo.locationM : '' }}</div>
                    </div>
                  </el-col>
                  <el-col :span="12" v-if="detailInfo.roadSectionType == 2">
                    <div class="tb_item">
                      <div class="left">匝道名称（方向）:</div>
                      <div class="right" :title="detailInfo.direction">{{ detailInfo.direction }}</div>
                    </div>
                  </el-col>
                  <!-- 连接线 -->
                  <el-col :span="24" v-if="detailInfo.roadSectionType == 3">
                    <div class="tb_item">
                      <div class="left">清障位置:</div>
                      <div class="right" :title="detailInfo.linkDesc">{{ detailInfo.linkDesc }}{{ detailInfo.locationKm
                        ?
                        'K' + detailInfo.locationKm ? detailInfo.locationKm : '' + '+' +
                          detailInfo.locationM ? detailInfo.locationM : '' : '' }}</div>
                    </div>
                  </el-col>
                  <!-- 其他 -->
                  <el-col :span="24" v-if="detailInfo.roadSectionType == 4">
                    <div class="tb_item">
                      <div class="left">清障位置:</div>
                      <div class="right" :title="detailInfo.direction">{{ detailInfo.direction }}{{
                        detailInfo.locationKm
                          ? 'K' + detailInfo.locationKm + '+' + detailInfo.locationM : '' }}</div>
                    </div>
                  </el-col>
                  <!-- <el-col :span="12">
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">清障类型:</div>
                        <div class="right" :title="detailInfo.workNumber">{{ detailInfo.rescueVehicleList &&
                          detailInfo.rescueVehicleList[0] && detailInfo.rescueVehicleList[0].qzLxName }}</div>
                      </div>
                    </div>
                  </el-col> -->
                  <el-col :span="12">
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">报警人信息:</div>
                        <div class="right">{{ detailInfo.policePhone }}</div>
                      </div>
                    </div>
                  </el-col>
                  <el-col :span="12">
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">清障形式:</div>
                        <div class="right">{{ detailInfo.rescueTypeDesc ? detailInfo.rescueTypeDesc : '自主救援' }}</div>
                      </div>
                    </div>
                  </el-col>
                  <el-col :span="12" v-if="detailInfo.rescueType == 1">
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">清障人员:</div>
                        <div class="right"> {{ detailInfo.personnel }} </div>
                      </div>
                    </div>
                  </el-col>

                  <el-col :span="12" v-else>
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">联络人:</div>
                        <div class="right"> {{ detailInfo.deptContactName }} </div>
                      </div>
                    </div>
                  </el-col>

                  <el-col :span="12">
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">是否空驶:</div>
                        <div class="right"> {{ isEmpty }} </div>
                      </div>
                    </div>
                  </el-col>
                  <el-col :span="12" v-if="detailInfo.rescueType == 1">
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">清障车辆:</div>
                        <div class="right b_t_b_carContainer">
                          <div class="b_t_b_car" v-if="detailInfo.wreckerNumber">{{ detailInfo.wreckerNumber }}</div>
                          <div class="b_t_b_car"
                            v-if="detailInfo.rescueCostList && detailInfo.rescueCostList.length > 0 && detailInfo.rescueCostList[0].jycTypeName"
                            :title="detailInfo.rescueCostList[0].jycTypeName">{{
                              detailInfo.rescueCostList[0].jycTypeName
                            }}</div>
                        </div>
                      </div>
                    </div>
                  </el-col>
                </el-row>
                <el-row v-if="detailInfo.departureDelayTimeDesc">
                  <el-col>
                    <div class="tb_item">
                      <div class="left">出发延误时间说明:</div>
                      <div class="right" :title="detailInfo.departureDelayTimeDesc">{{ detailInfo.departureDelayTimeDesc
                      }}</div>
                    </div>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="12" v-if="detailInfo.rescueType == 2">
                    <div class="tb_list" style="margin-top: 0">
                      <div class="tb_item">
                        <div class="left">联系方式:</div>
                        <div class="right"> {{ detailInfo.thirdPartyOrgPhone }} </div>
                      </div>
                    </div>
                  </el-col>


                </el-row>
                <el-col :span="24" v-if="detailInfo.rescueType == 3">
                      <div class="tb_item">
                        <div class="left">救援机构:</div>
                        <div class="right">{{ detailInfo.thirdPartyOrgName || '' }}</div>
                      </div>
                    </el-col>
                    <el-col :span="24" v-if="detailInfo.rescueType == 3">
                      <div class="tb_item">
                        <div class="left">救援机构电话:</div>
                        <div class="right">{{ detailInfo.thirdPartyOrgPhone|| '' }}</div>
                      </div>
                    </el-col>
              </div>

              <div class="b_t_b_right">
                <div class="l_title">被救援车辆信息</div>
                <div class="kehu" v-for="(item, index) in detailInfo.rescueVehicleList" :key="item.id">
                  <el-row>
                    <el-col :span="12">
                      <div class="tb_item">
                        <div class="left">被救援人员姓名:</div>
                        <div class="right">{{ item.rescuedName }}</div>
                      </div>
                    </el-col>
                    <el-col :span="12">
                      <div class="tb_item">
                        <div class="left">被救援人电话:</div>
                        <div class="right">{{ item.rescuedPhone }}</div>
                      </div>
                    </el-col>
                    <el-col :span="12">
                      <div class="tb_item">
                        <div class="left">被救援车牌号:</div>
                        <div class="right b_t_b_carContainer">
                          <div class="b_t_b_car">{{ item.rescuedWreckerNumber }}</div>
                        </div>
                      </div>
                    </el-col>

                  </el-row>
                </div>
                <div class="l_title" v-if="detailInfo.rescueType == 3">救援车辆信息</div>
                <div v-if="detailInfo.rescueType == 3">
                  <el-row>
                    <el-col :span="12">
                      <div class="tb_item">
                        <div class="left">救援司机:</div>
                        <div class="right">{{ detailInfo.driver  ||''}}</div>
                      </div>
                    </el-col>
                    <el-col :span="12">
                      <div class="tb_item">
                        <div class="left">救援车牌号:</div>
                        <div class="right b_t_b_carContainer">
                          <div class="b_t_b_car">{{ detailInfo.wreckerNumber ||''}}</div>
                        </div>
                      </div>
                    </el-col>

                  </el-row>
                </div>
              </div>
            </div>

            <el-row>
              <el-col :span="24">
                <div class="tb_item">
                  <div class="left">事件描述:</div>
                  <div class="right" style='width:250%' :title="detailInfo.note">{{ detailInfo.note }}</div>
                </div>
              </el-col>
            </el-row>

          </div>
        </div>
      </div>

      <!-- 配合信息 -->
      <!-- <div class="paifa"
        v-if="cooperateInformation && cooperateInformation.length > 0 && (!edit || !detailInfo.isDelayedRescue || detailInfo.isDelayedRescue == 0)">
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


      </div> -->


      <!-- 自主救援-清障记事 -->
      <div class="progress"
        v-if="detailInfo.rescueType ==1 && (!edit || !detailInfo.isDelayedRescue || detailInfo.isDelayedRescue == 0)">
        <div class="title">流程进度</div>
        <!-- 基础信息 -->
        <div style="padding: 0 20px 20px 20px;"
          v-if="$route.query.id && (!detailInfo.rescueCostList || detailInfo.rescueCostList.length == 0)">
          <div class="l_title" style="width: 96px;">基础信息</div>
          <table class="el-table" border>
            <thead>
              <tr>
                <th>出车里程(km)</th>
                <th>到达里程{{ detailInfo.isDelayedRescue == 1 ? '(延后救援)' : '' }}(km)</th>
                <th v-if="detailInfo.isDelayedRescue == 1">延后救援挂起时长(h)</th>
                <th>结束里程(km)</th>
                <th>收车里程(km)</th>
                <th>行驶里程(km)</th>
                <th>拖行里程(km)</th>
                <th>超出里程(km)</th>
                <th>费用上浮</th>
                <th>加油情况</th>
                <th>通行费(元)</th>
              </tr>
            </thead>
            <tbody v-if="detailInfo.id">
              <tr>
                <td class='center'>{{ detailInfo.departureMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.arrivedMileage || '-' }}</td>
                <!-- 挂起时长 -->
                <td class='center' v-if="detailInfo.isDelayedRescue == 1">{{ gqTime }}</td>
                <td class='center'>{{ detailInfo.endMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.collectionMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.totalMileage || '-' }}</td>
                <td class='center'>{{ (detailInfo.rescueCostList && detailInfo.rescueCostList[0] &&
                  detailInfo.rescueCostList[0].trailerMileage) || '-'
                }}</td>
                <td class='center'>{{ (detailInfo.rescueCostList && detailInfo.rescueCostList[0] &&
                  detailInfo.rescueCostList[0].exceedingKm) || '-' }}
                </td>
                <td class='center'>{{ (detailInfo.rescueCostList && detailInfo.rescueCostList[0] &&
                  detailInfo.rescueCostList[0].weatherTypeName) ||
                  '-' }}</td>
                <td class='center'> {{ detailInfo.isRefuel == '1' ? detailInfo.refuel + '升' : '0' }}</td>
                <td class='center'>{{ detailInfo.tollFee || 0 }}</td>
              </tr>

            </tbody>
          </table>
        </div>
        <!-- 清障记事 -->
        <div style="padding: 0 20px 20px 20px;">
          <div class="l_title" style="width: 96px;">清障记事</div>
          <el-table :data="clearRecord" stripe style="width: 100%;">
            <el-table-column prop="processTime" align="center" label="时间" width="180">
            </el-table-column>
            <el-table-column prop="systemMsg" align="center" label="工作内容">
            </el-table-column>
            <el-table-column align="center" label="照片">
              <template slot-scope="scope">
                <div v-if="scope.row.nodeObj" style="display: flex;">

                  <div class="table_photo" v-for="(item, index) in scope.row.nodeObj.fileList" :key="index">
                    <el-image :class="{ 'active_photo': item.isSelect == 1 }" :lazy="true"
                      style="width: 100px; height: 100px; z-index: 2;" :src="imgUrl + item.fileUrl"
                      :preview-src-list="[imgUrl + item.fileUrl]">
                    </el-image>


                    <svg @click="selectPhoto(scope.row.id, index, false)" v-if="item.isSelect == 1" t="1710838314961"
                      class="icon select_icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                      p-id="1712" width="16" height="16">
                      <path
                        d="M843.693959 293.609061 425.255869 712.056362 186.145026 472.947566 66.579883 592.504522 425.255869 951.165158 963.260126 413.174204Z"
                        p-id="1713" fill="#FF2E2E"></path>
                    </svg>

                    <div class="kuang" @click="selectPhoto(scope.row.id, index, true)">

                    </div>

                  </div>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <el-table-column align="center" label="视频">
              <template slot-scope="scope">
                <div v-if="scope.row.nodeObj">
                  <!-- <el-image :lazy="true" style="width: 100px; height: 100px;margin-left: 10px;"
                    v-for="(item, index) in scope.row.nodeObj.videoList" :key="index" :src="imgUrl + item.fileUrl"
                    :preview-src-list="[imgUrl + item.fileUrl]">
                  </el-image> -->


                  <video controls v-for="(item, index) in scope.row.nodeObj.videoList" :key="index"
                    style="width: 150px; height: 100px;margin-left: 10px;">
                    <source :src="imgUrl + item.fileUrl" type="video/webm" />
                    <source :src="imgUrl + item.fileUrl" type="video/mp4" />
                  </video>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <el-table-column align="center" label="备注">
              <template slot-scope="scope">
                <div v-if="scope.row.nodeObj" style="white-space: pre-line">
                  {{ scope.row.nodeObj.remark }}
                </div>
                <div v-else></div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>

      <!-- 社会救援 -->
      <div class="progress"
        v-else-if="detailInfo.rescueType == 2 && (!edit || !detailInfo.isDelayedRescue || detailInfo.isDelayedRescue == 0)">
        <div class="title">流程进度</div>
        <!-- 清障记事 -->
        <div style="padding: 0 20px 20px 20px;">
          <div class="l_title" style="width: 96px;">清障记事</div>
          <el-table :data="societyClearRecord" border stripe style="width: 100%;">

            <el-table-column prop="schedulingTaskTime" align="center" label="调度任务创建时间" width="180">
            </el-table-column>
            <el-table-column prop="yksTime" align="center" label="出车时间" width="180">
            </el-table-column>
            <el-table-column prop="yddTime" align="center" label="到达时间" width="180">
            </el-table-column>
            <el-table-column prop="endWorkTime" align="center" label="结束时间" width="180">
            </el-table-column>
            <el-table-column prop="consignmentLocation" align="center" label="托运目的地">
            </el-table-column>
            <el-table-column prop="trailerMileage" align="center" label="托运里程">
            </el-table-column>
            <el-table-column prop="socialRescueFeeStandard" align="center" label="收费标准">
            </el-table-column>
            <el-table-column prop="totalCost" align="center" label="清障总额">
            </el-table-column>


            <!-- <el-table-column prop="collectionDate" align="center" label="收车时间">
            </el-table-column> -->




            <el-table-column align="center" label="作业前照片">
              <template slot-scope="scope">
                <div v-if="scope.row.beforePhoto" style="display: flex;justify-content: center;">

                  <div class="table_photo" v-for="(item, index) in scope.row.beforePhoto" :key="index">
                    <el-image :class="{ 'active_photo': item.isSelect == 1 }" :lazy="true"
                      style="width: 100px; height: 100px; z-index: 2;" :src="imgUrl + item.fileUrl"
                      :preview-src-list="[imgUrl + item.fileUrl]">
                    </el-image>


                    <svg @click="selectPhoto2(item, 'beforePhoto', false)" v-if="item.isSelect == 1" t="1710838314961"
                      class="icon select_icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                      p-id="1712" width="16" height="16">
                      <path
                        d="M843.693959 293.609061 425.255869 712.056362 186.145026 472.947566 66.579883 592.504522 425.255869 951.165158 963.260126 413.174204Z"
                        p-id="1713" fill="#FF2E2E"></path>
                    </svg>

                    <div class="kuang" @click="selectPhoto2(item, 'beforePhoto', true)">

                    </div>

                  </div>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <!-- <el-table-column align="center" label="作业前视频">
              <template slot-scope="scope">
                <div v-if="scope.row.beforeVideo">
                  <video controls v-for="(item, index) in scope.row.beforeVideo" :key="index"
                    style="width: 150px; height: 100px;margin-left: 10px;">
                    <source :src="imgUrl + item.fileUrl" type="video/webm" />
                    <source :src="imgUrl + item.fileUrl" type="video/mp4" />
                  </video>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column> -->


            <el-table-column align="center" label="作业后照片">
              <template slot-scope="scope">
                <div v-if="scope.row.afterPhoto" style="display: flex;justify-content: center;">

                  <div class="table_photo" v-for="(item, index) in scope.row.afterPhoto" :key="index">
                    <el-image :class="{ 'active_photo': item.isSelect == 1 }" :lazy="true"
                      style="width: 100px; height: 100px; z-index: 2;" :src="imgUrl + item.fileUrl"
                      :preview-src-list="[imgUrl + item.fileUrl]">
                    </el-image>


                    <svg @click="selectPhoto2(item, 'afterPhoto', false)" v-if="item.isSelect == 1" t="1710838314961"
                      class="icon select_icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                      p-id="1712" width="16" height="16">
                      <path
                        d="M843.693959 293.609061 425.255869 712.056362 186.145026 472.947566 66.579883 592.504522 425.255869 951.165158 963.260126 413.174204Z"
                        p-id="1713" fill="#FF2E2E"></path>
                    </svg>

                    <div class="kuang" @click="selectPhoto2(item, 'afterPhoto', true)">

                    </div>

                  </div>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <!-- <el-table-column align="center" label="作业后视频">
              <template slot-scope="scope">
                <div v-if="scope.row.afterVideo">
                  <video controls v-for="(item, index) in scope.row.afterVideo" :key="index"
                    style="width: 150px; height: 100px;margin-left: 10px;">
                    <source :src="imgUrl + item.fileUrl" type="video/webm" />
                    <source :src="imgUrl + item.fileUrl" type="video/mp4" />
                  </video>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column> -->

            <el-table-column prop="isTrailer" align="center" label="是否使用拖车">
            </el-table-column>

            <el-table-column prop="isCrane" align="center" label="是否使用吊车">
            </el-table-column>



          </el-table>
        </div>
      </div>
      <!-- 救援协会 -->
      <div class="progress"
        v-else-if="detailInfo.rescueType == 3 && (!edit || !detailInfo.isDelayedRescue || detailInfo.isDelayedRescue == 0)">
        <div class="title">流程进度</div>
        <!-- 清障记事 -->
        <div style="padding: 0 20px 20px 20px;">
          <div class="l_title" style="width: 96px;">清障记事</div>
          <el-table :data="societyClearRecord" border stripe style="width: 100%;">

            <el-table-column prop="schedulingTaskTime" align="center" label="调度任务创建时间" width="180">
            </el-table-column>
            <el-table-column prop="yksTime" align="center" label="出车时间" width="180">
            </el-table-column>
            <el-table-column prop="yddTime" align="center" label="到达时间" width="180">
            </el-table-column>
            <el-table-column prop="inWorkTime" align="center" label="作业完成时间" width="180">
            </el-table-column>
            <el-table-column prop="endWorkTime" align="center" label="结束时间" width="180">
            </el-table-column>
            <el-table-column prop="consignmentLocation" align="center" label="托运目的地">
            </el-table-column>
            <!-- <el-table-column prop="trailerMileage" align="center" label="托运里程">
            </el-table-column> -->
            <el-table-column prop="socialRescueFeeStandard" align="center" label="收费标准">
            </el-table-column>
            <el-table-column prop="totalCost" align="center" label="清障总额">
            </el-table-column>
          </el-table>
            <el-table :data="societyClearRecord" border stripe style="width: 100%; margin-top: 30px;">
            <el-table-column align="center" label="作业前照片">
              <template slot-scope="scope">
                <div v-if="scope.row.beforePhoto" style="display: flex;justify-content: center;">

                  <div class="table_photo" v-for="(item, index) in scope.row.beforePhoto" :key="index">
                    <el-image :class="{ 'active_photo': item.isSelect == 1 }" :lazy="true"
                      style="width: 100px; height: 100px; z-index: 2;" :src="imgUrl + item.fileUrl"
                      :preview-src-list="[imgUrl + item.fileUrl]">
                    </el-image>


                    <svg @click="selectPhoto2(item, 'beforePhoto', false)" v-if="item.isSelect == 1" t="1710838314961"
                      class="icon select_icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                      p-id="1712" width="16" height="16">
                      <path
                        d="M843.693959 293.609061 425.255869 712.056362 186.145026 472.947566 66.579883 592.504522 425.255869 951.165158 963.260126 413.174204Z"
                        p-id="1713" fill="#FF2E2E"></path>
                    </svg>

                    <div class="kuang" @click="selectPhoto2(item, 'beforePhoto', true)">

                    </div>

                  </div>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <el-table-column align="center" label="作业完成照片">
              <template slot-scope="scope">
                <div v-if="scope.row.afterPhoto" style="display: flex;justify-content: center;">

                  <div class="table_photo" v-for="(item, index) in scope.row.afterPhoto" :key="index">
                    <el-image :class="{ 'active_photo': item.isSelect == 1 }" :lazy="true"
                      style="width: 100px; height: 100px; z-index: 2;" :src="imgUrl + item.fileUrl"
                      :preview-src-list="[imgUrl + item.fileUrl]">
                    </el-image>


                    <svg @click="selectPhoto2(item, 'afterPhoto', false)" v-if="item.isSelect == 1" t="1710838314961"
                      class="icon select_icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                      p-id="1712" width="16" height="16">
                      <path
                        d="M843.693959 293.609061 425.255869 712.056362 186.145026 472.947566 66.579883 592.504522 425.255869 951.165158 963.260126 413.174204Z"
                        p-id="1713" fill="#FF2E2E"></path>
                    </svg>

                    <div class="kuang" @click="selectPhoto2(item, 'afterPhoto', true)">

                    </div>

                  </div>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <el-table-column align="center" label="结束照片">
              <template slot-scope="scope">
                <div v-if="scope.row.jsPhoto" style="display: flex;justify-content: center;">

                  <div class="table_photo" v-for="(item, index) in scope.row.jsPhoto" :key="index">
                    <el-image :class="{ 'active_photo': item.isSelect == 1 }" :lazy="true"
                      style="width: 100px; height: 100px; z-index: 2;" :src="imgUrl + item.fileUrl"
                      :preview-src-list="[imgUrl + item.fileUrl]">
                    </el-image>


                    <svg @click="selectPhoto2(item, 'afterPhoto', false)" v-if="item.isSelect == 1" t="1710838314961"
                      class="icon select_icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
                      p-id="1712" width="16" height="16">
                      <path
                        d="M843.693959 293.609061 425.255869 712.056362 186.145026 472.947566 66.579883 592.504522 425.255869 951.165158 963.260126 413.174204Z"
                        p-id="1713" fill="#FF2E2E"></path>
                    </svg>

                    <div class="kuang" @click="selectPhoto2(item, 'afterPhoto', true)">

                    </div>

                  </div>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column>
            <!-- <el-table-column align="center" label="到达目的地视频">
              <template slot-scope="scope">
                <div v-if="scope.row.jsVideo">
                  <video controls v-for="(item, index) in scope.row.jsVideo" :key="index"
                    style="width: 150px; height: 100px;margin-left: 10px;">
                    <source :src="imgUrl + item.fileUrl" type="video/webm" />
                    <source :src="imgUrl + item.fileUrl" type="video/mp4" />
                  </video>

                </div>
                <div v-else>-</div>
              </template>
            </el-table-column> -->

          </el-table>
        </div>
      </div>
      <!-- 救援费用 -->
      <div class="cost-details card"
        v-if="$route.query.id && (detailInfo.rescueCostList && detailInfo.rescueCostList.length > 0) && detailInfo.rescueType != 2">
        <div class="title">救援费用详情</div>
        <div style="padding: 0 20px 20px 20px;">
          <table class="el-table" border>
            <thead>
              <tr>
                <th>出车里程(km)</th>
                <th>到达里程{{ detailInfo.isDelayedRescue == 1 ? '(延后救援)' : '' }}(km)</th>
                <th v-if="detailInfo.isDelayedRescue == 1">延后救援挂起时长(h)</th>
                <th>结束里程(km)</th>
                <th v-if="detailInfo.rescueType != 3">收车里程(km)</th>
                <th>行驶里程(km)</th>
                <th>拖行里程(km)</th>
                <th>超出里程(km)</th>
                <th>费用上浮</th>
                <th>加油情况</th>
                <th>通行费(元)</th>
              </tr>
            </thead>
            <tbody v-if="detailInfo.id">
              <tr>
                <td class='center'>{{ detailInfo.departureMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.arrivedMileage || '-' }}</td>
                <!-- 挂起时长 -->
                <td class='center' v-if="detailInfo.isDelayedRescue == 1">{{ gqTime }}</td>
                <td class='center'>{{ detailInfo.endMileage || '-' }}</td>
                <td class='center' v-if="detailInfo.rescueType != 3">{{ detailInfo.collectionMileage || '-' }}</td>
                <td class='center'>{{ detailInfo.totalMileage || '-' }}</td>
                <td class='center'>{{ (detailInfo.rescueCostList && detailInfo.rescueCostList[0] &&
                  detailInfo.rescueCostList[0].trailerMileage) || '-'
                }}</td>
                <td class='center'>{{ (detailInfo.rescueCostList && detailInfo.rescueCostList[0] &&
                  detailInfo.rescueCostList[0].exceedingKm) || '-' }}
                </td>
                <td class='center'>{{ (detailInfo.rescueCostList && detailInfo.rescueCostList[0] &&
                  detailInfo.rescueCostList[0].weatherTypeName) ||
                  '-' }}</td>
                <td class='center'> {{ detailInfo.isRefuel == '1' ? detailInfo.refuel + '升' : '0' }}</td>
                <td class='center'>{{ detailInfo.tollFee || 0 }}</td>
              </tr>

            </tbody>
          </table>
        </div>
        <div style="padding: 0 20px 20px 20px;">
          <table class="el-table" border>
            <thead>
              <tr>
                <th>被救援车牌号</th>
                <th>托运目的地</th>
                <th>基本救援费用(元)</th>
                <th>其他救援服务</th>
                <th>其他救援费用(元)</th>
                <th>小计(元)</th>
                <th>基价(元)</th>
                <th>是否收取费用</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="detailInfo.id" v-for="(r, i) in detailInfo.rescueCostList" :key="r.id">
                <td class='center'>{{ r.carOwnerPlate || '-' }}</td>
                <td class='center'>{{detailInfo.rescueVehicleList.find(item => item.rescuedWreckerNumber ==
                  r.carOwnerPlate) ? detailInfo.rescueVehicleList.find(item => item.rescuedWreckerNumber ==
                    r.carOwnerPlate).consignmentLocation : '-'}}</td>
                <td class='center'>{{ r.baseCost || '-' }}</td>
                <td class='center'>{{ r.otherService || '-' }}</td>
                <td class='center'>{{ r.otherCost || '-' }}</td>
                <td class='center'>{{ r.totalCost || '-' }}</td>
                <td class='center'>{{ r.basePrice || '-' }}</td>
                <td class='center'>{{ r.isChargeFees == 1 ? '是' : r.isChargeFees == 2 ? '否' : '-' }}</td>
              </tr>
              <tr style="background-color: #EAF2FF;">
                <td colspan="5" class='center'>合计</td>
                <td class='center'>{{ rescueCostListTotal }}</td>
                <td class='center'>-</td>
                <td class='center'>-</td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- <el-row style="padding: 0px 35px 15px;">
          <el-col :span="5">
            <div class="tb_item">
              <div class="left">是否收取费用:</div>
              <div class="right">{{ detailInfo.isChargeFees == 1 ? '是' : detailInfo.isChargeFees == 2 ? '否' : '-' }}
              </div>
            </div>
          </el-col>
          <el-col :span="5" v-if="detailInfo.isChargeFees == 2">
            <div class="tb_item">
              <div class="left">未收取费用原因:</div>
              <div class="right">{{ detailInfo.notChargeFeesReason ? detailInfo.notChargeFeesReason : '-' }}</div>
            </div>
          </el-col>
        </el-row> -->
      </div>
      <!-- 发票 -->
      <div class="card"
        v-if="detailInfo.isDelayedRescue != 1 && detailInfo.rescueType != 2 && $route.query.id && (detailInfo.clearanceRescueInvoice && detailInfo.clearanceRescueInvoice.childList && detailInfo.clearanceRescueInvoice.childList.length > 0)">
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
      <!-- 审核 -->
      <div class="title_wrap" style="margin-top: 25px;"
        v-if="detailInfo.isDelayedRescue != 1 && detailInfo.processList && detailInfo.processList.length > 0">
        <div class="title">审核记录</div>
        <div style="padding: 0 20px 20px 20px;">
          <el-table border :data="detailInfo.processList" style="width: 100%"
            :header-cell-style="{ 'text-align': 'center' }">
            <el-table-column prop="userName" label="审核人员" align="center" width="160">
            </el-table-column>
            <el-table-column prop="processStatus" label="审核状态" align="center" width="160">
            </el-table-column>
            <el-table-column prop="systemMsg" label="审核意见" width="450" align="left">
            </el-table-column>
            <el-table-column prop="processTime" label="审核时间" align="center">
            </el-table-column>
          </el-table>
        </div>


      </div>
      <!-- 回退 -->
      <div class="title_wrap" style="margin-top: 25px;" v-if="fallbackInfoData.length > 0">
        <div class="title">回退记录</div>
        <div style="padding: 0 20px 20px 20px;">
          <el-table border :data="fallbackInfoData" style="width: 100%" :header-cell-style="{ 'text-align': 'center' }">
            <el-table-column prop="operator" label="回退人员" align="center">
            </el-table-column>
            <el-table-column prop="returnReason" label="回退原因" align="left">
            </el-table-column>
            <el-table-column prop="createTime" label="审核时间" align="center">
            </el-table-column>
          </el-table>
        </div>

      </div>


      <!-- 异议评价回复 -->
      <!-- <div class="title_wrap" style="margin-top: 25px;" v-if="$route.query.type == 'yy'">
        <div class="title">异议评价回复</div>

        <el-row style="padding:15px;">
          <el-table border :data="[appealFeedback]" style="width: 100%" :header-cell-style="{ 'text-align': 'center' }">
            <el-table-column prop="title" label="反馈标题" align="center">
            </el-table-column>
            <el-table-column prop="content" label="反馈内容" align="center">
            </el-table-column>
            <el-table-column prop="createTime" label="反馈时间" align="center">
            </el-table-column>
            <el-table-column prop="phone" label="联系电话" align="center">
            </el-table-column>
          </el-table>
        </el-row>

        <div style="padding:15px;display: flex;align-items: center;">

          <div style="margin-right: 15px;"> 回复内容：</div>
          <div style="width:50%">
            <el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="appealObj.content">
            </el-input>
          </div>
        </div>
      </div> -->
      <!-- 异议评价列表 -->
      <div class="title_wrap" style="margin-top: 25px;" v-if="appealFeedback && appealFeedback.length > 0">
        <div class="title">异议评价回复</div>
        <div style="padding: 0 20px 20px 20px;">
          <el-table border :data="appealFeedback" style="width: 100%" :header-cell-style="{ 'text-align': 'center' }">
            <el-table-column prop="title" label="反馈标题" align="center">
            </el-table-column>
            <el-table-column prop="content" label="反馈内容" align="center">
            </el-table-column>
            <el-table-column prop="createTime" label="反馈时间" align="center">
            </el-table-column>
            <el-table-column prop="phone" label="联系电话" align="center">
            </el-table-column>
            <el-table-column label="数据来源" align="center">
              <template slot-scope="scope">
                <div>{{ scope.row.sourceType == 1 ? '用户填报' : '客服填报' }}</div>
              </template>
            </el-table-column>
            <el-table-column label="回复内容" align="center">
              <template slot-scope="scope">
                <div v-if="scope.row.status == 1">{{ scope.row.replyContent }}</div>
                <el-input v-model="scope.row.replyContent" placeholder="请输入内容" v-if="scope.row.status == 0"
                  type="textarea" @input="changeReply" @focus="getReplyId(scope.row.id)"></el-input>
              </template>
            </el-table-column>
            <el-table-column prop="evaluateScore" label="评估分数" align="center">
            </el-table-column>
          </el-table>
        </div>

      </div>

      <!-- 用户评价 -->
      <div class="title_wrap" style="margin-top: 25px;"
        v-if="info && detailInfo.userReview && detailInfo.userReview.id">
        <div class="title">用户评价</div>
        <div style="padding: 0 20px 20px 20px;">
          <el-table border :data="[detailInfo.userReview]" style="width: 100%"
            :header-cell-style="{ 'text-align': 'center' }">
            <el-table-column prop="" label="评价分数" align="center">
              <el-table-column prop="evaluateScoreForService" label="服务质量" align="center">
                <template slot-scope="scope">
                  <el-rate style="height: 100%;" v-model="scope.row.evaluateScoreForService" disabled
                    score-template="{value}">
                  </el-rate>
                </template>
              </el-table-column>
              <el-table-column prop="evaluateScoreForSpeed" label="救援速度" align="center">
                <template slot-scope="scope">
                  <el-rate style="height: 100%;" v-model="scope.row.evaluateScoreForSpeed" disabled
                    score-template="{value}">
                  </el-rate>
                </template>
              </el-table-column>
              <el-table-column prop="evaluateScoreForRate" label="救援效率" align="center">
                <template slot-scope="scope">
                  <el-rate style="height: 100%;" v-model="scope.row.evaluateScoreForRate" disabled
                    score-template="{value}">
                  </el-rate>
                </template>
              </el-table-column>
            </el-table-column>

          </el-table>
        </div>

      </div>

      <!-- 延后救援流程进度 -->
      <div class="card" v-if="edit && detailInfo.isDelayedRescue == 1">
        <div class="title">流程信息</div>

        <div style="padding: 15px;width: 30%;">
          <el-steps :active="4" align-center>
            <el-step title="签发" :description="detailInfo.ypdTime"></el-step>
            <el-step title="出发" :description="detailInfo.yksTime"></el-step>
            <el-step title="到达" :description="detailInfo.yddTime"></el-step>
            <el-step title="延后申请" :description="detailInfo.delayedSubmitTime"></el-step>

          </el-steps>
        </div>
      </div>

      <!-- 延后救援信息 -->
      <div class="card" v-if="edit && detailInfo.isDelayedRescue == 1">
        <div class="title">延后救援信息</div>

        <div style="padding: 15px">
          <el-row>
            <el-col :span="12">
              延后救援原因：{{ detailInfo.delayedReason || '' }}
            </el-col>
          </el-row>

          <el-row style="margin-top: 15px;">
            <el-col :span="12">
              情况说明：{{ detailInfo.delayedReasonDesc || '' }}
            </el-col>
          </el-row>
          <el-row style="margin-top: 15px;">
            <el-col :span="12">
              作业前照片:
              <el-image v-for="(item, index) in picUrlArr" :key="index" style="width: 100px; height: 100px"
                :src="imgUrl + item.fileUrl" :preview-src-list="[imgUrl + item.fileUrl]">
              </el-image>
            </el-col>
          </el-row>
        </div>
      </div>
      <!-- 超时审核 -->
      <div class="shenpi" v-if="overTimeAudit || isDetailShowOver">
        <div class="title">超时审核</div>
        <div class="tabs">
          <div class="tab_item" @click="tabClick(item)"
            :style="{ color: activeName == item.id ? '#fff' : undefined, backgroundColor: activeName == item.id ? '#02a7f0' : !item.isClick ? '#d2cece' : '#fff' }"
            v-for="(item, i) in tabsList" :key="item.id">
            {{
              item.label }}</div>
        </div>
        <!-- 出发超时 -->
        <div class="shenpi-item" v-if="activeName == 'start'">
          <div>
          <div style="margin-bottom:20px;" v-if="detailInfo.rescueType == 2"> 超出时间：<span style="margin-left: 20px;">{{ Math.ceil((new Date(detailInfo.yksTime) - new Date(detailInfo.schedulingTaskTime))/ 1000 / 60)- 10 || '-'
            }}分钟</span></div>
          <div style="margin-bottom:20px;" v-else> 超出时间：<span style="margin-left: 20px;">{{ (Math.ceil((new Date(detailInfo.departureDate) - new Date(detailInfo.schedulingTaskTime))/ 1000 / 60)) - 10 || '-'
            }}分钟</span></div>
            <div style="margin-bottom:20px;"> 超时原因：<span style="margin-left: 20px;">{{detailInfo.nodeList ?
              detailInfo.nodeList.find(i => i.rStatus ==
                1).timeoutReason : ''
            }}</span></div>
            <div style="display: flex; ">
              <div style="margin-bottom:20px;">证明材料：</div>
              <div class="fileName" v-for="(item, index) in detailInfo.departureTimeoutAttachList" :key="index"
                @click="openVisabled(item)">{{ item.fileName || '' }}</div>
            </div>
          </div>
          <div style="padding: 20px 20px 20px 0;" v-if="detailInfo.departureReviewRecordList && detailInfo.departureReviewRecordList.length>0">
            <el-table border :data="detailInfo.departureReviewRecordList" style="width: 100%"
              :header-cell-style="{ 'text-align': 'center' }">
              <el-table-column prop="userName" label="审核人员" align="center" width="160">
              </el-table-column>
              <el-table-column prop="processStatus" label="审核状态" align="center" width="160">
              </el-table-column>
              <el-table-column prop="systemMsg" label="审核意见" width="450" align="left">
              </el-table-column>
              <el-table-column prop="processTime" label="审核时间" align="center">
              </el-table-column>
            </el-table>
          </div>
          <div v-if="overTimeAudit &&  detailInfo.departureReviewStatus == 1">
            审核结果：
            <template>
              <el-button style="margin-left:20px" size="small" v-for="(item, index) in startStatusList" :key="index"
                @click="handleStartType(item.type)"
                :type="item.type == startObj.departureReviewStatus ? 'primary' : ''">{{ item.title
                }}</el-button>
            </template>
          </div>

          <div style="margin-top:20px;display: flex;" v-if="overTimeAudit &&  detailInfo.departureReviewStatus == 1">
            <div style="flex-shrink: 0;margin-right: 20px;"> 审核意见：</div>
            <el-input required type="textarea" :rows="2" placeholder="请输入内容" v-model="startObj.departureReviewComment">
            </el-input>
          </div>
        </div>
        <!-- 到达超时 -->
        <div class="shenpi-item" v-if="activeName == 'arrive'">
          <div>
            <div style="margin-bottom:20px;"> 超出时间：<span style="margin-left: 20px;">{{ (Math.ceil((new Date(detailInfo.yddTime) - new Date(detailInfo.schedulingTaskTime))/ 1000 / 60)) - 40  || '-'
            }}分钟</span></div>
            <div style="margin-bottom:20px;"> 超时原因：<span style="margin-left: 20px;">{{
              detailInfo.nodeList ? detailInfo.nodeList.find(i => i.rStatus == 2).timeoutReason : ''}}</span></div>
            <div style="display: flex; ">
              <div style="margin-bottom:20px;">证明材料：</div>
              <div class="fileName" v-for="(item, index) in detailInfo.arrivalTimeoutAttachList" :key="index"
                @click="openVisabled(item)">{{ item.fileName || '' }}</div>
            </div>
          </div>
          <div style="padding: 20px 20px 20px 0;" v-if="detailInfo.arrivalReviewRecordList && detailInfo.arrivalReviewRecordList.length>0">
            <el-table border :data="detailInfo.arrivalReviewRecordList" style="width: 100%"
              :header-cell-style="{ 'text-align': 'center' }">
              <el-table-column prop="userName" label="审核人员" align="center" width="160">
              </el-table-column>
              <el-table-column prop="processStatus" label="审核状态" align="center" width="160">
              </el-table-column>
              <el-table-column prop="systemMsg" label="审核意见" width="450" align="left">
              </el-table-column>
              <el-table-column prop="processTime" label="审核时间" align="center">
              </el-table-column>
            </el-table>
          </div>
          <div v-if="overTimeAudit &&  detailInfo.arrivalReviewStatus == 1">
            审核结果：
            <template>
              <el-button style="margin-left:20px" size="small" v-for="(item, index) in startStatusList" :key="index"
                @click="handleArriveType(item.type)"
                :type="item.type == arriveOverObj.arrivalReviewStatus ? 'primary' : ''">{{ item.title
                }}</el-button>
            </template>
          </div>

          <div style="margin-top:20px;display: flex;" v-if="overTimeAudit &&  detailInfo.arrivalReviewStatus == 1">
            <div style="flex-shrink: 0;margin-right: 20px;"> 审核意见：</div>
            <el-input required type="textarea" :rows="2" placeholder="请输入内容"
              v-model="arriveOverObj.arrivalReviewComment">
            </el-input>
          </div>
        </div>
        <!-- 补录审核 -->
        <div class="shenpi-item" v-if="activeName == 'record'">
          <div>
            <div style="display: flex; ">
              <div style="margin-bottom:20px;">证明材料：</div>
              <div class="fileName" v-for="(item, index) in detailInfo.mendDataAttachList" :key="index"
                @click="openVisabled(item)">{{ item.fileName || '' }}</div>
            </div>
          </div>
          <div style="padding:20px 20px 20px 0;" v-if="detailInfo.mendDataReviewRecordList && detailInfo.mendDataReviewRecordList.length>0">
            <el-table border :data="detailInfo.mendDataReviewRecordList" style="width: 100%"
              :header-cell-style="{ 'text-align': 'center' }">
              <el-table-column prop="userName" label="审核人员" align="center" width="160">
              </el-table-column>
              <el-table-column prop="processStatus" label="审核状态" align="center" width="160">
              </el-table-column>
              <el-table-column prop="systemMsg" label="审核意见" width="450" align="left">
              </el-table-column>
              <el-table-column prop="processTime" label="审核时间" align="center">
              </el-table-column>
            </el-table>
          </div>
          <div v-if="overTimeAudit &&  detailInfo.mendDataReviewStatus == 1">
            审核结果：
            <template>
              <el-button style="margin-left:20px" size="small" v-for="(item, index) in startStatusList" :key="index"
                @click="handleRecordType(item.type)"
                :type="item.type == recordObj.mendDataReviewStatus ? 'primary' : ''">{{ item.title
                }}</el-button>
            </template>
          </div>

          <div style="margin-top:20px;display: flex;" v-if="overTimeAudit &&  detailInfo.mendDataReviewStatus == 1                               ">
            <div style="flex-shrink: 0;margin-right: 20px;"> 审核意见：</div>
            <el-input required type="textarea" :rows="2" placeholder="请输入内容" v-model="recordObj.mendDataReviewComment">
            </el-input>
          </div>
        </div>
      </div>



      <div class="shenpi" v-if="edit || info">
        <div class="title">工单审核</div>
        <div class="shenpi-item">
          <div v-if="edit">
            审核结果：
            <template>
              <el-button style="margin-left:20px" size="small" v-for="(item, index) in statusList" :key="index"
                @click="handleType(item.type)" :type="item.type == param.status ? 'primary' : ''">{{ item.title
                }}</el-button>
            </template>
          </div>

          <div style="margin-top:20px;display: flex;" v-if="edit">
            <div style="flex-shrink: 0;margin-right: 20px;"> 审核意见：</div>
            <el-input required v-if="edit" type="textarea" :rows="2" placeholder="请输入内容" v-model="param.spyj">
            </el-input>
          </div>
          <div v-if="info">
            {{ detailInfo.status < 6 ? '清障结果：' : '审核结果：' }} {{ detailInfo.statusName }} </div>
              <div v-if="info && detailInfo.approvalSubmitTime">工单审核提交时间:{{ detailInfo.approvalSubmitTime }}</div>
              <div style="margin-top:20px;display: flex;" v-if="info && detailInfo.status > 6">
                审核意见：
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
                v-model="detailInfo.rate"></el-rate>
            </div>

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
          <el-button @click="handleAudit" type="primary" v-if="overTimeAudit">审核</el-button>
          <el-button @click="handleAppeal" type="primary" v-if="$route.query.type == 'yy'">异议回复提交</el-button>
          <el-button @click="goBack">返回</el-button>
          <el-button @click="gotoDD">查看调度任务</el-button>
        </div>

      </div>



      <!--  -->
      <template v-if="isVideoPreview">
        <video-preview :type="1" :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
      </template>

      <!-- 展示印证材料 -->
      <el-dialog :visible.sync="Visible" width="70%" class="material">
        <div :style="{ height: '100%', overflow: 'auto' }">
          <vue-office-docx id="print-hz" ref="wordContent" v-if="['docx', 'doc'].includes(materialUrl.split('.')[1])"
            :src="materialUrl" style="height: auto;" />
          <vue-office-excel id="print-hz"
            v-if="materialUrl.split('.')[1] == 'xlsx' || materialUrl.split('.')[1] == 'xls'" :src="materialUrl"
            style="height: 100%;" />
          <div v-if="['jpg','JPG', 'jpeg','JPEG', 'png','PNG'].includes(materialUrl.split('.')[1])"
            style="display: flex;justify-content: center;align-items: center;">
            <el-image style="width: 400px; height: 400px;" :src="materialUrl" :preview-src-list="[materialUrl]">
            </el-image>
          </div>
          <iframe :src="materialUrl" frameborder="0" style="width: 100%; height: 800px;"
            v-if="materialUrl.split('.')[1] == 'pdf'"></iframe>
        </div>
      </el-dialog>
    </div>

</template>

<script>
import moment from "moment";
//引入VueOfficeDocx组件
import VueOfficeDocx from '@vue-office/docx'
//引入相关样式
import '@vue-office/docx/lib/index.css'
//引入VueOfficeExcel组件
import VueOfficeExcel from '@vue-office/excel'
//引入相关样式
import '@vue-office/excel/lib/index.css'
import { getDictList } from '@/api/common.js'
import { editAttachment, getInfo, clearanceRescue_v1Edit, editHF, editInvoice, fallbackInformation, getIddnfoByParentId, invoiceInfo, submitFeedback, auditStart, auditArrive, auditRecord } from '@/api/clearanceRescue/index.js'
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import upload from "@/components/upload/upload";
import { searchStory } from "@/api/home.js";

export default {
  components: { VideoPreview, upload,VueOfficeDocx, VueOfficeExcel },
  data() {
    return {
      materialUrl: '',
      Visible: false,
      hasTrack: false,//判断车辆是否有轨迹
      //<发票操作>
      // 车牌列表
      bRescueLicensePlateList: [],
      // 是否展示窗口
      dialogFormVisible: false,
      picUrlArr: [],//作业前照片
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
      replyItem: {
        content: null,
        id: null
      },//异议回复对象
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
          title: "发票抬头",
          field: "invoiceTitle",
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
      tabsList: [
        {
          label: '出发超时',
          id: 'start',
          isClick: false
        },
        {
          label: '到达超时',
          id: 'arrive',
          isClick: false
        },
        {
          label: '补录',
          id: 'record',
          isClick: false
        },
      ],//超时审核tab页
      activeName: 'start',
      tableData: [],
      //<发票操作/>


      // 清障记事信息(自主救援)
      clearRecord: [],
      // 清障记事信息(社会救援)
      societyClearRecord: [],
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
      overTimeAudit: false,
      isDetailShowOver: false,
      param: {
        status: 6,
        spyj: "",
      },
      startObj: {
        departureReviewStatus: null,
        departureReviewComment: null,
      }, //出发超时审核对象
      arriveOverObj: {
        arrivalReviewStatus: null,
        arrivalReviewComment: null
      },
      recordObj: {
        mendDataReviewStatus: null,
        mendDataReviewComment: null
      },

      startStatusList: [
        {
          title: "通过",
          type: 2,
        },
        {
          title: "不通过",
          type: 3,
        },
      ],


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
      // 异议评价内容
      appealObj: {},
      // 异议评价回复信息
      appealFeedback: {},

      selectLoading: false,
    }
  },

  computed: {

    // 挂起时间
    gqTime() {
      let time = ''
      if (this.detailInfo.delayedArrivalTime) {
        // 重新跑流程中的到达时间 
        let time1 = new Date(this.detailInfo.delayedArrivalTime).getTime()
        // 延后救援的审核时间
        let time2 = new Date(this.detailInfo.delayedApprovalTime).getTime()

        time = (time1 - time2) / 1000 / 60 / 60

        let h = Math.floor((time1 - time2) / 1000 / 60 / 60)
        let m = Math.floor((time1 - time2) / 1000 / 60 % 60)
        let s = Math.floor((time1 - time2) / 1000 % 60)

        // 补0
        time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      }

      return time
    },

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
    this.overTimeAudit = this.$route.query.type == 'overTimeAudit' ? true : false;
    this.hf = this.$route.query.type == 'hf' ? 1 : this.$route.query.type == 'xhf' ? 2 : '';
    this.getData()
    this.getCdList()
  },
  methods: {
  gotoDD(){
    this.$router.push({
      path:`/orderList/datails?id=${this.detailInfo.orderId}`
    })
  },
    //超时审核
    handleAudit() {
      this.$confirm('确定要审核吗？', "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then( async() => { 
        switch (this.activeName) {
        case 'start':
          if (!this.startObj.departureReviewStatus) {
            this.$message.warning('请选择审核结果')
            return
          }
          const startRes = await auditStart({ id: this.detailInfo.id, ...this.startObj })
          if (startRes.code != 200) {
            this.$message.error('审核失败')
            return
          }
          break;
        case 'arrive':
          if (!this.arriveOverObj.arrivalReviewStatus) {
            this.$message.warning('请选择审核结果')
            return
          }
          const arriveRes = await auditArrive({ id: this.detailInfo.id, ...this.arriveOverObj })
          if (arriveRes.code != 200) {
            this.$message.error('审核失败')
            return
          }
          break;
        case 'record':
          if (!this.recordObj.mendDataReviewStatus) {
            this.$message.warning('请选择审核结果')
            return
          }
          const recordRes = await auditRecord({ id: this.detailInfo.id, ...this.recordObj })
          if (recordRes.code != 200) {
            this.$message.error('审核失败')
            return
          }
          break;
        default:
          break;
      }
      this.$message.success('审核成功')
      this.$router.back()
      }).catch(() => { });
    },
    handleStartType(type) {
      this.startObj.departureReviewStatus = type
    },
    handleArriveType(type) {
      this.arriveOverObj.arrivalReviewStatus = type
    },
    handleRecordType(type) {
      this.recordObj.mendDataReviewStatus = type
    },
    openVisabled(e) {
      this.materialUrl = this.imgUrl + e.fileUrl
      this.Visible = true
    },
    tabClick(e) {
      if (!e.isClick) return
      this.activeName = e.id
    },
    changeReply(e) {
      this.replyItem.content = e
    },
    getReplyId(e) {
      this.replyItem.id = e
    },
    async handleAppeal() {
      try {
        submitFeedback({ content: this.replyItem.content, id: this.replyItem.id }).then(res => {
          this.$message.success('提交成功')
          this.$router.go(-1)
        })
      } catch (error) {
        this.$message.error(error)
      }

    },

    // 选择照片
    selectPhoto(id, index, flag) {

      if (this.selectLoading) {
        this.$message.warning('请勿点击过快')
        return
      }

      this.selectLoading = true

      // 自主救援
      this.clearRecord.map(t => {
        if (t.id == id) {
          // 先把其他图片取消高亮
          t.nodeObj.fileList.map(o => {
            o.isSelect = 0
          })
          // 单独给选中的图片增加高亮
          t.nodeObj.fileList[index].isSelect = flag ? 1 : 0

          editAttachment({ id: t.nodeObj.fileList[index].id, isSelect: t.nodeObj.fileList[index].isSelect }).then(res => {
            if (res.code == 200) {
              this.selectLoading = false
            }
          })
        }
      })

    },


    // 选择照片(社会救援)
    selectPhoto2(item, key, flag) {

      if (this.selectLoading) {
        this.$message.warning('请勿点击过快')
        return
      }

      this.selectLoading = true
      this.societyClearRecord[0][key].map(t => {
        t.isSelect = 0
      })
      item.isSelect = flag ? 1 : 0


      editAttachment({ id: item.id, isSelect: item.isSelect }).then(res => {
        if (res.code == 200) {
          this.selectLoading = false
        }
      })



    },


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
        path: "/interface/laneRouteMap",
        query: {
          type: 2,
          id: row.id
        }
      })
    },
    setUp() {


      if (this.param.status == 7 && !this.param.spyj) {
        this.$message.warning('请填写审核意见')
        return
      }

      let title = "";
      for (let i = 0; i < this.statusList.length; i++) {
        if (this.statusList[i].type == this.param.status) {
          title = `确认${this.statusList[i].title}审核吗?`;
          break;
        }
      }
      this.$confirm(title, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true; // 开启确定按钮的 loading 状态
            const user = this.$store.getters.userInfo
            let obj = {
              id: this.$route.query.id,
              status: this.param.status,
              spyj: this.param.spyj,
              // singLssue: user.userName,
              singLssueId: user.userId,
              approver: user.userName
            };
            clearanceRescue_v1Edit(obj)
              .then((res) => {
                let { code, msg } = res;
                if (code == 200) {
                  this.$message({
                    message: msg,
                    type: "success",
                  });
                  instance.confirmButtonLoading = false; // 关闭确定按钮的 loading 状态
                  this.goBack();
                }
              })
              .catch((err) => {
                instance.confirmButtonLoading = false; // 关闭确定按钮的 loading 状态
              });
            done(); // 关闭 confirm 弹窗
          } else {
            done(); // 关闭 confirm 弹窗
          }
        }
      }).then(() => { }).catch(() => { });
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
      this.detailInfo = res.data;
      // 用来存储发票信息 方便修改发票信息
      this.invoiceParam = { ...this.detailInfo.clearanceRescueInvoice }
      // 被清车牌号集合
      this.bRescueLicensePlateList = this.detailInfo.rescueVehicleList?.map(t => t.rescuedWreckerNumber)

      this.appealFeedback = this.detailInfo.appealFeedback || {}

      if (res.data.clearanceRescueInvoice && res.data.clearanceRescueInvoice.childList) {
        // 手动给发票子项加id
        res.data.clearanceRescueInvoice.childList.map(t => {
          t.id = Math.random() * 10 + '' + Math.random() * 10 + '' + Math.random() * 10 + '' + Math.random() * 10
        })

        this.tableData = this.detailInfo.clearanceRescueInvoice.childList.filter(t => t.status == 1)


      }

      // 清障记事
      res.data.clearanceRecordList?.map((item) => {
        res.data.nodeList.map((item1) => {
          if (item.processStatus == item1.rStatus) {
            item.nodeObj = item1
          }

        })
        this.clearRecord.push(item)
      })

      // 社会救援处理清障记事数据
      if (res.data.rescueType == 2 ) {
        let fileList = res.data.nodeList.find(t => t.rStatus == 3)
        // 到达节点
        let ddNode = res.data.nodeList.find(t => t.rStatus == 2)
        let rescueVehicleList = res.data.rescueVehicleList || []
        rescueVehicleList.map(t => {
          let obj = {
          schedulingTaskTime:res.data.schedulingTaskTime,
            yksTime: res.data.yksTime,
            yddTime: res.data.yddTime,
            yjsTime: res.data.yjsTime,
            endWorkTime: res.data.endWorkTime,
            consignmentLocation: t?.consignmentLocation,
            isTrailer: ddNode && ddNode.isTrailer ? '是' : '否',
            isCrane: ddNode && ddNode.isCrane ? '是' : '否',
            trailerMileage: t?.rescueCost?.trailerMileage,
            totalCost: t?.rescueCost?.totalCost,
            socialRescueFeeStandard: (t.rescueCost && t.rescueCost.socialRescueFeeStandard) ? t.rescueCost.socialRescueFeeStandard : '350元/公里  超出10元/公里',
            collectionDate: res.data.collectionDate,
            beforePhoto: fileList && fileList.fileList ? fileList.fileList.filter(t => t.type == 1 && t.remark == 'before') : [],
            beforeVideo: fileList && fileList.fileList ? fileList.fileList.filter(t => t.type == 2 && t.remark == 'before') : [],
            afterPhoto: fileList && fileList.fileList ? fileList.fileList.filter(t => t.type == 1 && t.remark == 'after') : [],
            afterVideo: fileList && fileList.fileList ? fileList.fileList.filter(t => t.type == 2 && t.remark == 'after') : [],

          }
          this.societyClearRecord.push(obj)
        })


      }

      // 救援协会处理清障记事
      if (res.data.rescueType == 3){
        // 出发节点
        let ksNode = res.data.nodeList.find(t => t.rStatus == 1)
        // 到达节点
        let ddNode = res.data.nodeList.find(t => t.rStatus == 2)
        // 任务节点
        let workNode =  res.data.nodeList.find(t => t.rStatus == 3)
        // 结束节点
        let jsNode = res.data.nodeList.find(t => t.rStatus == 4)
        let rescueVehicleList = res.data.rescueVehicleList || []
        rescueVehicleList.map(t => {
          let obj = {
          schedulingTaskTime:res.data.schedulingTaskTime,
            yksTime: res.data.yksTime,
            yddTime: res.data.yddTime,
            yjsTime: res.data.yjsTime,
            inWorkTime:res.data.inWorkTime,
            endWorkTime: res.data.endWorkTime,
            consignmentLocation: t?.consignmentLocation,
            trailerMileage: t?.rescueCost?.trailerMileage,
            totalCost: t?.rescueCost?.totalCost,
            socialRescueFeeStandard: (t.rescueCost && t.rescueCost.socialRescueFeeStandard) ? t.rescueCost.socialRescueFeeStandard : '-',
            beforePhoto: ddNode && ddNode.fileList ? ddNode.fileList : [],
            afterPhoto: workNode && workNode.fileList ? workNode.fileList : [],
            jsPhoto: jsNode && jsNode.fileList ? jsNode.fileList: [],
          }
          this.societyClearRecord.push(obj)
        })
      }
      // 延后救援作业前照片
      if (res.data.isDelayedRescue == 1) {
        this.picUrlArr = res.data.nodeList.find(t => t.rStatus == 2).fileList
      }

      // 处理视频和照片
      this.clearRecord.map(t => {
        if (t.nodeObj && t.nodeObj.fileList.length > 0) {
          let photoList = [], videoList = []

          t.nodeObj.fileList.map(o => {
            if (o.type == 1) {
              photoList.push(o)
            } else if (o.type == 2) {
              videoList.push(o)
            }
          })
          t.nodeObj.fileList = photoList
          t.nodeObj.videoList = videoList
        }

      })
      // 处理超时审核tab是否可点击
      if (res.data.departureReviewStatus) {this.tabsList[0].isClick = true,this.activeName = 'start'}
      if (res.data.arrivalReviewStatus) {this.tabsList[1].isClick = true,this.activeName = 'arrive'}
      if (res.data.mendDataReviewStatus) {this.tabsList[2].isClick = true,this.activeName = 'record'}
      if (res.data.departureReviewStatus || res.data.arrivalReviewStatus || res.data.mendDataReviewStatus) this.isDetailShowOver = true
      if(res.data.mendDataReviewStatus == 1) this.activeName = 'record'
      if(res.data.arrivalReviewStatus == 1) this.activeName = 'arrive'
      if(res.data.departureReviewStatus == 1) this.activeName = 'start'
      // console.log(this.clearRecord);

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
      // this.param.status = res.data.status;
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
      // 判断该车辆是否有轨迹
      const trackList = await searchStory({ vehicleNum: res.data.wreckerNumber, relationId: res.data.id, type: "2", pageSize: 100 })
      if (trackList.rows.length > 0) this.hasTrack = true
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
.table_photo {
  width: 106px;
  height: 106px;
  position: relative;
  z-index: 0;
  margin-left: 10px;
  box-sizing: border-box;
  padding: 3px;

  .select_icon {
    position: absolute;
    right: -2px;
    bottom: 2px;
    z-index: 3;
    cursor: pointer;

  }

  &::before {
    position: absolute;
    left: 0;
    top: 2px;
    content: '';
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, .1);
    z-index: 1;
  }

  .active_photo {
    box-sizing: border-box;
    outline: 3px solid #007acc;
  }

  .kuang {
    position: absolute;
    color: #fff;
    bottom: 1px;
    right: 3px;
    padding: 3px;
    width: 13px;
    height: 13px;
    border: 1px solid #fff;
    box-sizing: border-box;
    background-color: rgba(0, 0, 0, .1);
    z-index: 2;
    cursor: pointer;
  }
}

.table-title {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 39px;
  background-color: #f5f7fa;
}

.tabs {
  display: flex;
  align-items: center;
  padding: 10px 20px 30px;

  .tab_item {
    padding: 5px 35px;
    border: 1px solid #eee;
    cursor: pointer;

    &:first-child {
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;
    }

    &:last-child {
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
    }
  }
}

/* 表格样式 */
.el-table {
  width: 100%;
  border-collapse: collapse;
  font-family: Arial, sans-serif;
  border-collapse: collapse;
  /* 合并单元格边框 */
  border: 1px solid #E4E4E4;
  /* 设置边框样式和颜色 */
}

/* 内容居中样式 */
.center {
  text-align: center;
}

/* 表头样式 */
.el-table th {
  padding: 14px;
  text-align: center;
  font-weight: bold;
  border-bottom: 1px solid #ebeef5;
  background-color: #f5f7fa;
}

// /* 表格内容样式 */
.el-table td {
  padding: 14px;
}


.l_title {
  height: 40px;
  line-height: 40px;
  font-size: 14px;
  font-weight: 700;
  min-width: 90px;
  max-width: 136px;
  text-align: center;
  padding-right: 20px;
  position: relative;
  color: #333333;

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

.com_details {
  box-sizing: border-box;

  .title_wrap {
    position: relative;
    background: #FFFFFF;
    box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
    border-radius: 4px;

    // 基本信息(工单编号)
    .base_t_title {
      padding-left: 6px;
      display: flex;
      align-items: center;
      position: relative;

      .b_t_t_img {
        position: absolute;
        left: -12px;
      }

      .b_t_t_type {
        width: 74px;
        color: #FFDDB4;
        font-weight: 900;
        display: flex;
        justify-content: center;
        align-items: center;
        background: url('../../assets/images/v1.6_home/clearType.png') no-repeat;
      }

      .t_t_t_num {
        font-weight: 700;
        font-size: 16px;
        color: #333333;
        margin-right: 12px;
      }

      .b_t_t_status {
        padding: 0px 15px;
        background: #2F7EF5;
        border-radius: 255px 255px 255px 255px;
        line-height: 30px;
        text-align: center;
        color: #ffffff;
      }
    }

    // 基本信息(信息来源)
    .base_t_message {
      display: flex;
      align-items: center;
      padding: 12px 6px;
      border-bottom: 1px solid #D8D8D8;
      font-weight: 400;
      font-size: 14px;
      color: #666666;

      & div:nth-child(n) {
        padding-right: 30px;
        position: relative;
      }

      & div:nth-child(-n+4)::after {
        position: absolute;
        content: '';
        width: 1px;
        height: 14px;
        background-color: #666666;
        right: 15px;
        top: 4px;
      }
    }

    // 基本信息(内容主体)
    .base_t_body {
      padding: 10px 6px;
      display: flex;

      .b_t_b_left {
        width: 40%;

        .b_t_b_carContainer {
          display: flex;
          align-items: center;

          .b_t_b_car {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 30px;
            padding: 4px 9px;
            background: #F2F2FD;
            border-radius: 2px 2px 2px 2px;
            color: #2F7EF5;
            margin-right: 8px;
          }
        }

      }

      .b_t_b_right {
        width: 40%;

        .b_t_b_carContainer {
          display: flex;
          align-items: center;

          .b_t_b_car {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 30px;
            padding: 4px 9px;
            background: #F2F2FD;
            border-radius: 2px 2px 2px 2px;
            color: #2F7EF5;
            margin-right: 8px;
          }
        }
      }
    }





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

  .fileName {
    margin-left: 20px;
    color: #46a6ff;
    cursor: pointer;
  }
}
</style>
