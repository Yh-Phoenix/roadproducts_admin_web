<template>
  <div class="edit_patrol" v-loading="loading">
    <el-form :model="ruleForm" label-width="120px" :rules="rules" ref="ruleForm">

      <section class="section_card" v-if="ruleForm.patrolType == 1">
        <div class="title">订单信息</div>

        <div class="order_info">
          <div class="order_base_info">
            <div class="order_type">{{ ruleForm.accidentType == '1' ? '事故' :  '故障'
              }}</div>
            <div class="order_num"> 订单编号：{{ ruleForm.businessId }}</div>
          </div>

          <div class="order_info_list">
            <div class="order_info_item">
              <span class="item_left">路段及方向：</span>
              <span class="item_right">{{ ruleForm.patrolRoadName }}</span>
            </div>

            <div class="order_info_item">
              <span class="item_left">桩号：</span>
              <span class="item_right">K{{ ruleForm.locationKm }}M{{ ruleForm.locationM }}</span>
            </div>


            <div class="order_info_item">
              <span class="item_left">位置类型：</span>
              <span class="item_right">{{ ruleForm.locationTypeDesc }}</span>
            </div>


          </div>

        </div>

      </section>

      <section class="section_card">
        <div class="title">签发信息</div>
        <el-row>
          <el-col :span="6">
            <el-form-item label="单位名称" prop="companyId">
              <el-select @change="companyChange" v-model="ruleForm.companyId" clearable placeholder="请选择运营公司">
                <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName"
                  :value="item.deptId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="部门名称" prop="orgId">
              <el-cascader v-if="!loading" v-model="ruleForm.orgId" popper-class="cascader" ref="cascader"
                :key="cascaderKey" :options="orgList" @change="handleChange"
                :props="{ value: 'id', checkStrictly: true, emitPath: false }" expand-trigger="hover"></el-cascader>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="签发人" prop="signerId">
              <el-select v-model="ruleForm.signerId" clearable placeholder="请选择">
                <el-option v-for="item in userInfoList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="签发时间" prop="qfrqTime">
              <el-date-picker v-model="ruleForm.qfrqTime" type="datetime" value-format="yyyy-MM-dd HH:mm:ss"
                placeholder="选择日期时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="6">
            <el-form-item label="巡查日期" prop="patrolDate">
              <el-date-picker disabled @change="dateChange" v-model="ruleForm.patrolDate" value-format="yyyy-MM-dd" type="date"
                placeholder="选择巡查日期">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="巡查车辆" prop="patrolNubId">
              <el-select v-model="ruleForm.patrolNubId" placeholder="请选择">
                <el-option v-for="item in cllist" :key="item.id" :label="item.vehicleNo" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="巡查人员" prop="patrolUserId">
              <el-select v-model="ruleForm.patrolUserId" multiple placeholder="请选择">
                <el-option v-for="item in xcryList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6" v-if="ruleForm.patrolType == 2 || ruleForm.patrolType == 0">
            <el-form-item label="工单编号" prop="businessId">
              <el-input style="width: 76%" v-model="ruleForm.businessId" disabled></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="6" v-if="ruleForm.patrolType != 3">
            <el-form-item label="签发次数" prop="signNum">
              <el-select disabled @change="() => (this.ruleForm.patrolTimesName = [])" v-model="ruleForm.signNum"
                placeholder="请选择">
                <el-option v-for="item in qfcsList" :key="item.userId" :label="item.nickName"
                  :value="item.userId"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

     

          <el-col :span="6" v-if="ruleForm.patrolType != 3">
            <el-form-item label="巡查趟次名称" prop="patrolTimesName">
              <el-select disabled @change="setLentQfcs" v-model="ruleForm.patrolTimesName" multiple placeholder="请选择">
                <el-option v-for="item in qfcsNameList" :key="item.userId" :label="item.nickName" :value="item.nickName"
                  :disabled="item.disabled"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12" v-if="ruleForm.patrolType == 0">
            <el-form-item label="注意事项" prop="inspectionPrecautions">
              <el-input  type="textarea" style="width: 90%" v-model="ruleForm.inspectionPrecautions" ></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="12" v-if="ruleForm.patrolType == 2">
            <el-form-item label="专项巡查内容" prop="structureTypes">
              <el-checkbox v-model="ruleForm.structureTypes" label="1">隔离网</el-checkbox>
              <el-checkbox v-model="ruleForm.structureTypes" label="2">桥下空间</el-checkbox>
              <el-checkbox v-model="ruleForm.structureTypes" label="3">桥梁及周围</el-checkbox>
              <el-checkbox v-model="ruleForm.structureTypes" label="4">隧道口周围</el-checkbox>
              <el-checkbox v-model="ruleForm.structureTypes" label="5">涵洞</el-checkbox>
              <el-checkbox v-model="ruleForm.structureTypes" label="6">控制区</el-checkbox>
              <el-checkbox v-model="ruleForm.structureTypes" label="7">其他</el-checkbox>
            </el-form-item>

            <div style="float: right; margin-right: 15px" v-if="
              ruleForm.structureTypes && ruleForm.structureTypes.includes('7')
            ">
              <el-form-item label="专项巡查内容" prop="structureTypeContent">
                <el-input placeholder="请输入" class="w_w" v-model="ruleForm.structureTypeContent"></el-input>
              </el-form-item>
            </div>
          </el-col>
        </el-row>
      </section>

      <section class="section_card" v-if="ruleForm.patrolType != 0">
        <div class="title">巡查情况</div>
        <el-row>
          <el-col :span="6">
            <el-form-item label="出车时间" prop="startTime">
              <el-date-picker v-model="ruleForm.startTime" value-format="yyyy-MM-dd HH:mm" type="datetime"
                placeholder="选择出车日期">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="出车里程" prop="startMileage">
              <div style="width: 76%" :data-unit="'km'" class="after_unit">
                <el-input v-model="ruleForm.startMileage" placeholder="请输入内容"></el-input>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="6" v-if="!loading">
            <el-form-item label="车况" :prop="'childList.' + 0 + '.carCondition'" :rules="[
              {
                required: true,
                message: '车况不能为空',
                trigger: 'change',
              },
            ]">
              <el-select v-model="ruleForm.childList[0].carCondition" placeholder="请选择">
                <el-option v-for="item in carConditionList" :key="item.label" :label="item.label"
                  :value="item.label"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="天气情况" :prop="'childList.' + 0 + '.weather'" :rules="[
              {
                required: true,
                message: '天气情况不能为空',
                trigger: 'change',
              },
            ]">
              <el-select v-model="ruleForm.childList[0].weather" placeholder="请选择">
                <el-option v-for="dict in dict.type.report_road_weather_type" :key="dict.value" :label="dict.label"
                  :value="dict.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row v-if="ruleForm.patrolType == 1">
          <el-col :span="6">
            <el-form-item label="到达时间" prop="ddTime">
              <el-date-picker v-model="ruleForm.ddTime" value-format="yyyy-MM-dd HH:mm" type="datetime"
                placeholder="选择出车日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="到达里程" prop="arrivedMileage">
              <div style="width: 76%" :data-unit="'km'" class="after_unit">
                <el-input v-model="ruleForm.arrivedMileage" placeholder="请输入内容"></el-input>
              </div>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row v-if="ruleForm.patrolType == 1">
          <el-col :span="6">
            <el-form-item label="路产损坏" prop="isRoadLoss">
              <el-radio v-model="ruleForm.isRoadLoss" label="1">有</el-radio>
              <el-radio v-model="ruleForm.isRoadLoss" label="0">无</el-radio>
            </el-form-item>
          </el-col>
          <el-col :span="6" >
            <el-form-item label="现场照片" prop="scenePhoto">
              <uploadPhotoVIdeo :isChange="true" :different="1" :filesList="ruleForm.scenePhotoList" :objParams="{
                type: 1,
                newStyle: true,
                beforeContent: '上传照片',
                describe: '请上传到达照片,至少上传一张',
                describeColor: 'red'
              }" @returnRes="_returnRes" @returnResDel="_returnResDel" />
            </el-form-item>
          </el-col>
        </el-row>


        <div class="second_title clearfix" v-if="ruleForm.patrolType == 2 || ruleForm.patrolType == 0">
          <span>巡查节点</span>
          <div class="add_table " style="float: right;" @click="addNodeList">新增节点</div>
        </div>

        <div class="table_view" style="padding: 0 15px 15px" v-if="ruleForm.patrolType == 0">
          <el-table border stripe :data="ruleForm.childList[0].nodeList">
            <el-table-column label="节点名称" align="center" width="80">
              <!-- 自定义内容 -->
              <template slot-scope="scope">
                节点{{ scope.$index + 1 }}
              </template>
            </el-table-column>

            <el-table-column label="发现时间" align="center" width="230">
              <!-- 自定义内容 -->
              <template slot-scope="scope">
                <el-date-picker style="width: 95%" v-model="scope.row.time" value-format="yyyy-MM-dd HH:mm"
                  type="datetime" placeholder="请选择时间">
                </el-date-picker>
              </template>
            </el-table-column>

            <el-table-column label="异常类型" align="center" width="180">
              <!-- 自定义内容 -->
              <template slot-scope="scope">
                <el-select multiple v-model="scope.row.patrolType" placeholder="请选择">
                  <el-option v-for="dict in dict.type.patrol_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </template>
            </el-table-column>


            <el-table-column label="路段及方向" align="center" width="150">
              <template slot-scope="scope">
                <el-select v-model="scope.row.roadId" placeholder="请选择">
                  <el-option v-for="road in roadList" :key="road.id" :label="road.roadDesc"
                    :value="road.id"></el-option>
                </el-select>
              </template>
            </el-table-column>

            <el-table-column label="位置类型" align="center" width="150">
              <template slot-scope="scope">
                <el-select @change="locationTypeChange($event, scope.$index)" v-model="scope.row.locationType"
                  placeholder="请选择">
                  <el-option v-for="dict in dict.type.accident_location_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </template>
            </el-table-column>

            <!-- <el-table-column v-if="shouldShowDateColumn" align="center" width="200">
              <template slot-scope="scope" slot="header">
                <span class="star_required">
                  {{ scope.row.selectLocationTypeDesc }}
                </span>
              </template>
              <template slot-scope="scope">
                {{ scope.row.selectLocationTypeDesc }}

              </template>
            </el-table-column> -->


            <el-table-column label="桩号" align="center" width="200">
              <template slot-scope="scope">
                <el-row>
                  <el-col :span="12">
                    <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                      v-model="scope.row.locationKm" class="x_w_l">
                      <template slot="prepend">k</template>
                    </el-input>
                  </el-col>
                  <el-col :span="12">
                    <el-input class="x_w_l" placeholder="请输入" oninput="value=value.replace(/[^0-9\.]/g,'')"
                      v-model="scope.row.locationM">
                      <template slot="prepend">+</template>
                    </el-input>
                  </el-col>
                </el-row>
              </template>
            </el-table-column>

            <el-table-column label="情况描述" align="center" width="200">
              <template slot-scope="scope">
                <el-input type="textarea" placeholder="请输入内容" v-model="scope.row.mileageDesc">
                </el-input>
              </template>
            </el-table-column>

            <el-table-column label="现场图片" align="center">
              <template slot-scope="scope" v-if="scope.row.id">
                <uploadPhotoVIdeo :filesList="scope.row.fileList" :objParams="{
                  type: 1,
                  newStyle: true,
                  beforeContent: '上传照片',
                  rId: scope.row.id,
                }" @returnRes="_returnRes" @returnResDel="_returnResDel" />
              </template>
            </el-table-column>

            <el-table-column prop="rescuedName" label="操作" width="80" align="center">
              <template slot-scope="scope">
                <el-button @click="delNodeList(scope.row.id)" type="text" size="small">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="table_view" style="padding: 0 15px 15px" v-if="ruleForm.patrolType == 2">
          <el-table border stripe :data="ruleForm.childList[0].nodeList">
            <el-table-column label="节点名称" align="center" width="80">
              <!-- 自定义内容 -->
              <template slot-scope="scope">
                节点{{ scope.$index + 1 }}
              </template>
            </el-table-column>

            <el-table-column label="发现时间" align="center" width="230">
              <!-- 自定义内容 -->
              <template slot-scope="scope">
                <el-date-picker style="width: 95%" v-model="scope.row.time" value-format="yyyy-MM-dd HH:mm"
                  type="datetime" placeholder="请选择时间">
                </el-date-picker>
              </template>
            </el-table-column>

            <el-table-column label="专项巡查内容" align="center" width="180">
              <!-- 自定义内容 -->
              <template slot-scope="scope">
                <el-select v-model="scope.row.structureType" placeholder="请选择">
                  <el-option v-for="dict in dict.type.structure_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </template>
            </el-table-column>

            <el-table-column label="路段及方向" align="center" width="150">
              <template slot-scope="scope">
                <el-select v-model="scope.row.roadId" placeholder="请选择">
                  <el-option v-for="road in roadList" :key="road.id" :label="road.roadDesc"
                    :value="road.id"></el-option>
                </el-select>
              </template>
            </el-table-column>

            <el-table-column label="位置类型" align="center" width="150">
              <template slot-scope="scope">
                <el-select @change="locationTypeChange($event, scope.$index)" v-model="scope.row.locationType"
                  placeholder="请选择">
                  <el-option v-for="dict in dict.type.accident_location_type" :key="dict.value" :label="dict.label"
                    :value="dict.value"></el-option>
                </el-select>
              </template>
            </el-table-column>

            <!-- <el-table-column v-if="shouldShowDateColumn" align="center" width="200">
              <template slot-scope="scope" slot="header">
                <span class="star_required">
                  {{ scope.row.selectLocationTypeDesc }}
                </span>
              </template>
              <template slot-scope="scope">
                {{ scope.row.selectLocationTypeDesc }}

              </template>
            </el-table-column> -->


            <el-table-column label="桩号" align="center" width="200">
              <template slot-scope="scope">
                <el-row>
                  <el-col :span="12">
                    <el-input placeholder="请输入" oninput="value=value.replace(/[^0-9]/g,'')"
                      v-model="scope.row.locationKm" class="x_w_l">
                      <template slot="prepend">k</template>
                    </el-input>
                  </el-col>
                  <el-col :span="12">
                    <el-input class="x_w_l" placeholder="请输入" oninput="value=value.replace(/[^0-9\.]/g,'')"
                      v-model="scope.row.locationM">
                      <template slot="prepend">+</template>
                    </el-input>
                  </el-col>
                </el-row>
              </template>
            </el-table-column>

            <el-table-column label="情况描述" align="center" width="200">
              <template slot-scope="scope">
                <el-input type="textarea" placeholder="请输入内容" v-model="scope.row.mileageDesc">
                </el-input>
              </template>
            </el-table-column>

            <el-table-column label="现场图片" align="center">
              <template slot-scope="scope" v-if="scope.row.id">
                <uploadPhotoVIdeo :filesList="scope.row.fileList" :objParams="{
                  type: 1,
                  newStyle: true,
                  beforeContent: '上传照片',
                  rId: scope.row.id,
                }" @returnRes="_returnRes" @returnResDel="_returnResDel" />
              </template>
            </el-table-column>

            <el-table-column prop="rescuedName" label="操作" width="80" align="center">
              <template slot-scope="scope">
                <el-button @click="delNodeList(scope.row.id)" type="text" size="small">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <el-row>
          <el-col :span="6">
            <el-form-item label="收车时间" prop="endTime">
              <el-date-picker v-model="ruleForm.endTime" value-format="yyyy-MM-dd HH:mm" type="datetime"
                placeholder="选择巡查日期">
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="收车里程" prop="endMileage">
              <div style="width: 76%" :data-unit="'km'" class="after_unit">
                <el-input v-model="ruleForm.endMileage" placeholder="请输入内容"></el-input>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="6" v-if="!loading">
            <el-form-item label="车况" :prop="'childList.' + 0 + '.carCondition'" :rules="[
              {
                required: true,
                message: '车况不能为空',
                trigger: 'change',
              },
            ]">
              <el-select v-model="ruleForm.childList[0].carCondition" placeholder="请选择">
                <el-option v-for="item in carConditionList" :key="item.label" :label="item.label"
                  :value="item.label"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="6" >
            <el-form-item  label="车辆情况">
              <div style="width: 76%">
              <el-input v-model="ruleForm.childList[0].vehicleDesc" placeholder="请输入内容"></el-input>
              </div>
            </el-form-item>
          </el-col>
        </el-row>

        

        <el-row>

          <el-col :span="6" >
            <el-form-item  label="设备情况">
              <div style="width: 76%">
              <el-input v-model="ruleForm.childList[0].equipmentDesc" placeholder="请输入内容"></el-input>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="加油情况" prop="refuelDesc">
              <div style="width: 76%" :data-unit="'L'" class="after_unit">
                <el-input v-model="ruleForm.childList[0].refuelDesc" placeholder="请输入内容"></el-input>
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </section>

      <section class="section_card">
        <div class="content_card" style=" display: flex;justify-content: center;padding: 25px 0;">
          <el-button @click="$router.go(-1)">取消</el-button>
          <el-button type="primary" @click="submitForm('ruleForm')">提交</el-button>
        </div>

      </section>

    </el-form>
  </div>
