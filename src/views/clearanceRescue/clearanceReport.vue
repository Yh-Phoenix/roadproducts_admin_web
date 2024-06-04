<!-- 清障救援服务上报 -->
<template>
  <div class="app-container">


    <div class="bg-div">


      <el-form :model="ruleForm" ref="queryForm" :rules="rules" :inline="true" label-width="140px">
        <div style="background-color: #fff; margin: 15px 0;">

          <div class="header">基础数据</div>
          <!-- <el-form-item label="单位名称" prop="companyDesc">
        <el-input
          class="w_w"
          v-model="ruleForm.companyDesc"
          disabled
        ></el-input>
      </el-form-item>
      <el-form-item label="部门名称" prop="orgDesc">
        <el-input class="w_w" v-model="ruleForm.orgDesc" disabled></el-input>
                                                                                                                            </el-form-item> -->
          <el-row>
            <!-- 
          <el-col :span="6">
            <el-form-item label="签发人" prop="singLssue">
              <el-input v-model="ruleForm.singLssue" :maxlength="11" placeholder="请输入签发人" clearable />
            </el-form-item>
                                                                                                                                </el-col> -->

            <el-col :span="6">
              <el-form-item label="签发人" prop="singLssue">
                <el-select v-model="ruleForm.singLssue" clearable placeholder="请选择签发人">
                  <el-option v-for="item in qfrList" :key="item.userId" :label="item.nickName"
                    :value="item.nickName"></el-option>
                </el-select>
              </el-form-item>
            </el-col>


            <el-col :span="6">
              <el-form-item label="报警电话" prop="policePhone" :rules="{
                required: true,
                message: '报警电话不能为空',
                trigger: 'change',
              }">
                <el-input v-model="ruleForm.policePhone" :maxlength="11" placeholder="请输入报警电话" clearable />
              </el-form-item>
            </el-col>
            <!-- <el-form-item label="所属公司" prop="companyId">
        <el-select v-model="ruleForm.companyId" clearable placeholder="请选择运营公司">
          <el-option v-for="item in depList" :key="item.deptId" :label="item.deptName" :value="item.deptId"></el-option>
        </el-select>
                                                                                                                            </el-form-item> -->
            <el-col :span="6">
              <el-form-item label="信息来源" prop="sourceId" :rules="{
                required: true,
                message: '信息来源不能为空',
                trigger: 'change',
              }">
                <el-select v-model="ruleForm.sourceId" clearable placeholder="请选择信息来源">
                  <el-option v-for="item in xxlyList" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="来电时间" prop="incomingCallDate">
                <el-date-picker v-model="ruleForm.incomingCallDate" type="datetime" format="yyyy-MM-dd HH:mm"
                  placeholder="选择日期时间">
                </el-date-picker>
              </el-form-item>
            </el-col>

          </el-row>
        </div>

        <div style="background-color: #fff; margin: 15px 0;">
          <div class="header">被救援车辆信息</div>

          <el-row>
            <el-col :span="6">
              <!-- 清障路段 -->
              <el-form-item label="所属路段" prop="sectionId">
                <el-select v-model="ruleForm.sectionId" @change="changesgld" placeholder="请选择">
                  <el-option v-for="(item, i) in lxList" :key="item.id + '-' + i" :label="item.roadDesc"
                    :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="位置类型" prop="roadSectionType">
                <el-select class="w_w" v-model="ruleForm.roadSectionType" placeholder="请选择"
                  @change="roadSectionTypeChange">
                  <el-option v-for="(item, index) in accidentLocationTypeList" :key="(index + 4) * 40"
                    :label="item.dictLabel" :value="item.dictValue"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <!-- 主线路段显示 -->
            <el-col :span="6">
              <el-form-item v-show="ruleForm.roadSectionType == 1" label="路线方向" prop="direction">
                <el-select @focus="directionFocus" v-model="ruleForm.direction" placeholder="请选择">
                  <el-option v-for="(item) in ldfx" :key="item.key" :label="item.value" :value="item.key"></el-option>
                </el-select>
                <!-- <el-input v-model="ruleForm.direction" placeholder="请输入路线方向" clearable /> -->
              </el-form-item>
            </el-col>

            <!-- 互通匝道显示 -->
            <el-col :span="6">
              <el-form-item label="所属互通" prop="interflowDesc" v-show="ruleForm.roadSectionType == 2">
                <el-select class="w_w" v-model="ruleForm.interflowDesc" placeholder="请选择" @change="changessht">
                  <el-option v-for="(item, index) in roadTypeList" :key="(index + 3) * 30" :label="item.interflowDesc"
                    :value="item.interflowDesc"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="6" v-show="ruleForm.roadSectionType == 2">
              <el-form-item label="匝道名称(方向)" prop="direction">
                <div style="display: flex;">
                  <el-select class="w_w" v-model="ruleForm.direction" placeholder="请选择">
                    <el-option v-for="(item, index) in rampList" :key="(index + 2) * 20" :label="item.rampDesc"
                      :value="item.rampCode"></el-option>
                  </el-select>
                </div>
              </el-form-item>
            </el-col>

            <!-- <el-col :span="6">
              <el-form-item label="位置" prop="accidentLocationKm">
                <div style="display: flex;">
                  <el-input placeholder="公里" v-model="ruleForm.accidentLocationKm" style="width: 120px;">
                    <template slot="prepend">{{ ruleForm.direction }}K</template>
</el-input>
<el-input placeholder="米" v-model="ruleForm.accidentLocationM" style="width: 100px;">
  <template slot="prepend">+</template>
