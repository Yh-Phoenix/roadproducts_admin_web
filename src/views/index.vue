<template>
    <div class="homepage">

        <div class="params">
            <el-form :inline="true" :model="formInline">


                <el-row>
                    <!-- <el-col :span="5" v-if="isPower">
                        <el-form-item label-width="100px" label="公司类型" prop="companyType">
                            <el-select @change="selectOrgType" v-model="formInline.companyType" clearable
                                placeholder="选择公司">
                                <el-option v-for="item in companyTypeList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>

                    <el-col :span="5">
                        <el-form-item label="所属公司">
                            <el-select v-model="formInline.companyId" clearable placeholder="请选择">
                                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                                    :value="item.deptId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col> -->

                    <el-col :span="5" v-if="isPower">
                        <el-form-item label="公司名称：" prop="ancestors">
                            <el-cascader clearable v-model="formInline.ancestors" popper-class="home_cascader"
                                ref="cascader" :key="cascaderKey" :options="DWList" @change="handleChange"
                                :props="{ value: 'id', checkStrictly: true, emitPath: false }"
                                expand-trigger="hover"></el-cascader>
                        </el-form-item>
                    </el-col>

                    <el-col :span="14">

                        <el-row>

                            <el-col :span="8">
                                <el-form-item label="统计时间">
                                    <el-radio-group v-model="paramsRadio">
                                        <el-radio :label="'MONTH'">本月</el-radio>
                                        <el-radio :label="'YEAR'">本年</el-radio>
                                        <el-radio :label="'CUSTOM'">自定义</el-radio>
                                    </el-radio-group>
                                </el-form-item>
                            </el-col>

                            <el-col :span="11">
                                <el-form-item>
                                    <el-date-picker popper-class="home_picker" @change="changeTime"
                                        style="width: 150px;margin-right: 8px;"
                                        :disabled="paramsRadio == 'CUSTOM' ? false : true" v-model="paramsStartTime"
                                        type="date" placeholder="开始日期">
                                    </el-date-picker>
                                    <el-date-picker popper-class="home_picker" @change="changeTime"
                                        style="width: 150px;margin-right: 8px;"
                                        :disabled="paramsRadio == 'CUSTOM' ? false : true" v-model="paramsEndTime"
                                        type="date" placeholder="结束日期">
                                    </el-date-picker>
                                </el-form-item>
                            </el-col>



                        </el-row>
                    </el-col>

                </el-row>
            </el-form>





        </div>

        <div class="content">


            <div class="home home_left">
                <div class="left-top" v-loading="roadLoading">
                    <HeaderTitle title="路网巡查" />
                    <div class="card_border">
                        <div class="road-top" id="kuang">
                            <div class="roadTop_one">
                                <span class="roadTop_span">签发任务总次数</span>
                                <p class="roadTop_p" id="home_num_font" style="cursor: pointer;"
                                    @click="tableDialog('xc')">
                                    {{ roadData.totalCnt | formatNum }}</p>
                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data">
                                        {{ roadData.totalCntTB || 0 }}%
                                    </span>
                                    <span class="up_arrow">

                                    </span>
                                </div> -->
                            </div>
                            <div class="roadTop_one roadTop_two">
                                <span class="roadTop_span">已完成次数</span>
                                <p class="roadTop_p" id="home_num_font" style="cursor: pointer;"
                                    @click="tableDialog('xc')">
                                    {{ roadData.completedCnt | formatNum }}</p>
                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data roadTop_p2_tb_data2">
                                        {{ roadData.completedCntTB || 0 }}%
                                    </span>
                                    <span class="down_arrow">

                                    </span>
                                </div> -->
                            </div>
                            <div class="roadTop_one roadTop_three">
                                <div class="roadTop_three_div">
                                    <span>巡查率</span>
                                    <div><span class="roadTop_three_span" id="home_num_font" style="cursor: pointer;"
                                            @click="tableDialog('xc')">{{ roadData.patrolRate
                                            }}</span>%</div>
                                </div>

                                <p class="roadTop_p">
                                    <el-progress style="height: 100%; width: 100%;margin: 8px 0;"
                                        :percentage="roadData.patrolRate ? roadData.patrolRate * 1 : 0"
                                        :show-text=false></el-progress>
                                </p>
                                <!-- <div style="color: #FFF;font-size: 12px;display: flex;align-items: center" v-hasRole="['ycxch']">
                                    <span>集团公司排名：</span>
                                    <div
                                        style="display: inline-block;width: 20px;height: 15px;background-color: #ECA641;text-align: center;    line-height: 15px;transform: skew(-25deg)">
                                        <span style="display: block; transform: skew(20deg);">01</span>
                                    </div>
                                </div> -->

                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data roadTop_p2_tb_data2">
                                        {{ roadData.completedRateTB || 0 }}%
                                    </span>
                                    <span class="down_arrow">

                                    </span>
                                </div> -->

                            </div>
                        </div>
                        <div class="road-middle" id="road-middle">

                        </div>
                        <div class="road-bottom">
                            <img src="../assets/images/v1.6_home/mileage.png" alt="">
                            <div class="p_list">
                                <p class="first-p">完成总里程（公里）</p>
                                <p class="second-p" style="cursor: pointer;" @click="tableDialog('xc')">{{
                roadData.completedMile | formatNum }} <span class="first-p">公里</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="left-bottom" v-loading="clearLoading">
                    <HeaderTitle title="清障救援">

                        <!-- <div v-hasRole="['ycxch']" @click="$router.push('/clearanceRescue/query')" style="position: absolute;right: 15px;top: 6px;width: 76px;height: 28px;line-height: 2;
                    font-size: 14px;
                    font-weight: 500;
                    cursor: pointer;
                    border-radius: 999px;
                    border: 1px solid #66c0ee;
                    color: #66c0ee;
                    background-color: #1769be;
                    box-sizing: border-box;
                    text-align: center;
                ">明细</div> -->

                    </HeaderTitle>
                    <div class="card_border">
                        <div class="clear-top" id="kuang">
                            <div class="clearTop_one">
                                <span class="clearTop_span">总次数(次)</span>
                                <!-- @click="tableDialog('qz', '总次数(次)')" -->
                                <p class="clearTop_p" id="home_num_font" style="cursor: pointer;">{{
                qzData.totalCnt | formatNum }}</p>
                                <!-- <div style="background-color: #FFF6F6;color: #FF2E2E;" class="clearTop-div">同比：{{
                                    qzData.cntYoy }}% <i class="el-icon-top"></i></div> -->


                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data">
                                        {{ qzData.cntYoy }}%
                                    </span>
                                    <span class="up_arrow">

                                    </span>
                                </div> -->
                            </div>
                            <div class="clearTop_one clearTop_two">
                                <span class="clearTop_span">总金额(元)</span>
                                <!--  @click="tableDialog('qz', '总金额(元)')" -->
                                <p class="clearTop_p" id="home_num_font" style="cursor: pointer;">{{ qzData.totalAmt |
                formatNum }}</p>
                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data roadTop_p2_tb_data2">
                                        {{ qzData.amtYoy }}%
                                    </span>
                                    <span class="down_arrow">

                                    </span>
                                </div> -->
                            </div>
                            <div class="clearTop_one clearTop_three">
                                <span class="clearTop_span">平均作业时间</span>
                                <!-- @click="tableDialog('qz_pjzy', '平均作业时间')" -->
                                <p class="clearTop_p" style="cursor: pointer;">
                                    <span id="home_num_font">{{ qzData.avgJobTime || 0 }}</span>分钟
                                </p>
                                <!-- <div class="clearTop-div"></div> -->
                            </div>
                        </div>
                        <div class="clear-middle">
                            <p class="title-p">服务指标</p>
                            <div class="clearMiddle-div">
                                <div class="rate-div" id="kuang">

                                    <!-- @click="tableDialog('qz_cfl', '10分钟出发率')" -->
                                    <div class="rate_title" style="cursor: pointer;">
                                        <span>10分钟出发率</span>
                                        <div class="rate_percentage">
                                            <span id="home_num_font">{{ qzData.within10MinutesSetOut ?
                qzData.within10MinutesSetOut * 1 : 0 }}</span>%
                                        </div>
                                    </div>


                                    <el-progress color="#43eeec" class="circle2" style="width: 100%;margin: 8px 0;"
                                        :percentage="qzData.within10MinutesSetOut ? qzData.within10MinutesSetOut * 1 : 0"
                                        :show-text=false></el-progress>
                                    <!-- <div style="color: #FFF;font-size: 12px;display: flex;align-items: center;"
                                        v-hasRole="['ycxch']">
                                        <span>集团公司排名：</span>
                                        <div
                                            style="display: inline-block;width: 20px;height: 15px;background-color: #ECA641;text-align: center;    line-height: 15px;transform: skew(-25deg)">
                                            <span style="display: block; transform: skew(20deg);">01</span>
                                        </div>
                                    </div> -->
                                    <!-- <el-progress class="circle2" type="circle"
                                        :percentage="qzData.within10MinutesSetOut ? qzData.within10MinutesSetOut * 1 : 0"
                                        color="#4ffaf8" :stroke-width="4" :width="40"></el-progress> -->



                                    <!-- 要替换的svg -->
                                    <!-- <div class="circle_svg" style="position: absolute;width: 0px;height: 0px;">
                                        <svg width="100%" height="100%">
                                            <defs>
                                                <linearGradient id="write" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" style="stop-color:#4982fd" stop-opacity="0.8"></stop>
                                                    <stop offset="100%" style="stop-color:#96bffc" stop-opacity="1"></stop>
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </div> -->

                                </div>
                                <div class="rate-div" id="kuang">
                                    <!-- @click="tableDialog('qz_ddl', '40分钟到达率')" -->
                                    <div class="rate_title" style="cursor: pointer;">
                                        <span>40分钟到达率</span>
                                        <div class="rate_percentage">
                                            <span id="home_num_font">{{ qzData.within30To40MinutesReach ?
                qzData.within30To40MinutesReach * 1 : 0 }}</span>%
                                        </div>
                                    </div>


                                    <el-progress color="#f4c157" class="circle2" style="width: 100%;margin: 8px 0;"
                                        :percentage="qzData.within30To40MinutesReach ? qzData.within30To40MinutesReach * 1 : 0"
                                        :show-text=false></el-progress>
                                    <!-- <div style="color: #FFF;font-size: 12px;display: flex;align-items: center;"
                                        v-hasRole="['ycxch']">
                                        <span>集团公司排名：</span>
                                        <div
                                            style="display: inline-block;width: 20px;height: 15px;background-color: #41EC96;text-align: center;    line-height: 15px;transform: skew(-25deg)">
                                            <span style="display: block; transform: skew(20deg);">02</span>
                                        </div>
                                    </div> -->




                                </div>
                            </div>
                        </div>
                        <div class="clear-bottom">
                            <p class="title-p">清障救援事故类型占比</p>
                            <div class="bottom-echarts" id="bottom-echarts" style="width: 100%; height: 90%;"></div>
                        </div>
                    </div>
                </div>
            </div>


            <div class="home home_middle" style="margin: 0 15px;position: relative;width: 38%">
                <div class="car-tip" :style="{ justifyContent: isPower ? 'space-between' : 'space-around' }"
                    style="align-items: center">


                    <div class="tip-road" id="kuang">在线巡查车辆<p class="tip-p" id="home_num_font">{{ roadNum
                || 0 }}</p>辆
                    </div>
                    <div class="tip-road tip-clear" id="kuang">在线清障车辆<p class="tip-p" id="home_num_font">{{ clearNum
                || 0 }}</p>辆
                    </div>
                    <div class="tip-road tip-clear" id="kuang">任务中无人机<p class="tip-p" id="home_num_font">{{ droneNum
                || 0 }}</p>架
                    </div>
                </div>
                <div class="btn_x" @click="toLaneRouteMap()">
                    查看进行中工单
                </div>
                <div class="amapBox">
                    <div class="tip-road tip-select" v-if='isPower' id="kuang" style="background-image: none;">
                        <el-select v-model="companyId" placeholder="请选择公司" popper-class="home_cascader1"
                            @change='changeComapny' clearable>
                            <el-option v-for="item in companyList" :key="item.deptId" :label="item.deptName"
                                :value="item.deptId">
                            </el-option>
                    </el-select>
                    </div>
                    <!-- 地图左侧图标 -->
                     <div class="tip-icon">
                        <!-- 全部 -->
                        <div :class="['t_i_item', totalChioce]" @click="choiceNum('total')">
                            全部
                        </div>
                        <div :class="['t_i_item',wurenChoice]" @click="choiceNum('drone')">
                            无人机
                        </div>
                        <div :class="['t_i_item',xcChoice]" @click="choiceNum('xc')">
                            巡查车
                        </div>
                        <div :class="['t_i_item',qzChoice]" @click="choiceNum('qz')">
                            清障车
                        </div>
                     </div>
                     <!-- 地图底部在线无人机筛选 -->
                      <!-- <div class="btn_choice">
                        <div :class="droneChoice == 'online' ?'btn_online':'btn_all'" @click="changeDrone('online')"><span class="online_span" style="background-color: #3bffd6;"></span>在线</div>
                        <div :class="droneChoice == 'all' ?'btn_online':'btn_all'" @click="changeDrone('all')"><span class="online_span" style="background-color:#2f7ef5;"></span>全部</div>
                      </div> -->


                    <div id="container" class="amap-box" style="position: relative;width: 100%;height: 100%;"></div>

                    <el-amap v-if="false" id="container2" class="amap-box" :vid="'hunan-amap'"
                        style="width: 100%; height: 95%" :zooms="[7, 8]" ref="map" mapStyle="light">
                        <!-- :events="events" -->
                        <!--坐标点-->
                        <!-- <el-amap-marker vid="hunan-amap" v-for="marker in pList" :position="marker.position"
                            :key="marker.id" :icon="marker.imgUrl"></el-amap-marker> -->

                        <!-- :position="positionx" (窗口位置换成了anchor)  -->
                        <el-amap-info-window v-if="pList.length > 0" anchor='center' :visible="show"
                            :offset="{ width: 0, height: 0 }">
                            <div class="map_tooltip">
                                <div class="tooltip_title">
                                    <div class="tooltip_title_name" :title="info.title">{{ info.title }}</div>
                                    <div class="tooltip_title_vehcli" :title="info.vehcli">{{ info.vehcli }}</div>
                                </div>
                                <div class="tooltip_location">
                                    <span class="tooltip_title_item" :title="info.location">{{ info.location }}</span>
                                    <span class="tooltip_start">{{ info.statusName }}</span>
                                </div>

                                <div class="tooltip_info">
                                    <ul>
                                        <li>
                                            <div class="info_left">任务类型:</div>
                                            <div class="info_right">{{ info.typeName }}</div>
                                        </li>
                                        <li>
                                            <div class="info_left">速度:</div>
                                            <div class="info_right">{{ info.speed || 0 }}km/h</div>
                                        </li>
                                        <li>
                                            <div class="info_left">{{ info.type == 1 ? '巡查人员' : '清障人员' }}:</div>
                                            <div class="info_right">{{ info.usrName }}</div>
                                        </li>
                                        <li>
                                            <div class="info_left">{{ info.type == 1 ? '巡查开始时间' : '清障开始时间' }}:</div>
                                            <div class="info_right">{{ info.startTime }}</div>
                                        </li>
                                    </ul>
                                </div>

                                <div class="icon-list">
                                    <div class="icon video" onClick="icon_click('video')"></div>
                                    <div class="icon trajectory" onClick="icon_click('trajectory')"></div>
                                </div>

                            </div>
                        </el-amap-info-window>

                    </el-amap>
                    <div class="default_btn" @click="setMapMode">
                        默认
                    </div>
                </div>

                <!-- <baidu-map id="map_div" class="map" style="width: 100%; height: 94%" :zoom="8" :min-zoom='7'
                    :scroll-wheel-zoom="false" :double-click-zoom="false" center="太原" @ready="handlerMap">



                    <bm-boundary name="山西省" :strokeWeight="2" strokeColor="#93effa" fillColor="#2070ed"
                        :fillOpacity="1"></bm-boundary>


                    <bm-info-window :autoPan="true" :offset="{ width: 0, height: -28 }" :position="positionx"
                        :show="show">
                        <div class="map_tooltip">
                            <div class="tooltip_title">
                                <div class="tooltip_title_name" :title="info.title">{{ info.title }}</div>
                                <div class="tooltip_title_vehcli" :title="info.vehcli">{{ info.vehcli }}</div>
                            </div>
                            <div class="tooltip_location">
                                <span class="tooltip_title_item" :title="info.location">{{ info.location }}</span>
                                <span class="tooltip_start">{{ info.statusName }}</span>
                            </div>

                            <div class="tooltip_info">
                                <ul>
                                    <li>
                                        <div class="info_left">任务类型:</div>
                                        <div class="info_right">{{ info.typeName }}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">速度:</div>
                                        <div class="info_right">{{ info.speed || 0 }}km/h</div>
                                    </li>
                                    <li>
                                        <div class="info_left">{{ info.type == 1 ? '巡查人员' : '清障人员' }}:</div>
                                        <div class="info_right">{{ info.usrName }}</div>
                                    </li>
                                    <li>
                                        <div class="info_left">{{ info.type == 1 ? '巡查开始时间' : '清障开始时间' }}:</div>
                                        <div class="info_right">{{ info.startTime }}</div>
                                    </li>
                                </ul>
                            </div>

                            <div class="icon-list">
                                <div class="icon video" onClick="icon_click('video')"></div>
                                <div class="icon trajectory" onClick="icon_click('trajectory')"></div>
                            </div>

                        </div>
                    </bm-info-window>

                </baidu-map> -->
            </div>



            <div class="home home_right">
                <div class="right-top" v-loading="pbcLoading">
                    <HeaderTitle title="路产赔补偿" />
                    <div class="card_border">

                        <div class="pbc-top" id="kuang">
                            <div class="pbcTop_one">
                                <span class="pbcTop_span">事件总数(起)</span>
                                <p class="pbcTop_p" id="home_num_font" style="cursor: pointer;"
                                    @click="tableDialog('pbc_total')">{{ newPbcData.totalCnt | formatNum }}</p>
                                <!-- <div style="background-color: #FFF6F6;color: #FF2E2E;" class="pbcTop-div">同比：{{newPbcData.cntYoy}}% <i
                                    class="el-icon-top"></i></div> -->

                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data">
                                        {{ newPbcData.cntYoy }}%
                                    </span>
                                    <span class="up_arrow">

                                    </span>
                                </div> -->
                            </div>
                            <div class="pbcTop_one pbcTop_two">
                                <span class="pbcTop_span">应收总金额(元)</span>
                                <p class="pbcTop_p" id="home_num_font" style="cursor: pointer;"
                                    @click="tableDialog('pbc_ysje')">{{ newPbcData.receivableAmount | formatNum }}</p>
                                <!-- <div style="background-color: #F7FFF9;color: #1AB74A;" class="pbcTop-div">同比：93.21% <i
                                    class="el-icon-bottom"></i></div> -->

                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data roadTop_p2_tb_data2">
                                        {{ newPbcData.receivableAmountTB || 0 }}%
                                    </span>
                                    <span class="down_arrow">

                                    </span>
                                </div> -->
                            </div>
                            <div class="pbcTop_one pbcTop_three">
                                <span class="pbcTop_span">实收总金额(元)</span>
                                <p class="pbcTop_p" id="home_num_font" style="cursor: pointer;"
                                    @click="tableDialog('pbc_ssje')">{{ newPbcData.receivedAmount | formatNum }}</p>
                                <!-- <div style="background-color: #F7FFF9;color: #1AB74A;" class="pbcTop-div">同比：93.21% <i
                                    class="el-icon-bottom"></i></div> -->
                                <!-- <div class="roadTop_div">
                                    <span class="roadTop_p2_tb">
                                        同比：
                                    </span>
                                    <span class="roadTop_p2_tb_data roadTop_p2_tb_data2">
                                        {{ newPbcData.receivedAmountTB || 0 }}%
                                    </span>
                                    <span class="down_arrow">

                                    </span>
                                </div> -->
                            </div>
                        </div>
                        <!-- <div class="pbc-bottom">
                            <div class="pbc-echarts" id="pbc-echarts" style="width: 100%; height: 100%;"></div>

                        </div> -->
                        <!-- 新增办结率与赔付率 -->
                        <div class="new_pbc-div">
                            <div class="rate-div" id="kuang">
                                <div class="rate_title">
                                    <span class="rate_text">办结率</span>
                                    <div class="progress_div">
                                        <!-- <span id="home_num_font" class="progress_div_span">{{ newPbcData.completionRate
                                            }}</span>% -->
                                        <span id="home_num_font" class="progress_div_span">{{ newPbcData.completionRate
                                            }}</span>%
                                    </div>
                                </div>
                                <el-progress color="#43eeec" class="circle2"
                                    style="width: 80%;margin: 8px auto 0px auto;padding-bottom: 10px; "
                                    :percentage="newPbcData.completionRate ? newPbcData.completionRate * 1 : 0"
                                    :show-text=false></el-progress>
                                <!-- <div style="color: #FFF;font-size: 12px;display: flex;align-items: center;width: 80%;margin: 0px auto;padding-bottom: 10px;"
                                    v-hasRole="['ycxch']">
                                    <span>集团公司排名：</span>
                                    <div
                                        style="display: inline-block;width: 20px;height: 15px;background-color: #ECA641;text-align: center;    line-height: 15px;transform: skew(-25deg)">
                                        <span style="display: block; transform: skew(20deg);">01</span>
                                    </div>
                                </div> -->
                            </div>
                            <div class="rate-div" id="kuang">
                                <div class="rate_title">
                                    <span class="rate_text">赔付率</span>
                                    <div class="progress_div">
                                        <span id="home_num_font" class="progress_div_span">{{ newPbcData.claimRate
                                            }}</span>%
                                    </div>
                                </div>
                                <el-progress color="#f4c157" class="circle2"
                                    style="width: 80%;margin: 8px auto 0px auto;padding-bottom: 10px; "
                                    :percentage="newPbcData.claimRate ? newPbcData.claimRate * 1 : 0"
                                    :show-text=false></el-progress>
                                <!-- <div style="color: #FFF;font-size: 12px;display: flex;align-items: center;width: 80%;margin: 0px auto;padding-bottom: 10px;"
                                    v-hasRole="['ycxch']">
                                    <span>集团公司排名：</span>
                                    <div
                                        style="display: inline-block;width: 20px;height: 15px;background-color: #ECA641;text-align: center;    line-height: 15px;transform: skew(-25deg)">
                                        <span style="display: block; transform: skew(20deg);">01</span>
                                    </div>
                                </div> -->
                            </div>
                        </div>



                    </div>
                </div>
                <div class="right-middle" v-loading="pbcTableLoading">
                    <HeaderTitle title="路产赔补偿统计排行" />

                    <div style="width: 100%;height: 83%;display: flex;">
                        <div class="card_border" style="padding: 0 15px;">
                            <AnaysisTable :tableHeader="tableHeader" :tableData="tableData"
                                style="margin-top:10px;height:100%" />
                        </div>

                    </div>
                    <div class="pbc_Statistics">
                        <div class="statistics_num" :class="{ 'ispbcNum': isNum }" @click="changePbcTable('num')">
                            总次数
                        </div>
                        <div class="statistics_num statistics_money" :class="{ 'ispbcNum': !isNum }"
                            @click="changePbcTable()">
                            总金额</div>
                    </div>
                </div>
                <div class="right-bottom" v-loading="slsgLoading">
                    <HeaderTitle title="涉路施工" />
                    <div class="card_border">
                        <div class="road_construction">

                            <div class="pbc-top" id="kuang">
                                <div class="pbcTop_one">
                                    <span class="pbcTop_span">项目总数</span>
                                    <p class="pbcTop_p" id="home_num_font" style="cursor: pointer;"
                                        @click="tableDialog('slsg', '项目总数')">{{ slsgData.totalCnt | formatNum }}<span
                                            style="font-size: 14px;">起</span></p>

                                    <!-- <div class="roadTop_div">
                                        <span class="roadTop_p2_tb">
                                            同比：
                                        </span>
                                        <span class="roadTop_p2_tb_data">
                                            {{ slsgData.totalCntTB || 0 }}%
                                        </span>
                                        <span class="up_arrow">

                                        </span>
                                    </div> -->
                                </div>
                                <div class="pbcTop_one">
                                    <span class="pbcTop_span">办理中项目</span>
                                    <p class="pbcTop_p" id="home_num_font" style="cursor: pointer;"
                                        @click="tableDialog('slsg', '办理中项目')">{{ slsgData.processingCnt | formatNum }}
                                        <span style="font-size: 14px;">起</span>
                                    </p>

                                    <!-- <div class="roadTop_div">
                                        <span class="roadTop_p2_tb">
                                            同比：
                                        </span>
                                        <span class="roadTop_p2_tb_data">
                                            {{ slsgData.processingCntTB || 0 }}%
                                        </span>
                                        <span class="up_arrow">

                                        </span>
                                    </div> -->
                                </div>
                                <div class="pbcTop_one pbcTop_two">
                                    <span class="pbcTop_span">已办理项目</span>
                                    <p class="pbcTop_p" id="home_num_font" style="cursor: pointer;"
                                        @click="tableDialog('slsg', '已办理项目')">{{ slsgData.processedCnt | formatNum }}
                                        <span style="font-size: 14px;">起</span>
                                    </p>


                                    <!-- <div class="roadTop_div">
                                        <span class="roadTop_p2_tb">
                                            同比：
                                        </span>
                                        <span class="roadTop_p2_tb_data roadTop_p2_tb_data2">
                                            {{ slsgData.processedCntTB || 0 }}%
                                        </span>
                                        <span class="down_arrow">

                                        </span>
                                </div> -->
                                </div>
                                <div class="pbcTop_one pbcTop_three">
                                    <span class="pbcTop_span">赔(补)偿总收入</span>
                                    <p class="pbcTop_p" id="home_num_font" style="cursor: pointer;"
                                        @click="tableDialog('slsg', '赔(补)偿总收入')">{{ slsgData.totalAmt | formatNum }}
                                        <span style="font-size: 14px;">万元</span>
                                    </p>

                                    <!-- <div class="roadTop_div">
                                        <span class="roadTop_p2_tb">
                                            同比：
                                        </span>
                                        <span class="roadTop_p2_tb_data roadTop_p2_tb_data2">
                                            {{ slsgData.totalAmtTB || 0 }}%
                                        </span>
                                        <span class="down_arrow">

                                        </span>
                                    </div> -->
                                </div>
                            </div>

                            <div class="bottom_echart">
                                <div class="roadRight_echarts" id="roadRight_echarts">

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            <template v-if="isVideoPreview">
                <video-preview :show.sync="isVideoPreview" :videoMap='videoMap'></video-preview>
            </template>

            <!-- 发送弹窗 (废弃)-->
            <div class="send_Dialog">
                <el-dialog :modal="false" :modal-append-to-body="false" :show-close="false"
                    :visible.sync="sendDialogVisible" width="22%" :before-close="handleCloseSendDialogVisible">

                    <div class="el_body_content">

                        <div class="dialog_title">
                            <div class="left">
                                <img src="@/assets/images/v1.6_home/heard.png" alt=""
                                    style="width: 11px;height: 11px;margin-right: 5px;">
                                <span>车辆维护详情</span>
                            </div>
                            <div class="right">
                                <i style="cursor: pointer;" @click="sendDialogVisible = false"
                                    class="el-icon-close"></i>
                            </div>
                        </div>

                        <div class="item_list">
                            <div class="item_left">
                                车辆信息:
                            </div>
                            <div class="item_right">
                                {{ info.typeName }}-{{ info.vehcli }}
                            </div>
                        </div>

                        <div class="item_list">
                            <div class="item_left">
                                维护类型:
                            </div>
                            <div class="item_right">
                                <el-select v-model="maintenanceType" placeholder="请选择维护类型" clearable>
                                    <el-option v-for="dict in dict.type.vehicle_clean" :key="dict.value"
                                        :label="dict.label" :value="dict.label" />
                                </el-select>
                            </div>
                        </div>

                    </div>

                    <div slot="footer" class="dialog-footer">
                        <div class="black_btn dialog-footer_btn" @click="sendDialogVisible = false">
                            返 回
                        </div>
                        <div class="send_btn dialog-footer_btn" @click="sendVehicleMaintenanceRemind">发 送</div>
                    </div>
                </el-dialog>
            </div>

            <div class="table_dialog">
                <el-dialog :modal-append-to-body="false" :show-close="false" :visible.sync="tableDialogVisible"
                    :before-close="handleCloseTableDialogVisible">
                    <!-- 自定义title -->
                    <div slot="title" class="header-title">
                        <span class="title-text">{{ tableDialogTitle }} </span>
                        <div class="title_right">


                            <!-- <span v-if="['10分钟出发率', '40分钟到达率', '平均作业时间'].includes(tableDialogTitle)" @click="goAnalysis"
                                class="indicator_analysis">指标分析</span> -->

                            <span @click="handleCloseTableDialogVisible" class="title-close">x</span>
                        </div>
                    </div>

                    <div class="table_div">
                        <vxe-grid v-if="isTabel" border-color="red" border max-height="600" :loading="table.loading"
                            :columns="columns" :data="table.datas">
                        </vxe-grid>

                        <div v-else v-loading="table.loading" class="line_chart" id="line_chart"
                            style="width: 100%;height: 600px;">

                        </div>

                    </div>


                </el-dialog>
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
import pie3D from "./echartsComponents/pie3D.js";
import pie3DTwo from "./echartsComponents/pie3DTwo.js";
import pie3DThree from "./echartsComponents/pie3DThree.js";
import MyOverlay from '@/components/MyOverlay/index.vue'
import HomeCard from '@/components/HomeCard'
import ParamsCard from '@/components/ParamsCard';
import { getClaimTotalInfo } from '@/api/compensation/anaysis'
import * as echarts from 'echarts';
import HeaderTitle from '@/components/HeaderTitle/index2.vue'
import moment from "moment";
import { getDicts } from '@/api/system/dict/data'
import {
    getClaim,
    getCount,
    getInWorkVehicleList,
    getFindLatestGps,
    xcTotal,
    qzTotal,
    lpTotal,
    pbTotal,
    slTotal,
} from "@/api/home.js";
import { getUser } from '@/api/system/user.js'
import { getDeptList, getDeptListByUser, getDepartmentList2 } from '@/api/common.js'
import { getInfo, reqGetCount, clearRescuePosition, getAverageTime } from '@/api/clearanceRescue/index.js'
import { getStatTotalList, getStatCompanyByType } from '@/api/roadRelatedConstuction/index.js'
import { gettReportRoadInfo } from '@/api/roadSecurity/index.js'
const VideoPreview = () => import("@/components/VideoPreview/VideoPreview");
import AnaysisTable from '@/components/AnaysisTable/index2.vue'
// import chinaJSON from '@/utils/sx.json'
import { vehicleMaintenanceRemind } from "@/api/home";
import { getComplateRateTable } from '@/api/compensationStatistics'
import {getDetailByNum} from "@/api/propertyInfo"
import xc_car2 from '../assets/images/v1.6_home/xc_car2.png'
import qz_car2 from '../assets/images/v1.6_home/qz_car2.png'
import axios from 'axios';