</template>

<script>
import moment from "moment";
import { reqPatrolTimesNameList } from "@/api/organizationManagement.js";
import {
  gettReportRoadInfo,
  editReportInfo,
} from "@/api/roadSecurity/index.js";
import {
  getUserList,
  getDepartmentTree,
  gettVehicleInfo,
  getMainRoadInfoList,
  getDeptListByUser,
} from "@/api/common.js";
import {
  getlistRoadInfoByType,
} from "@/api/roadProducts/tReportAccidentInfo";

import uploadPhotoVIdeo from "@/components/upload/uploadPhotoVIdeo";

export default {
  dicts: [
    "report_road_weather_type",
    "structure_type",
    "accident_location_type",
    "patrol_type"
  ],
  components: { uploadPhotoVIdeo },
  data() {
    return {
      fileSrc: process.env.VUE_APP_BASE_API,
      cascaderKey: 0,
      loading: false,
      ruleForm: {
        structureTypes: undefined,
        childList: [
          {
            carCondition: undefined,
          },
        ],
      },
      rules: {
        address: [{ required: true, message: "请填写", trigger: "blur" }],
        startMileage: [{ required: true, message: "请填写", trigger: "blur" }],
        endMileage: [{ required: true, message: "请填写", trigger: "blur" }],
        inspectionPrecautions: [{ required: true, message: "请填写", trigger: "blur" }],
        patrolNubId: [{ required: true, message: "请选择", trigger: "change" }],
        orgId: [{ required: true, message: "请选择", trigger: "change" }],
        signerId: [{ required: true, message: "请选择", trigger: "change" }],
        qfrqTime: [{ required: true, message: "请选择", trigger: "change" }],
        patrolDate: [{ required: true, message: "请选择", trigger: "change" }],
        patrolUserId: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        signNum: [{ required: true, message: "请选择", trigger: "change" }],
        patrolTimesName: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        structureTypes: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        startTime: [{ required: true, message: "请选择", trigger: "change" }],
        ddTime: [{ required: true, message: "请选择", trigger: "change" }],
        arrivedMileage: [{ required: true, message: "请选择", trigger: "change" }],
        isRoadLoss: [{ required: true, message: "请选择", trigger: "change" }],
        scenePhoto: [{ required: true, message: "请选择上传", trigger: "change" }],


      },

      // 部门集合
      orgList: [],
      // 用户集合
      userInfoList: [],
      // 当前账号信息
      user: undefined,
      // 巡查车辆集合
      cllist: [],

      // 筛选出来的人员列表(巡查人员、巡查司机都可用)
      xcryList: [],
      // 巡查趟次名称
      qfcsNameList: [],
      // 路段集合
      roadList: [],
      // 公司集合
      depList: [],
      // 道路信息集合
      roadTypeList: [],

      // 签发次数集合
      qfcsList: [
        {
          userId: 1,
          nickName: 1,
        },
        {
          userId: 2,
          nickName: 2,
        },
        {
          userId: 3,
          nickName: 3,
        },
        {
          userId: 4,
          nickName: 4,
        },
      ],

      carConditionList: [
        {
          label: "正常",
        },
        {
          label: "异常",
        },
      ],
    };
  },

  computed: {
    shouldShowDateColumn() {
      let param = this.ruleForm
      if (param.childList && param.childList[0] && param.childList[0].nodeList && param.childList[0].nodeList.length > 0) {
        //  判断是否有该字段 有就显示
        return this.ruleForm.childList[0].nodeList.some(item => item.selectLocationTypeDesc);
      }

      return false
    }
  },
  mounted() {
    this.getEditData();
    this.user = this.$store.getters.userInfo;
  },

  methods: {
    // 提交方法
    submitForm(formName) {
      this.debounce = true;
      console.log(this.ruleForm);

      this.$refs[formName].validate(async (valid) => {
        if (valid) {
          if (this.ruleForm.signNum != this.ruleForm.patrolTimesName.length) {
            this.$notify({
              title: "警告",
              message: `当前签发次数为${this.ruleForm.signNum},巡查趟次名称请选择满${this.ruleForm.signNum}个`,
              type: "warning",
            });

            return;
          }
          const param = JSON.parse(JSON.stringify(this.ruleForm));

          // 巡查人员中文
          let patrolUserName = [];
          this.xcryList.map((t) => {
            param.patrolUserId.map((item) => {
              if (t.userId == item) {
                patrolUserName.push(t.nickName);
              }
            });
          });
          param.patrolUserName = patrolUserName.join(",");
          param.patrolUserId = param.patrolUserId.join(",");

          // 签发人中文
          let obj = this.userInfoList.find((t) => t.userId == param.signerId);
          param.signer = obj ? obj.nickName : "";

          // 巡查车号中文
          param.patrolNub = this.cllist.filter(
            (e) => e.id == param.patrolNubId
          )[0]?.vehicleNo;

          // 巡查趟次处理成字符串数组
          param.patrolTimesName = param.patrolTimesName.join(",");
          // 构建物集合
          param.structureTypes = param.structureTypes.join(",");


          // 只有机动巡查需要传现场图片id
          if (param.patrolType == 1) {
            // 只需要传图片的字符串数组id 不需要传图片对象
            param.scenePhoto = param.scenePhoto.map(t => t).join(',')
            delete param.scenePhotoList

          }



          if (param.childList && param.childList[0] && param.childList[0].nodeList && param.childList[0].nodeList.length > 0) {
            param.childList[0].nodeList.map((t) => {
              //  专项巡查内容 处理成字符串
              // t.structureType = t.structureType.join(",");
              t.patrolType = t.patrolType ? t.patrolType.join(",") : '';

              // 已经在上传照片的时候关联了  就不需要再传文件集合
              delete t.fileList
            })

          }

          let res = await editReportInfo(param);

          if (res.code == 200) {
            this.$message.success("巡查任务编辑成功!");
            this.$router.go(-1)
          }
        }
      });
    },



    _returnRes(file) {

      // 只有机动巡查需要传现场图片id
      if (this.ruleForm.patrolType == 1 && file.different && file.different == 1) {
        this.ruleForm.scenePhoto.push(file.id)
      }

    },
    _returnResDel(file) {

      // 只有机动巡查需要传现场图片id
      if (this.ruleForm.patrolType == 1 && file.different && file.different == 1) {
        this.ruleForm.scenePhoto = this.ruleForm.scenePhoto.filter(t => t != file.id)
      }
    },

    // 按类型获取道路信息   lineType-类型 id-主线路段id
    async getlistRoadInfoByTypeData(lineType, id) {
      const res = await getlistRoadInfoByType({ lineType, id })
      this.roadTypeList = res.rows
      // console.log(this.roadTypeList);
    },

    directionFocus(e, index) {
      if (!this.ruleForm.childList[0].nodeList[index].roadId) {
        this.$message({
          message: '请先选择路段方向',
          type: 'warning'
        })
      }
    },

    // 位置类型改变
    locationTypeChange(e, index) {
      // 主线路段-1 互通匝道-2 "连接线"-3 "其他"-4
      if (e) {

        this.getlistRoadInfoByTypeData(e, this.ruleForm.childList[0].nodeList[index].roadId)
      }

      // console.log(this.ruleForm.childList[0].nodeList);

    },

    // 新增节点
    addNodeList() {
      if (this.ruleForm.childList && this.ruleForm.childList[0]) {
        this.ruleForm.childList[0].nodeList = this.ruleForm.childList[0].nodeList || []
        let obj = {
          fileList: [],
          time: undefined,
          rId: this.ruleForm.childList[0].id,
          id: Date.now(),
          structureType: undefined,
          patrolType: undefined,
          roadId: undefined,
          locationKm: undefined,
          locationM: undefined,
          mileageDesc: undefined,
          status: 1
        }
        this.ruleForm.childList[0].nodeList.push(obj)
      }

    },

    // 删除节点
    delNodeList(id) {
      this.ruleForm.childList[0].nodeList = this.ruleForm.childList[0].nodeList.filter((t) => t.id != id);
    },



    // 获取路段
    async getRoadList(ancestors) {
      let { rows } = await getMainRoadInfoList({ ancestors });
      rows.forEach((e) => {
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
      this.roadList = rows;
    },
    // 趟次名称选择
    setLentQfcs(e) {
      if (this.ruleForm.signNum < e.length) {
        this.$notify({
          title: "警告",
          message: `当前签发次数为${this.ruleForm.signNum},巡查趟次名称只能选择${this.ruleForm.signNum}个`,
          type: "warning",
        });
        // 删除最后一个趟次名称
        this.ruleForm.patrolTimesName.pop();
      }
    },

    // 巡查时间改变
    dateChange(e) {
      e
        ? this.getPatrolTimesNameList(moment(e).format("YYYY-MM-DD"))
        : this.getPatrolTimesNameList();
      this.ruleForm.patrolTimesName = [];
      this.ruleForm.signNum = "";
    },

    // 获取不能选(已选)的趟次名称
    async getPatrolTimesNameList(dateTime) {
      // 如果没有传日期 就用当天日期
      let date = dateTime ? dateTime : moment(new Date()).format("YYYY-MM-DD");
      const { data } = await reqPatrolTimesNameList({ date });
      const ls = data || [];
      this.setQfcsNameList(ls);
    },

    // 处理能选的趟次和不能选的趟次
    setQfcsNameList(ls) {
      const o = [
        {
          userId: 1,
          nickName: "第1趟次",
        },
        {
          userId: 2,
          nickName: "第2趟次",
        },
        {
          userId: 3,
          nickName: "第3趟次",
        },
        {
          userId: 4,
          nickName: "第4趟次",
        },
        {
          userId: 5,
          nickName: "第5趟次",
        },
        {
          userId: 6,
          nickName: "第6趟次",
        },
        {
          userId: 7,
          nickName: "第7趟次",
        },
      ];
      o.forEach((item) => {
        ls.forEach((row) => {
          // 要排除当前工单所选中的
          if (
            item.nickName == row &&
            !this.ruleForm.patrolTimesName.includes(row)
          ) {
            item.disabled = true;
          }
        });
      });
      this.qfcsNameList = o;
    },

    // 巡查车号
    async getVehicleInfoList(orgId) {
      const res = await gettVehicleInfo({
        vehicleClass: "1",
        orgId: orgId || this.user.dept.deptId,
      });
      this.cllist = res.rows;
    },

    // 选择公司
    companyChange(e) {
      if (!e) {
        this.ruleForm.orgDesc = ''
        this.ruleForm.orgId = '',
          this.orgList = []
        return
      }
      this.getDptData(e)
    },

    //部门级联选择器
    handleChange(id) {
      this.roadList = [];
      this.cllist = [];

      // 将节点的路段清空
      if (this.ruleForm.childList && this.ruleForm.childList[0] && this.ruleForm.childList[0].nodeList && this.ruleForm.childList[0].nodeList.length > 0) {

        this.ruleForm.childList[0].nodeList.map(t => { t.roadId = '' })
      }
      if (id) {
        // 获取路段列表
        this.getRoadList(id);
        // 获取车辆列表
        this.getVehicleInfoList(id);
      }


      if (this.$refs.cascader) {
        this.ruleForm.orgDesc = this.$refs.cascader.getCheckedNodes()[0]?.label;
        this.$refs.cascader.dropDownVisible = false;
      }
    },

    // 获取部门列表
    async getDptData(id) {
      const res1 = await getDepartmentTree({
        ancestors: id || this.user.companyId,
        isFilter: true,
      });
      this.cascaderKey++;
      this.orgList = res1.data;
    },

    // 获取公司列表
    async getCompanyList() {
      const res = await getDeptListByUser()
      this.depList = res.data
    },

    // 获取用户列表
    async getUserInfoList(id) {
      const res = await getUserList({
        pageNum: 1,
        pageSize: 100,
        secondDeptId: id || this.user.dept.deptId,
        isFilter: false,
      });
      this.userInfoList = res.rows;
    },

    // 巡查人员列表
    async getxcryData(id) {
      const res = await getUserList({
        pageNum: 1,
        pageSize: 100,
        // roleKey: "lwxc",
        roleKeyStr: "lwxc,xcbz",
        deptId: id || this.user.dept.deptId,
      });
      this.xcryList = res.rows;
    },



    // 获取数据
    async getEditData() {
      this.loading = true;
      const res = await gettReportRoadInfo(this.$route.query.id);

      // 获取用户列表
      this.getUserInfoList(res.data.orgId);
      // 获取部门列表
      this.getDptData(res.data.companyId);

      // 获取车辆列表
      this.getVehicleInfoList(res.data.orgId);

      // 获取巡查人员列表
      this.getxcryData(res.data.orgId);
      // 获取路段列表
      this.getRoadList(res.data.orgId);
      // 获取公司列表
      this.getCompanyList()

      if (res.data.patrolDate) {
        this.getPatrolTimesNameList(res.data.patrolDate);
      }

      // 处理节点
      if (
        res.data.childList &&
        res.data.childList[0] &&
        res.data.childList[0].nodeList &&
        res.data.childList[0].nodeList.length > 0
      ) {
        res.data.childList[0].nodeList.map((t) => {
          //  专项巡查内容 处理成数组
          // t.structureType = String(t.structureType).split(",");
          t.structureType = t.structureType ? String(t.structureType) : ''
          // 巡查类型
          t.patrolType = t.patrolType ? String(t.patrolType).split(",") : []
          t.locationType = t.locationType ? String(t.locationType) : ''

          t.fileList.map((file) => {
            file.url = this.fileSrc + file.fileUrl;
          });
        });
      }

      // 巡查人员是字符串 需要处理成数组
      res.data.patrolUserId = res.data.patrolUserId
        ? res.data.patrolUserId.split(",").map((t) => Number(t))
        : [];
      // 巡查趟次名称
      res.data.patrolTimesName = res.data.patrolTimesName
        ? res.data.patrolTimesName.split(",")
        : [];
      // 构筑物类型
      res.data.structureTypes = res.data.structureTypes
        ? res.data.structureTypes.split(",")
        : [];

      // 路产有无损坏
      res.data.isRoadLoss = res.data.isRoadLoss || res.data.isRoadLoss === 0 ? String(res.data.isRoadLoss) : ''



      if (res.data.patrolType == 1) {
        // 现场照片
        res.data.scenePhotoList = res.data.scenePhotoList || []
        res.data.scenePhotoList.map(t => {
          t.url = this.fileSrc + t.fileUrl
        })
        res.data.scenePhoto = res.data.scenePhoto ? res.data.scenePhoto.split(",") : []
      }

      this.ruleForm = res.data;

      this.ruleForm.signerId = this.ruleForm.signerId
        ? Number(this.ruleForm.signerId)
        : "";


      this.loading = false;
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

/*  图片大小 */
.uploadStyle .new_style .el-upload-list__item {
  width: 80px !important;
  height: 80px !important;
}

.uploadStyle .new_style .el-upload--picture-card {
  width: 80px !important;
  height: 80px !important;
}
</style>

<style lang="scss" scoped>
.edit_patrol {
  background-color: #f8f8f8;
  padding: 15px 25px;
  min-height: 100vh;

  .order_info {
    padding-left: 25px;
    padding-bottom: 25px;
    font-size: 14px;


    .order_base_info {
      width: 85%;
      display: flex;
      padding-bottom: 10px;
      border-bottom: 1px solid #d8d8d8;
      align-items: center;



      .order_type {
        width: 74px;
        color: #FFDDB4;
        font-weight: 600;
        display: flex;
        justify-content: center;
        align-items: center;
        background-image: url('../../../assets/images/v1.6_home/clearType.png');
        background-size: 100% 100%;
        background-repeat: no-repeat;
      }

      .order_num {
        font-weight: 800;
        margin-left: 8px;
      }
    }

    .order_info_list {
      display: flex;
      align-items: center;
      margin-top: 10px;

      .order_info_item {
        display: flex;
        align-items: center;
        margin-left: 30px;

        .item_left {
          color: #666666;
        }
      }

    }
  }

  .after_unit {
    position: relative;

    &::after {
      display: inline-block;
      content: attr(data-unit);
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
    }
  }

  .section_card {
    background-color: #fff;
    margin-bottom: 25px;

    .title {
      font-weight: bold;
      color: #000;
      margin-bottom: 10px;
      font-size: 14px;
      position: relative;
      padding: 5px 50px 5px 10px;
      background-color: #e1f1ff;
      border-radius: 0px 20px 255px 0px;
      display: inline-block;

      &::before {
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        display: inline-block;
        content: "";
        width: 3px;
        height: 80%;
        background: #349dff;
      }
    }

    .second_title {
      font-weight: bold;
      font-size: 14px;
      color: #000;
      margin: 0 15px 15px;

      &.clearfix::after {
        content: "";
        display: table;
        clear: both;
      }

      .add_table {
        padding: 0 8px;
        height: 100%;
        font-family: Source Han Sans, Source Han Sans;
        font-weight: 400;
        font-size: 14px;
        color: #2f7ef5;
        line-height: 2;
        text-align: center;
        font-style: normal;
        text-transform: none;
        border-radius: 2px 2px 2px 2px;
        border: 1px solid #2f7ef5;
        cursor: pointer;

      }
    }
  }
}
</style>