</el-input>
</div>
</el-form-item>
</el-col> -->

            <el-col :span="6">
              <el-form-item label="桩号位置">

                <div style="display: flex">
                  <el-input placeholder="公里" v-model="ruleForm.locationKm" style="width: 110px">
                    <template slot="prepend">{{ ruleForm.roadSectionType == 2 ? ruleForm.direction : '' }}K</template>

                  </el-input>
                  <el-input placeholder="米" v-model="ruleForm.locationM" style="width: 96px">
                    <template slot="prepend">+</template>
                  </el-input>
                </div>

              </el-form-item>
            </el-col>

            <!--连接线显示 -->
            <el-col :span="6">
              <el-form-item label="所属连接线" prop="linkDesc" v-show="ruleForm.roadSectionType == 3">
                <el-select class="w_w" v-model="ruleForm.linkDesc" placeholder="请选择">
                  <el-option v-for="(item, index) in roadTypeList" :key="index" :label="item.roadDesc"
                    :value="item.roadDesc"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <!-- 其他显示 -->
            <el-col :span="6">
              <el-form-item label="位置描述" prop="direction" v-show="ruleForm.roadSectionType == 4">
                <el-input class="w_w" v-model="ruleForm.direction"></el-input>
              </el-form-item>
            </el-col>


            <!-- <el-col :span="6">
            <el-form-item label="位置">

              <div style="display: flex">
                <el-input placeholder="公里" v-model="ruleForm.locationKm" style="width: 110px">
                  <template slot="prepend">{{ ruleForm.direction }}K</template>
                </el-input>
                <el-input placeholder="米" v-model="ruleForm.locationM" style="width: 96px">
                  <template slot="prepend">+</template>
                </el-input>
              </div>

            </el-form-item>
                                                                                                                                </el-col> -->


          </el-row>
          <!--      <el-form-item label="清障服务费">-->
          <!--        <el-input-number-->
          <!--          v-model="ruleForm.qzfwf"-->
          <!--          :precision="2"-->
          <!--          placeholder="请输入清障服务费"-->
          <!--          clearable-->
          <!--        />元-->
          <!--      </el-form-item>-->
          <el-row v-for="(t, i) in ruleForm.rescueVehicleList" :key="t.id">

            <el-col :span="6">
              <el-form-item label="客户姓名">
                <el-input v-model="t.rescuedName" placeholder="请输入客户姓名" clearable />

              </el-form-item>
              <el-form-item label="客户电话">
                <el-input v-model="t.rescuedPhone" placeholder="请输入客户电话" clearable />
              </el-form-item>
            </el-col>




            <el-col :span="6">
              <el-form-item label="车牌号码">
                <el-input v-model="t.rescuedWreckerNumber" :maxlength="11" placeholder="请输入车牌号" clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="车辆类型">
                <!-- 没改 -->
                <el-select v-model="t.vehicleType" clearable placeholder="请选择车型">
                  <el-option v-for="item in cxList" :key="item.dictValue" :label="item.dictLabel"
                    :value="item.dictValue"></el-option>
                </el-select>
              </el-form-item>



            </el-col>

            <!-- 没改 -->
            <el-col :span="6">
              <el-row>

                <el-col :span="18">
                  <el-form-item label-width="80px" label="清障类型" :prop="'rescueVehicleList.' + i + '.qzLx'" :rules="{
                    required: true,
                    message: '清障类型不能为空',
                    trigger: 'change',
                  }">
                    <el-select v-model="t.qzLx" clearable placeholder="请选择事故类型">
                      <el-option v-for="item in sglxList" :key="item.dictValue" :label="item.dictLabel"
                        :value="item.dictValue"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>

                <el-col :span="3">
                  <el-button v-if="i == 0 && i < 3" type="primary" @click="addVehicle">添加</el-button>
                  <el-button v-else type="danger" @click.prevent="removeVehicle(t)">删除</el-button>

                </el-col>

              </el-row>

            </el-col>
          </el-row>

          <!--      <el-form-item label="品牌">-->
          <!--        <el-input v-model="ruleForm.brand" placeholder="请输入品牌" clearable />-->
          <!--      </el-form-item>-->
          <el-row>
            <el-col :span="12">
              <el-form-item label="事件描述">
                <el-input v-model="ruleForm.note" type="textarea" :rows="4" placeholder="请输入" style="width: 625px"
                  clearable />
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="注意事项">
                <el-input v-model="ruleForm.record" type="textarea" :rows="4" placeholder="请输入注意事项" style="width: 625px"
                  clearable />
              </el-form-item>
            </el-col>


          </el-row>
          <!-- <br />
      <div class="header">派发信息</div>
      <el-form-item label="清障车牌号" prop="wreckerNumberId">
        <el-select v-model="ruleForm.wreckerNumberId" placeholder="请选择">
          <el-option
            v-for="(item, index) in cllist"
            :key="index"
            :label="item.vehicleNo"
            :value="item.id"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="清障司机" prop="driverId">
        <el-select
          v-model="ruleForm.driverId"
          clearable
          placeholder="请选择清障司机"
        >
          <el-option
            v-for="item in qzsjList"
            :key="item.userId"
            :label="item.nickName"
            :value="item.userId"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="清障人员" prop="personnelIds">
        <el-select
          v-model="ruleForm.personnelIds"
          multiple
          clearable
          placeholder="请选择清障人员"
        >
          <el-option
            v-for="item in qzryList"
            :key="item.userId"
            :label="item.nickName"
            :value="item.userId"
          ></el-option>
        </el-select>
                                                                                                                            </el-form-item> -->
        </div>


        <div v-if="$route.query.id" style="background-color: #fff; margin-bottom: 15px;">
          <div class="header">派发信息</div>

          <el-row>
            <el-col :span="6">
              <el-form-item class="" el-form-item label="单位名称" prop="company">
                <el-row>
                  <el-col :span="12">
                    <el-input class="w_w change-input-w change-input-w2 " v-model="ruleForm.company" disabled>
                    </el-input>

                  </el-col>

                  <el-col :span="12">
                    <el-input class="w_w change-input-w change-input-w2 " v-model="ruleForm.orgDesc" disabled>
                    </el-input>
                  </el-col>

                </el-row>

              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="清障车牌号" prop="wreckerNumberId" :rules="{
                required: true,
                message: '清障车牌号不能为空',
                trigger: 'change',
              }">
                <el-select @change="setItemWreckerNumber2" v-model="ruleForm.wreckerNumberId" :placeholder="'请选择'">
                  <el-option v-for="(item, index) in cllist" :key="index" :label="item.vehicleNo"
                    :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="6" v-show="ruleForm.wreckerNumberId != 'third'">

              <el-form-item label="清障司机" prop="driverId" :rules="{
                required: ruleForm.wreckerNumberId == 'third' ? false : true,
                message: '清障司机不能为空',
                trigger: 'change',
              }">
                <el-select @change="setItemDriver2" v-model="ruleForm.driverId" clearable placeholder="请选择清障司机">
                  <el-option v-for="item in qzsjList" :key="item.userId" :label="item.nickName"
                    :value="item.userId"></el-option>
                </el-select>

              </el-form-item>

            </el-col>

            <!-- 选择第三方后显示 -->
            <el-col :span="6" :style="{ height: ruleForm.wreckerNumberId == 'third' ? '120px' : '50px' }"
              v-show="ruleForm.wreckerNumberId == 'third'">
              <el-form-item label="清障车牌号" prop="wreckerNumber" :rules="{
                required: ruleForm.wreckerNumberId == 'third' ? true : false,
                message: '清障车牌不能为空',
                trigger: 'change',
              }">
                <el-input required class="w_w change-input-w " v-model="ruleForm.wreckerNumber" placeholder="请输入清障车牌号">
                </el-input>
              </el-form-item>

              <el-form-item style="position: relative;z-index: 1;" label="清障司机" prop="driver" :rules="{
                required: ruleForm.wreckerNumberId == 'third' ? true : false,
                message: '清障司机不能为空',
                trigger: 'change',
              }">
                <el-input class="w_w change-input-w" v-model="ruleForm.driver" placeholder="请输入清障司机">
                </el-input>
              </el-form-item>

            </el-col>


            <el-col :span="6">

              <el-form-item label-width="80px" label="清障人员" prop="personnelIds" :rules="{
                required: true,
                message: '清障人员不能为空',
                trigger: 'change',
              }">
                <el-row>
                  <el-col :span="20">
                    <el-select ref="selectLabel" @change="setItemPersonnel2" v-model="ruleForm.personnelIds" multiple
                      clearable placeholder="请选择清障人员">
                      <el-option v-for="item in qzryList" :key="item.userId" :label="item.nickName"
                        :value="item.userId"></el-option>
                    </el-select>
                  </el-col>
                </el-row>
              </el-form-item>
            </el-col>


          </el-row>

        </div>

        <!-- 是否收取费用 -->
        <div v-if="$route.query.id && ruleForm.status == 9" style="background-color: #fff; margin-bottom: 15px;">
          <div class="header">是否收取费用</div>

          <el-row>
            <el-col :span="6">
              <el-form-item label="收取状态">
                <el-select v-model="ruleForm.isChargeFees" :placeholder="'请选择是否收取费用'">
                  <el-option v-for="(item, index) in handleMoney" :key="index" :label="item.label"
                    :value="item.value"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6" v-if="ruleForm.isChargeFees == 2">
              <el-form-item label="未收取费用原因">
                <el-input v-model="ruleForm.notChargeFeesReason" placeholder="请输入未收取费用原因" clearable />
              </el-form-item>
            </el-col>
          </el-row>

        </div>



        <div v-if="!$route.query.id" style="background-color: #fff; margin: 15px 0;">

          <div style=" min-height: 180px;">

            <div class="header">派发信息</div>



            <div v-for="(item, index) in ruleForm.rescueList" :key="(index + 1) * 10" class="r__wrap">

              <el-row>
                <el-col :span="6">
                  <el-form-item class="" el-form-item label="单位名称" prop="company">
                    <el-row>
                      <el-col :span="12">

                        <el-input class="w_w change-input-w change-input-w2 " v-model="item.company"
                          :disabled="index == 0" v-if="index == 0">
                        </el-input>

                        <el-select v-else class="change-input-w2" @focus="setRescueListI($event, index)"
                          @change="setItemCompany($event, index)" v-model="item.companyId" clearable placeholder="请选择">

                          <el-option v-for="item in item.depList" :key="item.deptId" :label="item.deptName"
                            :value="item.deptId"></el-option>
                        </el-select>


                      </el-col>

                      <el-col :span="12">
                        <!-- <el-input class="w_w change-input-w2" v-model="item.orgDesc" :disabled="index == 0"
                                                                                                                                              v-if="index == 0"></el-input> -->

                        <!-- <el-select class="change-input-w2" @focus="setRescueListI($event, index)"
                        @change="setItemOrg($event, index)" v-else v-model="item.orgId" clearable placeholder="请选择">
                        <el-option v-for="item in item.orgList" :key="item.deptId" :label="item.deptName"
                          :value="item.deptId"></el-option>
                                                                                                                                            </el-select> -->

                        <div class="change-input-w2">
                          <el-cascader :show-all-levels="false" @focus="setRescueListI($event, index)"
                            popper-class="change-input-w2" ref="myCascader" :key="item.cascaderKey"
                            :options="item.DWList" @change="setItemOrg($event, index)" :props="{ value: 'id' }"
                            :disabled="item.DWList.length == 0 && index != 0"></el-cascader>
                        </div>


                      </el-col>

                    </el-row>

                  </el-form-item>
                </el-col>

                <!-- <el-col :span="6">
                <el-form-item class="change-input-w" label="部门名称" prop="orgDesc">
                  <el-input class="w_w" v-model="item.orgDesc" :disabled="index == 0" v-if="index == 0"></el-input>
                  <el-select @focus="setRescueListI($event, index)" @change="setItemOrg" v-else v-model="item.orgId"
                    clearable placeholder="请选择">
                    <el-option v-for="item in item.orgList" :key="item.deptId" :label="item.deptName"
                      :value="item.deptId"></el-option>
                  </el-select>
                </el-form-item>
                                                                                                                                    </el-col> -->

                <el-col :span="6">
                  <el-form-item label="清障车牌号" :prop="'rescueList.' + index + '.wreckerNumberId'" :rules="{
                    required: true,
                    message: '清障车牌号不能为空',
                    trigger: 'change',
                  }">
                    <el-select @focus="setRescueListI($event, index)" @change="setItemWreckerNumber"
                      v-model="item.wreckerNumberId" :placeholder="'请选择'">
                      <el-option v-for="(item, index) in item.cllist" :key="index" :label="item.vehicleNo"
                        :value="item.id"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>


                <el-col :span="6" v-show="item.wreckerNumberId != 'third'">

                  <el-form-item label="清障司机" :prop="'rescueList.' + index + '.driverId'" :rules="{
                    required: item.wreckerNumberId == 'third' ? false : true,
                    message: '清障司机不能为空',
                    trigger: 'change',
                  }">
                    <el-select @focus="setRescueListI($event, index)" @change="setItemDriver" v-model="item.driverId"
                      clearable placeholder="请选择清障司机">
                      <el-option v-for="item in item.qzsjList" :key="item.userId" :label="item.nickName"
                        :value="item.userId"></el-option>
                    </el-select>

                  </el-form-item>

                </el-col>

                <!-- 选择第三方后显示 -->
                <el-col :span="6" :style="{ height: index == 0 ? '50px' : '' }"
                  v-show="item.wreckerNumberId == 'third'">
                  <el-form-item label="清障车牌号" :prop="'rescueList.' + index + '.wreckerNumber'" :rules="{
                    required: item.wreckerNumberId == 'third' ? true : false,
                    message: '清障车牌不能为空',
                    trigger: 'change',
                  }">
                    <el-input required class="w_w change-input-w " v-model="item.wreckerNumber" placeholder="请输入清障车牌号">
                    </el-input>
                  </el-form-item>

                  <el-form-item style="position: relative;z-index: 1;" label="清障司机"
                    :prop="'rescueList.' + index + '.driver'" :rules="{
                      required: item.wreckerNumberId == 'third' ? true : false,
                      message: '清障司机不能为空',
                      trigger: 'change',
                    }">
                    <el-input class="w_w change-input-w" v-model="item.driver" placeholder="请输入清障司机">
                    </el-input>
                  </el-form-item>

                </el-col>


                <el-col :span="6">

                  <el-form-item label-width="80px" label="清障人员" :prop="'rescueList.' + index + '._personnelIds'" :rules="{
                    required: true,
                    message: '清障人员不能为空',
                    trigger: 'change',
                  }">
                    <el-row>
                      <el-col :span="20">
                        <el-select @focus="setRescueListI($event, index)" @change="setItemPersonnel"
                          v-model="item._personnelIds" multiple clearable placeholder="请选择清障人员">
                          <el-option v-for="item in item.qzryList" :key="item.userId" :label="item.nickName"
                            :value="item.userId"></el-option>
                        </el-select>
                      </el-col>
                      <el-col :span="4">
                        <el-button v-if="(ruleForm.rescueList.length > 1 || isCooperate) && index == 0" type="primary"
                          @click.prevent="addDomain(index)">添加</el-button>

                        <el-button v-if="index != 0" type="danger" @click.prevent="removeDomain(item)">删除</el-button>
                      </el-col>
                    </el-row>
                    <!-- <el-button v-if="ruleForm.coordinate == 1" type="primary" @click.prevent="addDomain(index)">添加</el-button>
                <el-button v-if="ruleForm.coordinate == 1 && index != 0" type="danger"
                                                                                                                                        @click.prevent="removeDomain(item)">删除</el-button> -->
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row v-if="index == 0">
                <el-col :span="6">
                  <el-form-item label=" ">

                    <!-- <el-select @change="setCoordinate" v-model="ruleForm.coordinate" placeholder="请选择">
                    <el-option v-for="item in coordinateLs" :key="item.value" :label="item.label" :value="item.value">
                    </el-option>
                                                                                                                                        </el-select> -->

                    <div class="cooperate-div" :class="{ 'active': isCooperate }" @click="setCoordinate()">
                      是否需要其他单位出车配合

                      <div class="icon" v-show="isCooperate">

                        <svg t="1691142899572" class="icon" viewBox="0 0 1024 1024" version="1.1"
                          xmlns="http://www.w3.org/2000/svg" p-id="2368" width="11" height="11">
                          <path
                            d="M843.693959 293.609061 425.255869 712.056362 186.145026 472.947566 66.579883 592.504522 425.255869 951.165158 963.260126 413.174204Z"
                            p-id="2369" fill="#fff"></path>
                        </svg>


                      </div>
                    </div>

                  </el-form-item>
                </el-col>

                <el-col :span="8" v-show="isCooperate">
                  <el-form-item label="配合原因" prop="coordinateReason" :rules="{
                    required: isCooperate ? true : false,
                    message: '配合原因不能为空',
                    trigger: 'blur',
                  }">
                    <el-input required v-model="ruleForm.coordinateReason" type="textarea" :rows="2"
                      placeholder="请输入配合原因" style="width: 320px" clearable />
                  </el-form-item>
                </el-col>

              </el-row>






            </div>



          </div>



          <!-- <el-form-item label="被救援人" prop="rescuedName">
        <el-input v-model="ruleForm.rescuedName" placeholder="请输入清障车牌号" clearable />
                                                                                                                            </el-form-item>-->




        </div>
      </el-form>

      <div class="btns" style=" display: flex;justify-content: center;">
        <el-button @click="resetForm('queryForm')">取消</el-button>
        <el-button type="primary" @click="submitForm('queryForm')">{{
          $route.query.id ? "保存" : "提交并发单"
        }}</el-button>
      </div>
    </div>

  </div>