import cityBoundaryData2 from '@/utils/map/cityBoundaryData.json'
import provinceBoundaryData from '@/utils/map/provinceBoundaryData.json'
import AMapLoader from "@amap/amap-jsapi-loader";
import Arrmap from './map'


export default {

    dicts: ['vehicle_clean'],
    components: { VideoPreview, MyOverlay, HomeCard, ParamsCard, HeaderTitle, AnaysisTable },
    watch: {
        paramsRadio(newValue, oldValue) {
            if (newValue != oldValue) {

                // 如果选的不是自定义就把开始时间和结束时间清空
                if (newValue != 'CUSTOM') {
                    this.paramsStartTime = ''
                    this.paramsEndTime = ''
                } else {
                    this.isSelectRadio = true
                    // 选的是自定义时间时 默认开始结束时间是当前时间
                    this.paramsStartTime = moment(new Date()).format("YYYY-MM-DD")
                    this.paramsEndTime = moment(new Date()).format("YYYY-MM-DD")
                }
                this.formInline.timeType = newValue
                this.filterQueryFn()
            }
        },

    },
    data() {
        return {
            droneChoice:'online',
            // 当前弹窗对象
            infoWindow: null,
            mapCenter: [112, 37.01610],//地图中心
            mapZoom: 7.3,
            events: {
                // init: this.mapInit
            },//地图事件
            map: null,//地图实例


            // 用来判断展示的是表格还是折线图
            isTabel: true,
            // 表格弹窗
            tableDialogVisible: false,
            tableDialogTitle: '',
            // 表格配置
            table: {
                loading: true,
                page: {
                    total: 0,
                    perfect: true,
                },
                datas: [],
            },
            columns: [],
            // 清障表格标题
            clearTableColumns: [{
                title: '清障救援情况',
                align: 'center',
                children: [
                    {
                        title: '公司名称',
                        field: 'companyName',
                        align: 'center'
                    },
                    {
                        title: '清障救援次数',
                        align: 'center',
                        children: [
                            {
                                title: '总次数',
                                field: 'totalCnt',
                                align: 'center'
                            },
                            {
                                title: '总清障次数',
                                align: 'center',
                                field: 'normalCnt'
                            },
                            {
                                title: '总空驶次数',
                                align: 'center',
                                field: 'abnormalCnt'
                            },
                        ]
                    },
                    {
                        title: '清障救援金额',
                        align: 'center',
                        children: [
                            {
                                title: '总金额',
                                align: 'center',
                                field: 'totalAmt'
                            },
                            {
                                title: '总清障金额',
                                align: 'center',
                                field: 'normalAmt'
                            },
                            {
                                title: '总空驶金额',
                                align: 'center',
                                field: 'abnormalAmt'
                            },
                        ]
                    },
                    {
                        title: '清障救援作业里程',
                        align: 'center',
                        children: [
                            {
                                title: '总里程',
                                align: 'center',
                                field: 'totalMile'
                            },
                            {
                                title: '总清障里程',
                                align: 'center',
                                field: 'normalMile'
                            },
                            {
                                title: '总空驶里程',
                                align: 'center',
                                field: 'abnormalMile'
                            },
                        ]
                    },
                ]
            }],

            // 涉路施工表格标题
            slsgTableColumns: [{
                title: '涉路施工项目情况',
                align: 'center',
                children: [
                    {
                        title: '公司名称',
                        field: 'companyName',
                        align: 'center'
                    },
                    {
                        title: '涉路施工项目(起)',
                        align: 'center',
                        children: [
                            {
                                title: '项目总数',
                                field: 'totalCnt',
                                align: 'center'
                            },
                            {
                                title: '已办理项目',
                                align: 'center',
                                field: 'completedCnt'
                            },
                            {
                                title: '办理中项目',
                                align: 'center',
                                field: 'inProgressCnt'
                            },
                        ]
                    },
                    {
                        title: '涉路施工项目赔(补)偿收入(万元)',
                        align: 'center',
                        children: [
                            {
                                title: '总收入',
                                align: 'center',
                                field: 'totalAmt'
                            },
                            {
                                title: '已办理项目收入',
                                align: 'center',
                                field: 'completedAmt'
                            },
                            {
                                title: '办理中项目收入',
                                align: 'center',
                                field: 'inProgressAmt'
                            },
                        ]
                    },

                ]
            }],

            // 时间筛选
            paramsRadio: 'MONTH',
            paramsStartTime: '',
            paramsEndTime: '',
            // 是否是通过多选框选择的时间
            isSelectRadio: false,

            // 联级选择框
            cascaderKey: 0,
            // 公司数据
            DWList: [],
            maintenanceType: undefined,
            sendDialogVisible: false,
            isPower: false,
            formInline: {
                companyType: '',//公司类型id
                timeType: 'MONTH',
                ancestors: '', //公司id
                orgId: '', //中队id
            },
            //公司类型数据 
            companyTypeList: null,
            // 部门列表
            depList: [],
            // 查询参数
            params: {},
            clearLoading: false,
            roadLoading: false,
            slsgLoading: false,
            pbcLoading: false,
            pbcTableLoading: false,
            // 赔补偿统计是否是总次数
            isNum: true,
            // 赔补偿统计表头
            tableHeader: ['排名', '公司', '总次数(次)'],
            // 赔补偿统计数据
            tableData: [],
            // 清障车辆数量
            clearNum: 0,
            // 路网车辆数量
            roadNum: 0,
            // 无人机数量
            droneNum:0,
            info: {},
            isVideoPreview: false,
            timer: null,
            positionx: {},
            videoMap: {
                // devicePlatform:3,
                // vehcli:'晋ADC9778',
                // title:'测试',
                // typeName:'路网'
            },
            show: false,
            pList: [],
            PLtotalList:[], //总的车标数据
            markers:[],//总的车标点数据
            defaultChoice:'total',//默认选择全部数据
            qzinfo: {},
            // 清障数据
            qzData: {},
            // 路网数据
            roadData: {},
            // 赔补偿数据
            newPbcData: {},
            // 赔补偿列表数据
            newPbcTableData: {},
            pbcData: {},
            // 涉路施工数据
            slsgData: {},
            latArr: [],
            roadEcharts: null,
            qzjyEcharts: null,
            slsgEcharts: null,
            slsgLeftEcharts: null,
            pbcEcharts: null,
            // 筛选类型
            // timeType: ''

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
        if (localStorage.getItem('passwordNotModified')) {
            this.$message.warning('已三个月未修改密码，请重新修改密码！')
            this.$router.replace({ path: "/setpassword" });
            return
        }
    },
    mounted() {

        // const userPromises = '5655,5661'.split(',').map(async (t) => {
        //     return await getUser(t);
        // });
        // let patrolUserNameList = "测试大队人员,TIMS".split(',') || []
        // let arrStr = []
        // Promise.all(userPromises)
        //     .then((results) => {
        //         // 所有请求完成后处理结果
        //         // 在这里执行后续操作
        //         results.map(item => {
        //             patrolUserNameList.map(t => {
        //                 if (item.data.nickName == t) {
        //                     console.log(item);
        //                     let str = t + (item.data.phonenumber ? `-${item.data.phonenumber}` : '')
        //                     arrStr.push(str)
        //                 }

        //             })
        //         })
        //         // info.usrName = arrStr

        //     }).then(res => {
        //         console.log(arrStr);

        //     })
        //     .catch((error) => {
        //         console.error('请求失败:', error);
        //     });



        if (this.$store.getters.roles.includes("ycxch")) {
            // 运城现场会账号就需要改成运城(永济市)中心点
            this.mapCenter = [111.009, 35.103]
            this.mapZoom = 8.8
        }

        // 地图弹窗窗口的图标点击事件
        window.icon_click = function (type) {
            // console.log(type);
            switch (type) {

                case 'close':
                    // 去掉车标的高亮类
                    let amap_icon_list = document.querySelectorAll('.amap-icon')
                    amap_icon_list.forEach(t => {
                        t.className = 'amap-icon'
                    })
                    this.infoWindow && this.infoWindow.close();
                    break;
                case 'video':
                    
                    this.handleSP(this.info)

                    break;

                case 'trajectory':
                    this.toLaneRouteMap(this.info)

                    break;
                case 'send':
                    this.sendDialogVisible = true
                    // console.log(this.sendDialogVisible);
                    break;
                default:
                    break;
            }
            // this.handleSP(data)
        }.bind(this)
        this.filterQueryFn()
        // 获取公司类型
        this.getDptData()
        this.webSocketFn()


        this.setMapMode()

        // let flag = [100, 101, 102, 103].indexOf(this.$store.getters.userInfo.dept.type)
        // if (flag == -1) {
        //     this.isPower = true
        //     return
        // }
        getDeptListByUser().then(
            res => {
                this.companyList = res.data
            }
        )
    },
    destroyed() {
        clearInterval(this.timer)
    },
    methods: {
        // 修改无人机筛选数据
        changeDrone(e){
            this.droneChoice = e
        },
        // 根据账号显示不同地图模块
        setMapMode() {
            // 是admin才可以选公司

            let isJt = false
                        // 判断是否是集团账号
            // let isJt = this.$store.getters.userInfo.roleKey.split(',').includes('jtld') || this.$store.getters.userInfo.roleKey.split(',').includes('jyxjtld')
            this.$store.getters.userInfo.roles.map(t=>{
                if (['jtld','jyxjtld'].includes(t.roleKey)) {
                    isJt = true
                }
            })

            if (this.$store.getters.userInfo.admin || isJt) {
                this.isPower = true
                getDepartmentList2({ ancestors: 100 }).then(res => {
                    this.cascaderKey = 0
                    this.DWList = res.data
                })
                this.mapOnload(null)
            } else {
                // 公司账号直接显示本公司的地图
                this.changeComapny(this.$store.getters.userInfo.companyId)
            }

        },

        //清除地图的公司选择
        // clearCompany() {
        //     this.mapOnload(null)
        // },
        changeComapny(e) {
            let obj = Arrmap.find(i => i.id == e)
            if (!obj) {
                this.mapOnload(null)
            } else {
                this.mapOnload({
                    center: obj.center,
                    zoom: 8,
                    citys: obj.city,
                    id: obj.id
                })
            }
        },
        //地图的onload方法
        mapOnload(mapObj) {
            this.$nextTick(() => {
                window._AMapSecurityConfig = {
                    securityJsCode: "fee57a77a479d5aad9326f2526991646",
                };
                AMapLoader.load({
                    key: "e6ccaaf7bdcc8d83bb1dbb5f20bc0309", //申请好的 Web 端开发者 Key，首次调用 load 时必填
                    version: "1.4.15", //指定要加载的 JS API 的版本，缺省时默认为 1.4.15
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
        // 跳转清障日报
        goAnalysis() {
            this.$router.push({
                path: 'clearanceRescue/query',
                query: {
                    tabName: 'qzrb'
                }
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
                zoom: obj ? obj.zoom : 7.4,
                zooms: [7, 10], // 设置最小缩放级别和最大缩放级别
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
                AMap.event.addListener(this.map, 'complete', function () {
                }.bind(this));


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


        // 点击数字打开弹窗
        async tableDialog(type, title = '') {
            if (!['xc', 'pbc_total'].includes(type)) {
                this.tableDialogVisible = true
                this.table.loading = true
            }

            this.tableDialogTitle = title

            let propsObj = {}
            // 当时间类型为自定义时需要处理开始和结束时间
            if (this.paramsRadio == 'CUSTOM') {
                // 有些接口开始时间字段是 startTime 有些是beginTime
                propsObj.beginTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                propsObj.endTime = this.paramsEndTime ? moment(this.paramsEndTime).format("YYYY-MM-DD") + ' 23:59:59' : undefined
                propsObj.startTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
            }
            propsObj = { ...this.formInline, ...propsObj }

            switch (type) {
                case 'xc':
                    this.$router.push({
                        path: 'roadSecurity/analysis',
                    })
                    break;
                case 'qz':
                    this.isTabel = true
                    this.columns = this.clearTableColumns
                    clearRescuePosition({ ...propsObj }).then(res => {
                        this.table.datas = res.data
                    })
                    break;

                case 'qz_pjzy':
                case 'qz_cfl':
                case 'qz_ddl':
                    this.isTabel = false
                    propsObj = {
                        ...propsObj,
                        isAvgOperationTime: type == 'qz_pjzy' ? true : undefined,
                        isDepartureRate: type == 'qz_cfl' ? true : undefined,
                        isArrivalRate: type == 'qz_ddl' ? true : undefined,
                    }
                    const res = await getAverageTime(propsObj)
                    let arrx = []
                    let arry = []


                    res.data.map((item) => {
                        arrx.push(item.name)
                        arry.push(item.data)
                    })



                    this.setDialogOption(arrx, arry)


                    break;

                // 赔补偿总金额
                case 'pbc_total':

                    this.$router.push({ path: `/compensationManagement/list`, query: { ...propsObj, anaysis: 1, status: '4' } })

                    break;
                // 赔补偿应收金额 , 实收金额
                case 'pbc_ysje':
                case 'pbc_ssje':
                    this.isTabel = true
                    this.columns = [
                        {
                            title: "路产赔补偿情况",
                            align: "center",
                            children: [
                                {
                                    title: "公司名称",
                                    align: "center",
                                    field: 'companyDesc'
                                },
                                {
                                    title: "路产赔补偿事件(起)",
                                    align: "center",
                                    field: 'thisClaimCnt'
                                },
                                {
                                    title: "已办结事件(起)",
                                    align: "center",
                                    field: 'thisHandleCnt'
                                },
                                {
                                    title: "办结率",
                                    align: "center",
                                    field: 'thisHandleRate'
                                },
                                {
                                    title: "应收金额(元)",
                                    align: "center",
                                    field: 'thisTotalAmount'
                                },
                                {
                                    title: "已收金额(元)",
                                    align: "center",
                                    field: 'thisReceivedAmount'
                                },
                                {
                                    title: "未收金额(元)",
                                    align: "center",
                                    field: 'thisUnReceivedAmount'
                                },
                                {
                                    title: "赔付率",
                                    align: "center",
                                    field: 'thisRate'
                                },
                            ]
                        },
                    ]
                    getComplateRateTable({ ...propsObj, startTime: propsObj.timeType == 'CUSTOM' ? propsObj.startTime + ' 00:00:00' : propsObj.startTime }).then(res => {
                        this.table.datas = res.data
                    })
                    break;

                case 'slsg':
                    this.isTabel = true
                    this.columns = this.slsgTableColumns
                    getStatTotalList({ ...propsObj }).then(res => {
                        this.table.datas = res.data
                    })
                    break;

                default:
                    break;
            }


            this.table.loading = false
        },

        changeTime() {

            if (this.paramsStartTime && this.paramsEndTime) {
                this.filterQueryFn()
            }
        },

        // 发送维护类型
        sendVehicleMaintenanceRemind() {
            let user = this.$store.getters.userInfo
            // console.log(user);

            if (!this.maintenanceType) {
                this.$message.warning('请选择维护类型')
                return
            }

            let param = {
                licensePlate: this.info.vehcli,
                id: this.info.id,
                vehicleType: this.info.type == 1 ? 'XC' : 'QZ',
                userIds: String(user.userId),
                userNames: String(user.userName),
                project: this.maintenanceType
            }
            vehicleMaintenanceRemind(param).then(res => {
                if (res.code == 200) {
                    // this.$message.success(res.msg)
                    this.$message.success('发送成功')
                    this.maintenanceType = ''
                    this.sendDialogVisible = false
                }
                // }else if (res.code==500) {
                //     this.$message.error(res.msg)
                // }
            })
        },

        // 级联选择器
        handleChange(id) {

            if (!id) {
                this.formInline.ancestors = ''

            }

            this.filterQueryFn()

            if (this.$refs.cascader) {
                this.$refs.cascader.dropDownVisible = false
            }


        },

        webSocketFn() {

            // 不能用window.webSocket 去判断是否有多个  因为是异步的  如果另一个在连接中 也会走下面的连接websocket
            // if (!window.webSocket) {

            if (!window.isInitWebSocket) {//判断是否已经初始化了
                window.isInitWebSocket = true
                this.$initWebSocket()
            } else {
                window.isInitWebSocket = undefined
            }
            // }


        },

        handleCloseTableDialogVisible() {
            // 表格弹窗关闭
            this.tableDialogVisible = false
        },

        handleCloseSendDialogVisible() {
            // 发送弹窗关闭
            this.sendDialogVisible = false
        },


        // 选择地图图标各项数据
        choiceNum(e){
            switch (e) {
                case 'total':
                    this.defaultChoice = 'total'
                    this.PLtotalList = this.pList
                    break;
                case 'drone':
                    this.defaultChoice = 'drone'
                    this.PLtotalList = this.pList.filter(i =>i.type == 3)
                    break;
                case 'xc':
                    this.defaultChoice = 'xc'
                    this.PLtotalList = this.pList.filter(i =>i.type == 1)
                    break;
                case 'qz':
                    this.defaultChoice = 'qz'
                    this.PLtotalList = this.pList.filter(i =>i.type == 2)
                    break;
                default:
                    break;
            }
                this.markers.forEach(function(marker) {
                        marker.setMap(null);
                    });
                    console.log(this.PLtotalList,'@@@');
                    this.drowPoint(this.PLtotalList)
        },
        //画地图坐标点
        drowPoint(arr){
            console.log(arr);
               arr.map((e,index) => {
                if (e.type == 1) {
                    e.imgUrl = require('@/assets/images/v1.6_home/xc_car2.png');
                }
                if (e.type == 2) {
                    e.imgUrl = require('@/assets/images/v1.6_home/qz_car2.png');
                }
                if (e.type == 3 && e.onlineStatus ==0) {
                    e.imgUrl = require('@/assets/images/v1.6_home/离线.png');
                }
                if (e.type == 3 && e.onlineStatus ==1) {
                    e.imgUrl = require('@/assets/images/v1.6_home/在线.png');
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
                        zIndex:170+index,
                        visible: true  // 确保标记默认可见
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
                    this.markers.push(marker)
                }
                

            })
            // this.markers.map((item)=>{
            //     item.setMap(this.map)
            // })
        },



        async getDptData() {
            const res = await getDeptList({ parentId: 100, status: 0 })
            this.companyTypeList = res.data
        },
        // 赔补偿表格改变
        changePbcTable(e) {
            if (e == 'num') {
                this.isNum = true
                this.tableHeader = ['排名', '公司', '总次数(次)']
                this.getPbcTableData(this.params)
            } else {
                this.isNum = false
                this.tableHeader = ['排名', '公司', '总金额(元)']
                this.getPbcTableData(this.params, 'money')
            }
        },
        // 清障救援数据和事故类型饼图
        async getClearPie(data = {}) {
            this.clearLoading = true
            const res = await qzTotal(data)
            this.qzData = res.data
            // res.data.typeList = [
            //     {
            //         "name": "故障",
            //         "data": 705,
            //         "ext1": "66.83",
            //         "ext2": null,
            //         "orderNum": null
            //     },
            //     {
            //         "name": "事故",
            //         "data": 289,
            //         "ext1": "27.39",
            //         "ext2": null,
            //         "orderNum": null
            //     },
            //     {
            //         "name": "未选择类型",
            //         "data": 52,
            //         "ext1": "4.93",
            //         "ext2": null,
            //         "orderNum": null
            //     },
            //     {
            //         "name": "其它",
            //         "data": 9,
            //         "ext1": "0.85",
            //         "ext2": null,
            //         "orderNum": null
            //     }
            // ]
            let pieData = res.data.typeList.map((item) => {
                item.value = item.data
                return item
            })
            echarts.init(document.getElementById('bottom-echarts')).off('click')
            // console.log(pieData);
            pie3DThree.init(document.getElementById('bottom-echarts'))
            pie3DThree.show(pieData)
            // 给echart图绑点击事件
            echarts.init(document.getElementById('bottom-echarts')).on('click', (data) => {

                // console.log(data);
                // 不是点击事件就不执行
                // if (data.event.type != "click") {
                //     return
                // }

                let obj = pieData.find(t => t.name == data.seriesName)
                if (obj) {
                    // 获取清障救援类型字典数据
                    getDicts('qzjy_qzlx').then(res => {

                        let arr = res.data.filter(t => t.dictLabel == obj.name)
                        let propsObj = {}
                        // 当时间类型为自定义时需要处理开始和结束时间
                        if (this.paramsRadio == 'CUSTOM') {
                            // 有些接口开始时间字段是 startTime 有些是beginTime
                            propsObj.beginTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                            propsObj.endTime = this.paramsEndTime ? moment(this.paramsEndTime).format("YYYY-MM-DD") + ' 23:59:59' : undefined
                            propsObj.startTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                        }
                        propsObj = { ...this.formInline, ...propsObj }

                        if (arr.length == 0) {
                            this.$router.push({ path: `/clearanceRescue/query`, query: { ...propsObj, qzlxType: 0, anaysis: 1, status: '6' } })
                        } else {
                            this.$router.push({ path: `/clearanceRescue/query`, query: { ...propsObj, qzlxType: arr[0].dictValue, anaysis: 1, status: '6' } })
                        }


                    })



                }
            })

            this.clearLoading = false
        },
        // 路网巡查数据和饼图
        async getRoadPie(data = {}) {
            this.roadLoading = true
            const res = await xcTotal(data)
            this.roadData = res.data
            let pie3DData = [
                {
                    name: '未发现问题巡查次数',
                    value: this.roadData.normalCnt,
                    itemStyle: {
                        opacity: 1,
                        color: '#00B9FF'
                    }
                },
                {
                    name: '发现问题巡查次数',
                    value: this.roadData.abnormalCnt,
                    itemStyle: {
                        opacity: 1,
                        color: '#fc0'
                    }
                },
            ]
            pie3D.init(document.getElementById('road-middle'))
            pie3D.show(pie3DData)

            // // 给echart图绑点击事件
            echarts.init(document.getElementById('road-middle')).on('click', (data) => {

                // 不是点击事件就不执行
                if (data.event.type != "click") {
                    return
                }

                // console.log(data);
                if (data.name == '未发现问题巡查次数' || data.name == '发现问题巡查次数') {

                    let propsObj = {}
                    // 当时间类型为自定义时需要处理开始和结束时间
                    if (this.paramsRadio == 'CUSTOM') {
                        // 有些接口开始时间字段是 startTime 有些是beginTime
                        propsObj.beginTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                        propsObj.endTime = this.paramsEndTime ? moment(this.paramsEndTime).format("YYYY-MM-DD") + ' 23:59:59' : undefined
                        propsObj.startTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                    }
                    propsObj = { ...this.formInline, ...propsObj }

                    this.$router.push({
                        path: '/roadSecurity/roadSecurityQuery',
                        query: {
                            ...propsObj,
                            anaysis: 1,
                            hasAbnormal: data.name == '未发现问题巡查次数' ? 0 : 1
                        }
                    })

                }
            })


            this.roadLoading = false
        },

        // 处理赔补偿echart图
        pbcEchartsInit(data) {

            let chartData = [], lengData = [], colorList = ['#D56383', '#00FF95', '#FFE900', '#F5B157', '#1DA7FF', '#2967EA'];
            let totleText = 0
            for (let i = 0; i < data.length; i++) {
                chartData.push({
                    value: data[i].value,
                    name: data[i].name,
                    percent: data[i].ratio,
                    color: colorList[i]
                })
                lengData.push({
                    value: data[i].value,
                    name: data[i].name,
                    percent: data[i].ratio,
                    color: colorList[i]
                })

                totleText += data[i].value
            }
            let a = chartData.map(t => {
                t.value = parseInt(t.value)
                return t
            })
            const sum = a.reduce((per, cur) => per + cur.value, 0);
            const gap = (1 * sum) / 100;
            const pieData1 = [];
            const gapData = {
                name: "",
                value: gap,
                itemStyle: {
                    color: "transparent",
                },
            };
            let total = 0;
            chartData.forEach((item) => {
                total += parseInt(item.value);
            });
            for (let i = 0; i < chartData.length; i++) {
                // 第一圈数据
                pieData1.push({
                    ...chartData[i],
                });
                pieData1.push(gapData);
            }
            let option = {
                // backgroundColor: '#031a40',
                tooltip: {
                    confine: true,
                    textStyle: {
                        fontSize: 10 // 字体大小
                    },
                },
                title: {   //圆环中间内容
                    text: ['{a|' + totleText + '}'].join('\n'),
                    subtext: ['{a|总数}'].join('\n'),
                    itemGap: 2,
                    left: "19%",
                    top: "34%",
                    textAlign: 'center',
                    textStyle: {
                        color: "#fff",
                        fontSize: 14,
                        fontWeight: '600',
                        rich: {
                            a: {
                                // 上右下左
                                padding: [0, 0, 0, 0]
                            }
                        }
                    },
                    subtextStyle: {
                        fontSize: 10,
                        // fontWeight: '400',
                        // align: "center",
                        // color: '#9eb5d7',
                        rich: {
                            a: {
                                // 上右下左
                                padding: [0, 0, 0, 0]
                            }
                        }
                    },
                },
                color: ['#D56383', '#00FF95', '#FFE900', '#F5B157', '#1DA7FF', '#2967EA'],
                legend: {
                    formatter: function (name) {
                        let str = name
                        lengData.map(t => {
                            if (t.name == name) {
                                str = t.name + ' ' + t.value + '次(' + t.percent + ')'
                            }
                        })

                        return str
                    },
                    top: 40,
                    left: 200,
                    orient: "vertical", //改变排列方式
                    icon: "circle", //改变legend小图标形状
                    itemGap: 10, // 设置legend的间距
                    itemWidth: 8, // 设置宽度
                    itemHeight: 15, // 设置高度
                    textStyle: {
                        fontSize: 12,
                        color: "#fff",
                    },
                    itemStyle: {
                        borderColor: "transparent",
                    },
                    data: lengData,
                },
                series: [
                    {
                        name: '',
                        avoidLabelOverlap: true,//防止标签重叠
                        type: 'pie',
                        radius: ['90%', '70%'], //大小
                        center: ['20%', '50%'], //位置
                        hoverAnimation: true,
                        labelLine: {
                            show: false,
                            lineStyle: {
                                width: 3,
                            },
                            normal: {
                                length: 30, // 指示线长度
                                length2: 80
                            },
                        },
                        data: pieData1,
                        label: {
                            show: false,
                            formatter: function (params) { },
                            textStyle: {
                                fontSize: '18',
                                fontWeight: 'bold',
                                color: '#fff'
                            },
                            rich: {
                                color0: {
                                    color: '#D56383',
                                },
                                color1: {
                                    color: '#00FF95',
                                },
                                color3: {
                                    color: '#FFE900',
                                },
                                color2: {
                                    color: '#F5B157',
                                },
                                color4: {
                                    color: '#1DA7FF',
                                },
                                color5: {
                                    color: '#2967EA'
                                }
                            },
                        },
                        emphasis: {
                            show: false,
                        },
                    },
                    {
                        type: 'gauge',
                        zlevel: 2,
                        // 指针条数
                        splitNumber: 80,
                        radius: '90%',
                        center: ['20%', '50%'],
                        startAngle: 100,
                        endAngle: -269.9999,
                        axisLine: {
                            show: false,
                        },
                        axisTick: {
                            show: false,
                        },
                        axisLabel: {
                            show: false,
                        },
                        splitLine: {
                            show: true,
                            // 长度
                            length: 2,
                            lineStyle: {
                                // 宽度
                                width: 1.5,
                                color: '#017383',
                            },
                        },
                        pointer: {
                            show: 0,
                        },
                        detail: {
                            show: 0,
                        },
                    },
                ]
            };

            return option
        },
        // 路产赔补偿数据
        async getPbcData(data = {}) {
            this.pbcLoading = true
            const res = await lpTotal(data)
            let pieData = res.data.typeRatioList
            if (pieData.length > 0) {
                pieData.forEach((item) => {
                    item.value = item.data
                })
            }
            this.newPbcData = res.data
            this.pbcLoading = false
            return
            pie3DTwo.init(document.getElementById('pbc-echarts'))
            pie3DTwo.show(pieData)
            // this.pbcEcharts = echarts.init(document.getElementById('pbc-echarts'));
            // this.pbcEcharts.setOption(this.pbcEchartsInit(pieData))

            // // 给echart图绑点击事件
            echarts.init(document.getElementById('pbc-echarts')).on('click', (data) => {

                // 不是点击事件就不执行
                if (data.event.type != "click") {
                    return
                }

                let obj = pieData.find(t => t.name == data.seriesName)
                if (obj) {
                    // 获取清障救援类型字典数据
                    getDicts('accident_type').then(res => {

                        let arr = res.data.filter(t => t.dictLabel == obj.name)
                        let propsObj = {}
                        // 当时间类型为自定义时需要处理开始和结束时间
                        if (this.paramsRadio == 'CUSTOM') {
                            // 有些接口开始时间字段是 startTime 有些是beginTime
                            propsObj.beginTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                            propsObj.endTime = this.paramsEndTime ? moment(this.paramsEndTime).format("YYYY-MM-DD") + ' 23:59:59' : undefined
                            propsObj.startTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") : undefined
                        }
                        propsObj = { ...this.formInline, ...propsObj }
                        this.$router.push({ path: `/compensationManagement/list`, query: { ...propsObj, accidentType: arr[0].dictValue, anaysis: 1, status: '4' } })



                    })



                }

                console.log(data);
            })

            this.pbcLoading = false
        },


        // 赔补偿列表数据
        async getPbcTableData(data = {}, type) {
            this.pbcTableLoading = true
            if (type == 'money') {
                const res = await pbTotal({ ...data, orderByColumn: 'totalMoney' })
                if (res.data.length > 0) {
                    res.data.forEach((item) => {
                        item.name = item.orgName
                        item.value = item.totalMoney
                    })
                    this.tableData = res.data
                }
            } else {
                const res = await pbTotal({ ...data, orderByColumn: 'totalNumber' })
                if (res.data.length > 0) {
                    res.data.forEach((item) => {
                        item.name = item.orgName
                        item.value = item.totalNumber
                    })
                    this.tableData = res.data
                }
            }
            this.pbcTableLoading = false
        },
        // 涉路施工数据和饼图
        async getRoadconstructionPie(data = {}) {
            this.slsgLoading = true
            const res = await slTotal(data)
            this.slsgData = res.data

            let pieData = [
                {
                    value: this.slsgData.processedCnt,
                    name: '已办理',

                },
                {
                    value: this.slsgData.processingCnt,
                    name: '办理中',

                },
            ]
            let pieleftData = res.data.typeList
            let xData = [], yData1 = [], yData2 = []

            if (pieleftData && pieleftData.length > 0) {
                pieleftData.forEach((item) => {
                    item.value = item.data
                    xData.push(item.name)
                    // 已办理
                    yData1.push(item.data)
                    // 办理中
                    yData2.push(item.ext1)
                })
            }

            this.slsgEcharts = echarts.init(document.getElementById('roadRight_echarts'));
            this.slsgEcharts.setOption({
                // backgroundColor: '#011c40',
                title: {
                    textStyle: {
                        color: '#222'
                    }
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        // 坐标轴指示器，坐标轴触发有效
                        type: 'line' // 默认为直线，可选为：'line' | 'shadow'
                    },
                    formatter: function (params) {
                        // console.log(params);
                        let htmlStr = `<div style="background-color:#000;color:#fff;"><p>已办理: ${params[1].data}</p><p>办理中: ${params[0].data}</p></div>`

                        return htmlStr
                    },
                    backgroundColor: "#000",
                    borderColor: 'rgba(255,255,255,0)'
                    // formatter: '{a}<br />{c}'
                },

                color: [
                    '#FA6400',
                    '#F7CD00',
                    '#00CDFF',
                    '#C4A6FB',
                    '#48F1EE',
                    '#1CA5A8'
                ],
                legend: {
                    show: true,
                    top: '12%',
                    left: '38%',
                    icon: 'rect',
                    itemWidth: 25, // 图例标记的图形宽度。
                    itemHeight: 10, //  图例标记的图形高度。
                    textStyle: {
                        color: '#b9c6db',
                        fontSize: 14,
                        padding: [0, 8, 0, 8]
                    }
                },
                grid: {
                    left: '7%',
                    right: '5%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: [
                    {
                        type: 'category',
                        name: '',
                        axisLine: {
                            // 坐标轴轴线相关设置。数学上的x轴
                            show: true,
                            lineStyle: {
                                color: '#188994'
                            }
                        },
                        axisLabel: {
                            // 坐标轴刻度标签的相关设置
                            margin: 12,
                            interval: 0,
                            textStyle: {
                                color: '#b9c6db',
                                fontSize: 14
                            }
                        },
                        axisTick: {
                            show: false
                        },
                        data: xData
                    }
                ],
                yAxis: [
                    {
                        minInterval: 1,
                        type: 'value',
                        name: '数量(起)',

                        textStyle: {
                            color: '#fff',
                            fontSize: 14
                        },
                        splitLine: {
                            show: true,
                            lineStyle: {
                                color: 'rgba(203, 216, 237,.1)',
                                type: 'dashed'
                            }
                        },
                        axisLine: {
                            // 坐标轴轴线相关设置。数学上的y轴
                            show: false,
                            lineStyle: {
                                color: '#fff'
                            }
                        },
                        axisLabel: {
                            // formatter: function (value) {
                            //     let remainder = value % 2;
                            //     if (remainder == 0) {
                            //         return value;
                            //     }
                            //     else {
                            //         return "";
                            //     }
                            // },
                            show: true,
                            textStyle: {
                                color: '#b9c6db',
                                fontSize: 14,

                            }
                        },
                        axisTick: {
                            show: false
                        }
                    }
                ],
                series: [
                    {
                        name: '办理中',
                        type: 'bar',
                        stack: 'machine',
                        barWidth: 20,
                        label: {
                            show: false
                        },
                        itemStyle: {
                            color: {
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                type: 'linear',
                                global: false,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: 'rgba(223, 162, 77, 1)',
                                    },
                                    {
                                        offset: 1,
                                        color: 'rgba(223, 162, 77, 0.4)',
                                    },
                                ],
                            },
                        },
                        data: yData2
                    },
                    {
                        name: '已办理',
                        type: 'bar',
                        label: {
                            show: false
                        },
                        stack: 'machine',
                        itemStyle: {
                            color: {
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                type: 'linear',
                                global: false,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: 'rgba(74, 242, 237, 1)',
                                    },
                                    {
                                        offset: 1,
                                        color: 'rgba(74, 242, 237, 0.4)',
                                    },
                                ],
                            },
                        },
                        data: yData1
                    },

                ]


            })

            echarts.init(document.getElementById('roadRight_echarts')).off('click')

            // // 给echart图绑点击事件
            echarts.init(document.getElementById('roadRight_echarts')).on('click', (data) => {

                // 不是点击事件就不执行
                if (data.event.type != "click") {
                    return
                }
                let obj = pieleftData.find(t => t.name == data.name)
                if (obj) {
                    // 获取清障救援类型字典数据
                    getDicts('road_construct_type').then(res => {

                        let arr = res.data.filter(t => t.dictLabel == obj.name)
                        let propsObj = {}
                        // 当时间类型为自定义时需要处理开始和结束时间
                        if (this.paramsRadio == 'CUSTOM') {
                            // 有些接口开始时间字段是 startTime 有些是beginTime
                            propsObj.beginTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                            propsObj.endTime = this.paramsEndTime ? moment(this.paramsEndTime).format("YYYY-MM-DD") + ' 23:59:59' : undefined
                            propsObj.startTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                        }
                        propsObj = { ...this.formInline, ...propsObj }

                        this.isTabel = true
                        this.columns = [{
                            title: obj.name + '类型-涉路施工项目情况',
                            align: 'center',
                            children: [
                                {
                                    title: '公司名称',
                                    field: 'companyName',
                                    align: 'center'
                                },
                                {
                                    title: '办理中项目(起)',
                                    align: 'center',
                                    field: 'inProgressCnt',
                                },
                                {
                                    title: '已办理项目(起)',
                                    align: 'center',
                                    field: 'completedCnt',
                                },
                                {
                                    title: '项目总数',
                                    align: 'center',
                                    field: 'totalCnt',
                                },

                            ]
                        }]
                        this.tableDialogVisible = true
                        this.table.loading = true
                        getStatCompanyByType({ ...propsObj, type: arr[0].dictValue }).then(res => {
                            this.table.datas = res.data
                        })
                        this.table.loading = false


                    })



                }

            })

            this.slsgLoading = false
        },
        // 条件筛选查询
        filterQueryFn() {
            let propsObj = {}
            if (this.paramsRadio == 'CUSTOM') {
                // 有些接口开始时间字段是 startTime 有些是beginTime
                propsObj.beginTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined
                propsObj.endTime = this.paramsEndTime ? moment(this.paramsEndTime).format("YYYY-MM-DD") + ' 23:59:59' : undefined
                propsObj.startTime = this.paramsStartTime ? moment(this.paramsStartTime).format("YYYY-MM-DD") + ' 00:00:00' : undefined


            }
            // propsObj.companyType = this.formInline.companyType == 102 ? 2 : this.formInline.companyType == 101 ? 1 : '';
            propsObj = { ...this.formInline, ...propsObj }
            this.params = propsObj
            // this.getData(propsObj);
            // this.getCountData(propsObj);
            this.getRoadPie(propsObj)
            this.getClearPie(propsObj)
            this.getRoadconstructionPie(propsObj)
            this.getPbcData(propsObj)
            this.getPbcTableData(propsObj)
        },
        // 公司类型选择方法
        async selectOrgType(v) {
            this.formInline.ancestors = null
            const { data } = await getDeptList({ ancestors: v, status: 0, type: 1 });
            this.depList = data;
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

            const res = await getInWorkVehicleList(obj)




            // 没经纬度的过滤
            res.data = res.data.filter(t => t.inWorkVehicleList && t.inWorkVehicleList[0] && t.inWorkVehicleList[0].latitude && t.inWorkVehicleList[0].longitude)

            // 清障车牌 如果一辆车执行多个工单时 坐标会相同 但地图上只会显示一个图标 会导致数量对不上 需要去重
            let clearVehicleNum = []
            let roadVehicleNum = []
            let droneVehicleNum = []
            this.droneNum = 0
            this.clearNum = 0
            this.roadNum = 0
            let arr = []
            res.data.map(e => {
                if (e.type == '1' && roadVehicleNum.indexOf(e.vehicleNum) == -1) {
                    roadVehicleNum.push(e.vehicleNum)
                    this.roadNum++
                } else if (e.type == '2' && clearVehicleNum.indexOf(e.vehicleNum) == -1) {
                    clearVehicleNum.push(e.vehicleNum)
                    this.clearNum++
                }
                else if (e.type == '3' && droneVehicleNum.indexOf(e.vehicleNum) == -1) {
                    droneVehicleNum.push(e.vehicleNum)
                    this.droneNum++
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

            // 24-08-09 已删除最外层的status字段
            // this.pList = res.data.filter(t => t.status == 1)
            this.pList = res.data
            
            this.PLtotalList = res.data
            let that = this
            this.drowPoint(this.pList)

        },
        markerClick(e) {
            console.log('e=>', e);
        },
        handleSP(v) {
            
            // console.log(v);
            this.videoMap = v;
            this.isVideoPreview = true
        },
        toLaneRouteMap(data) {
            // 点击查看进行中工单按钮进去的
            if (!data) {
                this.$router.push({
                    path: "/interface/laneRouteMap",
                })
                return
            }
            let vehicleIndexCode = ''
            let lat = ''
            let lng = ''
            this.pList.map(t => {
                if (t.id == data.id) {
                    vehicleIndexCode = t.inWorkVehicleList?.[0].vehicleIndexCode
                    lat = t.lat
                    lng = t.lng
                }
            })


            this.$router.push({
                path: "/interface/laneRouteMap",
                query: {
                    type: this.info.type,
                    id: this.info.id,
                    devicePlatform: this.info.devicePlatform,
                    devicePlatformDesc: this.info.devicePlatformDesc,
                    status: true,
                    // 传过去给轨迹页面 用来做显示框数据
                    vehicleIndexCode,
                    lat,
                    lng,
                },


            })

        },
        // 车标点的点击事件
        async handlePoint(data, event = undefined) {
            console.log(event,'@@@');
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




            } else if(data.type == 2){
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
                
                if(res.data.rescueType!=3){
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

                        }, 0)
                    })
                    .catch((error) => {
                        console.error('请求失败:', error);
                    });

                }else{
                    info.speed = data.speed || 0
                        info.id = data.id
                        // 设备平台 1-海康平台、2-平榆公司、3-车载监控平台
                        info.vehicleIndexCode = data.vehicleIndexCode ||''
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

                        }, 0)
                }
          


            }else{
                // const res1 = await gettReportRoadInfo(data.id)
                const res1 = {data:{}}
                const res = await getDetailByNum(data.vehicleIndexCode)
                
                info.vehicleIndexCode = data.vehicleIndexCode
                info.devicePlatform = data.devicePlatform
                info.drone = true
                info.vehcli = data.vehicleIndexCode
                this.info = info
                   // 设置高德地图弹窗
                            let infoWindowContent = `
            <div class="map_tooltip">
                              <div class="close_btn" onClick="icon_click('close')">
                                ×
                            </div>
                            <div class="tooltip_title">
                                <div class="tooltip_title_name" title="1">${res.data.companyName||''}${res.data.orgName||''}</div>
                            </div>
                            <div class="tooltip_location">
                                <span class="tooltip_title_item" title="1">${res.data.deviceName || ''}</span>
                                <span class="tooltip_start">${res.data.onlineStatus == '0' ? '离线' :'在线'}</span>
                            </div>

                            <div class="tooltip_info">
                                <ul>
                                    <li>
                                        <div class="info_left">地点：</div>
                                        <div class="info_right" style="background-color: #2f7ef5;padding:0px 5px;line-height:25px;">${res.data.location || ''}</div>
                                    </li>
                                    <li>
                                        <div class="info_left"></div>
                                        <div class="info_right"></div>
                                    </li>
                                    <li>
                                        <div class="info_left"></div>
                                        <div class="info_right"></div>
                                    </li>
                                    <li>
                                        <div class="info_left"></div>
                                        <div class="info_right"></div>
                                    </li>
                                    <li>
                                        <div class="info_left"></div>
                                        <div class="info_right"></div>
                                    </li>
                                    <li>
                                        <div class="info_left"></div>
                                        <div class="info_right"></div>
                                    </li>
                                </ul>
                            </div>

                            <div class="icon-list1">
                                <div class="icon video" onClick="icon_click('video')"></div>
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
                        



                        setTimeout(() => {
                            this.positionx = { lat: data.lat, lng: data.lng }
                            this.show = true

                        }, 0)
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
        // 传的值是筛选数据 只做筛选
        async getData(propsObj) {
            // 自定义就都传
            let obj = {}
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                obj.timeType = propsObj.timeType
                obj.startTime = propsObj.startTime
                obj.endTime = propsObj.endTime
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                obj.timeType = propsObj.timeType || 'MONTH'
            }

            const res = await getClaim(obj);
            this.pbcData = res.data;
            let arr = res.data.statOrgList.map((e) => {
                return {
                    value: e.claimCnt,
                    name: e.orgDesc,
                };
            });
            let total = 0;
            total = arr.reduce((t, c) => {
                return t + c.value;
            }, 0);
        },
        // 传的值是筛选数据 只做筛选
        async getCountData(propsObj) {
            // 自定义就都传
            let obj = {}
            if (propsObj && propsObj.timeType == 'CUSTOM') {
                obj.timeType = propsObj.timeType
                obj.startTime = propsObj.startTime
                obj.endTime = propsObj.endTime
            } else if (propsObj && propsObj.timeType != 'CUSTOM') {
                obj.timeType = propsObj.timeType || 'MONTH'
            }
            const res = await getCount(obj);
            this.qzinfo = res.data;
            let arr = res.data.companyGsGdRatioList.map((e) => {
                return {
                    value: e.totalCount,
                    name: e.company,
                };
            });
            let total = 0;
            total = arr.reduce((t, c) => {
                return t + c.value;
            }, 0);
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

            // this.$nextTick(function () {
            //     setTimeout(() => {
            //         // 地图渲染完后才展示图标点
            //         this.getinWorkOrderData()
            //     }, 1000);


            // });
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
    computed:{
        totalChioce(){
            return this.defaultChoice == 'total' ? 't_i_all':'t_i_noall'
        },
        wurenChoice(){
            return this.defaultChoice == 'drone' ? 't_i_choiceWuren':'t_i_wuren'
        },
        xcChoice(){
            return this.defaultChoice == 'xc' ? 't_i_choiceXc':'t_i_xc'
        },
        qzChoice(){
            return this.defaultChoice == 'qz' ? 't_i_choiceQZ':'t_i_qz'
        },
    }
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
            .order{
                &::after {
                        background-image: url('../assets/images/v1.6_home/派单.png');
                    }
            }
        }
        .icon-list1 {
            display: flex;
            justify-content:space-between;
            align-items: center;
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
                        background-image: url('../assets/images/v1.6_home/派单.png');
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
    border-radius: 40px;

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
    height: calc(100vh - 83px);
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
        height: 812px;
        padding: 10px;
        // background-color: #fff;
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
            height: 60px;
            // padding: 0 45px;
            justify-content: space-between;
            color: #fff;

            .tip-road {
                position: relative;
                width: 32%;
                height: 100%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 15px;
                font-weight: 400;


            }



            .tip-p {
                font-weight: 700;
                font-size: 20px;
                margin: 0 4px 0 32px;
                background: linear-gradient(to bottom, #fff, #fff, #fff, #67eeff, #24d8ff);
                -webkit-background-clip: text;
                color: transparent;
            }
        }
        .tip-select {
                display: flex;
                justify-content: center;
                align-items: center;
                position: absolute;
                top: 8px;
                left: 8px;
                z-index: 999;
            }
        .tip-icon{
               position: absolute;
                top: 60px;
                left: 8px;
                z-index: 999;
        }
        .t_i_item{
                background-position: 0 center;
                background-repeat: no-repeat;
                height: 55px;
                line-height: 55px;
                padding-left: 60px;
                font-weight: 400;
                cursor: pointer;
        }
        .t_i_all{
            background-image: url(../assets/images/全部选中.png);
            color:rgb(215,204,175);
        }
        .t_i_noall{
            background-image: url(../assets/images/全部未选中.png);
           color:#b6d0f9;
        }
        .t_i_choiceWuren{
            background-image: url(../assets/images/无人机选中.png);
            color:rgb(215,204,175);
        }
        .t_i_wuren{
            background-image: url(../assets/images/无人机未选中.png);
            color:#b6d0f9;
        }
        .t_i_choiceXc{
             background-image: url(../assets/images/巡查车选中.png);
                 color:rgb(215,204,175);
        }
        .t_i_xc{
             background-image: url(../assets/images/巡查车未选中.png);
             color:#b6d0f9;
        }

        .t_i_choiceQZ{
            background-image: url(../assets/images/清障车选中.png);
            color:rgb(215,204,175);
        }
        .t_i_qz{
            background-image: url(../assets/images/清障车未选中.png);
            color:#b6d0f9;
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
        .btn_choice{
            z-index: 999;
            position: absolute;
            right: 200px;
            bottom: 32px;
            padding: 2px;
            display: flex;
            justify-content: center;
            align-content: center;
            cursor: pointer;
            border-radius: 10px;
            background-color: #003293;
            .btn_online{
                opacity: 1;
                display: flex;
                align-items: center;
                padding: 6px 25px;
                border-radius: 10px;
                color:#fff;
                background: linear-gradient(to right, #1395f5, #004ad3);
                font-size: 14px;
                .online_span{
                    display: block;
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    margin-right: 8px;
                }
            }
            .btn_all{
                display: flex;
                align-items: center;
                padding: 6px 25px;
                border-radius: 10px;
                background-color: #003293;
                opacity: 0.7;
                color:#b0b9d8;
                .online_span{
                    display: block;
                    width: 10px;
                    height: 10px;
                    border-radius: 50%;
                    margin-right: 8px;
                }
            }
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