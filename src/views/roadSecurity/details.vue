<!-- 巡查详情 -->
<template>
  <div class="app-container">
    <div class="card">
      <div class="title_wrap">
        <div class="title">基本信息</div>
        <div>
          <!-- <el-popover placement="right" trigger="manual" v-model="visible">
            <el-row>
              <div style="font-weight: bold">请选择回放日期</div>
            </el-row>
            <br />
            <el-row>
              <el-date-picker
                v-model="videoDate"
                type="datetimerange"
                range-separator="至"
                :start-placeholder="detailInfo.rwksTime"
                :end-placeholder="detailInfo.rwjsTime"
                value-format="timestamp"
              >
              </el-date-picker>
            </el-row>
            <br />
            <el-row style="text-align: center">
              <el-button @click="toLaneVideoMap(detailInfo)" type="primary"
                >确定</el-button
              >
            </el-row>
            <el-button
              style="margin-right: 10px"
              size="mini"
              type="primary"
              slot="reference"
              @click="visible = !visible"
              >查看回放</el-button
            >
              </el-popover> -->
          <!-- <el-button
            style="margin-right: 10px"
            size="mini"
            type="primary"
            slot="reference"
            @click="toLaneVideoMap(detailInfo)"
            >查看回放
              </el-button> -->
          <el-button style="margin-right: 10px" type="warning" size="mini"
            v-if="(detailInfo.status == 3 || detailInfo.status == 4) && hasTrack" @click="toLaneRouteMap(detailInfo)">查看轨迹</el-button>
        </div>
      </div>

      <div>
        <el-row>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">工单编号:</div>
                <div class="right" :title="detailInfo.businessId">
                  {{ detailInfo.businessId }}
                </div>
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">单位名称:</div>
              <div class="right" :title="detailInfo.companyDesc">
                {{ detailInfo.companyDesc }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">部门名称:</div>
              <div class="right" :title="detailInfo.orgDesc">
                {{ detailInfo.orgDesc }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">签发领导:</div>
              <div class="right" :title="detailInfo.signer">
                {{ detailInfo.signer }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">签发日期:</div>
              <div class="right" :title="detailInfo.qfrqTime">
                {{ detailInfo.qfrqTime }}
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">创建人员:</div>
              <div class="right" :title="detailInfo.creatorName">
                {{ detailInfo.creatorName }}
              </div>
            </div>
          </el-col>
        </el-row>

        <!-- <div class="tb_list">
            <div class="tb_item">
              <div class="left">巡查班长:</div>
              <div class="right">{{ detailInfo.leader }}</div>
            </div>
            <div class="tb_item">
              <div class="left">巡查车辆:</div>
              <div class="right">{{ detailInfo.patrolNub }}</div>
            </div>
            <div class="tb_item">
              <div class="left">巡查司机:</div>
              <div class="right">{{ detailInfo.driver }}</div>
            </div>
              </div> -->
        <el-row>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">巡查时间:</div>
              <div class="right">
                <!-- {{ detailInfo.patrolDate }} -->
                {{ detailInfo.rwksTime }}~{{ detailInfo.rwjsTime }}
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">巡查路段:</div>
              <div class="right" :title="detailInfo.patrolRoad">
                {{ detailInfo.patrolRoad || detailInfo.patrolRoadName }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">路段总里程:</div>
              <div class="right" :title="detailInfo.roadTotalMileage + 'KM'">
                {{ detailInfo.roadTotalMileage }}KM
              </div>
            </div>
          </el-col>


          <el-col :span="4">
            <div class="tb_item">
              <div class="left">巡查车辆:</div>
              <div class="right" :title="detailInfo.patrolNub">
                {{ detailInfo.patrolNub }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">巡查人员:</div>
              <div class="right" :title="detailInfo.patrolUserName">
                {{ detailInfo.patrolUserName }}
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">签发次数:</div>
              <div class="right" :title="detailInfo.signNum">
                {{ detailInfo.signNum }}
              </div>
              <!-- <div class="right">{{ detailInfo.patrolTimes }}</div> -->
            </div>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="16">
            <div class="tb_item">
              <div class="left">巡查注意事项:</div>
              <div class="right" :title="detailInfo.inspectionPrecautions">
                {{ detailInfo.inspectionPrecautions }}
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <div class="card">
      <div class="title">巡查情况</div>

      <el-row>
        <el-col :span="4">
          <div class="tb_item">
            <!-- <div class="left" style="color:#409eff">巡查第{{ index + 1 }}次</div> -->
            <div class="left">趟次名称:</div>
            <div class="right" :title="detailInfo.patrolTimesName">
              {{ detailInfo.patrolTimesName }}
            </div>
            <!-- <div class="left" style="color:#409eff">{{ detailInfo.patrolTimesName }}</div> -->
          </div>
        </el-col>
        <el-col :span="4">
          <div class="tb_item">
            <!-- <div class="left" style="color:#409eff">巡查第{{ index + 1 }}次</div> -->
            <div class="left">巡查日期:</div>
            <div class="right" :title="detailInfo.patrolDate">
              {{ detailInfo.patrolDate }}
            </div>
            <!-- <div class="left" style="color:#409eff">{{ detailInfo.patrolTimesName }}</div> -->
          </div>
        </el-col>
      </el-row>

      <div v-for="item in detailInfo.childList" :key="item.id">
        <el-row>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">出车时间:</div>
              <div class="right" :title="detailInfo.startTime || item.startTime">
                {{ detailInfo.startTime || item.startTime }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">出车里程指数:</div>
              <div class="right" :title="detailInfo.startMileage || item.startMileage">
                {{ detailInfo.startMileage || item.startMileage }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">车况:</div>
              <div class="right" :title="item.carCondition">
                {{ item.carCondition }}
              </div>
            </div>
          </el-col>

          <el-col :span="4" v-if="item.carCondition == '异常'">
            <div class="tb_item">
              <div class="left">车况描述:</div>
              <div class="right" :title="item.carConditionDesc">
                {{ item.carConditionDesc }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">收车时间:</div>
              <div class="right" :title="detailInfo.endTime || item.endTime">{{ detailInfo.endTime || item.endTime
              }}</div>
            </div>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="4">
            <div class="tb_item">
              <div class="left">巡查里程:</div>
              <div class="right" v-if="detailInfo.status == 1 || detailInfo.status == 2">
                -
              </div>
              <!-- renXcli(item) -->
              <div v-else class="right" :title="renXcli(detailInfo)">
                {{ renXcli(detailInfo) }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">收车里程指数:</div>
              <div class="right" v-if="detailInfo.status == 1 || detailInfo.status == 2">
                -
              </div>
              <div v-else class="right" :title="detailInfo.endMileage || item.endMileage">
                {{ detailInfo.endMileage || item.endMileage }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">车辆运行和设备器材使用情况:</div>
              <div class="right" :title="item.healthDesc">
                {{ item.healthDesc }}
              </div>
            </div>
          </el-col>

          <el-col :span="4">
            <div class="tb_item">
              <div class="left">加油情况:</div>
              <div class="right" :title="item.refuelDesc">
                {{ item.refuelDesc }}
              </div>
            </div>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <div class="tb_item">
              <div class="left">备注:</div>
              <div class="right">{{detailInfo.remark || item.remark }}</div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <div class="card">
      <div class="title">流程进度</div>
      <div style="padding: 0 35px">
        <div style="margin: 20px 0; display: flex; border-left: 5px solid #409eff">
          <div style="margin-right: 50px; margin-left: 10px">
            巡查车辆：{{ detailInfo.patrolNub }}
          </div>
          <!-- <div>巡查班长：{{ detailInfo.leader }}</div> -->
        </div>
        <el-steps space="14%" :active="active">
          <el-step v-for="(item, index) in stepList" :key="index" :title="item.title" :status="item.status">
            <template slot="description">
              <div>{{ item.time }}</div>
            </template>
          </el-step>
        </el-steps>
      </div>
    </div>

    <div class="card">
      <div class="title">巡查记事</div>

      <!-- <div v-for="(item, idx) in detailInfo.nodeList" :key="idx">
        <div>({{ idx + 1 }}) {{ item.patrolDesc }}</div>
      </div>


      <el-row v-for="item in detailInfo.childList" :key="item.id">
        <el-col :span="4">
          <div class="tb_item">
            <div class="left">天气:</div>
            <div class="right" :title="item.weatherName">{{ item.weatherName }}</div>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="tb_item">
            <div class="left">路况:</div>
            <div class="right" :title="item.roadConditions">{{ item.roadConditions }}</div>
          </div>
        </el-col>
        <el-col :span="4">
          <div class="tb_item">
            <div class="left">桥隧:</div>
            <div class="right" :title="item.bridgesTunnels">{{ item.bridgesTunnels }}</div>
          </div>
        </el-col>

        <el-col :span="4">
          <div class="tb_item">
            <div class="left">控制区:</div>
            <div class="right" :title="item.controlArea">{{ item.controlArea }}</div>
          </div>
        </el-col>

        <el-col :span="4">
          <div class="tb_item">
            <div class="left">路产设施:</div>
            <div class="right" :title="item.roadFacilities">{{ item.roadFacilities }}</div>
          </div>
        </el-col>

        <el-col :span="4">
          <div class="tb_item">
            <div class="left">涉路施工:</div>
            <div class="right" :title="item.roadConstruction">{{ item.roadConstruction }}</div>
          </div>
        </el-col>

      </el-row>


      <div class="node-list" v-if="detailInfo.childList">
        <div class="node" v-for="(item, i) in detailInfo.childList[0].nodeList" :key="item.id">

          <div class="node-title" style="padding: 12px 12px 6px;">
            巡查节点{{ i + 1 }}：
          </div>
          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">巡查内容:</div>
                <div class="right" :title="item.patrolTypeDesc">{{ item.patrolTypeDesc }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">时间:</div>
                <div class="right" :title="item.time">{{ item.time }}</div>
              </div>
            </el-col>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">路段:</div>
                <div class="right" :title="item.roadDesc">{{ item.roadDesc }}</div>
              </div>
            </el-col>

            <el-col :span="4">
              <div class="tb_item">
                <div class="left">路段方向:</div>
                <div class="right" :title="item.roadDirectionDesc">{{ item.roadDirectionDesc }}</div>
              </div>
            </el-col>

            <el-col :span="4">
              <div class="tb_item">
                <div class="left">桩号:</div>
                <div class="right" :title="`k${item.locationKm}+${item.locationM}`">k{{ item.locationKm }}+{{
                  item.locationM }}</div>
              </div>
            </el-col>

            <el-col :span="4">
              <div class="tb_item">
                <div class="left">具体情况:</div>
                <div class="right" :title="item.patrolDesc">{{ item.patrolDesc }}</div>
              </div>
            </el-col>

          </el-row>

          <el-row>
            <el-col :span="4">
              <div class="tb_item">
                <div class="left">处理结果:</div>
                <div class="right" :title="item.processingResult">{{ item.processingResult }}</div>
              </div>
            </el-col>

            <el-col :span="8">
              <div class="tb_item">
                <div class="left">照片:</div>
                <div class="right">

                  <div class="img-list" v-for="img in item.fileList" :key="img.id">
                    <el-image style="width: 100px; height: 100px;margin: 8px 10px; object-fit: cover;"
                      :src="src + img.fileUrl" :preview-src-list="[src + img.fileUrl]">
                    </el-image>
                  </div>


                </div>
              </div>
            </el-col>


          </el-row>

        </div>



          </div> -->

      <div class="old-system-import" v-if="oldData.remark == '导入'">
        <ul>
          <li>
            <div class="tb_item">来源</div>
            <div class="tb_item">巡查内容</div>
            <div class="tb_item">备注</div>
            <div class="tb_item">现场照片</div>
          </li>

          <li>
            <div class="tb_item">导入</div>
            <div class="tb_item">{{ oldData.patrolDesc }}</div>
            <div class="tb_item">
              {{ oldData.remark }}
            </div>
            <div class="tb_item">
              <el-image v-for="(item, index) in oldData.fileList" :key="index" style="width: 70px; height: 70px"
                :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]" />
            </div>
          </li>
        </ul>
      </div>

      <el-table v-else :data="detailInfo.childList" style="width: 96%; margin: 0 30px">
        <el-table-column label="基础信息" align="center">
          <el-table-column prop="name" label="巡查内容" align="center">
          </el-table-column>
          <el-table-column prop="weatherName" label="天气" align="center">
          </el-table-column>

          <el-table-column prop="roadConditions" label="路况" align="center">
            <template slot-scope="scope">
              <span>{{ isAbnormal(scope.row.nodeList, 1) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="bridgesTunnels" label="桥隧" align="center">
            <template slot-scope="scope">
              <span>{{ isAbnormal(scope.row.nodeList, 7) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="controlArea" label="建筑控制区" align="center">
            <template slot-scope="scope">
              <span>{{ isAbnormal(scope.row.nodeList, 4) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="roadFacilities" label="路产设施" align="center">
            <template slot-scope="scope">
              <span>{{ isAbnormal(scope.row.nodeList, 6) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="roadConstruction" label="施工" align="center">
            <template slot-scope="scope">
              <span>{{ isAbnormal(scope.row.nodeList, 2) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="accident" label="事故" align="center">
            <template slot-scope="scope">
              <span>{{ isAbnormal(scope.row.nodeList, 5) }}</span>
            </template>
          </el-table-column>

          <el-table-column prop="troubleCarHandling" label="故障车情况" align="center">
            <template slot-scope="scope">
              <span>{{ isAbnormal(scope.row.nodeList, 3) }}</span>
            </template>
          </el-table-column>
        </el-table-column>
      </el-table>

      <div v-if="detailInfo.childList && detailInfo.childList[0].nodeList" class="">
        <el-table v-if="oldData.remark != '旧系统导入'" row-height="80" :data="detailInfo.childList[0].nodeList"
          style="width: 96%; margin: 20px 30px">
          <el-table-column label="巡查内容详情" align="center">
            <el-table-column width="50px" prop="index" label="序号" align="center">
            </el-table-column>
            <el-table-column width="100px" prop="patrolTypeDesc" label="巡查内容" align="center">
            </el-table-column>
            <el-table-column width="150px" prop="time" label="时间" align="center">
            </el-table-column>
            <el-table-column prop="roadDesc" label="路段" align="center">
            </el-table-column>
            <el-table-column prop="roadDirectionDesc" label="路段方向" align="center">
              <!-- <template slot-scope="scope">
              <div v-if="scope.row.roadDirectionDesc.includes(',')">
                <div>
                  {{scope.row.roadDirectionDesc.split(',')[0]}}方向
                </div>
                <div>
                  {{scope.row.roadDirectionDesc.split(',')[1]}}方向
                </div>
              </div>
              <div v-else>
                {{ scope.row.roadDirectionDesc }}
              </div>
                </template> -->
            </el-table-column>
            <el-table-column label="桩号" align="center">
              <template slot-scope="scope">
                <div v-if="!scope.row.endLocationKm || !scope.row.endLocationM">
                  {{ scope.row.rampCode || '' }}{{ scope.row.startZh || '' }}
                </div>
                <div v-else>
                  <div>
                    起点桩号:<span>{{ scope.row.rampCode || '' }}{{ scope.row.startZh || '' }}</span>
                  </div>
                  <div>
                    终点桩号:<span>{{ scope.row.rampCode || '' }}{{ scope.row.endZh || '' }}</span>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="具体情况" align="center">
              <template slot-scope="scope">
                <div class="over" :title="scope.row.patrolDesc">
                  {{ scope.row.patrolDesc }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="处理结果" align="center">
              <template slot-scope="scope">
                <div class="over" :title="scope.row.processingResult">
                  {{ scope.row.processingResult }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="备注" align="center">
              <template slot-scope="scope">
                <div class="over" :title="scope.row.remark">
                  {{ scope.row.remark }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="图片" align="center">
              <template slot-scope="scope">
                <el-image v-for="(item, index) in scope.row.fileList" :key="index" style="width: 70px; height: 70px"
                  :src="src + item.fileUrl" :preview-src-list="[...(src + item.fileUrl)]">
                </el-image>
              </template>
            </el-table-column>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <div class="card" v-if="imgList.length != 0">
      <div class="title">巡查照片记录</div>
      <div class="imgList">
        <div class="img_item" v-for="(item, index) in imgList" :key="index">
          <viewer :images="imgList">
            <img style="width: 80px; height: 60px; object-fit: cover" :src="imgUrl + item.fileUrl" alt="" />
          </viewer>
          <span>图片{{ index + 1 }}</span>
        </div>
      </div>
    </div>

    <div class="card" v-if="fallbackInfoData && fallbackInfoData.length > 0">
      <div class="title">退回记录</div>
      <div style="padding: 0 0 0 44px" v-for="f in fallbackInfoData" :key="f.id + Date.now()">
        <el-row>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">时间:</div>
                <div class="right" :title="f.updateTime">
                  {{ f.updateTime }}
                </div>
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
                <div class="right" :title="f.createTime">
                  {{ f.createTime }}
                </div>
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

    <div class="card" v-if="detailInfo.processList && detailInfo.processList.length > 0">
      <div class="title">审核记录</div>
      <div style="padding: 0 0 0 44px" v-for="p in detailInfo.processList" :key="p.id + Date.now()">
        <el-row>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">时间:</div>
                <div class="right" :title="p.processTime">
                  {{ p.processTime }}
                </div>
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
                <div class="left">审核状态:</div>
                <div class="right" :title="p.processStatus">
                  {{ p.processStatus }}
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="4">
            <div class="tb_list" style="margin-top: 0">
              <div class="tb_item">
                <div class="left">审核意见:</div>
                <div class="right" :title="p.systemMsg">{{ p.systemMsg }}</div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <div v-if="edit || info">
      <div v-if="edit">
        审核结果
        <el-button style="margin-left: 20px" size="small" v-for="(item, index) in statusList" :key="index"
          @click="handleType(item.type)" :type="item.type == param.status ? 'primary' : ''">{{ item.title }}</el-button>
      </div>
      <div v-if="edit" style="margin-top: 20px; display: flex">
        <div style="flex-shrink: 0; margin-right: 20px">审核意见</div>
        <el-input type="textarea" :rows="2" placeholder="请输入内容" v-model="param.spyj">
        </el-input>
      </div>
      <div v-if="info">
        {{ detailInfo.status < 4 ? "巡查结果：" : "审核结果：" }}{{ detailInfo.statusName }} </div>
          <div v-if="info && detailInfo.status == 4" style="margin-top: 20px">
            审核意见：{{ detailInfo.spyj }}
          </div>
      </div>
      <div class="btn">
        <el-button @click="setUp" type="primary" v-if="edit">提交</el-button>
        <el-button @click="goBack">返回</el-button>
      </div>
      <!--  -->
      <template v-if="isVideoPreview">
        <video-preview :show.sync="isVideoPreview" :videoMap="videoMap" :type="1"></video-preview>
      </template>
    </div>
</template>

<script>
import { gettReportRoadInfo, reqjt } from "@/api/roadSecurity/index.js";
import { gettVehicleInfo } from "@/api/common.js";
import { fallbackInformation } from '@/api/clearanceRescue/index.js'
import {  searchStory} from "@/api/home.js";
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
export default {
  components: { VideoPreview },
  data() {
    return {
      hasTrack:false,//是否有轨迹
      // 回退记录
      fallbackInfoData: [],
      // 旧系统导入数据
      oldData: [],
      src: process.env.VUE_APP_BASE_API,
      active: null,
      visible: false,
      isVideoPreview: false,
      videoDate: [],
      videoMap: {},
      cllist: [],
      edit: false,
      info: false,
      stepList: [
        {
          title: "签发",
          time: "",
          status: "",
        },
        {
          title: "开始",
          time: "",
          status: "",
        },
        {
          title: "巡查中",
          time: "",
          status: "",
        },
        {
          title: "结束",
          time: "",
          status: "",
        },
      ],
      imgList: [],
      imgUrl: process.env.VUE_APP_BASE_API,
      detailInfo: {},
      statusList: [
        {
          title: "通过",
          type: 4,
        },
        {
          title: "不通过",
          type: 5,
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
      param: {
        status: 4,
        spyj: "",
      },
    };
  },
  mounted() {
    this.edit = this.$route.query.type == "edit" ? true : false;
    this.info = this.$route.query.type == "info" ? true : false;
    this.getData();
  },
  methods: {

    // 巡查记事是否有异常

    isAbnormal(data, patrolType) {
      let str = '正常'
      if (data) {
        str = data.find(t => t.patrolType == patrolType) ? '有异常' : '正常'
      }

      return str
    },


    toLaneVideoMap(row) {
      // if(this.videoDate.length != 2){
      //     this.$notify({
      //     title: '警告',
      //     message: '请选择回放日期！',
      //     type: 'warning'
      //   });
      //   return;
      // };
      // this.visible = !this.visible
      // if (this.videoDate.length != 2) {
      //   this.videoDate = [
      //     new Date(this.detailInfo.yksTime).getTime(),
      //     new Date(this.detailInfo.jsTime).getTime(),
      //   ];
      // }

      // this.videoMap = {
      //   vehcli: row.patrolNub,
      //   startTimeStamp: this.videoDate[0] / 1000,
      //   endTimeStamp: this.videoDate[1] / 1000,
      //   playTimeStamp: this.videoDate[0] / 1000,
      // };

      let startTime = new Date(this.detailInfo.yksTime).getTime();
      let endTime = new Date(this.detailInfo.jsTime).getTime();
      this.videoMap = {
        vehcli: row.patrolNub,
        startTimeStamp: startTime / 1000,
        endTimeStamp: endTime / 1000,
        playTimeStamp: startTime / 1000,
      };
      // this.visible = false;
      this.isVideoPreview = true;
    },
    toLaneRouteMap(row) {
      // console.log(row);
      this.$router.push({
        path: "/interface/laneRouteMap",
        query: {
          type: 1,
          id: row.id,
        },
      });
    },
    renXcli(item) {
      // console.log(item);
      if (!item.endMileage) item.endMileage = 0;
      if (!item.startMileage) item.startMileage = 0;
      return Number(item.endMileage) - Number(item.startMileage);
    },
    setUp() {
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
      })
        .then(() => {
          let obj = {
            id: this.$route.query.id,
            status: this.param.status,
            spyj: this.param.spyj,
          };
          reqjt(obj)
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
            .catch((err) => { });
        })
        .catch(() => { });
    },
    async getData() {
      const user = this.$store.getters.userInfo;
      const res2 = await gettVehicleInfo({ orgId: user.deptId });
      this.cllist = res2.rows;
      this.imgList = [];
      const id = this.$route.query.id;

      const res = await gettReportRoadInfo(id);
      res.data = {
        "id": "67b7aab594cb4f2087bc4568a3cdd787",
        "companyId": 10287,
        "companyDesc": "数通公司（测试）",
        "orgId": 10289,
        "orgDesc": "路网运行保障一队",
        "signer": "中队测试人员",
        "signerId": "5651",
        "businessId": "XCSTCS102892024080101",
        "patrolTimes": 1,
        "patrolTimesName": "第1趟次",
        "signNum": 1,
        "patrolNub": "测试巡查5",
        "patrolNubId": "a6b8c382fb224e518869681b985e7e5b",
        "patrolDate": "2024-08-01",
        "startMileage": 120,
        "endMileage": null,
        "drivingMileage": null,
        "status": 2,
        "statusName": "巡查中",
        "patrolUserId": "5651",
        "patrolUserName": "中队测试人员",
        "qfrqTime": "2024-08-01 10:24",
        "inspectionPrecautions": "",
        "spyj": null,
        "yksConsumeTime": "00:00:03",
        "xczConsumeTime": "00:00:58",
        "jsConsumeTime": null,
        "sumConsumeTime": "00:01:09",
        "rwksTime": "2024-08-01",
        "rwjsTime": "2024-08-01",
        "yzpTime": "2024-08-01 10:26",
        "yksTime": "2024-08-01 10:27",
        "xczTime": null,
        "jsTime": null,
        "startTime": "2024-08-01 10:27",
        "endTime": null,
        "patrolRoadId": "776c64c159594e619e39f7ae69c03e96",
        "patrolRoadName": "测试路段",
        "locationType": null,
        "locationTypeDesc": null,
        "subRoadName": null,
        "rampCode": null,
        "patrolDirection": null,
        "locationKm": null,
        "locationM": null,
        "endLocationKm": null,
        "endLocationM": null,
        "mileageDesc": null,
        "roadTotalMileage": "20.05",
        "mark": 1,
        "transfer": null,
        "roadList": [
          {
            "id": "1818835777804963840",
            "relationId": "67b7aab594cb4f2087bc4568a3cdd787",
            "roadType": null,
            "roadTypeName": null,
            "roadId": "776c64c159594e619e39f7ae69c03e96",
            "startDirection": "起",
            "endDirection": "终",
            "roadDesc": "测试路段"
          }
        ],
        "childList": [
          {
            "id": "795233f8335b4b0dbf514773c1bd67ab",
            "parentId": "67b7aab594cb4f2087bc4568a3cdd787",
            "weather": "14",
            "weatherName": "晴",
            "roadConditions": null,
            "bridgesTunnels": null,
            "controlArea": null,
            "roadFacilities": null,
            "roadConstruction": null,
            "accident": null,
            "troubleCarHandling": null,
            "startTime": "2024-08-01 10:27",
            "endTime": null,
            "startMileage": 120,
            "endMileage": null,
            "patrolDesc": null,
            "isRefuel": null,
            "refuelDesc": null,
            "isHealth": null,
            "healthDesc": null,
            "status": null,
            "carCondition": "正常",
            "carConditionDesc": null,
            "lng": null,
            "lat": null,
            "location": null,
            "centerLng": null,
            "centerLat": null,
            "centerLocation": null,
            "endLng": null,
            "endLat": null,
            "endLocation": null,
            "delFlag": null,
            "patrolLocationKm": null,
            "patrolLocationM": null,
            "nodeList": [
              {
                "createBy": "5651",
                "createTime": "2024-08-01 10:27:34",
                "updateBy": "5651",
                "updateTime": "2024-08-01 10:28:04",
                "remark": null,
                "isFilter": null,
                "id": "7F325CC1D034AD0226364F36FEE193B8",
                "locationName": null,
                "lng": null,
                "lat": null,
                "patrolDesc": "",
                "status": "1",
                "fileList": [
                  {
                    "createBy": "5651",
                    "createTime": "2024-08-01 10:28:03",
                    "updateBy": "5651",
                    "updateTime": "2024-08-01 10:28:03",
                    "remark": "before",
                    "isFilter": null,
                    "id": "96dbaadcf76c449382c67f273f29bbd1",
                    "fileUrl": "/profile/qzjy/202408011028/20240801102802920.png",
                    "fileName": "O2YGOPepDc4v6ae4a126ce5382c433fa88fdffdb5b46.png",
                    "suffix": "png",
                    "status": 0,
                    "alias": null,
                    "size": 1219,
                    "attchType": null,
                    "type": 1,
                    "modelName": "qzjy",
                    "isSelect": null,
                    "rId": "7F325CC1D034AD0226364F36FEE193B8"
                  }
                ],
                "locationKm": "123",
                "locationM": null,
                "endLocationKm": null,
                "endLocationM": null,
                "constructionSituation": null,
                "edit": 1,
                "time": "2024-08-01 10:27",
                "direction": "",
                "processingResult": "",
                "patrolType": 11,
                "patrolTypeDesc": null,
                "roadId": "776c64c159594e619e39f7ae69c03e96",
                "roadDesc": "测试路段",
                "subRoadId": null,
                "subRoadDesc": null,
                "locationType": 1,
                "locationTypeDesc": "主线路段",
                "roadDirectionDesc": "起,终",
                "rampCode": null,
                "mileageDesc": null,
                "mileageLocationType": "0",
                "clearanceRescueId": null,
                "roadClaimId": null,
                "structureType": null,
                "structureTypeDesc": null,
                "rId": "795233f8335b4b0dbf514773c1bd67ab"
              }
            ],
            "remark": null
          }
        ],
        "cancelReason": "",
        "processList": [],
        "oldSystemExt1": null,
        "delReason": null,
        "creatorName": "中队测试人员",
        "hasAbnormal": null,
        "createBy": "5651",
        "createTime": "2024-08-01 10:26:56",
        "remark": null,
        "patrolType": 0,
        "accidentType": null,
        "patrolReason": null,
        "alarmPerson": null,
        "alarmPersonPhone": null,
        "ddTime": null,
        "sgTime": null,
        "isRoadLoss": 0,
        "roadClaimId": null,
        "arrivedMileage": null,
        "scenePhoto": null,
        "scenePhotoList": null,
        "safetyMeasuresPhoto": null,
        "safetyMeasuresPhotoList": null,
        "mileageLocationType": "0",
        "structureTypes": null,
        "structureTypeDesc": null,
        "structureTypeContent": null
      }
      // console.log(res);
      res.data.childList?.forEach((item) => {
        item.name = "状态";
      });
      res.data.childList?.[0].nodeList?.forEach((item, index) => {
        item.index = index + 1;
        if (item.locationKm || item.locationM || item.endLocationKm || item.endLocationM) {
          item.startZh = "K" + (item.locationKm || '0') + "+" + (item.locationM || '0');
          item.endZh = "K" + (item.endLocationKm || '0') + "+" + (item.endLocationM || '0');
        }
      });
      this.detailInfo = res.data;


        // 判断该车辆是否有轨迹
      const trackList = await searchStory({relationId:res.data.id,type:"1",pageSize:100})
      if(trackList.rows.length>0) this.hasTrack = true

      // <存在的问题:工单回退了重新跑 有时候nodelist里面的数据没有清空 所以需要根据childList外层字段判断有没有该类型
      // 要展示的数据集合
      let typeArr = []
      // 外层字段没有了 暂时不需要判断(2024.04.23)
      if (false && this.detailInfo.childList && this.detailInfo.childList[0] && this.detailInfo.childList[0].nodeList) {
        let arr = ['无', "正常"]

        // 判断是否有该类型 如果没有 即是有异常 记事列表要展示出来 路况
        if (arr.indexOf(this.detailInfo.childList[0].roadConditions) == -1) {
          typeArr.push(1)
        }

        //  桥梁
        if (arr.indexOf(this.detailInfo.childList[0].bridgesTunnels) == -1) {
          typeArr.push(7)
        }
        // 建筑控制区
        if (arr.indexOf(this.detailInfo.childList[0].controlArea) == -1) {
          typeArr.push(4)
        }
        // 路产设施
        if (arr.indexOf(this.detailInfo.childList[0].roadFacilities) == -1) {
          typeArr.push(6)
        }

        // 施工情况
        if (arr.indexOf(this.detailInfo.childList[0].roadConstruction) == -1) {
          typeArr.push(2)
        }

        // （事故）
        if (arr.indexOf(this.detailInfo.childList[0].accident) == -1) {
          typeArr.push(5)
        }

        // 故障车情况
        if (arr.indexOf(this.detailInfo.childList[0].troubleCarHandling) == -1) {
          typeArr.push(3)
        }

        // 其他
        // if (arr.indexOf(this.detailInfo.childList[0].troubleCarHandling) == -1) {
        //   typeArr.push('3')
        // }
        // 加上其他
        typeArr.push(8)

        // console.log(typeArr);
        // 把没有的过滤掉
        this.detailInfo.childList[0].nodeList = this.detailInfo.childList[0].nodeList.filter(t => typeArr.indexOf(t.patrolType) != -1)
        // console.log(this.detailInfo.childList[0].nodeList);
      }
      // />



      // 回退操作记录请求
      let { data } = await fallbackInformation({ businessId: this.detailInfo.businessId, businessType: 'XC' })
      this.fallbackInfoData = data

      // console.log(data);

      this.detailInfo.nodeList = res.data.nodeList || [];
      if (this.detailInfo.nodeList.length > 0) {
        this.detailInfo.nodeList?.forEach((e) => {
          this.imgList = [...this.imgList, ...e.fileList];
        });
      }
      let sss = 0;
      if (this.detailInfo.transfer != null) {
        this.stepList.unshift({
          title: "转单",
          time: "",
          status: "success",
        });
        sss++;
      }
      if (this.detailInfo.qfrqTime) {
        this.stepList[0 + sss].time = this.detailInfo.qfrqTime;
        this.stepList[0 + sss].status = "finish";
        this.active = 1;
      }

      // 2024.04.24 从this.detailInfo.childList[0].startTime 变为 this.detailInfo.startTime （使用外层数据）
      if (this.detailInfo.startTime || (this.detailInfo.childList[0] && this.detailInfo.childList[0].startTime)) {
        this.stepList[1 + sss].time = this.detailInfo.startTime || this.detailInfo.childList[0].startTime;
        this.stepList[1 + sss].status = "finish";
        this.active = 2;
      }
      if (this.detailInfo.xczTime) {
        // this.stepList[2 + sss].time = this.detailInfo.xczTime;
        this.stepList[2 + sss].status = "finish";
        this.active = 3;
      }
      if (this.detailInfo.endTime || (this.detailInfo.childList[0] && this.detailInfo.childList[0].endTime)) {
        this.stepList[3 + sss].time = this.detailInfo.endTime || this.detailInfo.childList[0].endTime;
        this.stepList[3 + sss].status = "finish";
        this.active = 4;
      }
      // this.detailInfo.patrolNub = res2.rows.filter(e => e.id == this.detailInfo.patrolNubId)[0]?.vehicleNo
      // let ls = res.data.roadList,
      //   arr = [];

      // for (let i = 0; i < ls.length; i++) {
      //   arr.push(ls[i].roadTypeName);
      //   arr.push(ls[i].roadDesc);
      //   if (ls[i].startDirection) {
      //     arr.push(ls[i].startDirection);
      //   }
      //   if (ls[i].endDirection) {
      //     arr.push(ls[i].endDirection);
      //   }
      // }
      let arr = res.data.roadList.map((e) => e.roadDesc);
      this.detailInfo.patrolRoad = arr.join(",");

      this.oldData = this.detailInfo?.childList?.[0];
    },
    handleType(type) {
      this.param.status = type;
    },
    goBack() {
      this.$router.go(-1);
    },
  },
};
</script>

<style lang="scss" scoped>
.app-container {
  background-color: #edf1f5;
  min-height: 100vh;

  .card {
    background-color: #fff;
    padding: 0 0 20px 0;
    margin-bottom: 20px;
    //min-height: 150px;

    .old-system-import {
      ul {
        border: 1px solid #eee;
        padding: 15px;
        display: flex;
        flex-direction: column;
      }

      ul li {
        list-style: none;
        display: flex;
        align-items: center;
        line-height: 18px;
        background-color: #f2f2f2;
        padding: 15px 0;
        border: 1px solid #eee;

        .tb_item {
          width: 25%;
          display: flex;
          justify-content: center;
          border-right: 1px solid #ccc;
        }

        &:last-child {
          background-color: #fff;

          .tb_item {
            border-right: none;

          }
        }
      }
    }

    .tb_item {
      display: flex;
      padding-left: 40px;
    }

    .title {
      width: 108px;
      height: 36px;
      line-height: 36px;
      background: #e1f1ff;
      border-radius: 4px;
      text-align: center;
      box-sizing: border-box;
      border-bottom-right-radius: 999px;
      position: relative;
      margin-bottom: 15px;

      &::before {
        display: block;
        content: "";
        width: 3px;
        height: 14px;
        background: #349dff;
        border-radius: 1px;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
      }
    }
  }
}

.title_wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.title {
  // font-size: 17px;
  // font-weight: bold;
}

.over {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

// display: flex;

.tb_item {
  display: flex;
  // width: 460px;
  min-height: 40px;
  line-height: 40px;

  .left {
    // width: 100px;
    color: #666666;
    margin-right: 10px;
    // display: inline-block;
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
    cursor: pointer;
  }
}

.btn {
  margin-top: 40px;
  text-align: center;
}

.item_r_info {
  padding: 0 20px;

  .title_item {
    margin-bottom: 20px;
    color: rgb(64, 158, 255);
  }
}

.item_r_info+.item_r_info {
  margin-top: 40px;
}
</style>