</template>
<script>
import moment from "moment";
import {
  getDeptList,
  getDictList,
  getUserList,
  getMainRoadInfoList,
  gettVehicleInfo,
  getSystemDeptLists,
  reqRoadProductsList,
  noFilterDepartmentList,
  noFilterPersonnelVehicles
} from "@/api/common.js";
import { TreeDept } from "@/api/system/dept";
import {
  getlistRoadInfoByType,
} from "@/api/roadProducts/tReportAccidentInfo";

import { addClearanceRescue, updateStatus, getInfo, addInvoice, getCompanyList, getDepartmentAndSquadron } from "@/api/clearanceRescue/index.js";
export default {
  data() {
    return {
      // 是否收取费用
      handleMoney: [
        {
          value: 1,
          label: '是'
        },
        {
          value: 2,
          label: '否'
        }
      ],
      rescueVehicleList_i: 0,
      rescueList_i: 0,
      cllist: [],
      ldfx: [],
      lxList: [],
      depList: [],
      xxlyList: [],
      cxList: [],
      sglxList: [],
      // 清障司机列表
      qzsjList: [],
      // 清障人员列表
      qzryList: [],
      // 位置类型数据
      accidentLocationTypeList: [],
      // 签发人列表
      qfrList: [],
      ruleForm: {
        // 车牌号码
        vehicleNum: '',
        coordinateReason: '',//配合原因
        companyDesc: "",
        singLssue: "", //签发人
        singLssueId: "",
        sourceId: null, // 信息来源
        incomingCallDate: null, //来电时间
        section: null, //清障路段
        sectionId: null,
        direction: null, //路线方向
        qzfwf: null,
        companyId: null,
        company: null, // 单位名称
        policePhone: null, //报警电话
        rescuedWreckerNumber: null,
        vehicleModelid: null, //车辆类型
        sglxId: null, //清障类型
        note: null, //事件描述
        wreckerNumberId: null,
        wreckerNumber: null, //车牌号码
        // 清障司机
        driver: null,
        driverId: null,
        personnelIds: null,
        personnel: null,
        rescuedName: null, //客户姓名
        record: "", //注意事项
        brand: "",
        qzLx: '',
        // 位置类型
        roadSectionType: '',
        //
        direction: '',
        coordinate: "2",

        // 派发信息
        rescueList: [

        ],

        // 添加多个被救援车辆信息
        rescueVehicleList: [
          {
            rescuedName: "",
            rescuedPhone: '',
            qzLx: "",
            vehicleType: "",
            rescuedWreckerNumber: "",
            cxList: [],
            sglxList: [],
          }
        ],

      },
      rules: {
        policePhone: [
          { required: true, message: "请输入", trigger: "blur" },
          {
            pattern: /^1[3456789]\d{9}$/,
            message: "手机号码格式不正确",
            trigger: "blur",
          },
        ],
        singLssue: [{ required: true, message: "请选择", trigger: "change" }],
        companyId: [{ required: true, message: "请选择", trigger: "change" }],
        sourceId: [{ required: true, message: "请选择", trigger: "change" }],
        incomingCallDate: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        sectionId: [{ required: true, message: "请选择", trigger: "change" }],
        direction: [{ required: true, message: "请输入", trigger: "blur" }],
        coordinateReason: [{ required: true, message: "请输入", trigger: "blur" }],
        qzfwf: [{ required: true, message: "请输入", trigger: "blur" }],
        rescuedWreckerNumber: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        vehicleModelid: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        note: [
          {
            required: true,
            message: "请输入",
            trigger: "blur",
          },
        ],
        sglxId: [{ required: true, message: "请选择", trigger: "change" }],
        wreckerNumberId: [
          { required: true, message: "请输入", trigger: "blur" },
        ],
        driverId: [{ required: true, message: "请选择", trigger: "change" }],
        personnelIds: [
          { required: true, message: "请选择", trigger: "change" },
        ],
        rescuedName: [{ required: true, message: "请选择", trigger: "blur" }],
        record: [
          {
            required: true,
            message: "请输入",
            trigger: "blur",
          },
        ],
        brand: [
          {
            required: true,
            message: "请输入",
            trigger: "blur",
          },
        ],
      },
      coordinateLs: [
        {
          value: "1",
          label: "是",
        },
        {
          value: "2",
          label: "否",
        },
      ],
      roadTypeList: [],
      rampList: [], // 匝道名称列表

      // 是否需要其他单位出车配合
      isCooperate: false,
    };
  },
  created() {
    const user = this.$store.getters.userInfo;
    // console.log(user);
    this.ruleForm.singLssueId = user.userId;
    if (this.$route.query.id) {
      this.getInfo();
      return
    } else {
      this.getCdList();
      this.getMainRoadInfoData();
      this.initData()
    }

    // 车牌号码根据改变中队来获取 所以就不需要执行获取车牌号码的方法
    // this.gettVehicleInfoList();
    this.getDptData();

  },
  methods: {

    // 修改按钮进来的
    setItemWreckerNumber2(e) {
      // 如果是第三方 什么都不做
      if (e == 'third') {
        this.ruleForm.wreckerNumber = ''
        this.ruleForm.driverId = ''
        this.ruleForm.driver = ''
        return
      }
      this.ruleForm.wreckerNumber = this.cllist.filter((e) => e.id == this.ruleForm.wreckerNumberId)[0]?.vehicleNo;
    },

    // 选完司机后把拿到的label传过去
    setItemDriver2(e) {

      if (!e) {
        this.ruleForm.driver = ''
        return
      }

      this.qzsjList.map(t => {
        if (t.userId == e) {
          this.ruleForm.driver = t.nickName
        }
      })
    },

    setItemPersonnel2(e) {
      let newData = []
      // 把选中的id筛选出来 
      e.map(item => {
        newData.push(this.qzryList.find(t => item == t.userId))
      })
      this.ruleForm.personnel = newData.map(t => t.nickName).join(',')
    },

    directionFocus() {
      if (!this.ruleForm.sectionId) {
        this.$message({
          message: '请先选择所属路段',
          type: 'warning'
        })
      }
    },

    // 选择所属路段
    changesgld(value) {

      this.ldfx = this.lxList.filter((e) => e.id == value)[0]?.ldfxList;
      this.ruleForm.roadSectionType = ''
    },

    // 位置类型选择框
    roadSectionTypeChange(lineType) {
      // this.ldfx = this.lxList.filter((e) => e.id == this.ruleForm.sectionId)[0]?.ldfxList;
      this.rampList = []
      this.ruleForm.interflowDesc = ''
      this.ruleForm.direction = ''
      this.getlistRoadInfoByTypeData(lineType)
    },

    // 选择所属互通
    changessht(type) {
      if (!type) {
        this.ruleForm.direction = ''
      }
      this.roadTypeList.map(e => {
        if (e.interflowDesc == this.ruleForm.interflowDesc) {
          this.rampList = e.rampList
          return
        }
      })
    },
    async getlistRoadInfoByTypeData(lineType, type) {
      const res = await getlistRoadInfoByType({ lineType, id: this.ruleForm.sectionId })
      this.roadTypeList = res.rows
      if (this.ruleForm.interflowDesc) {
        this.changessht(type)
      }
    },

    setCoordinate() {
      // 点击出车配合按钮修改他状态
      this.isCooperate = !this.isCooperate
      if (this.isCooperate) this.initData();
      else this.ruleForm.rescueList = [this.ruleForm.rescueList[0]];
    },
    initData() {
      this.addDomain(1);
    },
    setRescueListI(e, i) {
      this.rescueList_i = i;
    },
    setRescueVehicleListI(e, i) {
      this.rescueVehicleList_i = i;
    },
    // 公司选择
    async setItemCompany(e, i) {
      // 当点击右边清除图标时 是不会触发改变索引的方法 所以需要手动改(这里改的话其实就不用写setRescueListI这个函数了)
      this.rescueList_i = i;

      // 点击右边清除图标 
      if (!e) {
        this.ruleForm.rescueList[this.rescueList_i].cascaderKey++
        console.log(this.ruleForm.rescueList[this.rescueList_i]);
        this.ruleForm.rescueList[this.rescueList_i].orgId = ''
        return
      }

      this.ruleForm.rescueList[this.rescueList_i].cascaderKey = 0
      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.company = param.depList.filter(
        (e) => e.deptId == param.companyId
      )[0]?.deptName;

      const res1 = await getSystemDeptLists({
        parentId: "",
        ancestors: e,
        status: 0,
        type: "101",
      });
      // console.log(res1);

      const res2 = await noFilterDepartmentList(param.companyId)
      this.ruleForm.rescueList[this.rescueList_i].DWList = res2?.data;
      this.ruleForm.rescueList[this.rescueList_i].cascaderKey++

      // const res1 = await getDepartmentAndSquadron({ancestors: e,})

      this.ruleForm.rescueList[this.rescueList_i].orgList = res1?.data;
    },

    // 选择部门
    async setItemOrg(id, i) {
      let e = id[id.length - 1]
      this.ruleForm.rescueList[i].orgId = e
      // console.log(this.ruleForm.rescueList[i].orgId);
      // 把当前选择的车辆id清空
      this.ruleForm.rescueList[i].wreckerNumberId = ''
      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.orgDesc = this.$refs.myCascader[0].getCheckedNodes()[0]?.label
      // param.orgDesc = param.orgList.filter(
      //   (e) => e.deptId == param.orgId
      // )[0]?.deptName;
      // console.log(param.orgDesc);

      // const res1 = await reqRoadProductsList({ orgId: e, isFilter: 2 });
      const res2 = await noFilterPersonnelVehicles(e, { vehicleClass: 2 });
      // console.log(res1);
      this.ruleForm.rescueList[this.rescueList_i].cllist = res2?.data.vehicles.filter(t => t.vehicleNo);
      this.ruleForm.rescueList[this.rescueList_i].qzsjList = res2?.data.users.filter(t => t.nickName);
      this.ruleForm.rescueList[this.rescueList_i].qzryList = res2?.data.users.filter(t => t.nickName);
      // console.log(this.ruleForm.rescueList[this.rescueList_i]);
      // this.ruleForm.rescueList[this.rescueList_i].cllist = res1?.rows;
      // 在每个清障车牌后面加个第三方
      this.ruleForm.rescueList[this.rescueList_i].cllist.push({ id: 'third', vehicleNo: '第三方' })

    },

    // 选择车牌
    async setItemWreckerNumber(e) {
      const param = this.ruleForm.rescueList[this.rescueList_i];

      // 如果是第三方 什么都不做
      if (e == 'third') {
        this.ruleForm.rescueList[this.rescueList_i].wreckerNumber = ''
        this.ruleForm.rescueList[this.rescueList_i].driverId = ''
        this.ruleForm.rescueList[this.rescueList_i].driver = ''
        return
      }
      param.wreckerNumber = param.cllist.filter((e) => e.id == param.wreckerNumberId)[0]?.vehicleNo;

      // const res1 = await getUserList({
      //   orgId: "",
      //   roleKey: "qzjy",
      //   isFilter: true,
      //   pageNum: 1,
      //   deptId: this.ruleForm.rescueList[this.rescueList_i].orgId,
      // });
      // // console.log(res1);
      // this.ruleForm.rescueList[this.rescueList_i].qzsjList = res1?.rows;
      // this.ruleForm.rescueList[this.rescueList_i].qzryList = res1?.rows;
    },
    // 选择司机
    async setItemDriver(e) {
      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.driver = param.qzsjList.filter(
        (e) => e.userId == param.driverId
      )[0]?.nickName;
    },
    async setItemPersonnel(e) {
      const param = this.ruleForm.rescueList[this.rescueList_i];
      param.personnel = param.qzryList
        .filter((e) => param._personnelIds.includes(e.userId))
        .map((v) => v.nickName)
        .join(",");

      param.personnelIds = param._personnelIds.join(",");
    },
    async addVehicle() {
      this.rescueVehicleList_i = this.ruleForm.rescueVehicleList.length;
      this.ruleForm.rescueVehicleList.push({
        rescuedName: "",
        rescuedPhone: '',
        qzLx: "",
        vehicleType: "",
        rescuedWreckerNumber: "",
        cxList: [],
        sglxList: [],
      });

      const res11 = await getDictList({ dictType: "qzjy_bjyc_type" });
      this.ruleForm.rescueVehicleList[this.rescueVehicleList_i].cxList = res11.rows;

      const res2 = await getDictList({ dictType: "qzjy_qzlx" });
      this.ruleForm.rescueVehicleList[this.rescueVehicleList_i].sglxList = res2.rows;

    },
    async addDomain(index) {

      this.rescueList_i = this.ruleForm.rescueList.length;

      this.ruleForm.rescueList.push({
        orgId: "",
        orgDesc: "",
        companyId: "",
        company: "",
        wreckerNumberId: "",
        wreckerNumber: "",
        driverId: "",
        driver: "",
        personnelIds: "",
        _personnelIds: "",
        personnel: "",
        depList: [],
        orgList: [],
        cllist: [],
        qzsjList: [],
        qzryList: [],
        DWList: [],
        cascaderKey: 0
      });


      // const res1 = await getSystemDeptLists({
      //   parentId: "",
      //   ancestors: 100,
      //   status: 0,
      //   type: 1,
      // });
      const res1 = await getCompanyList()
      this.ruleForm.rescueList[this.rescueList_i].depList = res1?.data;

      if (this.rescueList_i == 0) {
        // 第一次就拿当前账号的公司id去获取部门列表
        const res2 = await TreeDept(this.$store.getters.userInfo.companyId)
        this.ruleForm.rescueList[this.rescueList_i].DWList = res2?.data;
        this.ruleForm.rescueList[this.rescueList_i].cascaderKey++

      }
      // console.log(this.ruleForm.rescueList);

      // setTimeout(() => {
      //   this.ruleForm.rescueList.map(t => {

      //     if (t.companyId == 99 || t.orgId == 99) {
      //       t.companyId = ''
      //       t.company = ''
      //       t.orgId = ''
      //       t.orgDesc = ''
      //     }
      //   })
      // }, 500);



    },
    removeDomain(item) {
      var index = this.ruleForm.rescueList.indexOf(item);
      if (index !== -1) {
        this.ruleForm.rescueList.splice(index, 1);
      }

      // 当是否需要其他单位出车的数据为默认值时 也就是不需要派车 隐藏添加按钮和修改出车配合按钮样式 
      this.isCooperate = this.ruleForm.rescueList.length == 1 ? !this.isCooperate : this.isCooperate

    },
    removeVehicle(item) {
      var index = this.ruleForm.rescueVehicleList.indexOf(item);
      if (index !== -1) {
        this.ruleForm.rescueVehicleList.splice(index, 1);
      }
    },
    async gettVehicleInfoList() {
      const user = this.$store.getters.userInfo;
      // const res = await gettVehicleInfo({ orgId: user.deptId })
      const res = await gettVehicleInfo({ vehicleClass: "2" });
      // console.log(res.rows);  
      this.cllist = res.rows;
      this.ruleForm.rescueList[0].cllist = res.rows;
      this.ruleForm.rescueList[0].cllist.push({ id: 'third', vehicleNo: '第三方' })
    },
    async getMainRoadInfoData(id) {
      const user = this.$store.getters.userInfo;
      // const res = await getMainRoadInfoList({ orgId: user.dept.deptId })
      const res = await getMainRoadInfoList({
        orgId: "",
        pageNum: 1,
        pageSize: 1000
      });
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
      this.lxList = res.rows;
      if (id) {
        this.ldfx = this.lxList.filter((e) => e.id == this.ruleForm.sectionId)[0]?.ldfxList;
      }

    },

    // 点击修改按钮进来  派发信息模块的请求
    async modifyInit() {

      // 根据部门id拿到车牌列表 司机列表 清障人员列表
      const res2 = await noFilterPersonnelVehicles(this.ruleForm.orgId);
      console.log(res2);
      this.cllist = res2?.data.vehicles.filter(t => t.vehicleNo);
      this.qzsjList = res2?.data.users.filter(t => t.nickName);
      this.qzryList = res2?.data.users.filter(t => t.nickName);
      this.cllist.push({ id: 'third', vehicleNo: '第三方' })

    },

    async getInfo() {
      const res = await getInfo(this.$route.query.id);
      // let arr = res.data.personnelIds.split(",");
      // res.data.personnelIds = arr.map((e) => Number(e));
      res.data.driverId = Number(res.data.driverId);
      res.data.companyId = Number(res.data.companyId);
      res.data.sourceId = String(res.data.sourceId);
      this.ruleForm = res.data;
      //  清障人员是多选 需要处理成数组  且是数字数组 否则会显示数字
      this.ruleForm.personnelIds = this.ruleForm.personnelIds ? this.ruleForm.personnelIds.split(',').map(t => Number(t)) : []
      this.ruleForm.roadSectionType = this.ruleForm.roadSectionType ? String(this.ruleForm.roadSectionType) : ''
      this.ruleForm.rescueVehicleList.map(t => {
        t.vehicleType = t.vehicleType ? String(t.vehicleType) : ''
        t.qzLx = t.qzLx ? String(t.qzLx) : ''
      })
      this.getCdList();
      if (this.ruleForm.sectionId) {
        this.getMainRoadInfoData(this.ruleForm.sectionId);
      } else {
        this.getMainRoadInfoData()
      }

      if (this.ruleForm.roadSectionType == 2 || this.ruleForm.roadSectionType == 3) {
        this.getlistRoadInfoByTypeData(this.ruleForm.roadSectionType, 1)
      }

      this.modifyInit()

    },

    async getDptData() {
      const res = await getDeptList({
        parentId: 100,
        status: 0,
        orgTypeStr: "1,2",
      });


      this.depList = res.data;
      const user = this.$store.getters.userInfo;
      this.ruleForm.companyId = user.companyId;
      this.ruleForm.companyDesc = user.companyName;
      this.ruleForm.orgId = user.dept.deptId;
      this.ruleForm.orgDesc = user.dept.deptName;

      // --
      this.ruleForm.rescueList[0].companyId = user.companyId;
      this.ruleForm.rescueList[0].company = user.companyName;
      this.ruleForm.rescueList[0].orgId = user.dept.deptId;
      this.ruleForm.rescueList[0].orgDesc = user.dept.deptName;
    },
    async getCdList() {
      const user = this.$store.getters.userInfo;

      // 签发人列表请求
      const { rows } = await getUserList({
        // orgId: user.dept.deptId,
        pageNum: 1,
        pageSize: 100,
        secondDeptId: user.dept.deptId,
        isFilter: false
      });

      this.qfrList = rows

      // { dictType: 'qzjy_xxly' }
      const res1 = await getDictList({ dictType: "qzjy_xxly" });
      this.xxlyList = res1.rows;
      // 车辆类型获取
      const res11 = await getDictList({ dictType: "qzjy_bjyc_type" });
      this.cxList = res11.rows;
      this.ruleForm.rescueVehicleList[0].cxList = res11.rows;

      // 获取位置类型
      const accidentLocationTypeList = await getDictList({ dictType: "accident_location_type" });
      this.accidentLocationTypeList = accidentLocationTypeList.rows;

      // { dictType: 'qzjy_sglx' }
      const res2 = await getDictList({ dictType: "qzjy_qzlx" });
      this.sglxList = res2.rows;
      this.ruleForm.rescueVehicleList[0].sglxList = res2.rows;
      // { roleKey: 'qzsj' }

      // 如果是修改 那下面请求是不需要发送
      if (this.$route.query.id) {
        return
      }


      // 司机列表和清障人员列表通过选择部门获取 所以不需要执行下面
      // const res3 = await getUserList({
      //   orgId: user.dept.deptId,
      //   pageNum: 1,
      //   roleKey: "qzjy",
      // });
      // this.qzsjList = res3.rows;
      // this.ruleForm.rescueList[0].qzsjList = res3.rows;
      // const res4 = await getUserList({
      //   orgId: user.dept.deptId,
      //   roleKey: "qzjy",
      //   pageNum: 1
      // });
      // this.qzryList = res4.rows;
      // this.ruleForm.rescueList[0].qzryList = res4.rows;



    },
    async submitForm(formName) {
      this.$refs[formName].validate(async (valid) => {

        if (valid) {

          if (!this.ruleForm.singLssue) {
            this.$message.warning('请选择签发人')
            return
          }

          if (!this.ruleForm.policePhone) {
            this.$message.warning('请输入报警电话')
            return
          }

          if (!this.ruleForm.sourceId) {
            this.$message.warning('请选择信息来源')
            return
          }

          if (!this.ruleForm.incomingCallDate) {
            this.$message.warning('请选择来电时间')
            return
          }

          if (!this.ruleForm.sectionId) {
            this.$message.warning('请选择所属路段')
            return
          }
          // 增加时相同车牌号和名字时不能新增
          let num = 0
          const result = this.ruleForm.rescueVehicleList.reduce((acc, curr) => {
            if (acc[curr.rescuedName]) {
              acc[curr.rescuedName]++;
            } else {
              acc[curr.rescuedName] = 1;
            }
            if (acc[curr.rescuedWreckerNumber]) {
              acc[curr.rescuedWreckerNumber]++;
            } else {
              acc[curr.rescuedWreckerNumber] = 1;
            }
            return acc;
          }, {});
          for (const key in result) {
            if (result[key] > 1) {
              num += result[key]
            }
          }
          if (num >= 4) {
            this.$message.warning('被救援车辆信息已添加！')
            return
          }



          const param = { ...this.ruleForm,rescueType:1 };

          if (param.roadSectionType == 2) {
            param.rampCode = param.direction
            param.direction = this.rampList.filter(e => e.rampCode == param.direction)[0] ? this.rampList.filter(e => e.rampCode == param.direction)[0].rampDesc : param.direction
          }


          param.incomingCallDate = moment(param.incomingCallDate).format(
            "YYYY-MM-DD HH:mm:ss"
          );

          param.section = this.lxList.filter(
            (e) => e.id == param.sectionId
          )[0]?.roadDesc;

          let url = "add";
          if (this.$route.query.id) {
            param.personnelIds = param.personnelIds.join(',')
            param.isThirdPartyVehicle = 0
            if (param.wreckerNumberId == "third") {
              param.isThirdPartyVehicle = 1
            }
            url = "edit";
          }
          // param.personnelIds = String(param.personnelIds[0])
          if (param.rescueList && param.rescueList.length > 0) {

            this.ruleForm.rescueList.map(t => {
              t.coordinateReason = this.ruleForm.coordinateReason
            })

            param.rescueList.map(t => {
              delete t.cllist
              delete t.orgList
              delete t.qzsjList
              t.isThirdPartyVehicle = 0
              if (t.wreckerNumberId == "third") {
                t.isThirdPartyVehicle = 1
              }
            })


          }
            // console.log(param);
            // return
          const res = await addClearanceRescue(param, url);
          if (url == 'edit' && param.status == 9 && param.isChargeFees == 1) {
            await updateStatus({
              id: param.id,
              status: 5
            })
          }
          if (res.code == 200) {
            this.$message.success("清障服务上报成功!");
            this.$router.push("/clearanceRescue/clearanceList");
            this.resetForm("queryForm");
          }
        } else {
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
      // if (this.$route.query.id) {
      this.$router.go(-1);
      // }
    },
  },
};
</script>
<style lang="scss" scoped>
.header {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 20px;
  min-width: 108px;
  max-width: 150px;
  height: 32px;
  background: #FDEAE3;
  border-radius: 4px;
  border-bottom-right-radius: 30px;
  text-align: center;
  line-height: 32px;
  padding-right: 20px;
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 3px;
    height: 14px;
    background: #FF7800;
    border-radius: 1px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);

  }

}

.cooperate-div {
  width: 206px;
  border: 1px solid #eee;
  border-radius: 5px;
  background-color: #fff;
  padding: 0px 10px;
  box-sizing: border-box;
  font-size: 12px;

  position: relative;
  cursor: pointer;

  .icon {
    width: 0;
    height: 0;
    position: absolute;
    right: 0;
    top: 0;
    border: 10px solid #eee;
    z-index: 0;
    border-left: 10px solid transparent;
    border-bottom: 10px solid transparent;

    svg {
      position: absolute;
      right: -10px;
      top: -10px;
      z-index: 1;
      border: none;
      width: 11px;
      height: 11px;
    }


  }


  &.active {
    background-color: #fff0fe;
    color: #ff8735;


    .icon {
      border: 10px solid #ff6e04;
      border-left: 10px solid transparent;
      border-bottom: 10px solid transparent;

      svg {
        position: absolute;
        right: -10px;
        top: -10px;
        z-index: 1;
        border: none;
        width: 11px;
        height: 11px;
      }

    }

  }


}

.change-input-w ::v-deep input {
  width: 206px;
}

.el-input.el-input--medium.el-input--suffix::v-deep input {
  width: 206px;
}

.el-select.el-select--medium::v-deep input {
  width: 206px;
}

.el-date-editor.el-input.el-input--medium.el-input--prefix.el-input--suffix.el-date-editor--datetime {
  width: 206px;
}

.change-input-w2 {
  width: 103px;
  margin-right: 15px;

  &:last-child {
    margin-right: 3px;
  }
}

.change-input-w2 ::v-deep input {
  width: 100px;
}

.change-input-w2.el-select.el-select--medium::v-deep input {
  width: 100%;
}

.r__wrap+.r__wrap {
  border-top: 2px solid #eee;
  padding-top: 20px;
}
</style>
