<!-- 赔补偿上报 -->
<template>
  <div class="app-container" v-loading="loading">
    <div class="header">
      <div>
        <p>1</p>
        填写基本信息
      </div>
      <div>
        <p>2</p>
        填写事故情况
      </div>
      <div>
        <p>3</p>
        填写路产损失清单
      </div>
      <div>
        <p>4</p>
        上传路产损失照片
      </div>
      <div>
        <p>!</p>
        注意：事故相关参数必填
      </div>
    </div>
    <div class="com_details">
      <el-form :model="ruleForm" :rules="rules" :inline="true" ref="ruleForm" label-width="120px" class="demo-ruleForm">

        <div class="baseInfo">
          <div class="title">处理人信息</div>
          <el-form-item label="是否逃逸" prop="isEscape">
            <el-radio v-model="ruleForm.isEscape" label="1">是</el-radio>
            <el-radio v-model="ruleForm.isEscape" label="0">否</el-radio>
          </el-form-item>
          <br>
          <el-form-item label="单位名称" :prop="isHasPermi ? 'companyId' : 'companyDesc'">
            <el-input class="w_w" v-model="ruleForm.companyDesc" disabled v-if="!isHasPermi"></el-input>
            <el-select @change="setCompanyId" v-else v-model="ruleForm.companyId" placeholder="请选择">
              <el-option v-for="item in companyList" :key="item.deptId" :label="item.deptName" :value="item.deptId">
              </el-option>
            </el-select>
          </el-form-item>



          <el-form-item label="部门名称" :prop="isHasPermi ? 'orgId' : 'orgDesc'">
            <el-input class="w_w" v-model="ruleForm.orgDesc" disabled v-if="!isHasPermi"></el-input>

            <el-cascader v-else v-model="ruleForm.orgId" clearable popper-class="cascader" ref="cascader"
              :options="DWList" @change="handleChange" :props="{ value: 'id', checkStrictly: true, emitPath: false }"
              expand-trigger="hover"></el-cascader>
          </el-form-item>
          <!-- <el-form-item label="记录人" prop="reporter">
            <el-input class="w_w" v-model="ruleForm.reporter" disabled v-if="!isHasPermi"></el-input>

            <el-select class="w_w" v-model="ruleForm.reporter" placeholder="请选择" filterable v-else>
              <el-option v-for="(item, index) in handlerList" :key="index" :label="item.nickName"
                :value="item.nickName"></el-option>
            </el-select>
          </el-form-item> -->

          <el-form-item label="处理人" prop="handler">
            <el-select multiple class="w_w" v-model="ruleForm.handler" placeholder="请选择" filterable>
              <el-option v-for="(item, index) in handlerList" :key="index" :label="item.nickName"
                :value="item.userId"></el-option>
            </el-select>
          </el-form-item>

        </div>

        <div class="position">
          <div class="title">位置信息</div>


          <el-form-item label="事故路段" prop="accidentRoad">
            <el-select class="w_w" @change="changesgld" clearable v-model="ruleForm.accidentRoad" placeholder="请选择">
              <el-option v-for="(item, index) in sgldList" :key="index" :label="item.roadDesc"
                :value="item.id"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="事故位置类型" prop="accidentLocationType">
            <el-select class="w_w" v-model="ruleForm.accidentLocationType" placeholder="请选择" @change="changesgwzlx">
              <el-option v-for="(item, index) in accidentLocationTypeList" :key="index" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
          <!-- 主线路段显示 -->
          <el-form-item label="路段方向" prop="accidentDir" v-if="ruleForm.accidentLocationType == 1">
            <el-select class="w_w" v-model="ruleForm.accidentDir" placeholder="请选择">
              <el-option v-for="(item, index) in ldfx" :key="index" :label="item.value" :value="item.key"></el-option>
            </el-select>
          </el-form-item>
          <!-- 互通匝道显示 -->
          <!-- <el-form-item label="所属互通" prop="interflowDesc" v-if="ruleForm.accidentLocationType == 2">
            <el-select class="w_w" v-model="ruleForm.interflowDesc" placeholder="请选择" @change="changessht">
              <el-option v-for="(item, index) in roadTypeList" :key="index" :label="item.interflowDesc"
                :value="item.interflowDesc"></el-option>
            </el-select>
          </el-form-item>

          <div v-if="ruleForm.accidentLocationType == 2">
            <br />
            <el-form-item label="匝道名称(方向)" prop="rampCodeId">
              <div style="display: flex">
                <div class="fiexArr">{{ ruleForm.rampCode }}</div>
                <el-select @change="rampCodeChange" class="w_w" v-model="ruleForm.rampCodeId" placeholder="请选择">
                  <el-option v-for="(item, index) in rampList" :key="index" :label="item.rampDesc"
                    :value="item.id"></el-option>
                </el-select>
              </div>
            </el-form-item>
            <el-form-item label="桩号" prop="accidentLocationKm">
              <div style="display: flex">
                <div class="accident-position">
                  <el-input placeholder="公里" v-model="ruleForm.accidentLocationKm" style="width: 200px">
                    <template slot="prepend">{{ ruleForm.rampCode }}K</template>
                  </el-input>
                </div>
                <el-input placeholder="米" v-model="ruleForm.accidentLocationM" style="width: 140px">
                  <template slot="prepend">+</template>
                </el-input>
              </div>
            </el-form-item>
          </div> -->

          <!--连接线显示 -->
          <!-- <el-form-item label="所属连接线" prop="linkDesc" v-if="ruleForm.accidentLocationType == 3">
            <el-select class="w_w" v-model="ruleForm.linkDesc" placeholder="请选择">
              <el-option v-for="(item, index) in roadTypeList" :key="index" :label="item.roadDesc"
                :value="item.roadDesc"></el-option>
            </el-select>
          </el-form-item> -->
          <!-- 其他显示 -->
          <el-form-item label="位置描述" prop="locationDesc" v-if="ruleForm.accidentLocationType == 4 || ruleForm.accidentLocationType == 2 || ruleForm.accidentLocationType == 3">
            <el-input class="w_w" v-model="ruleForm.locationDesc"></el-input>
          </el-form-item>

          <el-form-item label="桩号" prop="accidentLocationKm"  v-if="ruleForm.accidentLocationType  ==1">
            <div style="display: flex">
              <div class="accident-position">
                <el-input placeholder="公里" v-model="ruleForm.accidentLocationKm" style="width: 200px">
                  <template slot="prepend">K</template>
                </el-input>
              </div>
              <el-input placeholder="米" v-model="ruleForm.accidentLocationM" style="width: 140px">
                <template slot="prepend">+</template>
              </el-input>
            </div>
          </el-form-item>

        </div>

        <div class="position" v-if="ruleForm.isEscape == 0">
          <div class="title">赔偿义务人信息</div>
          <el-form-item label="姓名" prop="driverName">
            <el-input class="w_w" v-model="ruleForm.driverName" placeholder="请输入姓名"></el-input>
          </el-form-item>
          <el-form-item label="手机号码" prop="driverName">
            <el-input class="w_w" v-model="ruleForm.driverPhone" placeholder="请输入手机号码"></el-input>
          </el-form-item>
          <el-form-item label="车牌号" prop="vehicleNum">
            <el-input class="w_w" v-model="ruleForm.vehicleNum" placeholder="请输入车牌号"></el-input>
          </el-form-item>
          <el-form-item label="车辆类型" prop="vehicleType">
            <el-select class="w_w" v-model="ruleForm.vehicleType" placeholder="请选择">
              <el-option v-for="(item, index) in laneTypeList" :key="index" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="车辆品牌" prop="vehicleBrand">
            <el-input class="w_w" v-model="ruleForm.vehicleBrand" placeholder="请输入车辆品牌"></el-input>
          </el-form-item>


        </div>

        <div class="position">
          <div class="title">事故情况</div>
          <el-form-item label="事故类型" prop="accidentType">
            <el-select class="w_w" v-model="ruleForm.accidentType" placeholder="请选择">
              <el-option v-for="(item, index) in accidentTypeList" :key="index" :label="item.dictLabel"
                :value="item.dictValue"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="事故发生时间" prop="accidentTime">
            <!-- <el-date-picker :picker-options="pickerOptions" class="w_w" v-model="ruleForm.accidentTime"
              value-format="yyyy-MM-dd HH:mm" type="datetime" placeholder="选择日期时间">
            </el-date-picker> -->
            <el-date-picker  class="w_w" v-model="ruleForm.accidentTime"
              value-format="yyyy-MM-dd HH:mm" type="datetime" placeholder="选择日期时间">
            </el-date-picker>
          </el-form-item>

          <!-- <el-form-item label="事件编号" prop="eventNumber" v-if="ruleForm.isEscape == 0">
            <el-input class="w_w" v-model="ruleForm.eventNumber" placeholder="请填写"></el-input>
          </el-form-item> -->


          <br />
          <el-form-item label="事故描述" prop="accidentDesc">
            <div style="display: flex; flex-direction: column">
              <el-input class="w_w" type="textarea" style="width: 400px" :autosize="{ minRows: 4, maxRows: 4 }"
                placeholder="请输入内容" v-model="ruleForm.accidentDesc">
              </el-input>
              <div style="
                  width: 79px;
                  height: 29px;
                  background: #75c05f;
                  border-radius: 2px;
                  text-align: center;
                  line-height: 29px;
                  margin-top: 9px;
                ">
                <span style="font-size: 14px; color: #ffffff; cursor: pointer" @click="generateShiGu()">点击生成</span>
              </div>
            </div>
          </el-form-item>



        </div>

        <div class="position" v-if="ruleForm.isEscape == 1">
          <div class="title">事件情况</div>

          <el-form-item label="发现时间" prop="accidentTime">
            <!-- <el-date-picker :picker-options="pickerOptions" class="w_w" v-model="ruleForm.accidentTime"
              value-format="yyyy-MM-dd HH:mm" type="datetime" placeholder="选择日期时间">
            </el-date-picker> -->
            <el-date-picker  class="w_w" v-model="ruleForm.accidentTime"
              value-format="yyyy-MM-dd HH:mm" type="datetime" placeholder="选择日期时间">
            </el-date-picker>
          </el-form-item>
          <!-- <el-form-item label="事件编号" prop="eventNumber">
            <el-input class="w_w" v-model="ruleForm.eventNumber" placeholder="请填写"></el-input>
          </el-form-item> -->


          <br />


          <el-form-item label="备注" prop="remark">
            <el-input type="textarea" :rows="2" v-model="ruleForm.remark" placeholder="请输入"></el-input>
          </el-form-item>



        </div>

        <div class="list">
          <div class="title">路产损失清单</div>
          <!-- <el-row v-if="!isDisabled" style="margin: 0 20px 20px 0; text-align: right"><el-button type="primary"
              icon="el-icon-plus" @click="addDomain">新增清单</el-button></el-row>
          <div v-for="(domain, index) in ruleForm.lossesList" :key="index">
            <el-form-item label-width="100px" label="名称" :prop="'lossesList.' + index + '.name'" :rules="{
    required: true,
    message: '请选择',
    trigger: 'change',
  }">
              <el-select :disabled="isDisabled" style="width: 200px" class="mingcheng" v-model="domain.name"
                placeholder="请选择" filterable remote :remote-method="remotekeywordItemList" @change="changeName(domain)">
                <el-option v-for="(item, index) in keywordList" :key="index" :label="item.name"
                  :value="item.name"></el-option>
              </el-select>
            </el-form-item>

            <el-form-item :label-width="isMainLoad ? '50px' : '100px'" label="单价"
              :prop="'lossesList.' + index + '.unitPrice'" :rules="{
    required: true,
    message: '不能为空',
    trigger: 'blur',
  }">
              <el-input-number :disabled="isDisabled" style="width: 192px" class="w_w" :precision="2"
                v-model="domain.unitPrice" :min="0" @change="changgeMoney"></el-input-number>
            </el-form-item>

            <el-form-item :label-width="isMainLoad ? '50px' : '100px'" label="单位"
              :prop="'lossesList.' + index + '.unit'" :rules="{
    required: true,
    message: '不能为空',
    trigger: 'blur',
  }">
              <el-input class="w_w" :min="0" v-model="domain.unit" disabled></el-input>
            </el-form-item>

            <el-form-item :label-width="isMainLoad ? '50px' : '100px'" label="数量"
              :prop="'lossesList.' + index + '.count'" :rules="{
    required: true,
    message: '不能为空',
    trigger: 'blur',
  }">
              <el-input-number :disabled="isDisabled" style="width: 192px" class="w_w" :min="0" v-model="domain.count"
                @change="changgeMoney"></el-input-number>
            </el-form-item>

            <el-form-item label-width="50px" label="位置" :prop="'lossesList.' + index + '.no'"
              v-if="ruleForm.accidentLocationType == 1">
              <el-select v-model="domain.no" placeholder="请选择" class="w_w">
                <el-option v-for="item in options" :key="item.value" :label="item.value" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>

            <el-form-item :label-width="isMainLoad ? '50px' : '100px'" label="小计">
              <el-input style="width: 192px" class="w_w" v-model="domain.subtotal" disabled></el-input>
            </el-form-item>

            <el-form-item>
              <el-button v-if="index != 0 && !isDisabled" @click.prevent="removeDomain(domain)" type="warning"
                icon="el-icon-delete">删除</el-button>
            </el-form-item>
          </div>
          <div style="display: flex; justify-content: end" :class="isMainLoad ? 'isMianRoad' : 'isNoMainRoad'">
            <el-form-item label-width="100px" label="应收金额合计">
              <el-input style="width: 192px" class="w_w" v-model="ruleForm.claimAmount" disabled></el-input>
            </el-form-item>
          </div> -->

          <div class="table_box" style="padding: 10px 25px 25px;">
            <el-row v-if="!isDisabled">
              <el-button type="primary" icon="el-icon-plus" @click="addDomain"
                style="margin-bottom: 10px;">新增清单</el-button>
            </el-row>
            <el-table :data="ruleForm.lossesList" border stripe>
              <el-table-column label="路产名称" align="center">
                <!-- 自定义标题 -->
                <template slot-scope="scope" slot="header">
                  <span class="star_required">
                    {{ scope.column.label }}
                  </span>
                </template>

                <!-- 自定义内容 -->
                <template slot-scope="scope">
                  <el-form-item label-width="0px" label="" :prop="'lossesList.' + scope.$index + '.name'" :rules="{
    required: true,
    message: '请选择',
    trigger: 'change',
  }">
                    <el-select :disabled="isDisabled" style="width: 200px" class="mingcheng" v-model="scope.row.name"
                      placeholder="请选择" filterable remote :remote-method="remotekeywordItemList"
                      @change="changeName(scope.row)">
                      <el-option v-for="(item, index) in keywordList" :key="index" :label="item.name"
                        :value="item.name"></el-option>
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column label="数量" align="center" width="220">
                <!-- 自定义标题 -->
                <template slot-scope="scope" slot="header">
                  <span class="star_required">
                    {{ scope.column.label }}
                  </span>
                </template>

                <!-- 自定义内容 -->
                <template slot-scope="scope">
                  <el-form-item label-width="0px" label="" :prop="'lossesList.' + scope.$index + '.count'" :rules="{
    required: true,
    message: '不能为空',
    trigger: 'blur',
  }">
                    <el-input :disabled="isDisabled" style="width: 152px" :min="0" v-model="scope.row.count"
                      @change="changgeMoney"></el-input>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column label="单价" align="center" width="240">
                <!-- 自定义标题 -->
                <template slot-scope="scope" slot="header">
                  <span class="star_required">
                    {{ scope.column.label }}
                  </span>
                </template>

                <!-- 自定义内容 -->
                <template slot-scope="scope">
                  <el-form-item label-width="0px" label="" :prop="'lossesList.' + scope.$index + '.unitPrice'" :rules="{
    required: scope.row.name != '其他路产设施' ? true : false,
    message: '不能为空',
    trigger: 'blur',
  }">
                    <el-input :disabled="isDisabled" style="width: 192px" class="w_w" :precision="2"
                      v-model="scope.row.unitPrice" :min="0" @change="changgeMoney"></el-input>
                  </el-form-item>
                </template>
              </el-table-column>


              <el-table-column label="位置" align="center" width="240">
                <!-- 自定义标题 -->
                <template slot-scope="scope" slot="header">
                  <span class="star_required">
                    {{ scope.column.label }}
                  </span>
                </template>

                <!-- 自定义内容 -->
                <template slot-scope="scope">
                  <el-form-item label-width="0px" label="" :prop="'lossesList.' + scope.$index + '.no'" :rules="{
                required: true,
                message: '不能为空',
                trigger: 'blur',
              }">
                    <el-select v-model="scope.row.no" placeholder="请选择" class="w_w">
                      <el-option v-for="item in options" :key="item.value" :label="item.value" :value="item.value">
                      </el-option>
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column label="单位" align="center" width="120">
                <!-- 自定义标题 -->
                <template slot-scope="scope" slot="header">
                  <span class="star_required">
                    {{ scope.column.label }}
                  </span>
                </template>

                <!-- 自定义内容 -->
                <template slot-scope="scope">
                  <el-form-item label-width="0px" label="" :prop="'lossesList.' + scope.$index + '.unit'" :rules="{
    required: scope.row.name != '其他路产设施' ? true : false,
    message: '不能为空',
    trigger: 'blur',
  }">
                    <el-input :min="0" v-model="scope.row.unit" :disabled="scope.row.name != '其他路产设施'"></el-input>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column label="小计(元)" align="center" width="140">
                <!-- 自定义内容 -->
                <template slot-scope="scope">
                  <el-form-item label-width="0px" label="">
                    <el-input v-model="scope.row.subtotal" disabled></el-input>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column label="备注" align="center" width="240">
                <!-- 自定义标题 -->
                <template slot-scope="scope" slot="header">
                  <span class="star_required">
                    {{ scope.column.label }}
                  </span>
                </template>

                <!-- 自定义内容 -->
                <template slot-scope="scope">
                  <el-form-item label-width="0px" label="" :prop="'lossesList.' + scope.$index + '.remark'" :rules="{
                    required: scope.row.name == '其他路产设施' ? true : false,
                    message: '不能为空',
                    trigger: 'blur',
                  }">
                    <!-- <el-input class="w_w" :disabled="scope.row.name != '其他路产设施'" v-model="scope.row.remark"></el-input> -->
                    <el-input class="w_w"  v-model="scope.row.remark"></el-input>
                  </el-form-item>
                </template>
              </el-table-column>



              <el-table-column label="操作" align="center" width="150">
                <template slot-scope="scope">
                  <el-button v-if="scope.$index != 0 && !isDisabled" @click.prevent="removeDomain(scope.row)"
                    type="text">删除</el-button>
                </template>
              </el-table-column>

              <template v-slot:append>
                <el-row style="display: flex;background-color: #ededed;">
                  <div
                    style="width: 77.2%;height: 100%;display: flex;justify-content: center;align-items: center;padding: 15px 0;border-right: 2px solid #dfe6ec;">
                    合计
                  </div>
                  <div
                    style=" flex: 1;height: 100%; display: flex;justify-content: center;align-items: center;padding: 5px 0;margin: 10px;box-sizing: border-box;background-color: #f7f7f7;">

                    {{ ruleForm.claimAmount || '自动计算' }}
                  </div>

                </el-row>
              </template>
            </el-table>
          </div>



        </div>
        <!-- <div class="title">赔补偿记录</div>
        <el-divider></el-divider>
        <el-form-item label="赔补偿类型" prop="claimType">
          <el-select class="w_w" v-model="ruleForm.claimType" placeholder="请选择">
            <el-option v-for="(item, index) in claimTypeList" :key="index" :label="item.label"
              :value="item.value"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item label="处理日期" prop="date">
          <el-date-picker class="w_w" v-model="ruleForm.date" type="date" placeholder="选择日期时间" value-format="yyyy-MM-dd">
          </el-date-picker>
        </el-form-item>
        <br />
        <el-form-item label="应收金额" prop="claimAmount">
          <el-input class="w_w" v-model="ruleForm.claimAmount" disabled></el-input>
        </el-form-item>
        <el-form-item label="实收金额" prop="receivedAmount">
          <el-input class="w_w" v-model="ruleForm.receivedAmount" @input="changgeMoney"></el-input>
        </el-form-item>
        <el-form-item label="未收金额" prop="unreceivedAmount">
          <el-input class="w_w" v-model="ruleForm.unreceivedAmount" disabled></el-input>
            </el-form-item> -->
        <div class="photo">
          <div class="title">路产损坏照片上传</div>
          <el-form-item label="照片" prop="region">
            <upload class="upload_style" :filesList="filesList" @returnRes="_returnRes" @returnResDel="_returnResDel"
              :objParams="{ newStyle: true }" />
          </el-form-item>
          <el-form-item label="视频" prop="region">
            <uploadPhotoVIdeo style="margin-left:15px;" :filesList="filesList2"
              :objParams="{ rId: '2', fileType: 'file', type: 2,  newStyle: true, beforeContent: '上传视频' }"
              @returnRes="_returnRes" @returnResDel="_returnResDel" />
          </el-form-item>

        </div>
        <el-divider></el-divider>
        <div class="btn">
          <!-- <el-button v-if="edit" @click="goBack('ruleForm', true)">返回</el-button> -->
          <el-button @click="goBack('ruleForm', true)">返回</el-button>
          <el-button @click="goBack('ruleForm')">重置</el-button>
          <el-button type="primary" @click="submitForm('ruleForm')">保存</el-button>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {
  addTReportClaimInfo,
  detailTReportClaimInfo,
  getMainRoadInfoList,
  getlistRoadInfoByType,
  getkeywordItem,
} from "@/api/roadProducts/tReportAccidentInfo";
import moment from "moment";
import Big from "big.js";
import {
  getDictList,
  getUserList,
  getDeptListByUser,
  getDepartmentList,
} from "@/api/common.js";
import upload from "@/components/upload/upload";
import uploadPhotoVIdeo from "@/components/upload/uploadPhotoVIdeo";
import { debounce } from "@/utils/utils.js";
export default {
  components: { upload, uploadPhotoVIdeo },
  data() {
    return {
      loading: false,
      // 2024.04.28 路产补录是否开放 单位名称 部门名称 记录人 选择
      isHasPermi: false,
      // 公司列表
      companyList: [],
      // 部门列表
      DWList: [],

      // 判断是否为主线路段
      isMainLoad: false,
      edit: false,
      isShowUp: false,
      ruleForm: {
        // 是否逃逸
        isEscape: '0',
        businessId: "",
        driverName: "",
        vehicleBrand: "",
        vehicleType: "",
        vehicleNum: "",
        reportTime: "",
        reporter: "",
        orgId: "",
        orgDesc: "",
        companyId: "",
        companyDesc: "",
        accidentDate: moment(new Date()).format("YYYY-MM-DD"),
        accidentTime: moment(new Date()).format("YYYY-MM-DD HH:mm"),
        handler: "",
        accidentDesc: "",
        accidentLocationType: "",
        accidentRoad: "",
        accidentRoadId: null,
        claimType: "",
        accidentType: "",
        date: moment(new Date()).format("YYYY-MM-DD"),
        time: moment(new Date()).format("YYYY-MM-DD HH:mm"),
        claimAmount: 0,
        receivedAmount: "",
        unreceivedAmount: "",
        isHandle: "",
        picUrl: "",
        lossesList: [
          {
            name: "",
            unitPrice: "",
            count: "",
            subtotal: 0,
            unit: "",
            no: "",
            remark: ""
          },
        ],
        attachDocList: [],
        accidentDir: "",
        rampCode: "",
        rampCodeId: "",
        accidentLocationKm: "",
        accidentLocationM: "",
        // accidentLoactionM:'',
        interflowDesc: "",
        linkDesc: "",
        locationDesc: "",
      },
      rules: {
        date: [{ required: true, message: "请选择", trigger: "change" }],
        time: [{ required: true, message: "请选择", trigger: "change" }],
        isHandle: [{ required: true, message: "请选择", trigger: "change" }],
        accidentType: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        accidentLocationType: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        accidentDate: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        accidentTime: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        claimType: [{ required: true, message: "请选择", trigger: "change" }],
        handler: [{ required: true, message: "请选择", trigger: "change" }],
        accidentRoad: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        accidentDesc: [{ required: true, message: "请填写", trigger: "blur" }],
        claimAmount: [{ required: true, message: "请填写", trigger: "blur" }],
        receivedAmount: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        unreceivedAmount: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
        accidentDir: [{ required: true, message: "请选择", trigger: "change" }],
        rampCode: [{ required: true, message: "请选择", trigger: "change" }],
        rampCodeId: [{ required: true, message: "请选择", trigger: "change" }],
        interflowDesc: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        linkDesc: [{ required: true, message: "请选择", trigger: "change" }],
        locationDesc: [{ required: true, message: "请填写", trigger: "blur" }],
        eventNumber: [{ required: true, message: "请填写", trigger: "blur" }],
        accidentLocationKm: [
          { required: true, message: "请填写", trigger: "blur" },
        ],
      },
      accidentLocationTypeList: [],
      accidentTypeList: [],
      imgsList: [],
      filesList: [],
      filesList2: [],
      videoList: [],
      // 用户列表
      handlerList: [],
      sgldList: [],
      roadTypeList: [],
      rampList: [], // 匝道名称列表
      ldfx: [],
      laneTypeList: [],
      keywordList: [], //物品
      claimTypeList: [
        { value: 1, label: "重大" },
        { value: 2, label: "一般" },
        { value: 3, label: "简易" },
      ],
      isHandleList: [
        { value: 1, label: "已结办" },
        { value: 2, label: "未办结" },
      ],
      options: [
        {
          value: "上行",
        },
        {
          value: "下行",
        },
        // {
        //   value: "3线",
        // },
        // {
        //   value: "4线",
        // },
      ],

      pickerOptions: {
        disabledDate: this.disabledDate
      },


      isDisabled: false
    };
  },
  created() {
    this.getCdList();
    this.getHandleUser();
    this.getMainRoadInfoData();
  },
  mounted() {
    this.edit = this.$route.query.type ? true : false;

    // console.log(this.$store.state.user);

    let permissions = this.$store.state.user.permissions;

    if (
      permissions.includes("*") ||
      permissions.includes("compensation:list:supplementary")
    ) {
      this.isHasPermi = true;
    }

    // 加个参数权限 0-不开启  1-开启
    this.getConfigKey("compensation:supplementary").then(response => {

      if (response.data == 1) {
        this.isHasPermi = true;
      }

      // 如果有补录权限
      if (this.isHasPermi) {
        this.getDataList();
      }
    });



    // setTimeout(() => {
    //   if (this.$route.query.type) this.getEditData();
    //   else this.setInitForm();
    // }, 10)
  },
  methods: {

    rampCodeChange(e) {
      this.ruleForm.rampCode = this.rampList.find(t => t.id == e)?.rampCode
      this.ruleForm.rampDesc = this.rampList.find(t => t.id == e)?.rampDesc
    },

    // 路产损失清单是否可修改
    setLossesInfoList(time) {
      // 如果有补录权限 就不需要判断 直接放开可选
      if (this.isHasPermi) {
        this.isDisabled = false
        return
      }
      // 当前时间日期
      let currentTime = new Date()
      // 工单事故日期
      let createdTime = new Date(time)
      // 如果当前日期是本月2号之后  那以前(上个月之前 不包括本月)的路产损失清单不能修改
      if (currentTime.getDate() >= 2) {
        if (createdTime.getMonth() < currentTime.getMonth()) {
          this.isDisabled = true
        }
      }
    },

    //事故时间-如果当前日期超过2号 就不能选之前的时间
    disabledDate(date) {
      let today = new Date();
      today.setHours(0, 0, 0, 0); // 去掉时间部分，只比较日期
      // 获取当月2号
      const secondDayOfCurrentMonth = new Date(today.getFullYear(), today.getMonth(), 2);
      //禁用5月
      // if (date.getMonth()+1 == 5) {
      //   return true
      // }

      // 2024-11-15新增:如果工单是待修改状态就不能用isHasPermi来判断是否有权限
      if (this.ruleForm.status == 1) {
        // 只能修改本月的数据
        return date.getMonth() != new Date(this.ruleForm.accidentTime).getMonth()
      }

      // isHasPermi：是否有补录权限   当天日期是否小于3号   
      if (this.isHasPermi || today.getDate() < 3) {
        return false
      }


      // 如果今天是每月2号及以后，则禁用今天之前的所有日期
      if (today.getFullYear() > date.getFullYear() || today.getMonth() > date.getMonth()) {
        return true;
      }



      return false;
    },

    // 公司id改变  type: 在请详情接口中如果返回的数据有公司id 需要根据公司id去请求部门集合且部门id不能设为空
    async setCompanyId(v, type) {
      this.ruleForm.orgId = type ? this.ruleForm.orgId : null;
      // 为了保证部门级联选择器 数据切换为空时报错 加一个key去识别
      if (!v) {
        this.ruleForm.companyDesc = ''
        return;
      }

      let obj = this.companyList.find(t => t.deptId == v)

      this.ruleForm.companyDesc = obj?.deptName || ''

      const res1 = await getDepartmentList(v);
      this.DWList = res1.data || [];
      const user =  this.$store.state.user
      // 路段获取
      const res = await getMainRoadInfoList({ companyId: v, pageSize: 500,orgId: user.dept.deptId });
      res.rows.forEach((e) => {
        e.ldfxList = [
          {
            key: e.startDirection,
            value: e.startDirection,
          },
          {
            key: e.endDirection,
            value: e.endDirection,
          },
        ];
      });
      this.sgldList = res.rows;

    },

    // 获取公司列表
    getCompanyList() {
      getDeptListByUser().then((res) => {
        this.companyList = res.data;
      });
    },

    // 补录时请求 公司列表 部门列表(根据当前公司id去请求) 记录人列表
    getDataList() {
      this.getCompanyList();
    },

    // 部门级联选择器
    async handleChange(e) {

      if (e) {
        const arr = this.$refs["cascader"].getCheckedNodes();

        this.ruleForm.orgDesc = arr[0].label

        this.getHandleUser(e)

        // 路段获取
        const res = await getMainRoadInfoList({ companyId: this.ruleForm.companyId, orgId: e, pageSize: 500 });
        res.rows.forEach((e) => {
          e.ldfxList = [
            {
              key: e.startDirection,
              value: e.startDirection,
            },
            {
              key: e.endDirection,
              value: e.endDirection,
            },
          ];
        });
        this.sgldList = res.rows;

      } else {
        this.ruleForm.orgDesc = ''
      }

      if (this.$refs.cascader) {
        this.$refs.cascader.dropDownVisible = false;
      }
    },
    checkDecimal(value) {
    // 将数值转换为字符串并检查小数部分的长度
    let strValue = value.toString();
    if (strValue.includes('.')) {
        let decimalPart = strValue.split('.')[1];
        if (decimalPart.length > 3) {
            // 小数部分超过3位，取整数部分
            return Math.floor(value);
        }
    }
    // 小数部分不超过3位，返回原数
    return value;
},
    // 计算价格
    changgeMoney() {
      let count = 0;
      this.ruleForm.lossesList.forEach((e) => {
        if(!Number(e.count) || Number(e.count)<0){
          this.$message.error('请输入大于0的数字类型的数量')
          return
        }
        if(!Number(e.unitPrice) || Number(e.unitPrice)<0){
          this.$message.error('请输入大于0的数字类型的单价')
          return
        }
        if (e.count && e.unitPrice) {
          this.$set(e, "subtotal",Number(new Big(e.count).times(e.unitPrice)));
          // this.$set(e, "subtotal",e.count * e.unitPrice);
          count += Number(e.subtotal);
        }
      });
      this.$set(this.ruleForm, "claimAmount", count);
      if (this.ruleForm.receivedAmount > this.ruleForm.claimAmount) {
        this.ruleForm.receivedAmount = this.ruleForm.claimAmount;
      }
      this.ruleForm.unreceivedAmount =
        this.ruleForm.claimAmount - this.ruleForm.receivedAmount;
    },
    // 选择名称
    changeName(value) {
      const price = this.keywordList.filter((e) => e.name == value.name)[0];
      this.$set(value, "unitPrice", price.data);
      this.$set(value, "count", 1);
      this.$set(value, "subtotal", price.data);
      this.$set(value, "unit", price.ext1);
      this.changgeMoney();
    },
    // 选择事故路段
    changesgld(value) {
      this.ldfx = this.sgldList.filter((e) => e.id == value)[0]?.ldfxList;
      this.ruleForm.accidentLocationType = "";
      this.ruleForm.accidentRoadId = value;
    },
    // 选择所属互通
    changessht() {
      // this.rampList = this.roadTypeList.filter(e => e.interflowDesc == this.ruleForm.interflowDesc)[0]?.rampList



      this.roadTypeList.map((e) => {
        if (e.interflowDesc == this.ruleForm.interflowDesc) {
          this.rampList = e.rampList;
          return;
        }
      });

      //  判断是否是从修改按钮进来 如果是 那数据第一次初始化就不要清空 匝道方向数据
      if (this.ruleForm.isEdit) {
        // 如果是第一次从修改按钮进来 需要给rampCodeId赋值 对应匝道的id
        let rampCodeId = this.rampList.find(t => t.rampCode == this.ruleForm.rampCode && t.rampDesc == this.ruleForm.rampDesc)?.id
        this.$set(this.ruleForm, 'rampCodeId', rampCodeId)
        this.rampCodeChange(this.ruleForm.rampCodeId)
      } else {
        this.ruleForm.rampCode = "";
        this.ruleForm.rampCodeId = "";
      }
      this.ruleForm.isEdit = false;

    },
    // 选择事故位置类型
    changesgwzlx(value) {
      if (value == 1) {
        this.isMainLoad = true;
      } else {
        this.isMainLoad = false;
      }
      this.getlistRoadInfoByTypeData(value);
      this.ruleForm.interflowDesc = "";
      this.rampList = [];
    },
    remotekeywordItemList(keyname) {
      debounce(this.getkeywordItemList(keyname), 500);
    },
    async getkeywordItemList(keyname) {
      const res = await getkeywordItem(keyname);
      this.keywordList = res.data;
    },
    async getlistRoadInfoByTypeData(lineType) {
      const res = await getlistRoadInfoByType({
        lineType,
        id: this.ruleForm.accidentRoad,
      });
      this.roadTypeList = res.rows;
      if (this.ruleForm.interflowDesc) {
        this.changessht();
      }
    },
    async getMainRoadInfoData() {
      const user = this.$store.getters.userInfo;
      let orgId = user.dept.deptId;
      if (user.companyId == 99) {
        orgId = "";
      }

      const res = await getMainRoadInfoList({ pageSize: 500, orgId });
      res.rows.forEach((e) => {
        e.ldfxList = [
          {
            key: e.startDirection,
            value: e.startDirection,
          },
          {
            key: e.endDirection,
            value: e.endDirection,
          },
        ];
      });
      this.sgldList = res.rows;

      setTimeout(() => {
        if (this.$route.query.type) this.getEditData();
        else this.setInitForm();
      }, 10);
    },
    async getHandleUser(e) {
      let num = 1;
      const user = this.$store.getters.userInfo;
      const res = await getUserList({ deptId: e || user.dept.deptId, pageNum: num });
      this.handlerList = res.rows;
      for (let i = 1; i < Math.ceil(res.total / 500); i++) {
        if (this.handlerList.length < res.total) {
          num += 1;
          const res = await getUserList({
            deptId: e || user.dept.deptId,
            pageNum: num,
          });
          this.handlerList = [...this.handlerList, ...res.rows];
        }
      }
    },
    _returnRes(row) {
      // const obj = {
      //   name: row.fileName,
      //   id: row.id,
      // };
      
      // 视频
      if (row.type == 2) {
        this.videoList.push(row)
        return
      }

      this.imgsList.push(row);
    },
    _returnResDel(items) {
      const obj = {
        name: items.fileName,
        id: items.id,
      };
      // 视频
      if (items.type == 2) {
        this.videoList = this.videoList.filter(t => t.id != obj.id)
        return
      }
      const ls = this.imgsList;
      for (let i = 0; i < ls.length; i++) {
        if (ls[i].id == obj.id) {
          this.imgsList.splice(i, 1);
          break;
        }
      }
    },
    setSandler(str) {
      const maxSafeIntegerLength = String(Number.MAX_SAFE_INTEGER).length;
      return str.split(',').map(t => {
        // 根据 Number.MAX_SAFE_INTEGER 的长度判断
        if (t.length > maxSafeIntegerLength) {
          //一般超过15位就用BigInt
          return BigInt(t).toString();  // 超过安全范围，使用 BigInt
        } else {
          return Number(t);   // 否则使用 Number
        }
      });
    },
    async getEditData() {
      this.loading = true
      const res = await detailTReportClaimInfo(this.$route.query.id);
      // console.log(res.data);
      // 如果工单是待改正的 需要放开给他们修改
      if (res.data.status == 1) {
        this.isHasPermi = true;
        // 需要请求公司列表数据
        this.getDataList();
      }

      // 判断是否可以修改路产损失清单
      // this.setLossesInfoList(res.data.accidentTime)



      if (res.data.companyId) {
        this.setCompanyId(res.data.companyId, "edit");
      }

      res.data.companyId = res.data.companyId 
      res.data.orgId = res.data.orgId
      res.data.accidentLocationType = res.data.accidentLocationType && String(res.data.accidentLocationType)




      this.$nextTick(() => {

        // 如果lossesInfoList为null 就用默认的
        res.data.lossesList = res.data.lossesInfoList || this.ruleForm.lossesList;
        const ig = res.data.picUrlList || [],
          ls = [];
        for (let i = 0; i < ig.length; i++) {
          let obj = {
            response: {
              data: {},
            },
          },
            row = {};
          obj.name = ig[i].fileName;
          obj.fileName = ig[i].fileName;
          obj.id = ig[i].id;
          obj.rid = ig[i].rid;
          obj.fileUrl = ig[i].fileUrl;
          obj.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;

          obj.response.data.name = ig[i].fileName;
          obj.response.data.fileName = ig[i].fileName;
          obj.response.data.id = ig[i].id;
          obj.response.data.fileUrl = ig[i].fileUrl;
          obj.response.data.url = process.env.VUE_APP_BASE_API + ig[i].fileUrl;

          row.name = ig[i].fileName;
          row.id = ig[i].id;
          ls.push(obj);
          // 由于后端没有返回文件类型  只能通过上传文件传的rid去判断类型  不传就是照片  2-视频
          ig[i].rid == '2' ? this.videoList.push(row) : this.imgsList.push(row);
        }

        this.filesList = ls.filter(t=>t.rid != '2');
        this.filesList2 = ls.filter(t=>t.rid == '2');
        this.ruleForm = res.data;
        // this.ruleForm.handler = Number(this.ruleForm.handler);
        this.ruleForm.handler = this.ruleForm.handler ? this.setSandler(this.ruleForm.handler) : this.ruleForm.handler;
        this.ruleForm.isEdit = true;
        this.ruleForm.accidentRoad = this.sgldList.filter(
          (e) => e.roadDesc == this.ruleForm.accidentRoad
        )[0]?.id;

        this.ldfx = this.sgldList.filter(
          (e) => e.id == this.ruleForm.accidentRoad
        )[0]?.ldfxList;
        this.getlistRoadInfoByTypeData(res.data.accidentLocationType);
      });
      this.loading = false

    },
    async getCdList() {
      const res1 = await getDictList({ dictType: "accident_location_type" });
      this.accidentLocationTypeList = res1.rows;
      const res2 = await getDictList({ dictType: "accident_type" });
      this.accidentTypeList = res2.rows;
      const res3 = await getDictList({ dictType: "vehicle_type" });
      this.laneTypeList = res3.rows;
    },
    async setInitForm() {

      if (this.isHasPermi) {
        return
      }

      // const res = await getDeptList({ parentId: 100, status: 0 });
      const user = this.$store.getters.userInfo;
      const obj = {
        companyId: user.companyId,
        companyDesc: user.companyName,
        orgId: user.dept.deptId,
        orgDesc: user.dept.deptName,
        reportTime: moment(new Date()).format("YYYY-MM-DD HH:mm"),
        reporter: user.nickName,
      };
      if (user.nickName != "admin") {
        obj.orgId = user.dept.deptId;
        obj.orgDesc = user.dept.deptName;
      }
      // this.ruleForm.handler = user.nickName
      // this.ruleForm.handler = user.userId;
      this.ruleForm.companyId = obj.companyId;
      this.ruleForm.companyDesc = obj.companyDesc;
      this.ruleForm.orgId = obj.orgId;
      this.ruleForm.orgDesc = obj.orgDesc;
      this.ruleForm.reportTime = obj.reportTime;
      this.ruleForm.reporter = obj.reporter;
    },
    removeDomain(item) {
      var index = this.ruleForm.lossesList.indexOf(item);
      if (index !== -1) {
        this.ruleForm.lossesList.splice(index, 1);
      }
    },
    addDomain() {
      this.ruleForm.lossesList.push({
        name: "",
        unitPrice: "",
        count: "",
        subtotal: 0,
        unit: "",
        no: "",
        remark: "",
      });
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.setUp();
        } else {
          return false;
        }
      });
    },

    validateFn() {
      if (!this.ruleForm.accidentType) {
        this.$message.warning("请选择事故类型再生成！");
        return false
      }
      if (!this.ruleForm.accidentTime) {
        this.$message.warning("请选择事故发生时间再生成！");
        return false

      }
      if (!this.ruleForm.accidentRoad) {
        this.$message.warning("请选择事故路段再生成！");
        return false

      }
      if (!this.ruleForm.accidentLocationType) {
        this.$message.warning("请选择事故位置类型再生成！");
        return false
      }
      // if (!this.ruleForm.accidentLocationKm || !this.ruleForm.accidentLocationM) {
      //   this.$message.warning("请输入桩号再生成！");
      //   return false
      // }

      return true
    },

    generateShiGu() {
      // console.log(this.ruleForm);
      // if (
      //   !this.ruleForm.accidentType ||
      //   !this.ruleForm.accidentTime ||
      //   !this.ruleForm.accidentRoad ||
      //   !this.ruleForm.accidentLocationType ||
      //   !this.ruleForm.accidentLocationKm ||
      //   !this.ruleForm.accidentLocationM
      // ) {
      //   this.$message.warning("请填写好事故情况再生成！");
      //   return false;
      // }

      if (!this.validateFn()) {
        return
      }



      const sgwz = this.accidentLocationTypeList.filter(
        (e) => e.dictValue == this.ruleForm.accidentLocationType
      )[0]?.dictLabel;
      let road = this.sgldList.filter(
        (e) => e.id == this.ruleForm.accidentRoad
      )[0];
      let sglx = this.accidentTypeList.filter(
        (e) => e.dictValue == this.ruleForm.accidentType
      )[0];
      let vehicleTypeName = this.laneTypeList.filter(
        (e) => e.dictValue == this.ruleForm.vehicleType
      )[0]?.dictLabel;

      let str = '';
      if (this.ruleForm.isEscape == 0) {
        str = `${this.ruleForm.accidentTime}许,${this.ruleForm.driverName}驾驶${this.ruleForm.vehicleNum || ''
          }${this.ruleForm.vehicleBrand || ''}${vehicleTypeName || ''}行驶至（${road.roadCode + road.roadDesc
          }-${sgwz}-`;
      } else {
        str = `${this.ruleForm.accidentTime}许,在（${road.roadCode + road.roadDesc
          }-${sgwz}-`;
      }

      switch (this.ruleForm.accidentLocationType) {
        case "1":
           if (!this.ruleForm.accidentLocationKm || !this.ruleForm.accidentLocationM) {
        this.$message.warning("请输入桩号再生成！");
        return false
      }
          if (!this.ruleForm.accidentDir) {
            this.$message.warning("请选择路段方向再生成！");
            return false;
          }
          let str1 =
            str +
            `${this.ruleForm.accidentDir}方向-K${this.ruleForm.accidentLocationKm}+${this.ruleForm.accidentLocationM}）处发生${sglx.dictLabel}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str1);
          break;
        case "2":
          // if (!this.ruleForm.interflowDesc || !this.ruleForm.rampCode) {
          //   this.$message.warning("请填写好事故情况再生成！");
          //   return false;
          // }

          // const rampDesc = this.ruleForm.rampDesc
          // const rampCode = this.ruleForm.rampCode


          // let str2 =
          //   str +
          //   `${this.ruleForm.interflowDesc}-${rampDesc}-${rampCode}K${this.ruleForm.accidentLocationKm}+${this.ruleForm.accidentLocationM}）处发生${sglx.dictLabel}，造成公路路产损坏。`;
          // this.$set(this.ruleForm, "accidentDesc", str2);
          // break;
          if (!this.ruleForm.locationDesc) {
            this.$message.warning("请填写好事故情况再生成！");
            return false;
          }
          let str2 =
            str +
            `${this.ruleForm.locationDesc}）处发生${sglx.dictLabel}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str2);
          break;
        case "3":
          // if (!this.ruleForm.linkDesc) {
          //   this.$message.warning("请填写好事故情况再生成！");
          //   return false;
          // }
          // let str3 =
          //   str +
          //   `${this.ruleForm.linkDesc}-K${this.ruleForm.accidentLocationKm}+${this.ruleForm.accidentLocationM}）处发生${sglx.dictLabel}，造成公路路产损坏。`;
          // this.$set(this.ruleForm, "accidentDesc", str3);
          // break;
          if (!this.ruleForm.locationDesc) {
            this.$message.warning("请填写好事故情况再生成！");
            return false;
          }
          let str3 =
            str +
            `${this.ruleForm.locationDesc}）处发生${sglx.dictLabel}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str3);
          break;
        case "4":
          if (!this.ruleForm.locationDesc) {
            this.$message.warning("请填写好事故情况再生成！");
            return false;
          }
          let str4 =
            str +
            `${this.ruleForm.locationDesc}）处发生${sglx.dictLabel}，造成公路路产损坏。`;
          this.$set(this.ruleForm, "accidentDesc", str4);
          break;
      }
    },
    setUp() {
      if (this.isShowUp) return;
      this.isShowUp = true;
      let arr = [],
        url = "add";

      let params = JSON.parse(JSON.stringify(this.ruleForm))
      for (let i = 0; i < this.imgsList.length; i++) {
        arr.push(this.imgsList[i].id);
      }
      for (let i = 0; i < this.videoList.length; i++) {
        arr.push(this.videoList[i].id);
      }

      params.picUrl = arr.join(",");

      // 因为rampCode有些没填的会为 ''  所以改用id
      // params.rampDesc = this.rampList.filter(
      //   (e) => e.id == params.rampCode
      // )[0]?.rampDesc;
      // params.rampCode = this.rampList.find(t => t.id == params.rampCode) ? this.rampList.find(t => t.id == params.rampCode).rampCode : ''
      delete params.rampCodeId
      delete params.payoutSubmitTime
      delete params.payoutTime

      params.accidentRoad = this.sgldList.filter(
        (e) => e.id == params.accidentRoad
      )[0]?.roadDesc;

      // 处理人
      params.handler = params.handler.join(',')

      let num = 0
      //路产损失
      params.lossesList.map(t => {
        num += Number(t.subtotal)
        if (t.name == '其他路产设施' && t.remark) {
          t.name = t.remark
          params.remark = '其他'
          params.compensationMethod = 2
        }
      })
      if (this.edit) {
        params.claimAmount = num
        delete params.status;
        url = "edit";
      }
      addTReportClaimInfo(params, url)
        .then((res) => {
          let { code } = res;
          if (code == 200) {
            this.isShowUp = false;
            this.$message({
              message: "提交成功!",
              type: "success",
            });
            setTimeout(() => {
              this.$router.push({
                path: "/compensationManagement/list",
                query: {},
              });
            }, 500);
          }
        })
        .catch((err) => {
          this.isShowUp = false;
        });
    },
    goBack(formName, flag) {
      this.$refs[formName].resetFields();
      if (flag) {
        this.$router.go(-1);
      }
    },
  },
};
</script>

<style>
.cascader .el-cascader-panel .el-radio {
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  top: 10px;
  right: 10px;
}

.cascader .el-cascader-panel .el-radio__input {
  visibility: hidden;
}

.cascader .el-cascader-panel .el-cascader-node__postfix {
  top: 10px;
}

.upload_style .new_style .el-upload-list__item {
  width: 150px !important;
  height: 150px !important;

}
</style>


<style lang="scss" scoped>

.header {
  width: 1680px;
  height: 49px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: flex-start;

  div {
    display: flex;
    margin-left: 16px;
    font-size: 14px;
    font-family: Microsoft YaHei;
    font-weight: 400;
    color: #666666;

    p {
      margin: 0;
      width: 22px;
      height: 22px;
      background: #bcd8fe;
      border-radius: 50%;
      color: #0084ff;
      line-height: 22px;
      text-align: center;
      font-size: 12px;
      font-family: Arial;
      font-weight: 400;
    }
  }

  :nth-child(2) {
    p {
      background: #fbd0c8;
      color: #f3664c;
    }
  }

  :nth-child(3) {
    p {
      background: #cae4c2;
      color: #2eb008;
    }
  }

  :nth-child(4) {
    p {
      background: #edd0e9;
      color: #cb67bd;
    }
  }

  :nth-child(5) {
    p {
      background: #ffae00;
      color: #fefeff;
    }
  }
}

.baseInfo {
  margin-top: 23px;
  width: 1679px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  position: relative;
}

.position {
  position: relative;
  width: 1679px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  margin-top: 23px;
}

.accident-position {
  ::v-deep .el-input__inner {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
}

.list {
  margin-top: 21px;
  width: 1679px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;

  ::v-deep.star_required {
    &::before {
      content: " *";
      display: inline-block;
      color: red;
    }
  }
}

.photo {
  margin-top: 20px;
  position: relative;
  width: 1679px;
  background: #ffffff;
  box-shadow: 1px 1px 8px 0px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
}

.title {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  min-width: 108px;
  max-width: 150px;
  height: 32px;
  background: #fdeae3;
  border-radius: 4px;
  border-bottom-right-radius: 30px;
  text-align: center;
  line-height: 32px;
  padding-right: 20px;
  position: relative;

  &::before {
    display: block;
    content: "";
    width: 3px;
    height: 14px;
    background: #ff7800;
    border-radius: 1px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }
}

.btn {
  margin-top: 40px;
  text-align: center;
}

.fiexArr {
  height: 40px;
  width: 50px;
  background-color: #f5f7fa;
  color: #909399;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.mingcheng {
  width: 260px;
}

.isMianRoad {
  padding-right: 110px;
}

.isNoMainRoad {
  padding-right: 160px;
}
</style>
